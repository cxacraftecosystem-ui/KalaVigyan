# Konark Stone Carving: fix round 4, lane r4

One lane, alone, from `fix-round4-brief.md` on `craft-lane/ksc-r4`, 2026-12-10. Every chapter file and, this round, the memory's `source-titles.json` and `source-works.json` were mine; `frame.html` and `stitch.mjs` untouched. No new facts proposed. Figure numbers are the review's (page e58602f0); none moved.

## The defects

| | What I did | State |
|---|---|---|
| D1 | Every picture of the named carver now shows hands and work only. Fig. 86 step 3: 20261116_113806 cropped to the two hands steadying the relief on its block, the long chisels beside it (`workshop-draupadi-gedi-two-hands-on-relief`, 960×960): no badge, sari, lap, bangles or forearm; the caption says what shows ("grey relief steadied in two hands, the long chisels of the kit beside it", still linking Fig. 38). Step 4: 20261116_115015 cropped to the relief on its block amid its powder (`-relief-in-stone-powder`, 960×792), no person; the caption keeps "amid the white powder its carving has shed" and its link to Fig. 65, without the badge. The wooden mallet is not shown: every held frame that has it in her hand also has her lap or forearm (112931, 115019), so the step is now told by the hands and the kit. The search of every picture on the page found one more: chapter 15's opener (113239), passed in round 4 but showing her sari and lap behind the hand. No crop of 113239 holds the hand without the sari, so it is now the other held frame of that moment, 20261116_112933, cropped below the sari's edge to the hand, the chisel upright and the relief (`-chisel-upright-in-relief`, 960×708); caption kept, alt without the bangles. Each crop checked by a sari-colour mask (no teal or border pixel left). Old files and credits removed; `credits.json` and `pictures.md` say the crops. The field team's tool photographs credited to her show tools on grids only; no film still or tracing shows her. | fixed |
| D2 | Dark mode, under both selectors: Fig. 9's dense sand gets a fill of khadi 50% over the panel (about 3.5:1) under its stipple, now in panel ink, and its side bands the muguni-over-khadi mix the beam uses (about 3.9:1), both rimmed in lime; Fig. 47's "89.3% kept" square joins the beam's lift (about 3.9:1); Fig. 45's ground band takes `--earth-3` (about 3.8:1), keeping its sand hue. The first render's dark-strokes check then found two strokes on the lifted fills (the belt's rim on the ground, 2.88:1; Fig. 9's load dashes on the side bands, 2.9:1): both now lime in dark. | fixed |
| D3 | Figs. 2 and 3 retraced from the same photographs (each point read off a gridded, contrast-stretched zoom and checked by overlay). The lion piece is now four outlined shapes over its silhouette: the lion (belly line drawn where it sits on the elephant), the elephant's head and trunk (eye, brow, ear flap, four trunk rings, two harness straps and bell), its folded fore and hind legs, and the fallen man under the trunk (head, body, arm, legs, toes). The war horse (Fig. 2 and Fig. 3, left): the warrior at its chest as a figure (head, torso, belt, arm held out, two legs) and the fallen man (head, body, legs, arm and the shield at his side). The Bhubaneswar horse (Fig. 3, right): the fallen man as a figure (face with hair, eyes and smile, torso and the arm across, the round shield with its ring and boss, the sword) and the second figure's tall shield. Fig. 3's b markers moved off the fallen men's heads to their legs (wall) and beside the face (bench); the join recomputed. | fixed: on render 48526089384 the elephant (eye, ear, ringed trunk, legs), the warrior at the horse's chest and both fallen men read |
| D4 | Fig. 31: the key moved from the drawing into "Read it" (the drawing 52 units shorter). Fig. 55: "And the carvers" moved to the foot of the left column. Fig. 70: the voices in two unbreakable columns; by the cards' heights measured on the first render, the stone and machines (779 px) beside the work and the young (858 px), the table in the same order (the stone and the work first had left the left column 284 px short). Fig. 88: the reserved-blocks card moved before the markup card and the price card after it (all within their group), chosen by a search over the card heights measured on the round 4 screens: the split falls about 34 px from level. | fixed, to confirm on the render |
| D5 | Rupani 2023's four records (the page's by its DOI, Agra's three by Springer's link) are one work in `source-works.json` (one-space indent, LF); the page's record is canonical, grade A. The page now lists 167 sources: 128 of its own and 39 from kin monographs. The two probable pairs the review also named (114 with 21, 139 with 135) are outside this brief and stay. | fixed |
| D6 | The seventeen `/voices/<id>` titles in `source-titles.json` now read "Field interview, <date>, <length> min: <topic>; Odisha's stone carvers at the Shristi O Anusandhan 4th Toolkit Workshop for Stone Craft Tradition", no speaker named, so the cut short title keeps date and length. The differ board's sixteen hand-written interview locators rewritten the same way, each matched to its recording by its quotes and timestamps in `citations.json` (all sixteen checked). | fixed |
| D7 | The masthead cut-out's base fringe, the curl ghost at the crown and two specks at the ear lobes erased along the stone's true edge and feathered 0.8 px, from the round 4 file, at 960 and 500; after the first render the base edge was taken 2 px closer to clear a warm line and a speck left at its top. | fixed |
| D8 | Fig. 45's "belt" set below the third wind arrow, inside the box; Fig. 65's "what leaves the block" set in two lines left of the block, clear of the chips and slurry lines. | fixed |
| D9 | Varanasi's kin block stays drawn: Commons still holds no photograph of a Varanasi soft stone jali (searched again this round). | stays, reason written |
| D10 | "the brass of the dek" now "the brass in the sentence above the figure". | fixed |
| D11 | Fig. 25's two photographs stack at full width below 640 px, their `sizes` 100vw there, so the caption runs the column's width. | fixed |

## Sources for the lead

None new. `source-works.json` and `source-titles.json` were changed in place as the brief allows (D5, D6).

## Renders

| Run | Commit | Gates | Checks |
|---|---|---|---|
| 48526089384 | 092aeb24 | all hard gates pass; 98 figures, 844/844 cited, 167 sources, first load 1,410,315 B | blank 0, labels 0, targets 0, dark strokes 2 (the belt rim on the lifted ground, Fig. 9's load dashes on the lifted bands; fixed in 9a8587d9), told twice 11 (masthead); my panel measure (the review's rule): Figs. 31, 55 and 88 clear, Fig. 70's left column 284 px short (fixed in 9a8587d9) |
| **48528313647** | **9a8587d9** | **all hard gates pass**: 98 figures, 844/844 cited, 167 sources, no console errors, no overflow, no accessibility failures, first load 1,410,587 B (after scroll 3,381,973), page 49900f37612174c5 | **blank 0, labels 0, targets 0, dark strokes 0**, told twice 11 (all the masthead's sanctioned retelling); my panel measure: no notes gap in any figure panel (the differ board's columns end 14 px apart) |

## What remains, and why

- D9: no open photograph of a Varanasi jali.

## Tokens and minutes

About 2.5 hours of wall time; two quick renders. One Opus agent, no subagents; tokens not metered in this session.
