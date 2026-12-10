# Review, round 3

Render: 48488224005, page 4f215e1e.

I judged this render from the CI screens: `page/` at 1440 light, 360 light and 360 dark (reduced motion), beside `ajrakh/` and `best/` (Bamboo Root Carving). A position is given as `file @ y` in pixels of that screenshot, in the named variant. "1440" and "360" name the folder, and 1440 light is meant where no variant is named. Figure numbers are this page's own. From old Fig. 8 on they are one or two lower than round 2's, because old Fig. 8 was folded into Fig. 7 and old Fig. 13 was dropped. Cited sentences and works per chapter come from `tools/chapter-counts.mjs` on the stitched page at 4f215e1e.

I read the page source for three things the screens could not settle:
- the people rules, across visible text, figure descriptions, alt text and credits;
- the cite data behind each source number (`#kv-cites`), which is how D1 was found;
- the source records in `citations.json`.

The blank-width figures (D2) were measured on the 1440 screens. A run is counted when the panel colour (232, 234, 228) is at least 200 px wide on both sides of a drawing for 250 px or more of height, or at least 500 px wide on one side. Bamboo's 1440 screens have no such run by the same measure. Defects are numbered by severity across the page, D1 being the most severe. Each chapter lists its own. "Round 2's defects" accounts for all 20 of round 2.

## Chapters

### 00 Opening (masthead) — PASS
Compared with Ajrakh's short answer and plate (the cloth held up by its makers) and Bamboo's masthead (the carved head alone on a bench).
- D12 (minor). **The cut-out plate has a ragged edge.** The Buddha head is cut out of its background, and the mask edge steps in jaggies at the left ear and neck, `01-opening.png` @ y 900–1250, x 690–760. The same happens at the right ear @ y 950–1300, x 1120–1300. Flecks of the old ground stay under the base @ y 1550–1800, x 650–1000. At 1440 the plate is about 700 px wide, so the edge shows. **Fix:** refine the mask with a 1–2 px feathered edge, then remove the background flecks under the base and beside the ears.
- better: round 2's D8 is fixed. No body part shows. Sentence 2 keeps the carvers' four names and sends the rocks to Fig. 7 ("which rock each name is, the sources dispute"), @ y 422–560. The six sentences each send the reader to their figure. "The answer, part by part" lists all seventeen chapters, and Save, Cite this answer and Listen are in place. The text column and the plate end level. This chapter has 6 cited sentences from 12 works (Bamboo 5 and 8).

### 01 The answer — PASS
Compared with Ajrakh's Fig. 1 (the vat dip, a lens on the fibre, the equation with its atoms counted) and Bamboo's Fig. 1 (the rhizome turned into the carved head, with two lenses).
- No defect found.
- better: round 2's D14 is fixed.
  - The chapter opens on the stone policy's three grades, `02-answer.png` @ y 150–215.
  - Khadi's strike is a curl of powder over a groove, and kochila's is a shaved flake, @ y 490–800.
  - The unidentified photograph lenses are gone. In their place are drawn lenses: talc sheets, chlorite sheets, garnet and quartz, and hard grains.

  The dark-mode part of D17 is also fixed. Muguni and the iron heads are mid-grey with light rims, `02-answer.png` (360 dark) @ y 840–1000. This is the page's best single figure: a reader strikes four stones and sees the craft divide. The chapter has 7 cited sentences from 11 works (Bamboo 5 and 6).

