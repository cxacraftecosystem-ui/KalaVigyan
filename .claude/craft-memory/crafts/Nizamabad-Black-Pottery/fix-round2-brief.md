# Nizamabad Black Pottery: fix round 2

Review round 2 (`review-round2.md`, render 48483875061, page 43112435) passed 15 of 19 chapters; of round 1's 97 defects, 71 are fixed and 26 partly fixed. It failed chapters 6 (shine), 8 (the sealed fire), 11 (health) and 19 (sources) and lists 34 defects, D1 to D34, six of them high. Three lanes fix them, each owning whole chapters; the lead merges, renders and calls review round 3.

Read `review-round2.md` whole (its "Defects" section is the work list), then `fix-round1-brief.md` for the working rules (read first, where you work, stitch, quick render, notes: all still hold, with the lane names below), the lead's decisions in it and in `pictures.md` ("The lead's decisions (2026-12-10, fix round 1)"), and the skill's builder's rules. The round 2 screens are in `C:/Users/anujk/AppData/Local/Temp/nbp-r2/shots/` (`page/`, `best/` = Bamboo, `ajrakh/`).

## The lanes

| Lane | Owns | Defects | Research (at least) |
|---|---|---|---|
| **fire2** | `01-answer`, `08-fire`, `09-black`, `10-inlay`, `11-health`, their scripts | D1, D23 (Fig. 39's stills), D3 in Figs. 1, 33, 40, D4, D6, D9 (Fig. 41), D10, D19, D22, D24 | ch. 11 to 34 cited sentences about Nizamabad's or Indian potters' and metal-inlay workers' exposure, side research cut to labels; ch. 8 to 45; at least 5 new works of the page's own, A or B |
| **wheel2** | `masthead-lede.html`, `masthead-picture.html`, `02-work` to `07-nakkashi`, their scripts | D5, D3 in Fig. 29, D7 (Fig. 30), D8, D9 (Figs. 15, 19, 20, 22, 26), D12, D13, D15, D16, D21, D27 (Fig. 32's note), D28, D33 (ch. 7's opener), D34 | ch. 6 to 24; at least 3 new works, A or B |
| **tail2** | `12-land` to `19-differ`, `data-credits.html`, their scripts; the memory's `source-*.json` | D2 (counting, grades, multi-volume works as one work in `source-works.json`), D3 in Figs. 91, 92, D7 (Figs. 66, 91), D9 (Fig. 91), D11, D14, D17, D18, D20, D25, D26, D27 (ch. 15's second paragraph), D29, D30, D31, D32, D33 (ch. 15's opener) | ch. 16's works (D18); at least 3 new works, A or B |

The page must end with more works of its own than Bamboo's 116, counting each multi-volume work and each reference work once and no encyclopaedia entry: the three lanes together add at least 11. The fire and wheel lanes list each new source under "Sources for the lead" (the `source-classes.json` and `source-titles.json` shapes, each block preceded by its file name); the tail lane adds them to the memory's files when it merges the craft branch before its last render, or the lead does.

## The lead's decisions for this round

- **D1 and D23, Fig. 39's stills.** The young man in the white shirt and lanyard is shown only as hands: crop his still to the kiln and hands, or replace it with a frame of the kiln alone. The adult potter's face in the third still is cropped to hands and work too: on this page every person is shown as hands unless the Centre's record names them as an adult who agreed to be shown.
- **D3, dark mode.** Material colours (goat dung, clay, slip, kabiz, black ware, bidri's black skin, silver, tools) are fixed in both themes and never invert: set them as fixed tokens on a card that stays light, or give dark shapes a fixed pale rim of 2 px at 3:1. Look at every figure of yours at 360 dark yourself; the dark-strokes check does not measure fills.
- **Research.** Prefer A and B sources that name Nizamabad, Azamgarh, Uttar Pradesh's potters, or a named kin ware: journals, theses, government reports, museum catalogues, the GI journal, archive.org's full texts of old reports and gazetteers (the last round's best finds came from there). General science goes in as labels inside a drawing, never as side research.
- **Never ship an empty form**, and draw only what a cited fact states.

## Where you work

Worktrees `C:/dev/IIT/kvb-nbp-<lane>`, branches `craft-lane/nbp-<lane>` (`fire2`, `wheel2`, `tail2`), made from `craft/Nizamabad-Black-Pottery` at the commit that added this brief. Alone: no subagents, no forks. Before your last stitch and render, merge `deploy/craft/Nizamabad-Black-Pottery` into your branch. Notes in `build-fix2-<lane>.md`, research log in `research-fix2-<lane>.md`, keys `nbp-fix2-<lane>-NNN`. Done when every defect your lane owns is fixed or its reason for staying is written, your chapters reach their research row or name the gap, every hard gate passes, and every advisory check on your chapters reads 0 (the masthead's sanctioned retelling excepted).
