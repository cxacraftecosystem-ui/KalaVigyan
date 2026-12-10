# Measured checks and the quick render (tooling lane, 2026-12-06)

Branch `fix/craft-tools-gates`. The runner (`.claude/craft-memory/runner/review.mjs`) now measures, in the render of the `page` role, five defects that the reviewer used to find by eye or by pixel scan. It writes them to a new `checks` key in `gates.json`. A builder without a browser can start a quick CI render of only their page from a lane branch.

## What each check measures

Every threshold is a named constant in `runner/review-checks.mjs`. On 2026-12-10 three checks were added for what the Nizamabad and Konark reviews found the first five missing (lessons 61 to 63): `panelBlanks`, `clippedLabels` and `darkFills`; the stroke walk became `review-paint-measure.mjs`, which measures strokes and fills together. Regions are marked first (`review-region-measure.mjs`, `pageRegions`): every top-level `figure` (its `id`, or `<chapter>-figure-<n>`), each chapter's opener (the first `.kv-open` or `.spread` in each `section.kv-ch`, `<chapter>-opener`), and toolbars, tab lists and radio groups outside figures (`<chapter>-controls-<n>`).

| Check | Variant | What counts | Threshold |
|---|---|---|---|
| `blankColumns` | `1440-light-reduced` | In every grid or row flex container inside a figure or an opener (not `.spread` itself, so not the rail or the margin notes), the cells are grouped into rows (boxes that overlap vertically) and columns (boxes that overlap horizontally). Each column's ink is measured from the DOM: text lines, images, form controls, canvases and SVGs, an SVG tightened to its drawn bounds (`getBBox`), clipped by an overflowing ancestor. A column whose ink ends (or starts) 200 px or more before (after) the row's furthest ink is a one-sided blank. The section `#sources` (its list and the differ board) and `.kv-credits` are set unevenly by design and are skipped. | run ≥ 200 px, column ≥ 200 px wide |
| `smallLabels` | `360-light-reduced` | Every visible text node inside a figure. HTML text: computed font size. SVG `<text>` and `<tspan>`: font size times the scale of `getScreenCTM()`. HTML in a `foreignObject`: font size times the object's scale. The citation marks (`button.kcite`) are skipped. Rounded to 0.1 px. | under 12 px |
| `smallTargets` | `360-light-reduced` | `button`, `[role=button]`, `[role=radio]`, `[role=tab]`, `input[type=range]` and links styled as chips (not `display: inline`, with a border on all four sides or a background) inside figures and the marked controls. `button.kcite` is skipped (inline citation marks; their hit area is a pseudo-element). The element's box, rounded to 0.1 px. A pseudo-element hit area does not count. The render is a 360 px window with a mouse, as the reviewer's screenshots are, so the kit's `@media (pointer: coarse)` sizes (its chips grow from 34 to 44 px on touch) do not apply; each finding therefore also carries `touch`, the same control measured again with touch emulated (CDP `Emulation.setTouchEmulationEnabled`, which makes `pointer: coarse` match), and the check counts `smallOnTouch`, the findings still small on a phone (`touch: null` when touch could not be measured, and `touchFailed` says why). | narrower or shorter than 44 px |
| `darkStrokes` | `360-dark-reduced`, compared with `360-light-reduced` | Every `path, line, polyline, polygon, rect, circle, ellipse` with a stroke in an SVG inside a figure (not in `defs`, `marker`, `pattern`, `clipPath`, `mask`, `symbol`; gradient strokes and `<text>` halos are skipped). Rendered width: the computed `stroke-width` times the SVG scale, or as is under `vector-effect: non-scaling-stroke`. The stroke colour, with `stroke-opacity` and every opacity up to the SVG, is laid over what is under it, and its WCAG contrast taken against that. What is under it: at five points along the stroke, the topmost earlier filled shape that contains the point (`isPointInFill`), or else the figure's computed background (the first opaque `background-color` up the ancestors, with translucent layers laid over it). So a dark stroke drawn on the light root material is skipped, because it shows against that fill. A stroke that outlines its own filled shape is measured at the shape's edge against what lies outside the shape, and passes there if either the stroke or the shape's fill reaches 3:1 (a dark hole outlined in its own colour on light wood is fine; the same hole on the dark ground is not). A stroke is reported when two or more of its five points are under 3:1; `on` says whether those points lie on the background or on a fill, and `background, assumed` where the stroke could not be sampled. Each finding carries `light`, the contrast at the same points in light, and `fadesInDark` when light is 3:1 or more. | width under 2 px, contrast under 3:1 |
| `panelBlanks` (2026-12-10) | `1440-light-reduced` | Each figure's drawing panel (`.fig-body`, or the figure itself when it has none), inside its padding. Its drawings: `svg`, `img`, `canvas` and `video` at least 64 px each way (so icons and key swatches are not drawings, and a picture inside a button is), an SVG narrowed to its drawn bounds (`getBBox`), each cut to any ancestor that clips it (a crop window, a scroller). Drawings that overlap vertically form a band, widened by any text line beside it (overlapping it by more than half the line's height). A band whose content leaves 250 px or more of the panel blank on both sides is `narrow`. In every grid, or wrapping row flex, of the panel, the widest row gives the columns; when that row has two or more cells that each hold a drawing, a last row whose cells span a third of the grid's width or less is a `row` (unless a narrow band already covers it). | 250 px on both sides; a row two thirds empty |
| `clippedLabels` (2026-12-10) | `360-light-reduced` | Every visible SVG `<text>` in a figure (not in `defs`, `marker`, `pattern`, `clipPath`, `mask`, `symbol`). Its box (`getBoundingClientRect`) against the clip of each ancestor up to the figure: an `svg` whose `overflow` is not `visible` clips to its viewport (a nested `svg` to its `x`, `y`, `width` and `height`), and an HTML element clips where its `overflow` is `hidden` or `clip`. A label is cut when its box runs past a side by 2 px or more; above and below, by a quarter of its own height or more, since the box includes the font's ascent and descent. Grouped by figure, element and side (`texts`, the deepest cut in `past`). `clip-path` is not measured. | 2 px across, a quarter line down |
| `darkFills` (2026-12-10) | `360-dark-reduced`, compared with `360-light-reduced` | Every `path, rect, circle, ellipse, polygon` with a plain fill in a figure's SVG whose box is 400 square px or more, measured in the same walk as `darkStrokes` (`review-paint-measure.mjs`): the fill, with every opacity up to the SVG, laid over what lies under its outline at five points (the topmost earlier filled shape, or the panel's computed background), and its contrast taken there. The area is what the shape paints: its box times the share of a 5 by 5 grid of points inside its fill (`isPointInFill`), so an open path with no fill set is no shape. Its own stroke counts as a rim when it is 2 px or more wide and reaches 3:1 there. `fades`: two or more of the five points are under 3:1 in dark and reach 3:1 at the same point in light (a tint low in both themes, or a point on a neighbour of the same colour, is the design's); `contrast` and `light` are taken at those points. `inverts`: a fill whose colour is a `--dye-*` token's (any but `-line`), whose shown colour lies on one side of the middle luminance in light and the other in dark, 3:1 or more apart, and which is darker than what lies behind it in one theme and lighter in the other (a translucent material over the panel, or a dark-mode override). A near-black dye at part opacity (luminance under 0.02) is a shadow, which darkens in both themes, and never inverts. A material drawn in an ink, surface or ramp token cannot be told from a theme mark and is left to the reviewer. | area 400 square px; contrast 3:1; rim 2 px |
| `toldTwice` | `1440-light-reduced` | Every fact id in a `span.s[data-src]` (space-separated ids split), by the `section.kv-ch` it sits in. A fact cited in two or more chapters is told twice. The reading tools (`reading`) and the sources and differ board (`sources`, which holds `#differ`) are exempt. Facts repeated inside one chapter are not counted. | more than one chapter |

Findings of the same kind are grouped where a builder fixes them together: labels by figure, element and size (`texts`); targets by figure, element and role (`controls`, with the smallest width and height); strokes by figure, element, colour and ground (`elements`). Each finding carries `region`, `chapter`, `variant`, its page position (`x`/`y`, or `top`/`bottom` for a blank), and `shot` and `shotY`: the chapter screenshot of that variant (`NN-<chapter>.png`, `-2` for each further 6000 px) and the y inside it.

## The shape of `gates.json`

`schemaVersion` stays 1: the change only adds keys, and no consumer needs to tell the versions apart. Added:

```
"quick": false,
"checks": {
  "advisory": true,
  "passed": false,
  "blankColumns": { "measured": true, "variant": "1440-light-reduced", "runPx": 200, "widthPx": 200, "count": 3, "findings": [
    { "region": "fig-form-two", "chapter": "form", "container": "div.fg-grid", "column": 2, "columns": 2, "left": 960, "right": 1360, "edge": "end", "top": 1705, "bottom": 2166, "run": 461, "shot": "08-form.png", "shotY": 1705 } ] },
  "smallLabels": { "measured": true, "variant": "360-light-reduced", "minimumPx": 12, "count": 1, "findings": [
    { "region": "fig-mk-kit", "chapter": "making", "element": "text.lab", "svg": true, "size": 10.4, "texts": 7, "sample": "Plain", "x": 40, "y": 5400, "shot": "09-making.png", "shotY": 5400 } ] },
  "smallTargets": { "measured": true, "variant": "360-light-reduced", "minimumPx": 44, "touchFailed": null, "count": 1, "smallOnTouch": 0, "findings": [
    { "region": "fig-harvest-year", "chapter": "harvest", "element": "button", "role": "button", "controls": 12, "width": 70, "height": 34, "touch": { "width": 70, "height": 44 }, "label": "Boishakh", "x": 16, "y": 1908, "shot": "07-harvest.png", "shotY": 1908 } ] },
  "darkStrokes": { "measured": true, "variant": "360-dark-reduced", "comparedWith": "360-light-reduced", "thinnerThanPx": 2, "minimumContrast": 3, "count": 1, "fadesInDark": 1, "findings": [
    { "region": "fig-work-pieces", "chapter": "work", "element": "path.halo", "stroke": "rgb(58, 42, 30)", "on": "background", "width": 0.8, "contrast": 1.18, "light": 4.6, "elements": 4, "fadesInDark": true, "x": 30, "y": 1130, "shot": "03-work.png", "shotY": 1130 } ] },
  "toldTwice": { "measured": true, "variant": "1440-light-reduced", "exempt": ["reading", "sources"], "count": 1, "findings": [
    { "fact": "9b06e749", "chapters": ["barak", "harvest"], "places": [ { "chapter": "barak", "region": "fig-barak-clump", "text": "…", "y": 3520, "shot": "04-barak.png", "shotY": 3520 }, { "chapter": "harvest", "region": "fig-harvest-dig", "text": "…", "y": 2880, "shot": "07-harvest.png", "shotY": 2880 } ] } ] }
}
```

(The values above show the shape; they are not measured. Every finding also carries `variant`.) A check whose variant was not rendered, or whose measuring threw, reads `"measured": false, "count": null` with a `reason`; the gates are untouched. `findings` lists at most 100; `count` counts all. In quick mode the figures gate has no Ajrakh bar: `"ajrakh": null`.

`checks.passed` is true when every check was measured and found nothing. The checks are advisory: `passed` at the top is unchanged unless the runner is given `--strict-checks`, when `checks.passed` joins it (an unmeasured check then fails, closed). The runner prints the checks after the gates, three findings each.

The consumers are unchanged: the `bar` job reads only `gates`; Craft merge reads check-run conclusions and `review.md`, never `gates.json`; the `Craft page gates` job's exit code follows `passed`, which the checks do not touch.

## The quick render

`review.mjs <Slug> --quick` renders only the page role, in `1440-light-reduced`, `360-light-reduced` and `360-dark-reduced` (the variants the checks need), with screenshots unless `--gates-only`. The `Craft page` workflow takes a boolean dispatch input `quick` and passes `--quick`; the artifact names are unchanged (`craft-page-review`, and `craft-page-review-gates` with `gates.json` alone).

`workflow_dispatch` from a `craft-lane/*` branch already worked with the job conditions: the `screens` job runs on any dispatch, and `gates` and `bar` need a pull request, so they skip. Nothing needed fixing. The `quick` input exists on a lane branch only once the branch carries this change (merge `main` into it after this lands).

A lane, in Git Bash:

```
branch=craft-lane/<name>
gh workflow run "Craft page" --ref "$branch" -f slug=<Slug> -f quick=true
gh run list --workflow "Craft page" --branch "$branch" --event workflow_dispatch -L 1 --json databaseId,status,createdAt
run=<databaseId, once createdAt is after the dispatch>
gh run watch "$run" --exit-status
gh run download "$run" -n craft-page-review -D "review-$run"
node -e "const c = require('./review-$run/gates.json').checks; for (const [name, check] of Object.entries(c)) if (check && typeof check === 'object') console.log(name, check.count, JSON.stringify(check.findings.slice(0, 5)))"
```

On this machine the active `gh` account is not the one with rights to dispatch; prefix with `GH_TOKEN=$(gh auth token -u ankits1802)`.

## What CI must confirm

- **Frontend checks** (on the pull request; it runs because `frontend/e2e` changes): typecheck, lint and the unit specs, including the new `frontend/e2e/craft-review-checks-unit.spec.ts` (the pure functions: contrast, compositing, blank columns, labels, targets, strokes, told twice, shot locations, the checks' assembly and the options) and the new test in `craft-review-unit.spec.ts` (a quick render of a fixture with one of each defect: three variants only, no Ajrakh, each check finding its planted defect, `passed` unchanged, and `--strict-checks` failing it). The existing renderer tests must still pass.
- **Craft page** quick dispatch on this branch with `slug=Udayagiri-Wooden-Cutlery`: the run is short, the artifact holds `gates.json` and `page/` with three variants, every check reads `measured: true`, and the numbers are plausible against the round-3 reviewer's scans (Udayagiri: no one-sided blank of 250 px or more, its largest real blank about 286 px).
- **Craft page** on a craft pull request (the full render): the `Craft page gates` job's conclusion is unchanged by the checks, and the `bar` job still reads Ajrakh's gates.
- Worth one manual dispatch once merged: the quick render on `craft/Bamboo-Root-Carving` after it merges main, to compare the counts with review round 3 (4 half-column blanks and 3 inside figures; 0 labels under 12 px; strokes fading in dark in 8 figures; 4 facts told twice; short chips).

## First measurements (CI, this branch)

Quick render of Udayagiri Wooden Cutlery, the best live page (runs 47628572345 and 47629874889):

- The render step took 4 min 10 s for the three variants; a full render of a page takes about 25 min. The screens artifact was 154 MB; `craft-page-review-gates` alone is a few kB, so a lane that only needs the checks downloads that one.
- `blankColumns` 0. The reviewer's pixel scan of the same page counted 19 half-column stretches, but its one real blank (round 3: about 286 px, 08-grain.png y 1143–1429) runs from under one figure's controls across the gap and rule into the next figure, so no single row of a figure holds it; within that figure the two columns end about 46 px apart. No row of any figure or opener on the page has a column ending 200 px early.
- `smallLabels` 1: four 10.8 px numerals in `fig-gr-weak`'s SVG.
- `smallTargets` 24 groups: the kit's chips are 34 px tall (40 px for some buttons) with a mouse, and 44 px on touch; `smallOnTouch` 2 (the quiz numbers, 38 px wide, and the water calendar's months, 40 px wide).
- `darkStrokes` 96 groups, 56 of them fading only in dark. Two kinds stand out: dark-brown line work (`rgb(58, 42, 30)`, a material token that does not change in dark) on the dark ground, about 1.4:1 against 11.3:1 in light; and ink-token lines that turn light in dark while the wood fill under them stays light, about 1.1:1. The first run, before own-filled shapes were judged at their edge, gave 128; most of the 32 it dropped were holes outlined in their own colour on light wood.
- `toldTwice` 0.
- First Frontend checks run on the branch (47628575776): typecheck, lint, every unit spec (the new ones included), the build and the browser smoke passed. A second (47630221251) covers the touch measure and the own-fill rule.

## The three checks of 2026-12-10, measured (CI, `fix/craft-checks-fills`)

Quick renders of Bamboo Root Carving, the best live page, which passed its review (run 48497259190), with main's runner beside it for the five older checks (run 48495285001):

- The five older checks read the same on both runners: `blankColumns` 4, `smallLabels` 0, `smallTargets` 3 (2 still small on touch), `darkStrokes` 108 (66 only in dark), `toldTwice` 10. Moving the stroke walk into the paint measure changed nothing.
- `panelBlanks` 0 and `clippedLabels` 0: Bamboo's figures fill their panels, and its labels stay inside their drawings.
- `darkFills` 5, each real, from two causes. Steel drawn in `--ink-3` turns light in dark and vanishes on the light root: the spade in `fig-harvest-dig`, the chisels in `fig-mk-stuck` (1.13:1 against 3.32:1 in light), and the cream bevel on the chisel in `fig-mk-life` (1.87:1). The culm drawn as `--dye-brc-culm` at 55 per cent in `fig-ppl-life` and `fig-ppl-start` turns from rgb(180, 182, 168) in light to rgb(80, 83, 74) in dark (inverts).

The same runner on the two pages as their round-2 reviews saw them (a throwaway branch carrying Konark at `aa965b15` and Nizamabad at `da674ddf`; runs 48497264705 and 48497269818) finds what those reviews listed:

- Konark: `panelBlanks` 21 (D7: twenty drawings of 288 to 480 px in panels 988 px wide, and Fig. 88's fifth photograph alone in its row, 313 of 988 px); `clippedLabels` 3 (D10: "the forest would" in Fig. 11, "the carver's likeness" and "must flow somewhere" in Fig. 15, cut 6 and 26 px); `darkFills` 21 (D17 and D46: the muguni token at 1.59 to 2.38:1 on the dark panel in eight figures, the hammer handles at 2.32:1; and D13's pink-stone ceiling, a translucent `--dye` fill that turns from rgb(204, 199, 191) to rgb(60, 55, 56)).
- Nizamabad: `panelBlanks` 15 (D9's narrow drawings); `clippedLabels` 9 (D8's "Cutting tool: strip about 8.3 in…" cut 52 px, D14's "6th c. BCE · Keeladi…" 14 px, and seven more); `darkFills` 16 (the black pots, tools, slips and sections of D3 at 1.04:1, and kabiz at 2.37 to 2.67:1).

Three refinements came from these runs: a fill's area is what it paints (an open tick path with no `fill: none` had counted as a black shape on Bamboo); a near-black dye at part opacity is a shadow, never an inverted material (Konark's lamp-black shadows had counted as 9 inversions); and a fill fades only at the points that read in light (a point on a neighbour of the same colour had pulled a contrast to 1:1). The panel at 1440 is 988 px inside, so the template's worked example now caps its drawing at 640 px, not 480.

## Guidance for the skill (for the guides lane to fold in)

- After every build round, a builder with no browser starts the quick render on their lane branch, waits for it and reads `checks` before asking for review. Fix every finding, or say in the build notes why one is by design. The reviewer reads the same `checks` and need not rescan by eye what they already list.
- Each finding names the figure (`region`), the screenshot and the y (`shot`, `shotY`). Open that screenshot at that y before fixing.
- `blankColumns`: balance the row (move a note under the shorter column, let a drawing span both columns, or stack them) rather than padding; a column that ends 200 px early at 1440 is a defect wherever it is.
- `smallLabels`: at 360, an SVG label's rendered size is its font size times the drawing's scale. A 12 px label in a 600-unit-wide viewBox drawn 328 px wide renders at 6.6 px. Size labels for the phone (a `--k` scale, a second layout, or HTML labels beside the drawing).
- `smallTargets`: every chip, toggle, tab and slider in a figure is at least 44 × 44 px at 360; `min-height: 44px` on the control itself, not on an invisible pseudo-element, because the check reads the box. The screenshots are taken with a mouse, where the kit's chips are 34 px; on touch the kit lifts them to 44 px, and `touch` and `smallOnTouch` show that. Which of the two the reviewer holds a page to is the lead's call (round 3 of Bamboo Root Carving held it to the screenshot). Until it is decided, a control sized 44 px without a media query satisfies both.
- `darkStrokes`: thin line work (under 2 px) needs 3:1 against its figure's background in dark. Draw it with a token that lightens in dark, or thicken it. `fadesInDark: true` marks the strokes that are fine in light and vanish in dark: fix those first.
- `toldTwice`: cite each fact in one chapter; elsewhere link to the figure that tells it. The reading tools and the sources are exempt.
- The checks are advisory. A lead can make them gates for a round with `--strict-checks`.

## Limits

- The blank check reads the DOM, so it cannot see blank space drawn inside a canvas or a picture, nor inside an SVG's own drawn area except at its edges; the reviewer's pixel scan remains the fallback for those.
- Text and lines inside sandboxed iframes are not reachable and are not measured.
- Labels drawn with CSS `::before`/`::after` content and text scaled by a CSS `transform` on an ancestor are measured at their computed size.
