# Fix round 2, lane fire2: notes

Lane fire2 owns chapters 1 (the answer), 8 (the sealed fire), 9 (why black), 10 (silver without silver) and 11 (metal on the shelf) and their scripts. Worktree `C:/dev/IIT/kvb-nbp-fire2`, branch `craft-lane/nbp-fire2`. Research log: `research-fix2-fire2.md`. Alone, no subagents.

## Defects

| Defect | What was done |
|---|---|
| D1 Fig. 39's first still | Replaced by a new frame of the same film (step 1, 3:06.5): a hand setting a steel bowl among the slipped pots in the open electric kiln, no person in frame. Same file name and credit key; `shows` and `changes` rewritten. |
| D23 Fig. 39's third still | Replaced by a frame of the step 3 film at 6:46.5: the kiln opened, glowing red round the black pots and a steel bowl, no person. Then every still in my chapters was checked for a person: the pit-digging still (Fig. 33, step 1) cropped to the hands, pickaxe and pit; the lid-sealing opener (chapter 8) cropped to the hands, lid and bucket (an adult's face was in it); the smoke still (Fig. 42) cropped to drop the edge of a face. Heights in the HTML and `changes` in `credits.json` updated. |
| D3 Figs. 1, 33, 40 (and 35, 38) | Each drawing now sits on a card that stays light: a scoped `.fx-light` that redefines `--ground`, `--raised`, `--sunk`, `--ink-1..3`, `--rule*`, `--dye-nbp-line` and the axis tokens to fixed light material tokens (`--dye-lime`, `--dye-cloth`, `--dye-lime-edge`, `--dye-nbp-black`) on a `--dye-lime` ground. Siai dots, the matka's inside, the black pots and the lid keep their light-theme colours in dark mode. Fig. 38 (grass to blanket) inverted the same way and is on the same card. The scope also fixes `--indigo`/`--on-indigo` so a link or pressed button inside a card keeps 4.5:1 (the first render's accessibility failure was the Fig. 33 link in Fig. 40's caption). Looked at every figure of mine at 360 dark in render 48499939967: the rest keep their materials (black vases with pale rims, photographs, charts). |
| D6 Fig. 35 | Rebuilt: the matka from Fig. 33 (its wall, lid, blanket, dung cakes in the pit, two black pots among siai) beside a 0–1000 °C scale; Nizamabad's six heats on the right with leaders (Centre, aanva review, IICD, Ceramics Technical, the gas kiln, the 1998 clays); the heats from elsewhere (Khavda's pit, Khurja's furnaces 900 °C, raised to 1,200 °C) on their own dashed tick to the left. The slider heats a bar on the scale and makes the matka's inside glow. Digitalfire's quartz note and the illitic-clay study (7a6778e6) and the kaolinite general fact (9ca5d20b) are gone; Fig. 36's dunting note no longer points to 573 °C. |
| D6 ch. 8 research | 39 → 45 cited sentences: Fig. 40 gains two fires drawn as panels (the Cottage Industries Sub-Committee's closed pitchers; Pottery Techniques in Peasant India's north-western jar sunk in dung cakes, earth and ash), with notes; Indian Art at Delhi's confined smoke of cow dung; Khurja's furnaces on Fig. 35's kin tick; IICD's next-day unloading in Fig. 34. The Centre's films carry no speech the record holds, and every firing line in the written process and the 13 interviews is already a held fact, so the six sentences came from the archive instead (named in the research log). |
| D10 Figs. 50, 53, 54 | One thumb traced by hand from the frame at 8:48.275 of step 13 (points picked on a gridded enlargement: the tip, both sides, the nail with its cuticle curve, three creases), copied as paths into all three: Fig. 50 nail forward along the band, Fig. 53 pointing at the vase, Fig. 54 tip up. |
| D4 Fig. 55 | Hands traced from the step 1 still at 17:30 (the pot on the wheel head, the right hand's index over the rim and fingers round the neck with knuckle and tip marks, the left hand's fingers in the mouth and thumb outside, the wrist ringed), beside a new matrix: seven body sites against five accounts (Nizamabad's potters in their words; Pottery Town, Bengaluru; Paschim Medinipur; Ghurni's clay-doll sculptors; Jaipur's blue pottery), circle area the share where measured. |
| D4 ch. 11 research and side notes | The cookware review (4cb3f61e) and the shop's advice (24fe8954) are cut; the kiln-design preprint (6530c398) is a label inside Fig. 56's drawing. 21 → 33 cited sentences (target 34), 14 → 20 works: the Cottage Industries Sub-Committee (Nizamabad's wares merely for show; Khurja's lead glazes replaced), Bengaluru's Pottery Town (A), Paschim Medinipur's potters (B), Bidar's bidri workers (A), three new lines from the Centre's interviews, and five held but unplaced facts about Indian potters (Ghurni, Gujarat's silicosis, Khavda's smoke). |
| D9 Fig. 41 | From 1200 px the drawing stands in a 3:2 grid with its key, equation and controls beside it, the drawing cap raised to 980 px. |
| D9 Fig. 54 | The traced thumb now sits beside the photograph it is traced from (a new crop of the 8:48 frame, hands and plate only, `workshop-film-thumb-on-inlaid-pot`). |
| D22 Fig. 41's kin notes | Black-and-Red Ware, Keeladi's Red Slipped Ware and northern black polished ware are one line each in a "Kin wares" note that links the kin chapter. |
| D24 Fig. 46 at 360 | "of no use: cannot go back" moved clear of the arrow and the cross, to the lower right. |
| D19 Fig. 48 at 360 | Below 640 px the element names take the frame's fitted label size (12 px rendered), the symbols grow, and the account dots grow to r 2.9 (about 5 px; 6 px would overlap mercury's fifteen dots in their cell). |
| Lead's request, Fig. 49 | The CAMEO sentence (`8fc060f6`, the page's last encyclopaedia entry) is cut. A replacement from the Commercial Directory ("metallic amalgams resembling silver in colour") was refused as a duplicate of `4eaf5a4e`; Fig. 48 already names each account's amalgam. Chapter 10 goes 32 → 31. |

