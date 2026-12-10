import { blankColumns, fadingStrokes, smallLabels, smallOnTouch, smallTargets, toldTwice } from "./review-check-findings.mjs";
import { pageColumns } from "./review-column-measure.mjs";
import { fadingFills } from "./review-fill-findings.mjs";
import { REFERENCE_VARIANT, WEIGHT_VARIANT } from "./review-gates.mjs";
import { chapterBox } from "./review-measure.mjs";
import { pagePaint } from "./review-paint-measure.mjs";
import { clippedLabels, panelBlanks } from "./review-panel-findings.mjs";
import { pageLabelClips, pagePanels } from "./review-panel-measure.mjs";
import { pageFacts, pageLabels, pageRegions, pageTargets } from "./review-region-measure.mjs";
import { shotAt } from "./review-shots.mjs";

const DARK_VARIANT = "360-dark-reduced";
const BLANK_RUN_PX = 200;
const BLANK_WIDTH_PX = 200;
const PANEL_BLANK_PX = 250;
const PANEL_ROW_EMPTY_SHARE = 2 / 3;
const PANEL_DRAWING_MIN_PX = 64;
const LABEL_MIN_PX = 12;
const LABEL_CUT_PX = 2;
const LABEL_CUT_LINE_SHARE = 0.25;
const TARGET_MIN_PX = 44;
const STROKE_THIN_PX = 2;
const STROKE_MIN_CONTRAST = 3;
const STROKE_SAMPLES = 5;
const STROKE_FADING_SHARE = 0.4;
const FILL_MIN_AREA_PX = 400;
const FILL_AREA_GRID = 5;
const FILL_RIM_PX = 2;
const FILL_MIN_CONTRAST = 3;
const FILL_FADING_SHARE = 0.4;
const FILL_SHADOW_LUMINANCE = 0.02;
const TOLD_EXEMPT = ["reading", "sources"];
const CHECK_LISTED = 100;
const MARK = { region: "data-review-region", kind: "data-review-kind", chapter: "data-review-chapter" };
const CHAPTER = "section.kv-ch";
const CITATION = "button.kcite";
const CONTROLS = '[role="toolbar"], [role="tablist"], [role="radiogroup"]';
const UNPAINTED = "defs, marker, pattern, clipPath, clippath, mask, symbol";
const REGIONS = { mark: MARK, chapter: CHAPTER, opener: ".kv-open, .spread", controls: CONTROLS };
const COLLECTORS = {
  columns: [pageColumns, { mark: MARK, excluded: ["#sources", ".kv-credits"], spread: ".spread", shortest: BLANK_RUN_PX }],
  panels: [pagePanels, { mark: MARK, panel: ".fig-body", drawings: "svg, img, canvas, video", smallest: PANEL_DRAWING_MIN_PX }],
  labels: [pageLabels, { mark: MARK, below: LABEL_MIN_PX + 1, citation: CITATION }],
  clips: [pageLabelClips, { mark: MARK, unpainted: UNPAINTED }],
  targets: [pageTargets, { mark: MARK, targets: 'button, [role="button"], [role="radio"], [role="tab"], input[type="range"], a[href]', citation: CITATION }],
  paint: [pagePaint, { mark: MARK, thinner: STROKE_THIN_PX, samples: STROKE_SAMPLES, shapes: "path, line, polyline, polygon, rect, circle, ellipse", unpainted: UNPAINTED, filled: "path, rect, circle, ellipse, polygon", largest: FILL_MIN_AREA_PX, grid: FILL_AREA_GRID, rim: FILL_RIM_PX, material: { prefix: "--dye-", except: "-line" } }],
  facts: [pageFacts, { mark: MARK, chapter: CHAPTER, sentence: "span.s[data-src]" }]
};
const MEASURED_AT = {
  [REFERENCE_VARIANT]: ["columns", "panels", "facts"],
  [WEIGHT_VARIANT]: ["labels", "clips", "targets", "paint"],
  [DARK_VARIANT]: ["paint"]
};
export const CHECK_VARIANTS = Object.keys(MEASURED_AT);

function nextFrames() {
  return new Promise((drawn) => requestAnimationFrame(() => requestAnimationFrame(drawn)));
}

async function measuredOnTouch(page, collector) {
  const session = await page.context().newCDPSession(page);
  try {
    await session.send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 1 });
    await page.evaluate(nextFrames);
    return await page.evaluate(collector[0], collector[1]);
  } finally {
    await session.send("Emulation.setTouchEmulationEnabled", { enabled: false });
    await page.evaluate(nextFrames);
    await session.detach();
  }
}

async function chapterBoxes(page, chapters) {
  const boxes = [];
  for (const chapter of chapters) {
    const box = await page.evaluate(chapterBox, chapter.id);
    boxes.push(box === null ? null : { id: chapter.id, ...box });
  }
  return boxes;
}

