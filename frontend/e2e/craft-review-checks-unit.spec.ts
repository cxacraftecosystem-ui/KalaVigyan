import { join } from "node:path";

import { expect, test } from "@playwright/test";

type Colour = number[];
type Cell = { left: number; right: number; top: number; bottom: number; inkTop: number | null; inkBottom: number | null };
type Container = { region: string; chapter: string; container: string; cells: Cell[] };
type Stroke = { region: string; chapter: string; key: string; svg: number; element: string; width: number; stroke: Colour; fill: Colour | null; grounds: (Colour | null)[]; sampled: boolean; x: number; y: number };
type Strokes = { svgs: { backdrop: Colour[] }[]; strokes: Stroke[] };
type Fill = { region: string; chapter: string; key: string; svg: number; element: string; fill: Colour; area: number; rim: { stroke: Colour; width: number } | null; material: boolean; grounds: (Colour | null)[]; sampled: boolean; x: number; y: number };
type Paint = { svgs: { backdrop: Colour[] }[]; strokes: Stroke[]; fills: Fill[] };
type Span = { left: number; right: number; top: number; bottom: number };
type Grid = Span & { container: string; cells: (Span & { pictured: boolean })[] };
type Panel = { region: string; chapter: string; panel: Span; drawings: (Span & { element: string })[]; texts: Span[]; grids: Grid[] };
type Edges = { left: number | null; right: number | null; top: number | null; bottom: number | null };
type Clip = { region: string; chapter: string; element: string; text: string; box: Edges; clip: Edges; x: number; y: number };
type Sentence = { facts: string[]; chapter: string | null; region: string | null; text: string; y: number };
type Finding = Record<string, unknown>;
type Colours = { contrastRatio: (a: Colour, b: Colour) => number; over: (top: Colour, base: Colour) => Colour; flattened: (layers: Colour[]) => Colour; MIDDLE_LUMINANCE: number };
type FillFindings = { fadingFills: (dark: Paint, light: Paint | null, minimum: number, share: number, shadowBelow: number) => Finding[] };
type PanelFindings = { panelBlanks: (panels: Panel[], widest: number, emptyShare: number) => Finding[]; clippedLabels: (labels: Clip[], slack: number, lineShare: number) => Finding[] };
type Findings = {
  blankColumns: (containers: Container[], run: number, width: number) => Finding[];
  smallLabels: (labels: Finding[], minimum: number) => Finding[];
  smallTargets: (targets: Finding[], minimum: number, touched: Finding[] | null) => Finding[];
  smallOnTouch: (findings: Finding[], minimum: number) => number;
  fadingStrokes: (dark: Strokes, light: Strokes | null, minimum: number, share: number) => Finding[];
  toldTwice: (sentences: Sentence[], exempt: string[]) => Finding[];
};
type Shots = { shotAt: (y: number, boxes: ({ id: string; top: number; height: number } | null)[]) => { shot: string | null; shotY: number | null } };
type CheckName = "blankColumns" | "panelBlanks" | "smallLabels" | "clippedLabels" | "smallTargets" | "darkStrokes" | "darkFills" | "toldTwice";
type Check = { measured: boolean; count: number | null; findings: Finding[]; reason?: string };
type Checked = { advisory: boolean; passed: boolean } & Record<CheckName, Check>;
type Checks = { checked: (renders: { variant: string; checks: unknown }[], strict: boolean) => Checked; CHECK_VARIANTS: string[] };
type Options = { reviewOptions: (argv: string[]) => { quick: boolean; strictChecks: boolean; gatesOnly: boolean } };
type Pages = { referenceSlugs: (options: { quick?: boolean; gatesOnly?: boolean; slug?: string }, best: string) => string[] };

const RUNNER = join(__dirname, "..", "..", ".claude", "craft-memory", "runner");
const CHECK_NAMES: CheckName[] = ["blankColumns", "panelBlanks", "smallLabels", "clippedLabels", "smallTargets", "darkStrokes", "darkFills", "toldTwice"];

async function runner<T>(module: string): Promise<T> {
  return (await import(join(RUNNER, module))) as T;
}

