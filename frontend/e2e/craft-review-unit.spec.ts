import { spawnSync } from "node:child_process";
import { appendFileSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { expect, test } from "@playwright/test";

type Gate = { pass: boolean } & Record<string, unknown>;
type GateName = "figures" | "citations" | "console" | "overflow" | "accessibility" | "weight";
type CheckFinding = Record<string, unknown>;
type Check = { measured: boolean; count: number | null; findings: CheckFinding[] };
type Checks = { advisory: boolean; passed: boolean; blankColumns: Check; panelBlanks: Check; smallLabels: Check; clippedLabels: Check; smallTargets: Check; darkStrokes: Check; darkFills: Check; toldTwice: Check };
type Gates = { passed: boolean; page: string; quick: boolean; gates: Record<GateName, Gate>; checks: Checks; verdict: { pass: boolean; reason: string } | null };
type Reviewed = { status: number | null; gates: Gates | null; out: string; output: string };
type Fixture = { chapters?: string[]; extra?: string; cites?: Record<string, unknown> };

const REPO = join(__dirname, "..", "..");
const REVIEW = join(REPO, ".claude", "craft-memory", "runner", "review.mjs");
const REVIEW_MS = 240_000;
const QUICK_VARIANTS = ["1440-light-reduced", "360-dark-reduced", "360-light-reduced"];
const VARIANTS = ["1440-dark-moving", "1440-dark-reduced", "1440-light-moving", "1440-light-reduced", "360-dark-moving", "360-dark-reduced", "360-light-moving", "360-light-reduced"];
const STYLE = [
  "body{margin:0;font:16px/1.5 sans-serif;color:#1a1a1a;background:#fff}",
  "a{color:inherit}nav a,.kcite{display:inline-block;min-width:24px;min-height:24px}",
  "main{padding:0 16px}figure{margin:16px 0}svg{display:block;max-width:100%;height:auto}",
  "@media (prefers-color-scheme: dark){body{color:#f0f0f0;background:#141414}}"
].join("");

const SANDBOX_POLICY = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; webrtc 'block'";
const SANDBOXED_FIGURE = `<iframe title="A sandboxed figure" sandbox="allow-scripts" srcdoc="<meta http-equiv=&quot;Content-Security-Policy&quot; content=&quot;${SANDBOX_POLICY}&quot;><p>A figure.</p>"></iframe>`;

const CITE = '<button class="kcite" type="button" data-c="q-one" data-g="g1" aria-label="Source 1">1</button>';
const CHECKED_EXTRA = [
  '<figure id="fig-blank"><div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px">',
  "<p>One short line beside a tall drawing.</p>",
  '<svg width="300" height="400" viewBox="0 0 300 400" role="img" aria-label="A tall bar"><rect width="300" height="400" fill="#2b4c7e"></rect></svg>',
  "</div></figure>",
  '<figure id="fig-small"><svg width="200" height="60" viewBox="0 0 200 60" role="img" aria-label="A faint rule and a small label">',
  '<line x1="10" y1="50" x2="190" y2="50" stroke="#333333" stroke-width="1"></line><text x="10" y="20" font-size="9" fill="currentColor">tiny</text></svg>',
  '<style>.grow{box-sizing:border-box;min-width:60px;min-height:34px}@media (pointer: coarse){.grow{min-height:44px}}</style>',
  '<button type="button" style="box-sizing:border-box;width:30px;height:30px;padding:0">A</button><button type="button" class="grow">B</button></figure>',
  '<figure id="fig-fill"><style>:root{--dye-test-kabiz:#744E39}.wash{fill:var(--dye-test-kabiz);fill-opacity:0.35}</style>',
  '<svg width="200" height="120" viewBox="0 0 200 120" role="img" aria-label="A black pot and a wash of slip"><rect class="wash" x="0" y="0" width="40" height="40"></rect><rect x="60" y="20" width="120" height="80" fill="#040807"></rect></svg></figure>',
  '<figure id="fig-narrow"><div class="fig-body" style="padding:16px"><svg width="300" height="200" viewBox="0 0 300 200" style="margin:0 auto" role="img" aria-label="A narrow drawing">',
  '<rect width="300" height="200" fill="#2b4c7e"></rect></svg></div></figure>',
  '<figure id="fig-cut"><svg width="200" height="60" viewBox="0 0 200 60" role="img" aria-label="A label past the edge"><text x="150" y="30" font-size="14" fill="currentColor">cut off here</text></svg></figure>',
  `<section class="kv-ch" id="told-one"><p><span class="s" data-src="f-twice f-once">Told once here.${CITE}</span></p></section>`,
  `<section class="kv-ch" id="told-two"><p><span class="s" data-src="f-twice">Told again here.${CITE}</span></p></section>`,
  `<section class="kv-ch" id="reading"><p><span class="s" data-src="f-once">Cited again by the reading tools.${CITE}</span></p></section>`
].join("");

function chapter(id: string): string {
  const cite = `<button class="kcite" type="button" data-c="q-${id}" data-g="g1" aria-label="Source 1">1</button>`;
  const figure = `<figure><svg viewBox="0 0 120 40" role="img" aria-label="A bar for chapter ${id}"><rect width="90" height="20" fill="#2b4c7e"></rect></svg><figcaption>A bar for chapter ${id}.</figcaption></figure>`;
  return `<section id="${id}"><h2>Chapter ${id}</h2><p><span class="s">Chapter ${id} is cited.${cite}</span></p>${figure}</section>`;
}

function fixturePage(title: string, { chapters = ["one", "two"], extra = "", cites }: Fixture = {}): string {
  const quotes = Object.fromEntries(chapters.map((id) => [`q-${id}`, [["g1", "p. 1", `A quote for chapter ${id}.`]]]));
  const block = JSON.stringify(cites ?? { s: { g1: [1, "A source"] }, c: quotes });
  const rail = chapters.map((id) => `<li><a href="#${id}">${id}</a></li>`).join("");
  const head = `<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title><style>${STYLE}</style>`;
  const body = `<nav class="kv-rail" aria-label="Chapters"><ol>${rail}</ol></nav><main><h1>${title}</h1>${chapters.map(chapter).join("")}${extra}</main>`;
  return `<!doctype html><html lang="en"><head>${head}</head><body>${body}<script type="application/json" id="kv-cites">${block}</script></body></html>\n`;
}

function publicRoot(): string {
  const root = mkdtempSync(join(tmpdir(), "craft-review-"));
  const page = (folder: string, html: string) => {
    mkdirSync(join(root, "monographs", folder), { recursive: true });
    writeFileSync(join(root, "monographs", folder, "index.html"), html);
  };
  page("kutch-ajrakh", fixturePage("Kutch Ajrakh"));
  page("good-craft", fixturePage("Good Craft", { extra: SANDBOXED_FIGURE }));
  page("reviewed-craft", fixturePage("Reviewed Craft"));
  page("noisy-craft", fixturePage("Noisy Craft", { extra: '<script>console.error("the figure could not be drawn")</script>' }));
  page("wide-craft", fixturePage("Wide Craft", { extra: '<div style="width:900px;height:8px"></div>' }));
  page("checked-craft", fixturePage("Checked Craft", { extra: CHECKED_EXTRA }));
  page("thin-craft", fixturePage("Thin Craft", { chapters: ["one"], cites: { s: { g1: [1, "A source"] }, c: { "q-one": [["g9", "p. 1", "A quote."]] } } }));
  return root;
}

function reviewed(root: string, slug: string, ...flags: string[]): Reviewed {
  const out = join(root, "review", slug);
  const done = spawnSync(process.execPath, [REVIEW, slug, "--root", root, "--out", out, "--best", "Kutch-Ajrakh", ...flags], { encoding: "utf8", timeout: REVIEW_MS - 20_000 });
  const file = join(out, "gates.json");
  const gates = existsSync(file) ? (JSON.parse(readFileSync(file, "utf8")) as Gates) : null;
  return { status: done.status, gates, out, output: `${done.stdout ?? ""}\n${done.stderr ?? ""}` };
}

test.describe("the self-review renderer", () => {
  test.describe.configure({ timeout: REVIEW_MS });
  let root = "";
  test.beforeAll(() => {
    root = publicRoot();
  });
  test.afterAll(() => {
    rmSync(root, { recursive: true, force: true });
  });

  test("passes a page that meets every gate, its sandbox's own webrtc hardening aside, and writes each chapter's screenshot in every look, beside Ajrakh's", () => {
    const run = reviewed(root, "Good-Craft");
    expect(run.status, run.output).toBe(0);
    expect(run.gates?.passed, run.output).toBe(true);
    for (const [name, gate] of Object.entries(run.gates?.gates ?? {})) expect(gate.pass, `${name}: ${JSON.stringify(gate)}`).toBe(true);
    expect(readdirSync(join(run.out, "page")).sort()).toEqual(VARIANTS);
    for (const variant of VARIANTS) expect(readdirSync(join(run.out, "page", variant)).sort(), variant).toEqual(["01-one.png", "02-two.png"]);
    expect(readdirSync(join(run.out, "ajrakh")).sort()).toEqual(VARIANTS);
    expect(existsSync(join(run.out, "best"))).toBe(false);
  });

  test("fails a page that logs a console error, and only on that gate", () => {
    const run = reviewed(root, "Noisy-Craft", "--gates-only");
    expect(run.status, run.output).toBe(1);
    expect(run.gates?.passed).toBe(false);
    expect(run.gates?.gates.console.pass).toBe(false);
    expect(JSON.stringify(run.gates?.gates.console)).toContain("the figure could not be drawn");
    expect(run.gates?.gates.overflow.pass).toBe(true);
    expect(run.gates?.gates.figures.pass).toBe(true);
    expect(existsSync(join(run.out, "page"))).toBe(false);
  });

  test("fails a page that overflows sideways at 360 px, and only on that gate", () => {
    const run = reviewed(root, "Wide-Craft", "--gates-only");
    expect(run.status, run.output).toBe(1);
    const overflow = run.gates?.gates.overflow as { pass: boolean; overflowing: { variant: string; scrollWidth: number }[] };
    expect(overflow.pass).toBe(false);
    expect(overflow.overflowing.map((found) => found.variant).sort()).toEqual(VARIANTS.filter((variant) => variant.startsWith("360-")));
    expect(overflow.overflowing.every((found) => found.scrollWidth > 360)).toBe(true);
    expect(run.gates?.gates.console.pass).toBe(true);
  });

  test("fails a page with fewer figures than Ajrakh's and a citation whose source is not on the page", () => {
    const run = reviewed(root, "Thin-Craft", "--gates-only");
    expect(run.status, run.output).toBe(1);
    expect(run.gates?.gates.figures).toMatchObject({ pass: false, page: 1, ajrakh: 2 });
    expect(run.gates?.gates.citations.pass).toBe(false);
    expect(JSON.stringify(run.gates?.gates.citations)).toContain("g9");
  });

  test("passes a review only when review.md says PASS for exactly the page it renders", () => {
    const review = join(root, "Reviewed-Craft-review.md");
    const missing = reviewed(root, "Reviewed-Craft", "--gates-only", "--verdict", "--review", review);
    expect(missing.status, missing.output).toBe(1);
    expect(missing.gates?.verdict?.pass).toBe(false);
    const digest = missing.gates?.page ?? "";
    expect(digest).toMatch(/^[0-9a-f]{16}$/);
    writeFileSync(review, `# Review\n\n**Verdict:** PASS\nPage: ${digest}\n`);
    const passed = reviewed(root, "Reviewed-Craft", "--gates-only", "--verdict", "--review", review);
    expect(passed.status, passed.output).toBe(0);
    expect(passed.gates?.verdict?.pass).toBe(true);
    appendFileSync(join(root, "monographs", "reviewed-craft", "index.html"), "<p hidden>changed after the review</p>\n");
    const stale = reviewed(root, "Reviewed-Craft", "--gates-only", "--verdict", "--review", review);
    expect(stale.status, stale.output).toBe(1);
    expect(stale.gates?.verdict?.reason).toContain("does not name this page");
  });

  test("a quick render draws the page alone in three looks and measures each check, advisory unless strict", () => {
    const run = reviewed(root, "Checked-Craft", "--quick");
    expect(run.status, run.output).toBeLessThan(2);
    expect(readdirSync(join(run.out, "page")).sort()).toEqual(QUICK_VARIANTS);
    expect(existsSync(join(run.out, "ajrakh"))).toBe(false);
    expect(run.gates?.quick).toBe(true);
    expect(run.gates?.gates.figures).toMatchObject({ ajrakh: null });
    expect(run.gates?.passed).toBe(Object.values(run.gates?.gates ?? {}).every((gate) => gate.pass));
    const checks = run.gates?.checks;
    expect(checks?.advisory).toBe(true);
    expect(checks?.blankColumns.findings, JSON.stringify(checks?.blankColumns)).toContainEqual(expect.objectContaining({ region: "fig-blank", column: 1, columns: 2, edge: "end" }));
    expect(checks?.smallLabels.findings, JSON.stringify(checks?.smallLabels)).toContainEqual(expect.objectContaining({ region: "fig-small", size: 9, svg: true }));
    expect(checks?.smallTargets.findings, JSON.stringify(checks?.smallTargets)).toContainEqual(expect.objectContaining({ region: "fig-small", element: "button", width: 30, height: 30, touch: { width: 30, height: 30 } }));
    expect(checks?.smallTargets.findings, JSON.stringify(checks?.smallTargets)).toContainEqual(expect.objectContaining({ region: "fig-small", element: "button.grow", width: 60, height: 34, touch: { width: 60, height: 44 } }));
    expect(checks?.darkStrokes.findings, JSON.stringify(checks?.darkStrokes)).toContainEqual(expect.objectContaining({ region: "fig-small", element: "line", on: "background", fadesInDark: true }));
    expect(checks?.toldTwice.findings, JSON.stringify(checks?.toldTwice)).toEqual([expect.objectContaining({ fact: "f-twice", chapters: ["told-one", "told-two"] })]);
    expect(checks?.panelBlanks.findings, JSON.stringify(checks?.panelBlanks)).toContainEqual(expect.objectContaining({ region: "fig-narrow", kind: "narrow", contentWidth: 300 }));
    expect(checks?.clippedLabels.findings, JSON.stringify(checks?.clippedLabels)).toContainEqual(expect.objectContaining({ region: "fig-cut", side: "right", sample: "cut off here" }));
    expect(checks?.darkFills.findings, JSON.stringify(checks?.darkFills)).toContainEqual(expect.objectContaining({ region: "fig-fill", element: "rect", kind: "fades" }));
    expect(checks?.darkFills.findings, JSON.stringify(checks?.darkFills)).toContainEqual(expect.objectContaining({ region: "fig-fill", element: "rect.wash", kind: "inverts" }));
    expect(run.output).toContain("Checks (advisory");
    const strict = reviewed(root, "Checked-Craft", "--quick", "--gates-only", "--strict-checks");
    expect(strict.status, strict.output).toBe(1);
    expect(strict.gates?.passed).toBe(false);
    expect(strict.gates?.checks.advisory).toBe(false);
  });

  test("refuses a craft with no built page and a name that is not a slug", () => {
    expect(reviewed(root, "Bagru-Hand-Block-Printing", "--gates-only").status).toBe(2);
    expect(reviewed(root, "../kutch-ajrakh", "--gates-only").status).toBe(2);
  });
});
