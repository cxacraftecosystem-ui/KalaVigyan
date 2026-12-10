# Konark Stone Carving: fix round 4 (before release)

Review round 4 (`review-round4.md`, render 48509842504, page e58602f0) PASSED: all 20 sections, no blocking defect, and the reviewer judged that the page beats Bamboo Root Carving. Its eleven minor defects are folded in before release, because one is a people rule the lead holds strictly. One lane fixes them; a short confirming review follows, since the page's digest changes.

Read `review-round4.md` ("The whole page": D1 to D11, each with its fix), then `fix-round1-brief.md` for the working rules (stitch, quick render, notes) and the lead's decisions in the three earlier fix briefs.

## The work, in this order

1. **D1, people.** Fig. 86's steps 3 and 4 show the named woman's lap, sari, forearms and, in step 4, her name badge. Recrop both from their originals to the hands and the work only: no badge, no sari, no lap. If no crop holds the step without them, use another held frame of that step showing hands only, or drop the step's photograph and say what it shows in words. Then search every picture on the page for any other frame of her beyond hands, and fix it the same way.
2. **D2, dark mode.** Fig. 9's sand layer and side bands, Fig. 47's iron square, Fig. 45's ground band: 3:1 or more against the panel in dark mode, or a fixed pale rim of 2 px at 3:1.
3. **D3, tracings.** Fig. 2's elephant under the lion and the horse's rider, Fig. 3's fallen man (b) on both horses: redraw as readable line drawings from their photographs.
4. **D4, layout.** The four notes columns that end early (Figs. 31, 55, 70 and the foot of the differ board): rebalance.
5. **D5, the source counted twice.** Rupani 2023 appears as 138 (by its DOI) and 164 (by Springer's link): fold them into one work in the memory's `source-works.json` (one-space indent, LF), keeping the A grade.
6. **D6, recording titles.** The recordings' titles are cut in the chapters' "Sources:" lines before their date and length, so three read alike. In the memory's `source-titles.json`, retitle each `/voices/<id>` recording so its distinguishing part comes first: "Field interview, <date>, <length> min: <topic>", still with no speaker's name.
7. **D7, D8, D10, D11.** The masthead cut-out's fringe; Fig. 45's "belt" and Fig. 65's "what leaves the block" clear of their lines; "dek" in Fig. 43's note; Fig. 25's photographs stacked full width at 360 with a readable caption.
8. **D9** (Varanasi's kin block) stays unless an open photograph of a Varanasi jali turns up; say so.

## Where you work

Worktree `C:/dev/IIT/kvb-ksc-r4`, branch `craft-lane/ksc-r4`, from `craft/Konark-Stone-Carving` at the commit that added this brief. You own every chapter file and, this round, the memory's `source-titles.json` and `source-works.json`; never `frame.html` or `stitch.mjs`. Alone: no subagents, no forks. Quick render into `C:/Users/anujk/AppData/Local/Temp/ksc-r4-lane/`. Notes in `build-fix4.md`. Done when every defect is fixed or its reason for staying is written, every hard gate passes, and every check reads 0 (the masthead's sanctioned retelling excepted).