function cell(left: number, right: number, top: number, bottom: number, inkTop: number | null, inkBottom: number | null): Cell {
  return { left, right, top, bottom, inkTop, inkBottom };
}

function container(cells: Cell[]): Container {
  return { region: "fig-a", chapter: "barak", container: "div.grid", cells };
}

test("contrast follows WCAG's relative luminance, and a translucent colour is laid over its base", async () => {
  const colour = await runner<Colours>("review-colour.mjs");
  expect(colour.contrastRatio([255, 255, 255], [0, 0, 0])).toBeCloseTo(21, 6);
  expect(colour.contrastRatio([118, 118, 118], [255, 255, 255])).toBeCloseTo(4.5422, 3);
  expect(colour.contrastRatio([51, 51, 51], [20, 20, 20])).toBeCloseTo(1.4581, 3);
  expect(colour.over([0, 0, 0, 0.5], [255, 255, 255])).toEqual([127.5, 127.5, 127.5]);
  expect(colour.flattened([[255, 0, 0, 0.5], [0, 0, 255, 0.5], [255, 255, 255, 1]])).toEqual([191.25, 63.75, 127.5]);
  expect(colour.MIDDLE_LUMINANCE).toBeCloseTo(0.179129, 5);
});

test("a column that ends 200 px or more before its neighbour is a one-sided blank, and a shorter or narrow one is not", async () => {
  const { blankColumns } = await runner<Findings>("review-check-findings.mjs");
  const blank = blankColumns([container([cell(0, 400, 0, 600, 0, 100), cell(420, 820, 0, 600, 0, 600)])], 200, 200);
  expect(blank).toEqual([{ region: "fig-a", chapter: "barak", container: "div.grid", column: 1, columns: 2, left: 0, right: 400, edge: "end", top: 100, bottom: 600, run: 500 }]);
  expect(blankColumns([container([cell(0, 400, 0, 600, 0, 450), cell(420, 820, 0, 600, 0, 600)])], 200, 200)).toEqual([]);
  expect(blankColumns([container([cell(0, 24, 0, 600, 0, 24), cell(40, 820, 0, 600, 0, 600)])], 200, 200)).toEqual([]);
  const late = blankColumns([container([cell(0, 400, 0, 600, 300, 600), cell(420, 820, 0, 600, 0, 600)])], 200, 200);
  expect(late).toMatchObject([{ column: 1, edge: "start", top: 0, bottom: 300, run: 300 }]);
});

test("columns are compared row by row, a cell spanning rows counts in its column, and an uninked cell is no column", async () => {
  const { blankColumns } = await runner<Findings>("review-check-findings.mjs");
  const rows = [cell(0, 820, 0, 40, 0, 40), cell(0, 400, 60, 360, 60, 360), cell(420, 820, 60, 360, 60, 360), cell(0, 400, 380, 900, 380, 460), cell(420, 820, 380, 900, 380, 900)];
  expect(blankColumns([container(rows)], 200, 200)).toMatchObject([{ column: 1, edge: "end", top: 460, bottom: 900, run: 440 }]);
  const spanned = [cell(0, 500, 0, 900, 0, 900), cell(520, 820, 0, 100, 0, 100), cell(520, 820, 120, 900, 120, 300)];
  expect(blankColumns([container(spanned)], 200, 200)).toMatchObject([{ column: 2, columns: 2, edge: "end", top: 300, bottom: 900, run: 600 }]);
  expect(blankColumns([container([cell(0, 400, 0, 600, null, null), cell(420, 820, 0, 600, 0, 600)])], 200, 200)).toEqual([]);
});

