import { existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";

import { pageDigest } from "./page-digest.mjs";
import { checkLines } from "./review-check-lines.mjs";
import { CHECK_VARIANTS, checked } from "./review-checks.mjs";
import { REFERENCE_VARIANT, judged, verdictOf } from "./review-gates.mjs";
import { FRONTEND, UsageError, reviewOptions } from "./review-options.mjs";
import { PAGE_FILE, pageFolder, readText, reviewTargets } from "./review-pages.mjs";
import { VARIANTS, renderTarget } from "./review-render.mjs";
import { serveStatic } from "./review-serve.mjs";

const SCHEMA_VERSION = 1;
const ROLES = ["page", "ajrakh", "best"];
const GATES_FILE = "gates.json";

function browserKit() {
  const required = createRequire(join(FRONTEND, "package.json"));
  try {
    const axe = required("@axe-core/playwright");
    return { chromium: required("@playwright/test").chromium, AxeBuilder: axe.AxeBuilder ?? axe.default };
  } catch {
    throw new UsageError("Playwright is not installed for the review: run npm ci in frontend, then npx playwright install chromium there");
  }
}

function variantsFor(role, options) {
  if (options.quick) return VARIANTS.filter((variant) => CHECK_VARIANTS.includes(variant.key));
  if (role === "page" || !options.gatesOnly) return VARIANTS;
  return VARIANTS.filter((variant) => variant.key === REFERENCE_VARIANT);
}

function freshOut(out) {
  mkdirSync(out, { recursive: true });
  for (const name of [...ROLES, GATES_FILE]) rmSync(join(out, name), { recursive: true, force: true });
}

async function rendered(options, kit, origin) {
  const browser = await kit.chromium.launch();
  try {
    const found = {};
    for (const target of reviewTargets(options, origin)) {
      const session = { browser, kit, out: options.out, shots: !options.gatesOnly, audit: target.role === "page", checks: target.role === "page" };
      found[target.role] = { ...target, renders: await renderTarget(session, target, variantsFor(target.role, options)) };
    }
    return found;
  } finally {
    await browser.close();
  }
}

function pagesSeen(found) {
  return Object.values(found).map(({ role, slug, from, url, renders }) => ({
    role,
    slug,
    from,
    url: from === "built" ? new URL(url).pathname : url,
    renders: renders.map((render) => ({ variant: render.variant, figures: render.figures, chapters: render.chapters.map((chapter) => chapter.id), shots: render.shots, errors: render.errors.length }))
  }));
}

async function review(argv) {
  const options = reviewOptions(argv);
  const folder = pageFolder(options.root, options.slug);
  if (!existsSync(join(folder, PAGE_FILE))) throw new UsageError(`${options.slug} has no built page at ${join(folder, PAGE_FILE)}`);
  const kit = browserKit();
  freshOut(options.out);
  const server = await serveStatic(options.root, options.site);
  const found = await rendered(options, kit, server.origin).finally(server.close);
  const page = pageDigest(folder);
  const { gates, passed } = judged(found.page.renders, found.ajrakh?.renders ?? []);
  const checks = checked(found.page.renders, options.strictChecks);
  const verdict = options.verdict ? verdictOf(readText(options.review), page) : null;
  const held = passed && (verdict?.pass ?? true) && (checks.advisory || checks.passed);
  const report = { schemaVersion: SCHEMA_VERSION, craft: options.slug, page, passed: held, gatesOnly: options.gatesOnly, quick: options.quick, gates, checks, verdict, pages: pagesSeen(found) };
  writeFileSync(join(options.out, GATES_FILE), `${JSON.stringify(report, null, 2)}\n`);
  return { report, out: options.out };
}

function told({ report, out }) {
  const gates = Object.entries(report.gates).map(([name, gate]) => `${gate.pass ? "pass" : "FAIL"}  ${name}`);
  const verdict = report.verdict === null ? [] : [`${report.verdict.pass ? "pass" : "FAIL"}  verdict: ${report.verdict.reason}`];
  return [`${report.craft}: ${report.passed ? "every gate passes" : "a gate fails"}`, ...gates, ...verdict, ...checkLines(report.checks), `Page: ${report.page}`, `Gates and screenshots: ${out}`].join("\n");
}

review(process.argv.slice(2)).then(
  (reviewed) => {
    console.log(told(reviewed));
    process.exitCode = reviewed.report.passed ? 0 : 1;
  },
  (error) => {
    console.error(error instanceof UsageError ? error.message : error);
    process.exitCode = 2;
  }
);
