# Nizamabad Black Pottery: check of the lead's three fixes after review round 7

This is a narrow check of commit 17f1c5bb against the reviewed commit 91a75292. The render is run 48636697585 (page digest 6cf41b935c5daa2b, `nbp-r7b/shots/page/`), compared with round 7's screens (`nbp-r7/shots/page/`). I worked alone. Frame coordinates are in source-frame pixels.

## What I checked

- **The diff.** It is the round 7 review, the lead's note in `pictures.md`, and these page changes only, each in its chapter and in the stitched `index.html`:
  - the rule `#pic-nbp-step-6 .ph img { object-position: left center; }`;
  - step 13's alt text and `shows`;
  - the wheel's `<img>` (490w, 490×880, `-960` dropped), its credit's file list, and "; resized" dropped from its credit;
  - the bottle's `<img>` (320w, 320×440).

  Nothing else changed. No file names the deleted `-960`.
- **The two stills.** I grabbed each frame with OpenCV at its stated time and compared it with the file.
  - Each file is its stated box at native size: mean difference 1.2 (wheel) and 1.3 (bottle); a 2 px shift gives 3.1 or more.
  - I viewed a 120 px band round each box, opened up (gamma 0.5, contrast ×1.4), with the frames 0.5 s either side.
  - I measured the margins with colour masks for the trousers and shirt, and checked each by eye.
  - I read the wheel film from 31:30 to 32:00 to judge the pink floral shape.
- **The page.**
  - `img/` holds 165 files. The stitched page names all 165, and `credits.json`'s 94 pictures list exactly those 165.
  - Every `<img>`'s srcset widths match its files, and its width and height match their aspect.
- **The screens.** I diffed all screens of the three variants against round 7's: first by pixel, then aligned and blurred to remove the text anti-aliasing noise.

## The fixes

- **D1: done.**
  - **`electric-wheel-and-motor`**, 31:44.500, box [115, 370, 605, 1250], 490×880:
    - The nearest person is the navy trouser leg, 54 px off the top-left corner, at (75–77, 331–334). It is 70 px straight left at the top row.
    - The other trouser leg is 60 px off the right edge and the top-right corner. The bare foot is about 135 px right. Above the box, the trousers are 141 px away. The bottom is the green sheet.
    - The red shape at the left is a red bucket of slip. The pinkish pixels inside the box, at file (309–332, 126–145), are a colour fringe on the spinning clay. Neither is a person.
    - **The pink floral shape is a seat cushion, not clothing.** It has straight edges, square corners and a side face that shows its depth, and the green sheet shows through where it meets the thighs. At 31:38 the potter's navy thighs rest over it on his stool, and it keeps its shape as he moves. It comes within 7 px of the box's top edge, which is allowed for an object.
    - The ±0.5 s frames are hand-held and shifted, so the box in them is not the file. They show the same seated potter and nothing nearer.
  - **`oiled-bottle-set-down`**, 1:58.300, box [945, 230, 1265, 670], 320×440:
    - The pink cuff's last pixel is at x 888, y 300–320: **57 px off the left edge**. The forearm crosses that edge, which is allowed.
    - The maroon trousers are about 95 px off the bottom-left corner, at (860, 711). The dark slab and the brass plate near that corner are objects.
    - The top is the white wall. The right edge and the bottom show pots and cloth.
  - **On the page:**
    - Both files are whole: the wheel's head, its switches and its motor; the hand and the whole bottle.
    - Each is true to its alt text, caption and credit, and neither credit says "resized", rightly.
    - Fig. 22's photo has lost 25 px of the clay cone's base off its top. The cone still reads as it did in round 7.
    - The wheel's credit lists the `-500` only.
- **D4: done.** Step 13's alt text and `shows` read "a clear plastic box of crumpled paper". The `-960` file shows exactly that: a frosted plastic box with a lid, holding crumpled printed newspaper beside the black plate.
- **D5, step 6: done.**
  - At 1440 (`06-wheel.png`, y 1228–1455, x 337–563), round 7 showed a sliver of fingertip. Now the thumb, the finger and the point all read.
  - At 360, light and dark, Fig. 21 is a scroller showing steps 1 and 2, so step 6 is not in the screens. With `object-fit: cover`, a square image in a 3:4 box shows the left 218 of its 290 px at any tile width. I rendered that crop at the 360 tile's size, and the thumb, the finger and the point read there too.

## Breakage

- **Fig. 21:** at 1440 only the step 6 tile changed.
- **Fig. 22:**
  - Only the photo changed. Its height changed by 1 px, so the rest of chapter 5 moves down 1 px.
  - The caption and credit hold their lines.
- **Fig. 27:**
  - The bottle is 24 px taller at 1440 and at 360. Chapter 6 is pixel-identical above the photo and identical below it after a 24 to 25 px shift.
  - At 1440, the oil drawing beside it sits about 11 px lower, centred on the taller photo. Nothing clips.
- **Chapters 8 to 20:**
  - At 1440 they differ only by the text's sub-pixel position. Blurred, they match.
  - At 360 they differ only by anti-aliasing noise.
- **The picture credits list:** only its two changed lines changed (step 13's new words, and the wheel's dropped "; resized"), with no reflow beyond them.
- **The gates:** all six pass. The advisory "told twice" count is 5, as in round 7.

## New defects

None.

Check: PASS