test("labels under 12 px are found after rounding to a tenth, grouped by figure, element and size", async () => {
  const { smallLabels } = await runner<Findings>("review-check-findings.mjs");
  const label = (size: number, text: string) => ({ region: "fig-a", chapter: "barak", element: "text.lab", svg: true, size, text, x: 10, y: 20 });
  const found = smallLabels([label(11.96, "rounds to twelve"), label(11.94, "just under"), label(9, "tiny"), label(9, "tinier")], 12);
  expect(found).toEqual([
    { region: "fig-a", chapter: "barak", element: "text.lab", svg: true, size: 9, texts: 2, sample: "tiny", x: 10, y: 20 },
    { region: "fig-a", chapter: "barak", element: "text.lab", svg: true, size: 11.9, texts: 1, sample: "just under", x: 10, y: 20 }
  ]);
});

test("tap targets under 44 px either way are found, grouped by figure, element and role with their smallest sides, beside their size on touch", async () => {
  const { smallTargets, smallOnTouch } = await runner<Findings>("review-check-findings.mjs");
  const target = (key: number, width: number, height: number, element = "button.chip") => ({ region: "fig-a", chapter: "barak", key: `fig-a:${key}`, element, role: "radio", label: "Boishakh", width, height, x: 5, y: 6 });
  const onTouch = [target(1, 80, 44), target(2, 90, 44.2), target(3, 85, 44)];
  const found = smallTargets([target(0, 44, 44, "button.big"), target(1, 80, 33), target(2, 90, 34), target(3, 85, 33), target(4, 43.94, 50, "button.thin")], 44, onTouch);
  expect(found).toEqual([
    { region: "fig-a", chapter: "barak", element: "button.chip", role: "radio", controls: 3, width: 80, height: 33, touch: { width: 80, height: 44 }, label: "Boishakh", x: 5, y: 6 },
    { region: "fig-a", chapter: "barak", element: "button.thin", role: "radio", controls: 1, width: 43.9, height: 50, touch: null, label: "Boishakh", x: 5, y: 6 }
  ]);
  expect(smallOnTouch(found, 44)).toBe(1);
});

test("a thin stroke under 3:1 in dark is found unless it lies on a fill it shows against or outlines a fill that shows, and is marked when it fades only in dark", async () => {
  const { fadingStrokes } = await runner<Findings>("review-check-findings.mjs");
  const root = [230, 218, 198, 1];
  const stroke = (key: string, element: string, colour: Colour, grounds: (Colour | null)[], fill: Colour | null = null): Stroke => ({ region: "fig-a", chapter: "barak", key, svg: 0, element, width: 0.8, stroke: colour, fill, grounds, sampled: true, x: 1, y: 2 });
  const dark: Strokes = {
    svgs: [{ backdrop: [[20, 20, 20, 1]] }],
    strokes: [
      stroke("0:1", "path.hair", [51, 51, 51, 1], [null, null, null, null, null]),
      stroke("0:2", "path.feature", [51, 51, 51, 1], [root]),
      stroke("0:3", "path.light", [255, 255, 255, 1], [null, null, null, null, null]),
      stroke("0:4", "path.crossing", [51, 51, 51, 1], [root, root, root, null, null]),
      stroke("0:5", "path.dipping", [51, 51, 51, 1], [root, root, root, root, null]),
      stroke("0:6", "circle.hole-on-wood", [58, 42, 30, 1], [root, root, root, root, root], [58, 42, 30, 1]),
      stroke("0:7", "circle.hole-on-ground", [58, 42, 30, 1], [null, null, null, null, null], [58, 42, 30, 1]),
      stroke("0:8", "rect.wood", [58, 42, 30, 1], [null, null, null, null, null], root)
    ]
  };
  const light: Strokes = { svgs: [{ backdrop: [[255, 255, 255, 1]] }], strokes: [stroke("0:1", "path.hair", [51, 51, 51, 1], [null, null, null, null, null])] };
  const found = fadingStrokes(dark, light, 3, 0.4);
  expect(found.map((finding) => finding.element)).toEqual(["path.hair", "circle.hole-on-ground", "path.crossing"]);
  expect(found[0]).toMatchObject({ region: "fig-a", stroke: "rgb(51, 51, 51)", on: "background", contrast: 1.46, light: 12.63, fadesInDark: true, elements: 1 });
  expect(found[1]).toMatchObject({ on: "background", contrast: 1.34, light: null, fadesInDark: false });
  expect(found[2]).toMatchObject({ on: "background", contrast: 1.46, light: null, fadesInDark: false });
});

