# Nizamabad Black Pottery: fix round 4

Review round 4 (`review-round4.md`, render 48537322553, page 78288896) passed 15 of 19 chapters (5, 6 and 8 now pass) and failed 7, 9, 10 and 11 on the people rule. Its D1 (unused files in the public folder showing people) is fixed by the lead: every picture the page does not use is deleted with its credit (c2797564). One lane fixes the rest.

Read `review-round4.md` whole, `fix-round3-brief.md` (the people rule, stated exactly, and the working rules), and the lead's decisions in `pictures.md`.

## The rule, as it now applies

**Every image file in `img/`, at its full extent and in both its sizes, shows hands and the work only.** The page's CSS crop does not count: a file is published whole, and a phone layout or a reader opening the image sees all of it. So a crop is made in the file itself, from the original frame, and both the `-500` and `-960` files are cut to the same safe area. Check every image file the page uses by opening the file itself, whole, and record each in `build-fix4.md` ("file, what it shows, hands and work only / changed").

## The work, in this order

1. **D2 to D4**: Fig. 42's still (a bare foot in a sandal), chapter 7's opener (the carver's white shirt), Figs. 50 and 54 (a lap in grey trousers behind the hands): recut each file from its original to hands and work only, or replace it with another frame of the same step that can be cut so, or with the work alone. Correct each credit's `changes` line to say truly what the crop leaves out.
2. **Every other used image file**, checked whole as above.
3. **D5**: the matka in Figs. 42 and 56 at 360 dark keeps its material colour on a light card; its black pots read without relying on a rim.
4. **D7**: Figs. 19, 35, 44, 53, 54 and 76 fill their panels at 1440 (beside their notes, two to a row, or widened), within the 640 px height cap.
5. The other minor defects the review lists, where each is a small fix; name in your notes the ones you leave and why. Leave D6 (grades) and D13 (Fig. 12's pictograms) as they are.

## Where you work

Worktree `C:/dev/IIT/kvb-nbp-r4`, branch `craft-lane/nbp-r4`, from `craft/Nizamabad-Black-Pottery` at the commit that added this brief. You own the chapters, the pictures and `credits.json`; never `frame.html` or `stitch.mjs`. Alone: no subagents, no forks. Quick renders into `C:/Users/anujk/AppData/Local/Temp/nbp-r4-lane/`. Done when D2 to D5 and D7 are fixed, every used file passes the check above, every hard gate passes and every check reads 0 (the masthead's sanctioned retelling excepted).
