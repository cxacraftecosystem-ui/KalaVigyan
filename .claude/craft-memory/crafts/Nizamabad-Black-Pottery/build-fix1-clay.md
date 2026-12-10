# Nizamabad Black Pottery, fix round 1: the clay lane

Lane `craft-lane/nbp-clay`, worktree `C:/dev/IIT/kvb-nbp-clay`. Chapters 3 (`03-clay.html`), 4 (`04-kabiz.html`) and 12 (`12-land.html`), and their figure scripts. Worked alone, no subagents. The research is logged in `research-fix1-clay.md`.

## Research, by chapter (stitched counts, `chapter-counts.mjs`)

| Chapter | Cited sentences before → after | Works before → after | Target |
|---|---|---|---|
| 3, Pond clay | 44 → 56 | 22 → 24 | 56 (Bamboo's Barak) |
| 4, Kabiz | 35 → 41 | 14 → 16 | as the brief |
| 12, Azamgarh's ponds | 63 → 69 | 26 → 31 | as the brief |

Chapter 3 lost twelve general sentences that never named Nizamabad (D15: `7fcbdb5f`, `6fa4cd5d`, `47537b08`, `bee459ec`, `d03a8a34`, `f98acf63`, `8fbfe574`, `74a88adb`, `b796d455`, `6cbaf4f0`, `87082ed9`, `aad73272`) and gained 24 that do: Dobbs's pond clays and their mixing, the 1883 and 1911 accounts of the district's clay soils, Singh and Prasad's 77 cored fields, the refining in the Centre's transcript and in Dobbs, Tiwari's ponds built over and the government's inaction, and the Assi river study's Himalayan mica and clay-topped plain.

**New works of the page's own (six):** Singh and Prasad 2020 (A), Nainwal et al. 2016 (A), Singh et al. 2024 on the Assi river (A), Singh and Mishra 2026 on the Ghaghara at Azamgarh (A), Ram, Gautam and Lata 2010 on Sathiaon's water chestnut ponds (A), and Watt's *Dictionary* vol. V, 1891 (C at its archive.org text). Five at A, short of the brief's eight at A or B: the named gap is in `research-fix1-clay.md` (fetcher 403s on the JEAI fish-farming study, both Azamgarh brick-kiln studies, the Tamsa archaeology and water-quality papers; scanned District Survey Report; CGCRI's 1998 tables behind a login).

**G01 to G07.** G01 stays a gap (the 1998 tables). G03 has its nearest open answer (the Assi study). G05 is answered for the soda (the Centre's resins; Singh 2020's sodium carbonate). G06 and G07 are answered only as far as tanning and black dyeing elsewhere in India (Watt 1891) and kin slips of catechu and soda (Saraswati 1966); no source measures the bark's tannin or says what the leaves add.

## Defects

| Defect | Status | What was done |
|---|---|---|
| D15 | fixed | 56 cited sentences, 24 works; the general ceramic survey cut (list above). |
| D16 | fixed | `fig-three-ponds`: a section of pond, field and the Tons with nine numbered marks and their notes (Dobbs, 1911, 1883, the 1998 abstract, the conference paper), the swatch key; the 1998 tables named as not open. The measured clay is the new `fig-seventy-seven-soils` (77 cores by texture, Singh and Prasad 2020). |
| D17 | fixed | `fig-pond-lives`: four panels at rest, no toggle (buffaloes and cows bathing; pebbles and polythene; a fish farm's net and poles; houses on the pond), headings above the cards so no house roof meets them. |
| D31 | fixed | `fig-lump-to-pinda`: seven drawn stations, each from the words beside it; water drawn only where a source gives it. No film of the refining exists (the film's step 1 shows wheel work), stated in the key. |
| D32 | fixed | `fig-water-ladder`: matiara, karail and kabsa wet and dried, shrinking in the gazetteers' order; the traced vase dark when wet, pale when dry (fixed tone); the one sampled colour is the photograph's. A narrow drawing for 360 added this round. |
| D33 | fixed | `fig-mica`: the lens enlarged, with the kin ware's two readings (platelets flat; none found) beside it; a narrow drawing for 360 added this round. No micrograph of Nizamabad's clay is open, so none is paired. |
| D75 | fixed | Fig. 7 has its own 328-wide section at 360. |
| D76 | fixed | `fig-judge-pond`: inactive labels stay readable (ink-3 in both themes), narrow and wide drawings. |
| D20 | fixed | `fig-three-plants`: the five parts drawn as they go in, three botanical plates (Fitch's mango, Roxburgh's bamboo, an Indian artist's adhatoda) in place of the three stock photographs, and the names list by source. |
| D34 | fixed | `fig-settling-bucket`: two layers, as the potters give them. |
| D35 | fixed | `fig-cake-to-dip`: a 400 × 340 ring, labels outside the nodes; this round "kept 1 to 3 years" moved under the cakes, clear of marks 6 and 1, and its arc dropped. |
| D36 | fixed | `fig-before-dawn`: a still night-to-day bank, 4 a.m. glint, dawn dig, sacks by day. This round the sky shows: `.kb-edge`'s `fill: none` had blanked the gradient, so the frame has its own class and a 2.4 stroke on the line token. |
| D37 | fixed | `fig-sack-recipe`: on a card, a ×10 inset for the grams, staggered labels. |
| D77 | fixed | `fig-reh-to-soda`: paired columns, the soda packet drawn, reh's brownish crust from the 1883 account. |
| D78 | fixed | The opener still is cropped to the hands and the mortar (credit's "changes" says so); this round it sits in a 12 rem column, centred, so no blank column runs beside the text at 1440. |
| D25 | fixed | `fig-goats-cattle`: four drawn animal cards with the 1909 counts; no icon grid; the 2019 census's district table is a named gap. This round the Ghaghara's cattle watering joins its notes. |
| D53 | fixed | `fig-usar-reh`: the district outline with its sodic land as true-area squares, and Singh and Prasad's pH, salinity and sodicity in the notes; Nainwal's UP-wide sodic share. |
| D54 | fixed | `fig-under-ponds`: the wheat-field photograph removed (files and credit gone), section and core paired in a two-column grid, the SoilGrids data line kept. |
| D55 | fixed, check the screens | `fig-nizamabad-tons`: numbered markers with an HTML key instead of labels on the river and boundary lines; bigger people dots. |
| D89 | fixed, check the screens | `fig-potters-year`: the 1981-2025 leader shortened off "1,200 mm", "335 mm" moved clear of "Aug", the four inner arcs labelled (dig, dung, slow, full). |
| D1 | partly | Six new works (five at A); see the gap above. |
| D2, D4 | fixed | My chapters name no maker; every maker's word is "a Nizamabad black potter at the Centre's 2026 workshop" or the press's unnamed potter. |
| D8 | fixed | Material tones are `color-mix` of the page's dye tokens, the same in both themes; every black or dark material sits on a silver card. This round: the swatch key's edges switch to silver in dark mode (the near-black pond-bed swatch had vanished), the dawn scene's frame uses the line token at 2.4. |
| D9 | fixed | `fig-water-ladder` and `fig-slip-faults` draw the traced body, lip and mouth (`d` only, same frame). The band is left off: the Fig. 13 pots are unfired, and Fig. 20 shows slip faults before carving, whose timing chapter 7 shows the sources dispute. |
| D28 | fixed | Wide drawings at 1200 and over (`cl-wide`, `kb-wide`, `ld-wide`), paired grids (`ld-grid`, `kb-pair`); the kabiz opener's blank column fixed this round. |

## Figures rebuilt

| Id | Form | Facts | Traced from |
|---|---|---|---|
| `fig-three-ponds` | section, narrow and wide, nine marks, swatch key | `1bd2675c` `26d7830c` `6476c274` `1c2b871a` `095a79cc` `7c5779d0` `48f252de` `28654091` `757a9792` `adf40c23` `bee6173c` `6766db46` | the sources' words |
| `fig-seventy-seven-soils` | HTML tray, one core per field | `0be9fe17` `e9debd41` | Singh and Prasad 2020, Table 1 |
| `fig-mica` | lens and two slip sections, narrow and wide | `8e3256e9` `4b914a89` `3fee6762` `72464ac4` `11027d47` `3bfe775a` | words only |
| `fig-judge-pond` | the test's path, narrow and wide | `bd587520` `47b8820b` | the transcript |
| `fig-pond-lives` | four panels | `b108a79c` `ab7b2a60` `56c5ab09` `dbd3aeeb` `71afb8cc` `7809652d` `22dc1fcf` `e2d986bf` `82caf32a` | the potters' words |
| `fig-lump-to-pinda` | seven stations | `8b606323` … `e2387223` (fifteen) | the written process, the transcript, Dobbs |
| `fig-water-ladder` | three pats and the traced vase, narrow and wide, with the unfired-pots photograph | `e37380da` `8f163f9f` `efb3665b` `474404cf` `d636c777` `089a097e` `4e4a45a1` | traced vase (body, lip, mouth) |
| `fig-before-dawn` | still scene | `ee218162` and the chapter's dig facts | words |
| `fig-three-plants` | parts SVG, three plates, names list | as before plus `3013cfb5` `da38b164` `bb24426d` `8ab4fbf0` | Commons plates (PD, CC BY 2.0) |
| `fig-reh-to-soda` | paired columns | plus `7a64a465` `85c17b1f` | words |
| `fig-slip-faults` | four cards, traced vase | as before | traced vase |
| `fig-nizamabad-tons`, `fig-ponds-by-use`, `fig-potters-year`, `fig-usar-reh`, `fig-under-ponds`, `fig-goats-cattle` | see D25, D53 to D55, D89 | plus `758cc637` `83f2d8ec` `8dc2340e` `567daab1` `330363bc` `a342f2f6` `1a5970f5` `8902f1b6` | district data, the sources' words |

## Sources for the lead

`source-classes.json`:

```json
{
  "https://ijplantenviro.com/index.php/IJPE/article/download/1283/739": {"kind": "journal article", "grade": "A", "group": "Science", "reason": "Peer-reviewed journal article", "apart": false, "byline": "Anjali Singh and Vishal Prasad, International Journal of Plant and Environment", "year": 2020},
  "https://ijplantenviro.com/index.php/IJPE/article/download/1158/643": {"kind": "journal article", "grade": "A", "group": "Science", "reason": "Peer-reviewed journal article", "apart": false, "byline": "R. C. Nainwal and others, International Journal of Plant and Environment", "year": 2016},
  "https://journal.indiansedimentologists.com/ojs/index.php/1/article/download/348/184": {"kind": "journal article", "grade": "A", "group": "Science", "reason": "Peer-reviewed journal article", "apart": false, "byline": "Ranjan Pratap Singh and others, Journal of the Indian Association of Sedimentologists", "year": 2024},
  "https://ijfsmr.com/index.php/files/article/download/43/43": {"kind": "journal article", "grade": "A", "group": "Science", "reason": "Peer-reviewed journal article", "apart": false, "byline": "Abhishek Singh and Dev Brat Mishra, IJFSMR", "year": 2026},
  "https://scientifictemper.com/index.php/tst/article/download/67/32": {"kind": "journal article", "grade": "A", "group": "Science", "reason": "Peer-reviewed journal article", "apart": false, "byline": "R. B. Ram, A. K. Gautam and Rubee Lata, The Scientific Temper", "year": 2010},
  "https://archive.org/stream/in.ernet.dli.2015.206830/2015.206830.Dictionary-Of_djvu.txt": {"kind": "reference work", "grade": "B", "group": "Museums and references", "reason": "Reference work by a named publisher", "apart": false, "byline": "George Watt, Government of India", "year": 1891}
}
```

`source-titles.json`:

```json
{
  "https://ijplantenviro.com/index.php/IJPE/article/download/1283/739": {"title": "Assessment of Salinity in the Field Soils of Azamgarh and its Relation to their Physico-chemical Properties", "byline": "Anjali Singh and Vishal Prasad", "year": 2020},
  "https://ijplantenviro.com/index.php/IJPE/article/download/1158/643": {"title": "Rehabilitation of Sodic Waste Land through Agro-Forestry System", "byline": "R. C. Nainwal and others", "year": 2016},
  "https://journal.indiansedimentologists.com/ojs/index.php/1/article/download/348/184": {"title": "Provenance of minerals in the Assi river sediments, Varanasi, Uttar Pradesh, India", "byline": "Ranjan Pratap Singh and others", "year": 2024},
  "https://ijfsmr.com/index.php/files/article/download/43/43": {"title": "Seasonal Dynamics of Physico-Chemical Characteristics and Water Quality Index of the River Ghaghara at Azamgarh, Uttar Pradesh, India", "byline": "Abhishek Singh and Dev Brat Mishra", "year": 2026},
  "https://scientifictemper.com/index.php/tst/article/download/67/32": {"title": "Studies on survey, collection and evaluation of water chestnut under Sathiaon block of Azamgarh district of Uttar Pradesh", "byline": "R. B. Ram, A. K. Gautam and Rubee Lata", "year": 2010},
  "https://archive.org/stream/in.ernet.dli.2015.206830/2015.206830.Dictionary-Of_djvu.txt": {"title": "A Dictionary of the Economic Products of India, vol. V (Linum to Oyster)", "byline": "George Watt", "year": 1891}
}
```

The citations file gives Singh and Prasad's year as 2021 and the Ghaghara study's author as "aman computer" (the PDF's metadata); the article's own "How to cite" line gives 2020, and its title page the two authors above. The Watt vol. V record is graded C as a web page; the same *Dictionary*'s vol. II address is already classed B in `source-classes.json`.

## For other lanes

- **The opening (lead or answer lane):** the opening sentence "A geographical indication since 2015 (Fig. 68), it now draws its clay from ponds…" cites `ab7b2a60` and `56c5ab09`, whose home is `fig-pond-lives` (chapter 3): the told-twice check flags both. A phrase and a link to Fig. 11 would clear it.
- **Pictures (`pictures.md`):** the Azamgarh wheat-field photograph (`azamgarh-wheat-harvest-field`) is gone from the page and its files deleted; strike it from the pictures list.

## For the lead

- **A rule for the template:** a class that sets `fill: none` (here `.kb-edge`) on a shape that also carries `fill="url(#…)"` blanks the gradient, since CSS beats the presentation attribute. It looked like a dark-mode fault (black sky in dark, empty in light). Give a framed gradient shape its own stroke-only class.
- The page's light material card is `var(--dye-nbp-silver)` in all three of my chapters; labels on it use `var(--dye-nbp-black)`.
- `darkStrokes` still lists strokes on fixed material fills (`cl-edge` on dark clay, `kb-vein` on leaves, `cake` edges): their contrast is the same in light, by design, so they are not dark-mode faults.

## Quick renders

| Run | Commit | Gates | My chapters' checks |
|---|---|---|---|
| 48476127570 | 0c5ff725 | all pass (105 figures, 803/803 cited, 0 console, 0 overflow, a11y clean, first load 1.25 MB) | blank column: kabiz opener (fixed in 382ca01f); dark strokes: dawn frame and pole, Fig. 7 swatch (fixed); told twice: `ab7b2a60`, `56c5ab09` with the opening (other lane); small labels 0, small targets 0 |
| 48478471700 | 382ca01f | all pass (815/815 cited, first load 1.25 MB) | blank columns 0, small labels 0, small targets 0; dark strokes: one fading (Fig. 7's hollow outlines, fixed by dropping their stroke); told twice: the same two with the opening. The screens showed Fig. 63's wide strip under its narrow cards at 360 (chapter 12 had no `ld-wide` toggle), the usar map and tractors stretched to 920 px at 1440, Fig. 11's roofs drawn wrong, Fig. 60's centre caption under "full", Fig. 14's dawn label dark on dark: all fixed in 53d25479 |
| **48479856390** | **f6055e76** (after merging `deploy/craft/Nizamabad-Black-Pottery` at 22b58b1a, stitched `--strict`) | **all pass**: 105 figures, 800/800 cited, 134 sources, 0 console, 0 overflow, accessibility clean, first load 1.29 MB | blank columns 0, small labels 0, small targets 0; dark strokes 9, none fading in dark (each a stroke on a fixed material fill, the same contrast in light: wet sheen, the black vase's outline, clay edges, cracks, leaf veins, cake rims); told twice: `ab7b2a60`, `56c5ab09` with the opening (for the lead) |

## What remains

- G01's tables (the owner's library copy through `supply_source`), G07's tannin, G44's livestock census.
- Three more works at A or B for D1.

## Tokens and minutes

About 3.5 hours of wall time over two contexts; most of it research (five waves, 43 keys) and the chapter generators.