test("a translucent stroke is laid over its ground before its contrast is taken, and an unsampled one is labelled assumed", async () => {
  const { fadingStrokes } = await runner<Findings>("review-check-findings.mjs");
  const dark: Strokes = { svgs: [{ backdrop: [[0, 0, 0, 1]] }], strokes: [{ region: "fig-b", chapter: "cells", key: "0:0", svg: 0, element: "use", width: 1, stroke: [255, 255, 255, 0.1], fill: null, grounds: [], sampled: false, x: 0, y: 0 }] };
  expect(fadingStrokes(dark, null, 3, 0.4)).toMatchObject([{ region: "fig-b", on: "background, assumed", contrast: 1.2, light: null, fadesInDark: false }]);
});

test("a large fill under 3:1 on the dark panel is found where it reads in light, unless a 2 px rim or a light card holds it or it is a tint in both themes", async () => {
  const { fadingFills } = await runner<FillFindings>("review-fill-findings.mjs");
  const fill = (key: string, element: string, colour: Colour, grounds: (Colour | null)[], rim: Fill["rim"] = null): Fill => ({ region: "fig-pot", chapter: "black", key, svg: 0, element, fill: colour, area: 9600, rim, material: false, grounds, sampled: true, x: 3, y: 4 });
  const open = [null, null, null, null, null];
  const card: Colour = [240, 236, 228, 1];
  const silver = { stroke: [201, 202, 193, 1], width: 2.4 };
  const kabiz: Colour = [116, 78, 57, 1];
  const shapes = (tint: Colour) => [fill("0:1", "path.pot", [4, 8, 7, 1], open), fill("0:2", "path.rimmed", [4, 8, 7, 1], open, silver), fill("0:3", "path.on-card", [4, 8, 7, 1], [card, card, card, card, null]), fill("0:4", "rect.tint", tint, open), fill("0:5", "path.stacked", kabiz, [kabiz, kabiz, null, null, null])];
  const dark: Paint = { svgs: [{ backdrop: [[20, 20, 20, 1]] }], strokes: [], fills: shapes([30, 30, 30, 1]) };
  const light: Paint = { svgs: [{ backdrop: [[255, 255, 255, 1]] }], strokes: [], fills: shapes([240, 240, 240, 1]) };
  const found = fadingFills(dark, light, 3, 0.4, 0.02);
  expect(found).toHaveLength(2);
  expect(found[0]).toEqual({ region: "fig-pot", chapter: "black", element: "path.pot", fill: "rgb(4, 8, 7)", kind: "fades", contrast: 1.09, light: 20.13, shown: "rgb(4, 8, 7)", lightShown: "rgb(4, 8, 7)", area: 9600, elements: 1, x: 3, y: 4 });
  expect(found[1]).toMatchObject({ element: "path.stacked", kind: "fades", contrast: 2.54, light: 7.26 });
});

test("a material wash that turns from light to dark between the themes is found as inverted, but not a near-black shadow, nor the same wash with no material token; an opaque material only fades", async () => {
  const { fadingFills } = await runner<FillFindings>("review-fill-findings.mjs");
  const wash = (key: string, material: boolean): Fill => ({ region: "fig-bucket", chapter: "kabiz", key, svg: 0, element: "rect.clear", fill: [116, 78, 57, 0.35], area: 2000, rim: null, material, grounds: [null], sampled: true, x: 0, y: 9 });
  const solid: Fill = { ...wash("0:3", true), element: "path.kabiz", fill: [116, 78, 57, 1] };
  const shadow: Fill = { ...wash("0:4", true), element: "path.shadow", fill: [23, 22, 20, 0.3] };
  const dark: Paint = { svgs: [{ backdrop: [[20, 20, 20, 1]] }], strokes: [], fills: [wash("0:1", true), wash("0:2", false), solid, shadow] };
  const light: Paint = { svgs: [{ backdrop: [[255, 255, 255, 1]] }], strokes: [], fills: [wash("0:1", false), wash("0:2", false), { ...solid }, { ...shadow }] };
  expect(fadingFills(dark, light, 3, 0.4, 0.02)).toMatchObject([
    { element: "rect.clear", kind: "inverts", shown: "rgb(54, 40, 33)", lightShown: "rgb(206, 193, 186)", contrast: 1.3, light: 1.75 },
    { element: "path.kabiz", kind: "fades", contrast: 2.54, light: 7.26 }
  ]);
});