## Research added (`chapter-counts.mjs` on the stitched page)

| Chapter | Sentences before → after | Works before → after | Target |
|---|---|---|---|
| 1 The answer | 8 → 8 | 10 → 10 | 6 / 8 |
| 8 The sealed fire | 39 → 45 | 29 → 27 | 45 |
| 9 Why black | 33 → 33 | 21 → 21 | 36 |
| 10 Silver without silver | 32 → 31 | 26 → 25 | 34 |
| 11 Metal on the shelf | 21 → 33 | 15 → 20 | 34 / 18 |

New works of the page's own (A or B), cited: the Cottage Industries Sub-Committee report (United Provinces, 1950); Babladi and others on Pottery Town, Bengaluru (2026); Arora and others on Paschim Medinipur's potters (2020); the RUHS study of Bidar's bidri workers (2024). Four, against the five asked: a fifth A or B source naming Nizamabad's, Uttar Pradesh's or Indian potters' health was not found (see the research log's searches).

## Sources for the lead

`source-classes.json`:
```json
{
 "https://archive.org/stream/dli.csl.2370/2370_djvu.txt": {"kind": "government report", "grade": "B", "group": "Government records", "reason": "Government report", "apart": false, "byline": "Cottage Industries Sub-Committee, United Provinces"},
 "https://kleijhsbr.researchcommons.org/journal/vol19/iss2/3": {"kind": "journal article", "grade": "A", "group": "Scholarship", "reason": "Peer-reviewed journal article", "apart": false, "byline": "R. P. Babladi, N. S. Nalini and M. S. Vidhya, Indian Journal of Health Sciences and Biomedical Research KLEU"},
 "https://web.archive.org/web/20260713222238/https://ir.vidyasagar.ac.in/handle/123456789/6970": {"kind": "journal article", "grade": "B", "group": "Scholarship", "reason": "University journal article", "apart": false, "byline": "D. Arora, N. De, S. K. Sau and H. Mahata, Indian Journal of Biological Sciences, Vidyasagar University"},
 "https://ruhsjhs.in/articleDetails.php?artid=TXpBdw==": {"kind": "journal article", "grade": "A", "group": "Scholarship", "reason": "Peer-reviewed journal article", "apart": false, "byline": "RUHS Journal of Health Sciences"}
}
```

`source-titles.json`:
```json
{
 "https://archive.org/stream/dli.csl.2370/2370_djvu.txt": {"title": "Report of the Cottage Industries Sub-Committee", "byline": "United Provinces, Allahabad", "year": 1950},
 "https://kleijhsbr.researchcommons.org/journal/vol19/iss2/3": {"title": "Assessing the Ergonomic and Anthropometric Challenges of the Potters Community: A Case of Pottery Town, Bengaluru", "byline": "R. P. Babladi, N. S. Nalini and M. S. Vidhya, Indian Journal of Health Sciences and Biomedical Research KLEU 19(2)", "year": 2026},
 "https://web.archive.org/web/20260713222238/https://ir.vidyasagar.ac.in/handle/123456789/6970": {"title": "An Assessment of the Physiological Health and Occupational Health Hazards among Pottery Workers", "byline": "D. Arora, N. De, S. K. Sau and H. Mahata, Indian Journal of Biological Sciences 26", "year": 2020},
 "https://ruhsjhs.in/articleDetails.php?artid=TXpBdw==": {"title": "Oral and Periodontal Manifestations in Bidri Workers from Bidar, Karnataka, India: A Cross-sectional Study", "byline": "RUHS Journal of Health Sciences 9(3)", "year": 2024}
}
```

## For other lanes

- **tail2, `source-works.json`:** the four works above are new. The Imperial Gazetteer of India, vol. 6 (1908), has one Azamgarh line not on the page ("Pottery of a rather poor style is produced at Nizamabad", `https://archive.org/stream/in.ernet.dli.2015.39060/2015.39060.The-Imperial-Gazetteer-Of-India--Vol-6_djvu.txt`), a possible work for chapter 13 or 14; not proposed.
- **tail2, chapter 19 (`19-differ.html`):** two new facts were kept as sources differ: `e61a3fda` (the north-western jar, only small articles) against `cca7886a`, `10f7a6bc`, `eae71def`; `a391580b` (IICD: out the next day) against `2e99f4ea` (the Centre: cooled by 8 pm). The temperature card could hold `7abe6f56` (Khurja's 900 and 1,200 °C) as a kin reading.

## For the lead

- `img/credits.json`: four entries' `shows` and `changes` rewritten for the recropped or replaced stills (no author line touched), and one new entry, `workshop-film-thumb-on-inlaid-pot`.

## Quick renders

- **48499939967** on 03b4e18d: figures, citations (835 of 835), console, overflow and weight (first load 1.50 MB) pass; accessibility failed on one link (Fig. 33's link in Fig. 40's caption, indigo on the light card in dark mode). Checks: blank columns 0, labels 0, targets 0, told twice 7 (the masthead's sanctioned retelling), thin dark strokes 22 (13 mine: Fig. 1's lime lip lines and hidden sealed-vase lines, two leaders over skin in Figs. 54 and 55, Fig. 55's row rules, Fig. 40's straw, Fig. 35's ticks on the heat bar, Fig. 1's divider). Seen by eye: Fig. 35's labels clipped at 360, Fig. 38 inverting in dark mode, Fig. 55's column heads crowding at 360. All fixed.
- **48502119264** on 3bdf94fb (after merging the craft branch with tail2): all six gates pass (843 of 843 cited, 144 sources, 109 figures, first load 1.50 MB). Blank columns 0, labels 0, targets 0, told twice 6 (the masthead's), thin dark strokes 10, one mine (Fig. 40's straw, a specificity slip), fixed.
- **48503481926** on 21ca49f6, the last render of this lane: all six gates pass (843 of 843 cited, 144 sources, 109 figures, accessibility clean, first load 1.50 MB). On my chapters: blank columns 0, labels 0, targets 0, thin dark strokes 0 (9 on the page, none mine), told twice 1 (`d21e6e77`, the masthead's sanctioned retelling of Fig. 47).

## What remains, and why

- **Chapter 11 at 33 of 34.** Three more proposals were refused by NOVELTY (the village pots' safety, the Paschim Medinipur potters' general health, the bidri workers' periodontitis) and two by the gate's judgement that a Centre line was too general (no common medicine). No source naming Nizamabad's or an Uttar Pradesh potter's health was found; a Moradabad brass-workers' lung study (Annals of African Medicine 2023) could not be quoted naming Moradabad in the fetched text.
- **Chapter 9 at 33 of 36 and chapter 10 at 31 of 34.** Not in this round's research row; chapter 10 lost CAMEO's sentence at the lead's request.
- **Five new works asked, four found.** The fifth would have to be another A or B study of Indian potters' or inlay workers' exposure; the Imperial Gazetteer's Azamgarh line is a candidate for tail2's chapters.
- **D19.** The dots are about 5 px, not 6, at 360: at 6 px mercury's fifteen dots would overlap in its cell.
- **Fig. 55's hands** are traced from the still by picked points; the fingers are drawn as one hand with finger lines, knuckle and tip marks, not each finger as a separate outline.
- **The Centre's films** carry no transcribed speech, so the review's "six sentences from the furnace films" came from the archive instead; every firing line in the written process and the interviews is already held.

## Tokens and minutes

About four hours of wall time in one session, alone; tokens not metered in this session. KalaVigyan: 26 proposals (16 published), about 30 source reads.