export async function measureChecks(page, variantKey, chapters) {
  const wanted = MEASURED_AT[variantKey];
  if (wanted === undefined) return null;
  try {
    await page.evaluate(pageRegions, REGIONS);
    const measures = { chapters: await chapterBoxes(page, chapters) };
    for (const name of wanted) measures[name] = await page.evaluate(COLLECTORS[name][0], COLLECTORS[name][1]);
    if (wanted.includes("targets")) measures.touch = await measuredOnTouch(page, COLLECTORS.targets).then((targets) => ({ targets }), (error) => ({ targets: null, failed: error.message.split("\n")[0] }));
    return measures;
  } catch (error) {
    return { failed: `the checks could not be measured at ${variantKey}: ${error.message.split("\n")[0]}` };
  }
}

function located(boxes, variant) {
  return (finding) => ({ ...finding, variant, ...shotAt(finding.top ?? finding.y, boxes) });
}

function check(measures, variant, limits, find, tally = () => ({})) {
  const unmeasured = (reason) => ({ measured: false, reason, variant, ...limits, count: null, ...tally(null), findings: [] });
  if (measures === null) return unmeasured(`the ${variant} render was not measured`);
  if (measures.failed !== undefined) return unmeasured(measures.failed);
  const findings = find(measures, located(measures.chapters, variant));
  return { measured: true, variant, ...limits, count: findings.length, ...tally(findings), findings: findings.slice(0, CHECK_LISTED) };
}

function counted(name, keep) {
  return (findings) => ({ [name]: findings === null ? null : findings.filter(keep).length });
}

function stillSmallOnTouch(findings) {
  return { smallOnTouch: findings === null ? null : smallOnTouch(findings, TARGET_MIN_PX) };
}

function measuresAt(renders, key) {
  return renders.find((render) => render.variant === key)?.checks ?? null;
}

export function checked(renders, strict) {
  const wide = measuresAt(renders, REFERENCE_VARIANT);
  const phone = measuresAt(renders, WEIGHT_VARIANT);
  const dark = measuresAt(renders, DARK_VARIANT);
  const usableLight = phone !== null && phone.failed === undefined ? phone.paint : null;
  const checks = {
    blankColumns: check(wide, REFERENCE_VARIANT, { runPx: BLANK_RUN_PX, widthPx: BLANK_WIDTH_PX }, (measures, locate) => blankColumns(measures.columns, BLANK_RUN_PX, BLANK_WIDTH_PX).map(locate)),
    panelBlanks: check(wide, REFERENCE_VARIANT, { blankPx: PANEL_BLANK_PX, rowEmptyShare: PANEL_ROW_EMPTY_SHARE, drawingMinPx: PANEL_DRAWING_MIN_PX }, (measures, locate) => panelBlanks(measures.panels, PANEL_BLANK_PX, PANEL_ROW_EMPTY_SHARE).map(locate), counted("rows", (finding) => finding.kind === "row")),
    smallLabels: check(phone, WEIGHT_VARIANT, { minimumPx: LABEL_MIN_PX }, (measures, locate) => smallLabels(measures.labels, LABEL_MIN_PX).map(locate)),
    clippedLabels: check(phone, WEIGHT_VARIANT, { cutPx: LABEL_CUT_PX, lineShare: LABEL_CUT_LINE_SHARE }, (measures, locate) => clippedLabels(measures.clips, LABEL_CUT_PX, LABEL_CUT_LINE_SHARE).map(locate)),
    smallTargets: check(phone, WEIGHT_VARIANT, { minimumPx: TARGET_MIN_PX, touchFailed: phone?.touch?.failed ?? null }, (measures, locate) => smallTargets(measures.targets, TARGET_MIN_PX, measures.touch?.targets ?? null).map(locate), stillSmallOnTouch),
    darkStrokes: check(dark, DARK_VARIANT, { comparedWith: WEIGHT_VARIANT, thinnerThanPx: STROKE_THIN_PX, minimumContrast: STROKE_MIN_CONTRAST }, (measures, locate) => fadingStrokes(measures.paint, usableLight, STROKE_MIN_CONTRAST, STROKE_FADING_SHARE).map(locate), counted("fadesInDark", (finding) => finding.fadesInDark)),
    darkFills: check(dark, DARK_VARIANT, { comparedWith: WEIGHT_VARIANT, minimumAreaPx: FILL_MIN_AREA_PX, rimPx: FILL_RIM_PX, minimumContrast: FILL_MIN_CONTRAST, shadowBelowLuminance: FILL_SHADOW_LUMINANCE }, (measures, locate) => fadingFills(measures.paint, usableLight, FILL_MIN_CONTRAST, FILL_FADING_SHARE, FILL_SHADOW_LUMINANCE).map(locate), counted("inverts", (finding) => finding.kind === "inverts")),
    toldTwice: check(wide, REFERENCE_VARIANT, { exempt: TOLD_EXEMPT }, (measures, locate) => toldTwice(measures.facts, TOLD_EXEMPT).map((finding) => ({ ...finding, places: finding.places.map(locate) })))
  };
  return { advisory: !strict, passed: Object.values(checks).every((one) => one.measured && one.count === 0), ...checks };
}