test("a drawing with 250 px or more of its panel blank on both sides is found unless text beside it fills a side, and so is a picture grid's last row two thirds empty", async () => {
  const { panelBlanks } = await runner<PanelFindings>("review-panel-findings.mjs");
  const span = (left: number, right: number, top: number, bottom: number): Span => ({ left, right, top, bottom });
  const drawn = (left: number, right: number, top: number, bottom: number, element = "svg.map") => ({ element, ...span(left, right, top, bottom) });
  const panel = (drawings: (Span & { element: string })[], texts: Span[] = [], grids: Grid[] = []): Panel => ({ region: "fig-map", chapter: "land", panel: span(100, 1100, 0, 900), drawings, texts, grids });
  const map = drawn(400, 800, 50, 450);
  expect(panelBlanks([panel([map])], 250, 2 / 3)).toEqual([{ region: "fig-map", chapter: "land", kind: "narrow", element: "svg.map", drawings: 1, panelWidth: 1000, contentWidth: 400, before: 300, after: 300, top: 50, bottom: 450 }]);
  expect(panelBlanks([panel([map], [span(820, 1090, 100, 120)])], 250, 2 / 3)).toEqual([]);
  expect(panelBlanks([panel([map], [span(120, 1080, 470, 490)])], 250, 2 / 3)).toHaveLength(1);
  expect(panelBlanks([panel([drawn(349, 851, 50, 450)])], 250, 2 / 3)).toEqual([]);
  const photo = (left: number, right: number, top: number) => ({ ...span(left, right, top, top + 200), pictured: true });
  const kit = (last: (Span & { pictured: boolean })[]): Grid => ({ container: "div.kit", ...span(100, 1100, 500, 920), cells: [photo(100, 430, 500), photo(435, 765, 500), photo(770, 1100, 500), ...last] });
  const pictures = [drawn(100, 430, 500, 700, "img"), drawn(435, 765, 500, 700, "img"), drawn(770, 1100, 500, 700, "img"), drawn(100, 430, 720, 920, "img")];
  expect(panelBlanks([panel(pictures, [], [kit([photo(100, 430, 720)])])], 250, 2 / 3)).toEqual([{ region: "fig-map", chapter: "land", kind: "row", element: "div.kit", cells: 1, columns: 3, panelWidth: 1000, contentWidth: 330, top: 720, bottom: 920 }]);
  expect(panelBlanks([panel(pictures, [], [kit([photo(100, 430, 720), photo(435, 765, 720)])])], 250, 2 / 3)).toEqual([]);
});

test("an SVG label cut 2 px or more by its drawing's edge is found, with a quarter of its line's height allowed above and below", async () => {
  const { clippedLabels } = await runner<PanelFindings>("review-panel-findings.mjs");
  const viewport: Edges = { left: 16, right: 312, top: 100, bottom: 400 };
  const label = (text: string, [left, right, top, bottom]: [number, number, number, number], clip: Edges = viewport): Clip => ({ region: "fig-stones", chapter: "stones", element: "text.lab", text, box: { left, right, top, bottom }, clip, x: left, y: top });
  const labels = [label("the forest would", [250, 320, 200, 214]), label("must flow somewhere", [240, 315, 260, 274]), label("just inside", [250, 313.5, 300, 314]), label("high", [20, 60, 97, 111]), label("higher", [20, 70, 94, 108]), label("free", [300, 340, 120, 134], { left: null, right: null, top: 100, bottom: 400 })];
  expect(clippedLabels(labels, 2, 0.25)).toEqual([
    { region: "fig-stones", chapter: "stones", element: "text.lab", side: "right", past: 8, texts: 2, sample: "the forest would", x: 250, y: 200 },
    { region: "fig-stones", chapter: "stones", element: "text.lab", side: "top", past: 6, texts: 1, sample: "higher", x: 20, y: 94 }
  ]);
});

