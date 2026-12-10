# Nizamabad Black Pottery: fix round 5 (people at the edges, every still)

Review round 6 (`review-round6.md`, render 48581627666, page 947812a3) passed 14 of 19 chapters. Chapters 5, 6, 8, 10 and 15 failed on one blocking defect, D1: eight image files still show a sliver of a person (a toe, a bare foot ghosted in smoke, a trouser knee, a sleeve, a lap, a sandal rim, a T-shirt corner) at an edge, in both sizes. Rounds 4, 5 and 6 each found slivers the round before had passed, because each still was looked at alone and unenhanced, and each cut was made right at the person's edge with no margin. This round fixes the method, not only the eight.

Read `review-round6.md` whole (its D1 gives each file's coordinates and a cut), `review-round5.md` for the lead's trims, and the people rule in `fix-round3-brief.md` and `fix-round4-brief.md`.

## The rule, with a margin

Every image file in `img/`, at its full extent and in both sizes, shows hands and the work only. **No part of a person other than hands and forearms lies within 40 px (in the source frame's pixels) of any edge of the crop, outside it.** A crop that would come nearer is moved inward. If moving it inward loses the step's hands or work, use another frame of the same step, or the work alone.

## The work, in this order

1. **D1's eight files.** Recut each from its source frame or original with the margin above: `workshop-film-clay-coated-matka-on-grass`, `-iron-sheet-over-matka` (or the frame at 2:35.0 or 2:35.4 the review names), `-finished-pieces-on-sheet`, `-pot-rubbed-in-cloth-hands`, `-loading-electric-kiln`, `-rubbing-inlay-into-vase`, `-hands-loading-matka`, `-hands-holding-turned-bottle`.
2. **Every other still and photograph, by the method that found them.** There are 54 film stills and 20 other workshop photographs.
   - Place each file back in its source frame (the films are in `C:/dev/IIT/nbp-drive/files/`; the frame times are in each credit, and the fix round 4 lane's tools and boxes are in `C:/Users/anujk/AppData/Local/Temp/nbp-r4-lane/tools/` and `plan4.json`) or in its Drive original. Find its box by template matching where no box is recorded.
   - Look at a band of 120 px around the box with contrast raised (autocontrast and a gamma that opens the shadows), and at the frames 0.5 s either side wherever smoke, blur or motion could hide a shape.
   - Measure the nearest part of a person outside each edge, and recut any crop that leaves less than 40 px.
   - Record every file in `build-fix5.md`: the file, its frame or original, its box, the nearest person outside each edge in px ("none" where there is none), and "kept" or the new box.
3. **D4: thirteen `-960` files the page never loads.** These are the `workshop-film-*-960.jpg` files whose pictures are placed with `src` and `srcset` naming only their `-500`. Delete each such `-960` file, and list only the `-500` in its credit. Then check again that every file in `img/` is referenced by the stitched page.
4. **D5: credit lines.** Each `changes` line states what the crop leaves out, once and plainly, for example "frame at 0:40 of the film's step 3; cropped to the hands and the matka, leaving out the potter; resized". Never narrate a fix ("trimmed again", "so that no toe remains"), and never name a body part beyond what the line needs.
5. Update each recut picture's `width` and `height` in its chapter's `<img>`, restitch, and quick-render. Check the four touched chapters' screens at 1440 light, 360 light and 360 dark: every trimmed picture must keep its hands and its work.

Leave D2 (Fig. 12's pictograms) and D3 (grades) as they are.

## Where you work

- Worktree `C:/dev/IIT/kvb-nbp-r5`, branch `craft-lane/nbp-r5`, from `craft/Nizamabad-Black-Pottery` at the commit that added this brief.
- You own `img/`, `img/credits.json`, the `<img>` attributes in the chapters, and `pictures.md`; never `frame.html` or `stitch.mjs`.
- Work alone: no subagents, no forks.
- Quick renders go into `C:/Users/anujk/AppData/Local/Temp/nbp-r5-lane/`.
- Done when every still and photograph is recorded in `build-fix5.md` with its margins, D1, D4 and D5 are fixed, every hard gate passes, and every check reads 0 (the masthead's sanctioned retelling excepted).