### 02 The work — PASS
Compared with Ajrakh's cloth chapter (fact table, specimen photograph, swatch cards) and Bamboo's work chapter (ten pieces traced, two annotated photograph pairs, a 16-inch ruler).
- D3 (minor; round 2's D12, partly fixed). **The tracings in Figs. 2 and 3 are still posterised shapes, not line drawings.** In Fig. 2 the pieces are larger now, about 110 px. Even so, "a lion on an elephant" and "a horse and rider" are brown masses crossed by contour squiggles, and neither animal can be made out, `03-work.png` @ y 1180–1380. Fig. 3's horse pair joins a, the bowed head, b, the fallen man, and c, the saddle. None of the three can be seen on either tracing, so the pair's claim can only be checked in the photographs below it, @ y 2330–2520, x 900–1360. Fig. 3's elevation is the same mottled fill, @ y 2300–2800. Fig. 4's dancers are fixed (below). **Fix:** redraw each piece as Fig. 4's chowk dancer was redrawn, as an outline with its main contours only (head, limbs, the rider, the elephant's trunk and legs, the ornament bands) and no tone patches. Draw both horses of Fig. 3 that way too, so that a, b and c sit on drawn features.
- D2 (part). Fig. 4's two dancers sit in the middle of their panel, with 260 px blank on the left and 220 px on the right, @ y 4130–4690.
- D7 (part). In dark mode, Fig. 2's "figure in an arch" is a fill of 2.4:1 held by a 1 px rim, `03-work.png` (360 dark) @ y 1700–1830. See D7.
- D11 (minor; round 2's D13, partly fixed). The stair rises are now log-proportional ("each tenfold in size, one equal rise"), and the pink-stone band is hatched in pink and labelled "no sample". However, the 1-inch step holds nothing and the 8-foot step holds a plain black slab, @ `03-work.png` y 5830–6000 and `03-work-2.png` y 0–300, x 430–720. The description says so honestly. **Fix:** set a traced small piece from Fig. 2's shelves on the 1-inch step at its size class, and say "no photograph of an 8-foot piece is held" on the slab itself.
- better: Fig. 4's chowk dancer is redrawn as a clean outline, with head, raised arm, girdle and bent legs, and the chowk axes sit on it, @ y 4100–4720. Fig. 5 is now a true log stair. The chapter has 40 cited sentences from 19 works (Bamboo 26 and 8).

### 03 Khadi to muguni — PASS
Compared with Ajrakh's material cards and Bamboo's Barak chapter (the culm cut at true size, the names, a clump growing).
- No defect found.
- better: round 2's D11 is fixed. Fig. 8 is folded into Fig. 7, and the two formulas are told once, in Fig. 7's row and one note, `04-stones.png` @ y 660–730. Round 2's D10 is fixed: Fig. 10's "traders said the forest would be destroyed" now wraps inside the drawing, `04-stones-2.png` (360) @ y 5540–5600. D19 is fixed: "3 generations" is set in the bed's light ink, @ y 5550–5570. Fig. 11's sandstone figure and naali panel now hold their hue in dark mode, `04-stones-3.png` (360 dark) @ y 700–1250. Fig. 7's bridge, with its forks and their sources on the row, remains the page's best typographic figure. The chapter has 58 cited sentences from 28 works (Bamboo 56 and 20).

### 04 Inside the stone — PASS
Compared with Bamboo's Inside a grass (photographed sections, an SEM image). Ajrakh has no chapter in this role.
- No defect found. The chapter still shows no photograph or micrograph inside an Odisha stone, where Bamboo shows real sections. This is the storyboard's fallback, taken on the lead's decision because no open thin section exists, and the notes say so, `05-inside.png` @ y 1450–1560. I count it as settled, not as a defect.
- better: round 2's D5 is fixed by that fallback. The Mohs number line is gone. Fig. 12 is now six drawn sections in which one steel edge meets each stone, @ y 480–1560:
  - khadi's talc sheets at Mohs 1, with the fingernail at 2.5 and a hardened file at 6.5;
  - soapstone's talc share, from 30 to 80 per cent;
  - kochila, with "no Mohs value held" and given no place;
  - muguni's quartz at 7.0;
  - khondalite's garnet and quartz under the mason's stroke;
  - the lettering stroke.

  The figure fills its panel and carries the mechanism of the answer in the carvers' own terms. Round 2's D10 is fixed: Fig. 13's label wraps, and its note says the murti is placed, not movable, `05-inside.png` (360) @ y 5100–5140. The chapter has 31 cited sentences from 18 works (Bamboo 28 and 12).

### 05 Reading a block — PASS
Compared with Bamboo's Old enough to carve. Ajrakh has no chapter in this role.
- D2 (part). Fig. 18's four heads sit in the middle of their panel, with 318 px blank on the left and 257 px on the right, `06-block.png` @ y 2420–2940.
- better: round 2's research shortfall in this chapter (D6) is fixed. The chapter has 25 cited sentences from 19 works (target 25 and 13; Bamboo 23 and 12). The new Tapang and pilot sentences sit on Fig. 19's map, which now takes the panel's width. Fig. 16's four tests on one block and Fig. 17's slicing lab remain new.

### 06 Out of the hill — PASS
Compared with Bamboo's Out of the ground. Ajrakh has no chapter in this role.
- D2 (part). Three figures sit in the middle of their panels:
  - Fig. 20's month buttons and pit, `07-quarry.png` @ y 578–1150, 250 px blank each side;
  - Fig. 23's gates on the hill, @ y 4320–4855, 230 px each side;
  - Fig. 24's stock grid, `07-quarry-2.png` @ y 92–374, 280 px each side.
- better: Fig. 21's road and Fig. 22's six panels now fill their panels. Fig. 20's pit, filled by the district's own rain, remains new. The chapter has 38 cited sentences from 19 works (Bamboo 33 and 17).

### 07 The block and the measure — PASS
Compared with Bamboo's Reading the root. Ajrakh has no chapter in this role.
- D2 (part). Two figures sit in the middle of their panels:
  - Fig. 26's two blocks, `08-measure.png` @ y 1933–2574, 236 px blank on the left and 263 px on the right;
  - Fig. 29's clay, fibre and stone, @ y 5051–5616, 236 px each side.
- better: Figs. 27 and 28 now sit beside their notes and photographs. Every figure is drawn on the page's one traced piece. The chapter has 22 cited sentences from 11 works (Bamboo 19 and 9).

### 08 Carving — PASS
Compared with Ajrakh's stage player and Bamboo's carving chapter (eleven steps on one head, the toolkit, three edges).
- D2 (part). **Fig. 33 leaves a blank half-column.** The two heads, their legend, their buttons and the photograph all sit in the left half of the panel. The right half, about 530 px wide, stays empty for about 1,150 px, `09-making.png` @ y 5160–6000 and `09-making-2.png` @ y 0–650, x 860–1360. Two other figures sit in the middle of their panels: Fig. 32's balance @ `09-making.png` y 3890–4520 (255 and 261 px blank), and Fig. 37's photograph, `09-making-3.png` @ y 100–905 (217 and 359 px).
- D5 (part). Fig. 31's text description still credits one carver's list with "the carver's polishing, his third". It is in the figure's screen-reader text, Fig. 31 @ `09-making.png` y 2680–3560. See D5.
- better: round 2's D9 is fixed in this chapter. The Baleswar and Balasore credits now read "An Odisha stone carver at the Centre's workshop", @ y 1945–1985. The team leader is "A carver who leads a team", @ y 2290. Fig. 36's kit is "named their repair materials", `09-making-2.png` @ y 5340–5440. Fig. 30's seven drawn states, Fig. 32's balance, Fig. 33's days painted on the head and Fig. 36's three repairs still beat Ajrakh's stage player. The chapter has 66 cited sentences from 19 works (Bamboo 65 and 14).

### 09 Steel against stone — PASS
Compared with Bamboo's toolkit and three edges. Ajrakh has no chapter in this role.
- D2 (part). Five of the chapter's six figures are narrow drawings in the middle of wide panels:
  - Fig. 39's three edges, `10-tools.png` @ y 2968–3331, 310 and 297 px blank;
  - Fig. 40's two strikers, @ y 4164–4662, 290 and 296 px;
  - Fig. 41's chisel and lenses, @ y 5322–5744, 262 and 268 px;
  - Fig. 42's ghasa, `10-tools-2.png` @ y 504–886, 262 px each side;
  - Fig. 43's diamond chisels, @ y 1491–1973, 262 and 268 px.

  At 1440 the chapter reads as small drawings in big grey boxes, where Bamboo's tool figures fill their panels.
- better: Fig. 38's last row is now centred, `10-tools.png` @ y 900–1760. The two kits at one true scale remain new. The chapter has 35 cited sentences from 19 works (target 34 and 18).

### 10 Konark's stone and the sea — PASS
Compared with Ajrakh's chemistry chapter and Bamboo's Keeping a grass.
- D7 (part). **Dark mode.** Fig. 45's sea fills at 1.05:1 against the panel, so the sea, the figure's source of salt, disappears, `11-weathering.png` (360 dark) @ y 3720–3790, x 25–90. Fig. 47's beam, its brick-like pieces and the "Konark iron: 89.3% kept" square fill at 2.4:1 and are held by 1 px light rims, `11-weathering-2.png` (360 dark) @ y 2690–2960. See D7.
- D13 (minor). **Fig. 44 draws the lost 2.4 mm as a red bar on a 0–10 mm ruler.** That is the number-line strip the storyboard rules out, `11-weathering.png` @ y 1300–1355, x 390–760. **Fix:** draw the 2.4 mm as the layer peeled off the surface of the "weathered" grain field above it, at the same scale, with the ruler as its scale bar only.
- D2 (part). Fig. 45 sits in the middle of its panel, @ y 2452–3012, 230 px each side. Fig. 47 does too, @ y 5330–5958, 234 and 262 px.
- better: Fig. 48's glue dials now sit beside their notes. Fig. 49's new 2014 and 1920s policy sentences, cited to The Hindu and the New Indian Express, make the replica-and-original figure the chapter's best. The chapter has 63 cited sentences from 20 works (Bamboo 33 and 19).

### 11 Odisha's stone country — PASS
Compared with Ajrakh's Why Kachchh and Bamboo's Barak's Tripura.
- D5 (part). Fig. 50's notes credit a carver with "are marked where he places them", `12-land.png` @ y 3220–3245, x 340–840. See D5.
- better: round 2's D2 complaint is fixed in this chapter. Each of the six maps now takes the panel's width (`12-land.png`, `12-land-2.png`, `12-land-3.png`), and the measure finds no blank run here. Fig. 55's reserved stone, drawn as a flow, still ties policy to the bench. The chapter has 65 cited sentences from 33 works (Bamboo 61 and 27).

### 12 History — PASS
Compared with Ajrakh's timeline map and Bamboo's history.
- D10 (minor). **A label is clipped at 1440.** Fig. 58's column head reads "ıpil of B. Mohapatra": the "pu" of "pupil" is cut off at the drawing's left edge, `13-history.png` @ y 4435–4450, x 585–600. At 360 it reads whole, `13-history-2.png` (360) @ y 950–965. **Fix:** widen the 1440 drawing's left margin, or anchor the head inside the viewBox.
- D6 (minor). **Sudarshan Sahoo's birth year.** It appears as "1939 born" on Fig. 58's column, @ y 4530–4545, and as "Sudarshan Sahoo, born in 1939" in its note, @ y 5050–5070. The lead's rule names what a public master may be named with: works, posts, the institutions that trained or employed him, and honours. A birth year is none of these. **Fix:** cut both, and start his column at his first dated work (Dhauli, 1971).
- D2 (part). Four figures sit in the middle of their panels:
  - Fig. 56's courses, @ y 677–1495, 300 and 377 px blank;
  - Fig. 57, @ y 3496–3957, 241 and 230 px;
  - Fig. 58, @ y 4429–5016, 250 px each side;
  - Fig. 59, `13-history-2.png` @ y 135–642, 270 and 246 px.
- better: round 2's D4 is fixed. Pravakara Maharana keeps only his teachers, his awards and the state training centre (1975), @ y 5515–5700. Raghunath Mohapatra's column is headed "first post: state training centre", @ y 4420–4470. The acres and the grandfather are gone. D15 is fixed: Fig. 59 is one stone ruler of five years, each course a carved notch, `13-history-2.png` @ y 135–640. Fig. 56's solid and hatched courses remain new. The chapter has 61 cited sentences from 34 works (Bamboo 47 and 20).

### 13 Market and law — PASS
Compared with Ajrakh's market and Bamboo's market and law.
- D2 (part). Every figure in the chapter sits in the middle of its panel:
  - Fig. 60's tablet, `14-market.png` @ y 737–1214, 322 px blank each side;
  - Fig. 61, @ y 2147–2549, 230 px;
  - Fig. 62's murti of days, @ y 3210–3726, 300 and 314 px;
  - Fig. 63's roads, @ y 4569–5082, 275 px;
  - Fig. 64's rooms, `14-market-2.png` @ y 202–808, 280 px.
- better: round 2's D20 is fixed. Fig. 61 has no vehicle; the block and the murti stand at a drawn checkpoint, `14-market.png` @ y 2147–2549. D9 is fixed here: "said their carvings are for every home", `14-market-2.png` @ y 975–995. The chapter has 50 cited sentences from 25 works (Bamboo 49 and 20).

### 14 Dust and the body — PASS
Compared with Ajrakh's people chapter (where its health lives) and Bamboo's body figure.
- D8 (part). The chapter has 16 works against the target of 18. No Odisha carver study was found, and the lane says so.
- D2 (part). Every figure sits in the middle of its panel:
  - Fig. 65, `15-dust.png` @ y 1385–1978, 262 and 259 px blank;
  - Fig. 66, @ y 2777–3368, 312 and 253 px;
  - Fig. 67, @ y 4992–5436, 258 and 268 px;
  - Fig. 68, `15-dust-2.png` @ y 508–974, 243 and 240 px;
  - Fig. 69, @ y 1830–2385, 249 and 210 px.
- better: round 2's D18 is fixed: Fig. 65's ground labels stand apart at 360, `15-dust.png` (360) @ y 1640–1680. The new Rajasthan screening and Sirohi death counts sit in Fig. 66's notes. Fig. 66's powers of ten and Fig. 68's mask against the clock remain new. The chapter has 48 cited sentences from 16 works.

### 15 The carvers — PASS
Compared with Ajrakh's people chapter (a dot chart and the Khatris' words) and Bamboo's carvers (a road to the bench, in their words).
- D4 (minor). **The opener shows more of the named woman than its credit says.** The credit reads "cropped to the hands, the mallet and the relief, leaving out the face". The photograph shows her from the chest down, with sari, blouse, both arms, lap and folded legs, `16-people.png` @ y 190–410, x 1110–1250, and `16-people.png` (360) @ y 440–650. The face is out, but the lead's decision was hands only. **Fix:** crop to the hands, the mallet head and the relief, or make the credit say what the crop shows.
- D2 (part). Three figures sit in the middle of their panels:
  - Fig. 71's lane, @ y 2160–2502, 235 px blank each side;
  - Fig. 72's log ruler, @ y 3354–3989, 311 and 397 px;
  - Fig. 73's roads, @ y 5051–5518, 262 px.
- better: round 2's D1 is fixed. The note is now "A master the state hired". It gives the New Indian Express's account of his hiring, with no family, no childhood, no street selling and no age, @ y 2855–2930. Fig. 72's 500 workmen are the paper's report ("trained by one master, The New Indian Express, 2013"), @ y 3600–3620. Fig. 70's six voices, each in the script it was spoken in beside its English, remain new. The chapter has 50 cited sentences, 6 of them translated, from 20 works (Bamboo 50 and 18).

### 16 What if — PASS
Compared with Ajrakh's lab (three toggles) and Bamboo's One head, seven changes.
- D2 (part). **Fig. 74's notes column ends early and leaves a blank column.** The notes stop at "…listed below the lab." @ y 770, while the murti card runs to y 1270. That leaves about 510 px × 500 px empty beside it, `17-what-if.png` @ y 770–1270, x 850–1360. **Fix:** set the eight changes' consequences, or the lab's list of homes, in that column, or stack the notes under the card as in the other labs.
- better: the seven cards stand on one traced murti, and in dark mode the muguni murti sits on a light card, `17-what-if.png` (360 dark) @ y 600–860. "What nobody has measured" remains new.

### 17 Kin — PASS
Compared with Ajrakh's kin cards and concept atlas and Bamboo's roots carved elsewhere.
- D9 (minor; round 2's D16, partly fixed). Mahabalipuram is now a seated Lakshmi traced from its page's photograph. Mysuru is still a cube split raw and finished, and Varanasi is still a cube printed with nine rings, `18-kin.png` @ y 550–680, x 585–720 and 985–1120, and `18-kin.png` (360) @ y 940–1285. The notes say Varanasi's page holds no jali photograph. **Fix:** trace a jali and a single Mysuru piece from an open museum record (the V&A and the Met hold carved stone jalis; Commons holds Mysuru steatite work). Or draw each block as the cut its sources name, with the cut drawn, not printed as icons.
- better: round 2's D3 is fixed. The Hans India and Star of Mysore are credited, and the "Fathers and teachers" thread is now "Proportion, taught", built on the Mamallapuram college, `18-kin.png` @ y 985–1250 and `18-kin-2.png` (360) @ y 0–1340. In dark mode, the Mysuru half now has a 2 px light rim. Fig. 83's thirteen questions threaded to five pages remain the right use of kin. The chapter has 44 cited sentences from 32 works (Bamboo 34 and 31).

### 18 Reading tools — PASS
Compared with Ajrakh's Hindi and Urdu and Bamboo's Bengali.
- No defect found.
- better: Fig. 86's five photographs are now one plus four, with no lone photograph, `19-reading-2.png` @ y 0–1180. The Odia is labelled unchecked by a reader of Odia. Fig. 85's 34 words are each glossed in their source's phrase. The chapter has 92 cited sentences, 28 of them translated, from 27 works (Bamboo 79, 28 and 25).

### 19 Sources and where they differ — FAIL
Compared with Ajrakh's "Experts differ" and Bamboo's 37 disputes.
- D1 (blocking). **Fifteen workshop recordings are numbered as four sources, so 92 sentences open a recording that is not the one they quote.**

  The page cites 15 separate Field Repository recordings, each with its own address. Their records share four titles, one per date ("Field interview, Shristi O Anusandhan 4th Toolkit Workshop…, 17 November 2026" and so on), and the stitch folds records by title. So they appear as sources 7, 9, 67 and 79, `20-sources-4.png` @ y 3380–3420 (7) and 3640–3680 (9). Each number links to one recording only (`#kv-cites`, `s.g7` and the rest):

  | No. | Date | Recordings folded | The number's link opens | Citations of the other recordings |
  |---|---|---|---|---|
  | 7 | 17 Nov. | 5: two of Draupadi Gedi's, two of Jambeswar Behera's, one of Ashok Kumar Mohapatra's | Draupadi Gedi's `200aea7a` | 138 |
  | 9 | 16 Nov. | 2 | Ashok Kumar Mohapatra's `97c531be` | 5 |
  | 67 | 14 Nov. | 2 | Draupadi Gedi's `203575ab` | 12 |
  | 79 | 13 Nov. | 6 | Jambeswar Behera's `9319431d` | 23 |

  Of the 166 sentences that cite the interviews, 92 hold a quote whose "Open the source" opens a different recording. There, the quote's timestamp points into the wrong speaker's tape. For example, "A third said that when there is no order, pieces are made in soft stone and kept at home…", `14-market.png` @ y 5215–5260, quotes Jambeswar Behera's 17 November recording at 10:08–10:23. Its number, 7, opens Draupadi Gedi's.

  This breaks the page's promise that every numeral opens its source. It also undoes the lead's D9 decision from the other side. Number 7's link is the recording filed under the one woman the page names (its record's author). The page credits its 84 sentences to "an Odisha stone carver", and they include about 100 citations of two named men's words. The folding also undercounts the page's own works (D8).

  **Fix (the lead's files, not a lane's):** give each recording its own title in `source-titles.json`, without the speaker's name, for example "Field interview, …, 17 November 2026, recording 2 of 5". Alternatively, fold FIELD_TESTIMONY records by URL, not title, in `stitch.mjs`. Then re-stitch so that each quote opens its own recording.
- D8 (minor; round 2's D6, partly fixed). The masthead counts 117 works of the page's own, `01-opening.png` @ y 255–270, against Bamboo's 116. That count is off in both directions. Numbered as the separate works they are, the 15 recordings make it 128 (D1). Two pairs may be one work each:
  - Village Square's "Temple carvers unite against scourge of silicosis" (125) and The Wire Science's "On May Day, India's Temple Builders Demand…" (129) share authors, year and the same Pindwara figures, and are probably one article republished;
  - UNESCO's listing (19) and its documents tab (108).

  Folding those two pairs would bring 128 down to 126. **Fix:** after D1, merge 125 and 129 if The Wire's piece credits Village Square, and fold 108 into 19.
- better: round 2's D2 is fixed. The Dhakotha quote ends before the speaker's name and village, `20-sources-2.png` @ y 3390–3530, and the Pathuria Sahi reading credits "a carver at the Centre's field meeting". The 44 disputes stand in four groups against Bamboo's 37, each in its sources' words with locators and a link to the figure that draws it. The board has 44 cited sentences from 48 works (Bamboo 42 and 44).

## Round 2's defects

14 are fixed, 6 partly fixed and none still open. The six partly fixed carry on as this round's numbers.

| Round 2 | Now | Seen in (1440 unless named) | Carried as |
|---|---|---|---|
| D1 ch. 15 master's family, childhood, earnings, quote | fixed | `16-people.png` @ y 2855–2930 ("A master the state hired"); @ y 3600–3620 (Fig. 72 credits the paper) | — |
| D2 differ board's named Dhakotha maker and village | fixed | `20-sources-2.png` @ y 3390–3530; no "Khillar" anywhere in the page source | — |
| D3 kin makers' words, fathers and childhoods | fixed | `18-kin.png` @ y 985–1250; "Proportion, taught" `18-kin-2.png` (360) @ y 0–1340 | — |
| D4 ch. 12 Pravakara's words and descent, 100 acres, grandfather head | fixed | `13-history.png` @ y 4420–4470 (head), 5515–5700 (Pravakara note) | birth year is new D6 |
| D5 ch. 4 no inside view, Agra's number line | fixed by the lead's sanctioned fallback | `05-inside.png` @ y 480–1560 (Fig. 12, six sections, kochila given no place) | — |
| D6 research: own works, ch. 5, ch. 14 | partly | ch. 5 25/19 met; ch. 14 16 works against 18; masthead 117 against 116 `01-opening.png` @ y 255–270 | D8 |
| D7 blank width inside panels | partly | maps and Figs. 3, 5, 6, 9, 10, 12–15, 17, 19, 21, 22, 27, 28, 31, 34, 35, 38 (row), 48, 86 fixed; thirty-three others still sit in the middle of their panels, and Figs. 33 and 74 now leave one-sided blank columns | D2 |
| D8 a foot in the plate; masthead settled disputed names | fixed | `01-opening.png` @ y 35–1880 (cut out, no body); @ y 422–560 (sentence 2) | edge in D12 |
| D9 gender and place pointing at the one woman | fixed | `09-making.png` @ y 1945–1985, 2290; `09-making-2.png` @ y 5340–5440; `14-market-2.png` @ y 975–995 | two male pronouns in D5 |
| D10 labels clipped at 360 (Figs. 10, 13 now) | fixed | `04-stones-2.png` (360) @ y 5540–5600; `05-inside.png` (360) @ y 5100–5140 | — |
| D11 formula told four times, Fig. 8 no structure | fixed | `04-stones.png` @ y 660–730 (told once in Fig. 7, plus one note) | — |
| D12 posterised tracings, Figs. 2, 3, 4 | partly | Fig. 4 fixed `03-work.png` @ y 4100–4720; Figs. 2, 3 still masses @ y 1180–1380, 2300–2800 | D3 |
| D13 Fig. 5 half fixed | partly | log rises and pink hatch fixed; 1-inch step bare, 8-foot a plain slab `03-work.png` @ y 5830–6000, `03-work-2.png` @ y 0–300 | D11 |
| D14 Fig. 1 lenses, faint strikes, sandstone opener | fixed | `02-answer.png` @ y 150–215, 490–800 | — |
| D15 Fig. 61 (now 59) bars | fixed | `13-history-2.png` @ y 135–640 (one stone ruler, notches) | — |
| D16 Fig. 84 (now 82) half iconic | partly | Mahabalipuram traced; Mysuru and Varanasi still cubes `18-kin.png` @ y 550–680 | D9 |
| D17 dark fills held by hairlines | partly | Fig. 1 `02-answer.png` (360 dark) @ y 840–1000 and Fig. 11 `04-stones-3.png` (360 dark) @ y 700–1250 fixed; Fig. 82's Mysuru half has a 2 px rim; Figs. 2, 45, 47 not | D7 |
| D18 Fig. 65 labels collide at 360 | fixed | `15-dust.png` (360) @ y 1640–1680 | — |
| D19 "3 generations" low contrast | fixed | `04-stones-2.png` (360) @ y 5550–5570 | — |
| D20 Fig. 61's generic trucks | fixed | `14-market.png` @ y 2147–2549 (no vehicle) | — |

## The whole page

**Ranked defects, most severe first.**
- D1 (blocking, ch. 19). Fifteen interview recordings are folded into four source numbers, so 92 of 166 interview-cited sentences open a recording that is not the one they quote. Words of two named men open the recording filed under the one named woman.
- D2 (minor, page-wide). Thirty-three figures sit in the middle of their panels at 1440, and Figs. 33 and 74 leave a one-sided blank column.
- D3 (minor, ch. 2). Figs. 2 and 3's tracings are still posterised masses; the animals and the a/b/c features cannot be read.
- D4 (minor, ch. 15). The opener shows the named woman's torso, sari and lap; the credit says it is cropped to the hands.
- D5 (minor, chs. 8, 11). Two male pronouns remain in credits of carvers' accounts: "where he places them" and "his third".
- D6 (minor, ch. 12). Sudarshan Sahoo's birth year, outside the classes a public master may be named with.
- D7 (minor, chs. 2, 10). Dark mode: Fig. 45's sea vanishes at 1.05:1, and Figs. 47 and 2 have fills at 2.4:1 held by 1 px rims.
- D8 (minor, ch. 19, ch. 14). Own works are counted 117 against 116, a count off in both directions; ch. 14 has 16 works against 18.
- D9 (minor, ch. 17). The Mysuru and Varanasi kin blocks are still iconic cubes.
- D10 (minor, ch. 12). Fig. 58's "pupil" is clipped at 1440.
- D11 (minor, ch. 2). Fig. 5's 1-inch step is bare and its 8-foot step is a plain slab.
- D12 (minor, opening). The cut-out plate's mask edge is ragged.
- D13 (minor, ch. 10). Fig. 44's loss is drawn as a bar on a ruler.

**D2, blank width inside the panels.** The measured check reads 0 because it looks at the page column, not inside a figure's panel. Measured on the 1440 screens, these figures leave at least 210 px of panel blank on both sides of the drawing, or 500 px on one side. Positions are given under each chapter.

| Chapter | Figures |
|---|---|
| 2 | 4 |
| 5 | 18 |
| 6 | 20, 23, 24 |
| 7 | 26, 29 |
| 8 | 32, 37, and 33 one-sided |
| 9 | 39, 40, 41, 42, 43 |
| 10 | 45, 47 |
| 12 | 56, 57, 58, 59 |
| 13 | 60, 61, 62, 63, 64 |
| 14 | 65, 66, 67, 68, 69 |
| 15 | 71, 72, 73 |
| 16 | 74 one-sided |

Bamboo's 1440 screens have none by the same measure. Round 2's list missed the figures of chapters 9, 12, 13 and 14, which were already this way. **Fix:** for the narrow drawings, use the `.fig-dn.dn-side` layout the lane gave Figs. 5, 6, 9, 10 and others: the drawing beside its first notes column, the rest of the notes under both. Where the notes are too short for that (Figs. 33 and 74), put the notes under the drawing.

**D7, dark fills held only by a hairline.** The measured check reads 0 because it tests strokes:
- Fig. 45's sea is (10, 20, 29) on a (10, 13, 21) panel, 1.05:1, `11-weathering.png` (360 dark) @ y 3720–3790.
- Fig. 47's beam, bricks and iron square are (79, 79, 81), 2.4:1, each held by a 1 px light rim, `11-weathering-2.png` (360 dark) @ y 2690–2960.
- Fig. 2's figure in an arch is the same fill with a 1 px rim, `03-work.png` (360 dark) @ y 1700–1830.

**Fix:** give the sea the map tint the land maps use in dark mode, and raise the iron and black-stone dark token to about (100, 100, 104), which gives 3:1. Alternatively, give those shapes the 2 px rim Fig. 82's Mysuru half now has.

**The opening.** The masthead is now as strong as Bamboo's. The carved head stands alone, as Bamboo's does, and the six sentences summarise the craft in the page's own words with a figure for each. Chapter 1 answers the question with a gesture the reader makes. The plate's ragged mask (D12) is the one thing a reader notices that Ajrakh and Bamboo do not have.

**The flow.** The order follows a block from the hill to the murti and on to the people who carve it, and it reads well. Chapter 4 no longer dips: Fig. 12's six edge sections carry the mechanism of Fig. 1. Chapters 9, 12, 13 and 14 look sparser than the rest at 1440 (D2), though their content is strong. The people chapters now keep the lead's rules.

**Ideas no earlier page had.** Yes, several:
- Fig. 1's four struck blocks;
- Fig. 7's names forked against the rocks;
- Fig. 10's lost stones as strata a family walked down;
- Fig. 20's quarry pit driven by the district's rain;
- Fig. 32's kilo on a balance;
- Fig. 33's days painted on the head;
- Fig. 38's two kits at one true scale;
- Fig. 61's stone seized raw and waved through carved;
- Fig. 66's powers of ten down to respirable dust;
- Fig. 68's mask against the clock;
- Fig. 70's voices in the script they were spoken in;
- Fig. 72's fourteen counts kept apart on one log rule;
- the first page in Odia.

This round adds Fig. 12: one steel edge meeting six stones, with each mineral's Mohs value where the edge meets it. It replaces Agra's ranked scale with what hardness does at the carver's tool.

**Does it beat Ajrakh and Bamboo Root Carving?** It beats Ajrakh on every measure: 845 cited sentences against 348, 157 sources against 68, and more and better figures in every section.

Against Bamboo it is ahead on research: 845 cited sentences against 669, and 157 sources against 133. It is also ahead on figures (88 numbered against 70) and on new ideas, and it now keeps its people rules. It does not yet beat Bamboo, for three reasons:
- **Citations.** Bamboo's interview citations each open their own transcript. Here 92 sentences open another maker's recording (D1).
- **Layout at 1440.** Bamboo's figures fill their panels; 35 of this page's do not (D2).
- **Tracings.** Bamboo's tracings read, while two of this page's do not (D3).

D1 is a one-file fix for the lead. Once it and D2 are done, the remaining gaps are small.

**The page's works of its own against Bamboo's 116.** By the masthead, 117. Counted correctly it is about 128, which comes to 126 if the Village Square and The Wire pair and the two UNESCO pages are each one work (D1, D8).

**The gates.** Every hard gate in `gates.json` is green:
- 98 figures against Ajrakh's 56;
- 845 of 845 sentences cited, none unresolved;
- 157 sources;
- no console errors;
- no sideways overflow;
- no accessibility violations at 360 and 1440, light and dark;
- a first load of 1,436,845 bytes.

The after-scroll weight of 3,419,208 bytes is over 3 MB, which the owner accepts.

**The measured checks, confirmed by eye.**
- *Blank columns (0 measured).* There is no blank page column. The check misses the blank width inside figure panels (D2).
- *Labels under 12 px (0 measured).* Confirmed at 360. No label clipped by its own drawing was found at 360, and round 2's two are fixed. One is clipped at 1440, Fig. 58's "pupil" (D10).
- *Controls under 44 px (0 measured).* Confirmed.
- *Thin strokes in dark mode (0 measured).* Confirmed for strokes. The check misses fills (D7).
- *Facts told twice (11 measured).* All eleven pair the masthead with a home figure, and each is the masthead's own summary, not a copy:
  - sentence 2, which names the four stones and says the sources dispute the rocks, against Fig. 7's a3d4627c, 29aff0d5 and 9a95bad2. The last two are new: they are the two forks the dispute rests on.
  - sentence 3 against Fig. 1's 17301c64 and 7687427a;
  - sentence 4 against Fig. 32's 662d1930 and Fig. 67's 5183470f;
  - sentence 5 against Fig. 10's bfb7d580 and Fig. 21's 571bdc8d;
  - sentence 6 against Fig. 60's 81a14b29 and chapter 10's opener (bf67e5a1).

  Sentence 6's "certificate 69 of 10 July 2008" repeats a datum that cannot be put another way.

**What the builders cannot fix.** `state.md` names only the told-twice check, explained above. D1 lies in the lead's files (`source-titles.json` or `stitch.mjs`), not a lane's, so the lead must make it. Three things depend on pictures the record does not hold: an Odisha thin section (settled by the lead's fallback), a jali and a Mysuru piece on the kin pages (D9), and a 1-inch piece and an 8-foot sculpture (D11). The Odia reader is the owner's to arrange, and the page labels the Odia unchecked, as it should. Everything else here is within the builders' reach.

## Verdict

Verdict: FAIL