test("a fact is told twice only when it is cited in two chapters, the reading tools and the sources aside", async () => {
  const { toldTwice } = await runner<Findings>("review-check-findings.mjs");
  const said = (facts: string[], chapter: string | null, text: string, y: number, region: string | null = null): Sentence => ({ facts, chapter, region, text, y });
  const sentences = [said(["a", "b"], "barak", "A", 10, "fig-1"), said(["a"], "harvest", "A again", 500), said(["b"], "reading", "B read", 900), said(["b"], "barak", "B twice in one chapter", 40), said(["c"], "sources", "C", 990), said(["c"], "barak", "C", 50), said(["d"], null, "D", 1)];
  expect(toldTwice(sentences, ["reading", "sources"])).toEqual([
    { fact: "a", chapters: ["barak", "harvest"], places: [{ chapter: "barak", region: "fig-1", text: "A", y: 10 }, { chapter: "harvest", region: null, text: "A again", y: 500 }] }
  ]);
});

test("a finding's page position names the chapter screenshot and the y inside it, the innermost chapter first", async () => {
  const { shotAt } = await runner<Shots>("review-shots.mjs");
  const boxes = [{ id: "one", top: 0, height: 7000 }, null, { id: "sources", top: 7000, height: 3000 }, { id: "differ", top: 8000, height: 500 }];
  expect(shotAt(6500, boxes)).toEqual({ shot: "01-one-2.png", shotY: 500 });
  expect(shotAt(7100, boxes)).toEqual({ shot: "03-sources.png", shotY: 100 });
  expect(shotAt(8100, boxes)).toEqual({ shot: "04-differ.png", shotY: 100 });
  expect(shotAt(12000, boxes)).toEqual({ shot: null, shotY: null });
});

test("the checks are advisory unless strict, and a render that was not measured fails them closed", async () => {
  const { checked, CHECK_VARIANTS } = await runner<Checks>("review-checks.mjs");
  expect(CHECK_VARIANTS).toEqual(["1440-light-reduced", "360-light-reduced", "360-dark-reduced"]);
  const unmeasured = checked([], false);
  expect(unmeasured.advisory).toBe(true);
  expect(unmeasured.passed).toBe(false);
  for (const name of CHECK_NAMES) expect(unmeasured[name], name).toMatchObject({ measured: false, count: null, findings: [] });
  const quiet = { chapters: [], columns: [], panels: [], facts: [], labels: [], clips: [], targets: [], paint: { svgs: [], strokes: [], fills: [] } };
  const clean = checked(CHECK_VARIANTS.map((variant) => ({ variant, checks: quiet })), true);
  expect(clean.advisory).toBe(false);
  expect(clean.passed).toBe(true);
  const failed = checked([{ variant: "1440-light-reduced", checks: { failed: "the checks could not be measured at 1440-light-reduced: boom" } }], false);
  expect(failed.blankColumns.reason).toContain("boom");
});

test("--quick renders the page alone and --strict-checks makes the checks gates", async () => {
  const { reviewOptions } = await runner<Options>("review-options.mjs");
  const { referenceSlugs } = await runner<Pages>("review-pages.mjs");
  expect(reviewOptions(["Good-Craft", "--quick", "--strict-checks"])).toMatchObject({ quick: true, strictChecks: true, gatesOnly: false });
  expect(reviewOptions(["Good-Craft"])).toMatchObject({ quick: false, strictChecks: false });
  expect(referenceSlugs({ quick: true, slug: "Good-Craft" }, "Udayagiri-Wooden-Cutlery")).toEqual([]);
  expect(referenceSlugs({ quick: false, slug: "Good-Craft" }, "Udayagiri-Wooden-Cutlery")).toEqual(["Kutch-Ajrakh", "Udayagiri-Wooden-Cutlery"]);
});
