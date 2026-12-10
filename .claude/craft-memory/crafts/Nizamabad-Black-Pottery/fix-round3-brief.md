# Nizamabad Black Pottery: fix round 3

Review round 3 (`review-round3.md`, render 48514711559, page c065e445) passed 14 of 19 chapters; 25 of round 2's 34 defects are fixed and 9 partly fixed. It failed chapters 5, 6, 8, 9 and 11 on three blocking defects: D1 and D2 (people shown beyond their hands) and D3 (Fig. 41's black grains vanish in dark mode). Its minor defects, D4 to D19, are folded in too. One lane fixes all of them; the lead renders and calls review round 4.

Read `review-round3.md` whole, then `fix-round1-brief.md` for the working rules (stitch, quick render, notes) and the lead's decisions in it, in `fix-round2-brief.md` and in `pictures.md`.

## The people rule, stated once more, exactly

**Every person on this page is shown as hands and the work only.** Not "no face": no torso, no chest, no shirt, no lanyard, no lap, no legs, no trousers, no feet or sandals, no back. A frame that cannot be cropped to hands and work without them is replaced by another held frame of the same step that can, or by a still of the work alone, or dropped with the step said in words. This holds for every photograph and film still on the page, in every chapter, the masthead, the reading tools and the sources, whoever the person is, and for every tracing drawn from such a frame (a traced body is a person shown).

**How to check.** List every picture the stitched page uses (`img/credits.json` and the chapters' `<img>` and `data-pic` references). Open every one that shows any part of a person, at the size and crop the page shows it (the CSS crop included, at 1440 and at 360), and look. Write the list into your notes with a line per picture: what it shows, and "hands and work only" or what you changed. The review lists Figs. 21, 26, 33, 38 and 56; they are not the only ones to check. Fix each picture's credit `changes` line to say truly what the crop leaves out.

## The work, in this order

1. D1 and D2: every picture, as above.
2. D3: Fig. 41's body field and black grains keep their material colours in dark mode (a card that stays light, or fixed tokens), so the black iron grains read.
3. D4, D5, D15: material colours that change with the theme (Figs. 22, 58, 61, 59's warmth ring) and black wares held only by their rim at 360 dark (Figs. 36, 45, 46, 52, 53 and the others the review names): fixed colours on a light card or a fixed pale rim of 2 px at 3:1.
4. D7: chapter 11's side research on other crafts' bodies goes to labels inside Fig. 55 or a single linked note; the chapter keeps to Nizamabad's potters and the inlay.
5. D8 to D19: clipped and overlapped labels, the narrow panels at 1440, Fig. 50's thumb, the stills wider than the hands (D12, which is the people rule again), pictogram stations, the four piece credits without "piece by a Nizamabad potter" (D14), the near-repeat in chapter 15, source 81's class, Fig. 35's 770 °C row placed with the kin heats.
6. D6 (grades) only if time allows: where a sentence rests on Ceramics Technical or 30 Stades alone and a stronger held fact states the same, cite the stronger one instead.

## Where you work

Worktree `C:/dev/IIT/kvb-nbp-r3`, branch `craft-lane/nbp-r3`, from `craft/Nizamabad-Black-Pottery` at the commit that added this brief. You own every chapter file, the pictures and their `credits.json` entries, and the memory's `source-*.json`; never `frame.html` or `stitch.mjs`. Alone: no subagents, no forks. Quick renders into `C:/Users/anujk/AppData/Local/Temp/nbp-r3-lane/`; look at every chapter's screens at 360 dark yourself. Notes in `build-fix3.md`, with the picture-by-picture people check. Done when every blocking defect is fixed, every minor one is fixed or its reason for staying is written, every hard gate passes, and every check reads 0 (the masthead's sanctioned retelling excepted).
