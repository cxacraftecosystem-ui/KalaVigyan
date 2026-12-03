import { mkdirSync } from "node:fs";
import { join } from "node:path";

import { AXE_TAGS } from "./review-gates.mjs";
import { pageChapters, pageCitations, pageFigures, pageOverflow } from "./review-measure.mjs";

export const SIZES = [
  { width: 360, height: 800 },
  { width: 1440, height: 900 }
];
export const SCHEMES = ["light", "dark"];
export const MOTIONS = [
  { motion: "reduce", name: "reduced" },
  { motion: "no-preference", name: "moving" }
];
export const VARIANTS = SIZES.flatMap((size) =>
  SCHEMES.flatMap((scheme) => MOTIONS.map(({ motion, name }) => ({ ...size, scheme, motion, key: `${size.width}-${scheme}-${name}` })))
);

const LOAD_MS = 90_000;
const IDLE_MS = 10_000;
const SCROLL_PAUSE_MS = 60;
const SLICE_PX = 6000;
const ABORTED = "net::ERR_ABORTED";
const SANDBOX_WEBRTC = "Unrecognized Content-Security-Policy directive 'webrtc'.";
const SANDBOX_FRAME = "about:srcdoc";

function sandboxHardening(message) {
  return message.text() === SANDBOX_WEBRTC && (message.location().url ?? "").startsWith(SANDBOX_FRAME);
}

function watch(page) {
  const errors = [];
  const sizes = [];
  page.on("console", (message) => {
    if (message.type() === "error" && !sandboxHardening(message)) errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(`uncaught: ${error.message}`));
  page.on("requestfailed", (request) => {
    const reason = request.failure()?.errorText ?? "";
    if (reason !== ABORTED) errors.push(`request failed: ${request.url()} ${reason}`.trim());
  });
  page.on("response", (response) => {
    if (response.status() >= 400) errors.push(`${response.status()} for ${response.url()}`);
  });
  page.on("requestfinished", (request) => sizes.push(request.sizes().then((size) => size.responseBodySize + size.responseHeadersSize, () => 0)));
  return { errors, bytes: async () => (await Promise.all(sizes)).reduce((sum, size) => sum + size, 0) };
}

async function settle(page) {
  await page.waitForLoadState("networkidle", { timeout: IDLE_MS }).catch(() => undefined);
}

async function scrollThrough(page) {
  await page.evaluate(async (pause) => {
    const step = Math.max(200, Math.floor(window.innerHeight * 0.8));
    for (let top = 0; top < document.documentElement.scrollHeight; top += step) {
      window.scrollTo({ top, behavior: "instant" });
      await new Promise((paused) => setTimeout(paused, pause));
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, SCROLL_PAUSE_MS);
}

async function measured(page) {
  return {
    figures: await page.evaluate(pageFigures),
    chapters: await page.evaluate(pageChapters),
    citations: await page.evaluate(pageCitations),
    overflow: await page.evaluate(pageOverflow)
  };
}

function chapterBox(id) {
  const element = document.getElementById(id);
  if (!element) return null;
  const box = element.getBoundingClientRect();
  return { top: box.top + window.scrollY, height: box.height, width: document.documentElement.clientWidth };
}

function languageChoices(ids) {
  const chapters = new Set(ids);
  const choices = [];
  for (const input of document.querySelectorAll('input[type="radio"][name$="-lang"]')) {
    if (!input.id || input.defaultChecked) continue;
    let holder = input.parentElement;
    while (holder && !chapters.has(holder.id)) holder = holder.parentElement;
    if (holder) choices.push({ id: input.id, lang: input.value || input.id, chapter: holder.id });
  }
  return choices;
}

function chooseLanguage(id) {
  const input = document.getElementById(id);
  if (!input) return;
  input.checked = true;
  input.dispatchEvent(new Event("change", { bubbles: true }));
}

function chooseDefaultLanguages(ids) {
  for (const id of ids) {
    const input = document.getElementById(id);
    const first = input ? [...document.getElementsByName(input.name)].find((other) => other.defaultChecked) : null;
    if (!first) continue;
    first.checked = true;
    first.dispatchEvent(new Event("change", { bubbles: true }));
  }
}

async function shootChapter(page, chapter, at, folder, suffix) {
  const box = await page.evaluate(chapterBox, chapter.id);
  if (box === null || box.height < 1) return 0;
  const name = `${String(at + 1).padStart(2, "0")}-${chapter.id.replace(/[^A-Za-z0-9-]+/g, "-")}${suffix}`;
  let shots = 0;
  for (let part = 0; part * SLICE_PX < box.height; part += 1) {
    const clip = { x: 0, y: box.top + part * SLICE_PX, width: box.width, height: Math.min(SLICE_PX, box.height - part * SLICE_PX) };
    await page.screenshot({ path: join(folder, part === 0 ? `${name}.png` : `${name}-${part + 1}.png`), fullPage: true, clip });
    shots += 1;
  }
  return shots;
}

async function shootLanguages(page, chapters, folder) {
  const choices = await page.evaluate(languageChoices, chapters.map((chapter) => chapter.id));
  let shots = 0;
  for (const choice of choices) {
    const at = chapters.findIndex((chapter) => chapter.id === choice.chapter);
    await page.evaluate(chooseLanguage, choice.id);
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    shots += await shootChapter(page, chapters[at], at, folder, `-${choice.lang.replace(/[^A-Za-z0-9-]+/g, "-")}`);
  }
  if (choices.length > 0) await page.evaluate(chooseDefaultLanguages, choices.map((choice) => choice.id));
  return shots;
}

async function shoot(page, chapters, folder) {
  mkdirSync(folder, { recursive: true });
  let shots = 0;
  for (const [at, chapter] of chapters.entries()) shots += await shootChapter(page, chapter, at, folder, "");
  return shots + (await shootLanguages(page, chapters, folder));
}

async function audit(page, AxeBuilder) {
  const results = await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze();
  return results.violations.map((violation) => ({ id: violation.id, impact: violation.impact ?? null, help: violation.help, nodes: violation.nodes.length, first: violation.nodes[0]?.target?.join(" ") ?? null }));
}

async function visit(session, target, variant, page) {
  const watched = watch(page);
  await page.goto(target.url, { waitUntil: "load", timeout: LOAD_MS });
  await settle(page);
  const firstLoad = await watched.bytes();
  await scrollThrough(page);
  await settle(page);
  const found = await measured(page);
  const shots = session.shots ? await shoot(page, found.chapters, join(session.out, target.role, variant.key)) : 0;
  const axe = session.audit && variant.motion === "reduce" ? await audit(page, session.kit.AxeBuilder) : null;
  return { ...found, axe, shots, errors: [...new Set(watched.errors)], bytes: { firstLoad, full: await watched.bytes() } };
}

function unloaded(error) {
  return { figures: 0, chapters: [], citations: null, overflow: null, axe: null, shots: 0, errors: [`the page could not be rendered: ${error.message.split("\n")[0]}`], bytes: null };
}

export async function renderVariant(session, target, variant) {
  const context = await session.browser.newContext({ viewport: { width: variant.width, height: variant.height }, colorScheme: variant.scheme, reducedMotion: variant.motion, deviceScaleFactor: 1 });
  try {
    const found = await visit(session, target, variant, await context.newPage()).catch(unloaded);
    return { variant: variant.key, ...found };
  } finally {
    await context.close();
  }
}

export async function renderTarget(session, target, variants) {
  const renders = [];
  for (const variant of variants) renders.push(await renderVariant(session, target, variant));
  return renders;
}
