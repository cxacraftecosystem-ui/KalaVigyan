# Konark Stone Carving: fix round 3, lane r3

One lane, alone, from `fix-round3-brief.md` on `craft-lane/ksc-r3`, 2026-12-10. Every chapter file was mine; `frame.html`, `stitch.mjs` and the memory's `source-*.json` untouched. No new facts proposed this round. Figure numbers are the review's (page 4f215e1e); none moved.

## The defects

| | What I did | State |
|---|---|---|
| D4 | Chapter 15's opener is re-cut from the Drive original (20261116_113239.jpg) to the left hand, the chisel and the grey relief on its block (`workshop-draupadi-gedi-hand-chisel-relief`, 960×674; the old `-hands-mallet-relief` files and credit removed). No torso, blouse, badge, arms, folded legs or foot; the teal cloth behind the hand is the only fabric left. The mallet hand is out: it sits a hand's height above, with the sari and torso between, so no crop holds both hands without the body. Caption "A chisel held upright in a grey stone relief by Draupadi Gedi"; the credit says "cropped to the hand, the chisel and the relief, leaving out the face and the body". | fixed |
| D5 | No gendered pronoun in any credit of a carver's account, alt text, `desc` or picture credit: Fig. 31's "his third" → "third in that list"; Fig. 50's "where he places them" and "in his words" → "that carver"; Fig. 69's title, dek and `desc` ("not his", "his left hand…", "his face"); the Lalitgiri sculptor → "their ancestors"; the gurukul "his workshop" → "the master's"; the guna tikki gloss; Fig. 86's "her badge on her lap" (caption and alt); the alt and caption text of every workshop photograph (chapters 2, 7, 8, 18) and the `shows` of nine pictures in `credits.json` (printed in the Pictures list). Left: pronouns for the named public masters (Sudarshan Sahoo, Raghunath Mohapatra) beside their honours and works, Arun Malik of the ASI, King Narasimha, Surya, the carved alasa kanya and Lakshmi, the researcher Sivonen, and the carver's own quoted words "my father, his father" (Fig. 10). | fixed |
| D6 | Sudarshan Sahoo's birth year is gone: the "1939 born" mark on Fig. 58's column, its `desc` and its table row, the note sentence (fact `b2afe9a7`, whose own quotes are the birth year and place, dropped from the figure and the page), and the birth-year line of the differ board's displayed quote. His column now starts at the Dhauli Jataka Tales, 1971; the ruler runs 1960 to 2021. | fixed |
| D2 | Every listed figure re-laid at 1440 (`.fig-dn.dn-side`: the drawing at the left column's full width, its notes beside and under it): Figs. 4, 18, 20, 23, 24, 26, 29, 32, 39 to 43, 45, 47, 56, 59 to 69, 71 to 73, and the concept atlas, Fig. 83, which my own measure also flagged. Fig. 33: the two heads and their key in a 3:2 grid beside the curls photograph (the stage wrapper had kept both in one column). Fig. 37: the two cards and the notes in the left column, the photograph in the right. Figs. 57 and 58: drawing and photograph across the panel's full width. Fig. 74: the column beside the card now lists all eight changes' consequences, the ones switched on marked, so it ends level with the card. Checked on render 48502178123 with a script of the review's measure (panel colour 200 px or more both sides for 250 px, or 500 px on one side): none left in any figure panel. | fixed |
| D3 | Figs. 2 and 3 redrawn by hand as line drawings (outline, main contours, ornament bands; no tone layers), each point read off a gridded crop of its photograph and checked by overlay: the seated figure, the figure in the flaming arch (the openwork as holes) and the story panel (workshop stills); the alasa kanya (natamandira photograph); the lion rearing over the elephant (the 1890 photograph on Commons, public domain: crest, eye, snout, teeth, collar, mane, paw, harness bands, the elephant's head, trunk, ear and legs, the fallen man); the 1890 war horse (bowed head and bridle, neck bands, saddle flap and buckle, girth, legs with the ground between them, the warrior and the fallen man); Fig. 4's hand-drawn chowk dancer copied onto Fig. 2's shelf. Fig. 2's pieces are drawn 1.75 times their old local size on a 328×220 shelf, about 130 px tall at 1440. Fig. 3: the 1822 elevation as lines (crown and finial, three stepped tiers, the two terraces of figures, corner animals, the wall's pilasters and twelve niches, the doorway and its pediment); the wall horse and Raghunath Mohapatra's Konark Horse at Bhubaneswar (head and bridle, saddle and tassels, the fallen warrior's face and shield, the second figure's shield, legs and the gap under the belly), with a, b and c moved onto the drawn head, fallen man and saddle. | fixed, to confirm on render 2 |
| D7 | Fig. 45's sea in dark mode is `--series-rain` 60% over `--map-water` (about 3.5:1 on the dark panel), its label in `--ink-1`; Fig. 47's beam, its brick pieces and the iron square, and Fig. 2's muguni piece, are `--dye-ksc-muguni` 70% over `--dye-ksc-khadi` in dark mode (about 4:1), each under both dark selectors. | fixed |
| D10 | Fig. 58's header is three short lines ("trained under / B. Mohapatra / and K. Moharana"), and at 1440 the ruler is drawn wider, so no label meets the left edge. | fixed |
| D11 | Fig. 5's 1-inch step carries a hatched no-reading block and the label "no photo"; the 8-foot granite slab is hatched with "no photo" on it; the `desc` says no photograph of either is held. The cross-hatch pattern had no stroke and was invisible; it now draws. | fixed (labelled: no photograph of either size is held) |
| D12 | The masthead head is re-cut from the Drive original (aligned to the old frame by template matching, GrabCut from the old mask, the two ear flecks erased, the edge smoothed and feathered 1 px), same frame and size, so the column stays level. | fixed |
| D13 | Fig. 44's ruler bar is gone. Below the grain panels, the weathered face is drawn in section to a millimetre scale bar: the top 2.4 mm a pale layer outlined in madder, lifting away at its end as a flake, the face before dashed, the face now solid, grains of the same key below; the legend and `desc` say so. | fixed |
| D9 | Mysuru's block is a standing Vishnu in chloritic schist from the Keshava temple's outer wall at Somanathapura, traced from Ms Sarah Welch's Commons photograph (CC BY-SA 4.0) that Mysuru's page shows, tied to fact `0e52b18e`, credited in the notes. Varanasi stays drawn as the cut its sources name: no open photograph of a Varanasi soft stone jali was found on its page, Commons, Openverse or the Met's open collection, and the note says so. | Mysuru fixed; Varanasi stays, reason written |
| D8 | Chapter 14 now counts 18 works (`chapter-counts.mjs` on this lane's stitch), with each field recording its own source after the lead's D1 fix. No new source was needed. | met |

## Checking the layout myself

The CI measure looks at page columns only, so every 1440 screen was measured with a script of the review's own rule (panel colour, 200 px or more on both sides of a drawing for 250 px of height, or 500 px on one side), then looked at chapter by chapter beside Bamboo's. Render 48502178123 found none left in any figure panel except the concept atlas (fixed in 8cdc27e3) and the differ board's tail (below). A second pass for a notes column ending 380 px or more early found none.

## Sources for the lead

None. No fact was proposed; the two photographs newly traced are credited where they are drawn: the gajasimha of about 1890 (Commons, public domain) in Fig. 2's "Traced from" note, and Ms Sarah Welch's Somanathapura relief (Commons, CC BY-SA 4.0) in the kin notes.

## For the lead

- The differ board (`19-differ.html`, `#fig-differ`) leaves about 520 × 715 px of its left column blank at its end at 1440 (`20-sources-3.png` @ y 5637 to `20-sources-4.png` @ y 353): its cards may not break, and the column balancer cannot fill the gap before a tall card. It was there in round 3 and the review passed the board; letting cards break between readings would close it at the cost of cards split across columns. Left as it is.
- Raghunath Mohapatra's National Award "at 21" (The Hindu) and "at 22" (OdishaTV) stay in Fig. 58's note and on the differ board as the sources' dispute. They give his age, which the public-master rule does not list; the lead's call.
- Fact `b2afe9a7` (Sudarshan Sahoo born in Puri in 1939, stone and wood) is no longer cited. Fact `992f50d5`'s first quote, which a reader opens from the Milton Keynes sentence, still carries the birth year: the source's words, kept by the lead's rule.

## What remains, and why

- D9: Varanasi's block stays drawn; no open photograph of a Varanasi soft stone jali was found.
- D3: the arch piece's dancer inside the ring is drawn as a few contours: the openwork tangle of figure and beast does not resolve at 130 px. The other pieces read.

## Renders

| Run | Commit | Gates | Checks |
|---|---|---|---|
| 48502178123 | d0016793 | all hard gates pass; 98 figures, 844/844 cited, 168 sources, first load 1,439,474 B | blank 0, labels 0, targets 0, dark strokes 0, told twice 11 (masthead); my panel measure: the concept atlas and the differ board's tail |
| 48506905297 | 8cdc27e3 | all hard gates pass; first load 1,409,645 B | blank 0, labels 0, targets 0, dark strokes 3 (lines on the lifted muguni fills, Fig. 5's hatched outline; fixed in 85c83f15), told twice 11 (masthead) |
| **48508389581** | **85c83f15** | **all hard gates pass**: 98 figures, 844/844 cited, 168 sources, no console errors, no overflow, no accessibility failures, first load 1,409,541 B (after scroll 3,388,233), page 08ae75498c1de0f0 | **blank 0, labels 0, targets 0, dark strokes 0**, told twice 11 (all the masthead's sanctioned retelling); my panel measure: only the differ board's tail |

## Tokens and minutes

About 2 hours of wall time; three quick renders. One Opus agent, no subagents; tokens not metered in this session.
