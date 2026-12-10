# Konark Stone Carving, fix round 1: the making lane

Lane **making**: chapters 6 (out of the hill), 8 (carving), 9 (steel against stone) and 10 (Konark's stone and the sea), and their scripts. Worktree `C:/dev/IIT/kvb-ksc-making`, branch `craft-lane/ksc-making`. Research log: `research-fix1-making.md`.

## Defects

| Defect | What was done | State |
|---|---|---|
| D4, ch. 8 | 22 new cited sentences from the lane's facts (the Centre's transcripts, the field dossier, the 261-minute session, D'source, the EPCH report, the Times of India) and 6 labelled kin comparisons (Mahabalipuram, Agra, Mysuru). **66 cited sentences from 20 works**, against the target of 65 and 15 (was 40 and 10). | fixed |
| D4, ch. 9 | 6 new facts, the held kunda-lathe fact (e6d389a4, unused until now), and 8 labelled kin comparisons; four new works through `propose_source` (Utkalika, D'source, Khordha district) on held facts. **35 cited sentences from 19 works**, against 34 and 18 (was 21 and 10). | fixed |
| D11 | Fig. 42: both strikers traced from their grid photographs (OpenCV GrabCut silhouettes, iron head and handle traced apart) and drawn at one true scale on a one-inch grid plate, with length and head width dimensioned on each: mallet 11.3 in long, 5.1 in across; hammer 10.7 in, 3.6 in. Fig. 43: one shaping chisel traced from the chisel set's photograph (7.2 in), its edge magnified twice as the EPCH report's two modern chisels: forged heat-treated high carbon steel, and a carbide insert brazed into a slot. Fig. 45: both diamond blade chisels traced at true scale (7.3 and 6.6 in), tips laid right, the gold-coloured joints drawn where the photograph shows them, two lenses magnifying the tips, the diamond particles drawn as the carver's words and labelled so; "(drawn yellow)" dropped, the leaders clear of every label. Fig. 40's hammer and mallet lengths now use the traced values. | fixed |
| D19 | Fig. 22: the twelve rain bars are gone. The month row drives the pit: full, hatched (one account only) or open, with that month's Keonjhar rain written on the water line (August at rest, 364 mm); the brackets and the Fani flash stay. | fixed |
| D34 | The two transcriptions of the same recording differ in the original Hindi: the dossier's "बिलकुल साफ हो जाता है" (rendered "completely sharp") and the 261-minute session's "बिल्कुल शार्प नष्ट हो जाएगा" (rendered "completely blunt and ruined"). The other reading is now a fact (`5ed98bd1`, 028b) beside a9b2a526; Fig. 44's middle state carries the differ hatch and "sharp, or blunt?"; the editors' note is cut; the seal-stone photograph, whose use the record does not give, moved into Fig. 40's kit as the record names it. The dispute goes to the differ board (For other lanes). | fixed (open dispute on the differ board) |
| D39 | Fig. 32: the five film stills carry one credit line under the strip, and each caption gives its frame time ("1:26, the block roughed out with a chisel; beside state 3"); no still names its carver beside the quotes. Fig. 37: the sandpaper and film photographs stack full width below 640 px, the tall sandpaper sheet capped at 440 px. | fixed |
| D45 | Fig. 47: the four triangle trees are replaced by a labelled band, "a casuarina belt, planted from 1906". Fig. 50: the lime-and-tamarind dial is gone for the words "no time given"; the Araldite and car-patch dials are marked 0 · 24, 6, 12 and 18. | fixed |

## Figures rebuilt

- **Fig. 22** `fig-quarry-year`: pit section, month-driven water and rain label (D1's district normals already held); drawn from the old figure's hill and pit.
- **Fig. 42** `fig-mallet-hammer`: traced silhouettes from `field-wooden-mallet-grid-056d71731965` and `field-iron-hammer-grid-a281ef5ca3ab`, 22 units to the inch on a drawn one-inch plate. Facts: 6de2355b (now also Utkalika and D'source), 989843ee; kin 121bdb9c.
- **Fig. 43** `fig-blacksmith`: traced from `field-chisel-set-grid-935638f586d0` (the middle chisel); lenses from 956cecbd's words. Facts: de63b40f, 956cecbd, ead50a54, 9be9508a; kin addcc357.
- **Fig. 44** `fig-ghasa`: three edge states; the middle hatched where the transcriptions differ. Facts: a9b2a526, 8dac3ee7, 5ed98bd1, a2cb93f5.
- **Fig. 45** `fig-diamond-brass`: traced from `field-diamond-blade-chisels-grid-aca2a2c42b4b`; the joints' colour read from the photograph's tips. Facts: 1a5b0092 (now also D'source and 5219fcc7), 53f7dea1, a65a496a; kin ed48e60e, a6187186.
- **Fig. 47, 50**: D45 only.
- The tracing scripts are in the session scratchpad, `ksc-fix1-making/trace/` (`trace.py`, `trace2.py`, `trace3.py`, `fig42.py`, `fig43.py`, `fig45.py`, `traced.json`).

## Research added, by chapter (cited sentences / works, before and after)

| Chapter | Before | After | Target | New facts and works |
|---|---|---|---|---|
| 6 Out of the hill | 37 / 18 | 38 / 19 | hold | d8eff96b (D'source: rock split along a line of chisels, water and the day and night heat) |
| 8 Carving | 40 / 10 | 66 / 20 | 65 / 15 | b3bd97fb, 440342ef, c68b1ba2, 7a5b458c, 5dc81a87, e49a5fa2, f0bf86f4, 66cb376b, 9984b9e5, 967aae98, de193ae0, 1e6ee0fe, 7a9fe33e, 0b704f58, 40d6e32f, b19d4e24, 3024d7bd, 2c47c1f6, 82a300d8, 0e215496; kin 4d876a1d, db60eee1, 89af04fa, 6b305304, 26cb85da, 871b757b |
| 9 Steel against stone | 21 / 10 | 35 / 19 | 34 / 18 | 7cf25bf3, 8dac3ee7, 5ed98bd1, 53f7dea1, 2d32c27e, eec18b15, e6d389a4 (held, now with Khordha and Utkalika); kin ce42ae67, e231384e, f49dc7f0, 121bdb9c, addcc357, ed48e60e, a6187186 |
| 10 Konark's stone and the sea | 61 / 19 | 61 / 19 | hold | none (D45 only) |

**New works of the page's own: 6** (the page's own count went from 104 to 110): D'source's *Stone Carving - Bhubaneswar, Orissa* (Making Process; Tools and Raw Materials, two pages numbered apart), Utkalika's *Stone Carving*, the Khordha district's *Art & Culture* page, Odisha Shop's *Stone Carving Craft of Odisha*, and the Times of India's *150 from Odisha bring sculptures to life at Ram Mandir* (2023). Kin works now cited in chapters 8 and 9: the GI journals for Mahabalipuram (99), Varanasi (101) and Agra (196), D'source's Mahabalipuram, the Star of Mysore, the USGS corundum bulletin and Hänni and others' grinding hardness study.

**Refused** (17 of 44 sent; all NOVELTY but one QUOTES, re-sent): 002, 004, 007, 008, 009, 010, 011, 014, 017, 020, 021, 029, 031, 033, 036, 039, 042; 028 (a number in the statement no quote held) published as 028b.

## Sources for the lead

For `source-titles.json` (the stitched titles and bylines below are junk or bare):

```json
{
  "https://dsource.in/resource/stone-carving-bhubaneswar-orissa/tools-and-raw-materials": { "title": "Stone Carving - Bhubaneswar, Orissa: Tools and Raw Materials", "byline": "D'source, IDC School of Design, IIT Bombay", "year": 2016 },
  "https://dsource.in/resource/stone-carving-bhubaneswar-orissa/making-process": { "title": "Stone Carving - Bhubaneswar, Orissa: Making Process", "byline": "D'source, IDC School of Design, IIT Bombay", "year": 2016 },
  "https://utkalikaodisha.com/stone-carving/": { "title": "Stone Carving", "byline": "Utkalika, the Odisha State Co-operative Handicraft Corporation" },
  "https://web.archive.org/web/20240715225649id_/https://khordha.odisha.gov.in/about-district/art-culture": { "title": "Art & Culture, Khordha district", "byline": "District administration, Government of Odisha (CC BY 4.0)" },
  "https://web.archive.org/web/20250326085351id_/https://www.odishashop.com/art-handicraft-of-orissa/stone-carving/": { "title": "Stone Carving Craft of Odisha", "byline": "Odisha Shop" },
  "https://timesofindia.indiatimes.com/city/bhubaneswar/150-from-odisha-bring-sculptures-to-life-at-ram-mandir/articleshow/105160413.cms": { "title": "150 from Odisha bring sculptures to life at Ram Mandir", "byline": "The Times of India", "year": 2023 }
}
```

For `source-classes.json` (class and grade as the site graded them; the lead may raise D'source and Utkalika):

```json
{
  "https://dsource.in/resource/stone-carving-bhubaneswar-orissa/tools-and-raw-materials": { "kind": "craft documentation", "grade": "C", "group": "Craft documentation", "reason": "IIT Bombay's design resource documenting Bhubaneswar's stone carving", "apart": false, "byline": "D'source, IDC School of Design, IIT Bombay" },
  "https://dsource.in/resource/stone-carving-bhubaneswar-orissa/making-process": { "kind": "craft documentation", "grade": "C", "group": "Craft documentation", "reason": "IIT Bombay's design resource documenting Bhubaneswar's stone carving", "apart": false, "byline": "D'source, IDC School of Design, IIT Bombay" },
  "https://utkalikaodisha.com/stone-carving/": { "kind": "government corporation page", "grade": "C", "group": "Government records", "reason": "The Odisha State Co-operative Handicraft Corporation's page on the craft", "apart": false, "byline": "Utkalika" },
  "https://web.archive.org/web/20240715225649id_/https://khordha.odisha.gov.in/about-district/art-culture": { "kind": "government record", "grade": "B", "group": "Government records", "reason": "The Khordha district administration's page, CC BY 4.0", "apart": false, "byline": "District administration, Khordha" },
  "https://web.archive.org/web/20250326085351id_/https://www.odishashop.com/art-handicraft-of-orissa/stone-carving/": { "kind": "trade page", "grade": "C", "group": "Press and web", "reason": "A seller's page on the craft, read at its Wayback copy", "apart": false, "byline": "Odisha Shop" },
  "https://timesofindia.indiatimes.com/city/bhubaneswar/150-from-odisha-bring-sculptures-to-life-at-ram-mandir/articleshow/105160413.cms": { "kind": "news report", "grade": "C", "group": "Press and web", "reason": "News report on Odisha's sculptors at Ayodhya", "apart": false, "byline": "The Times of India" }
}
```

Kin bylines that stitch as junk (the kin pages' records): "UNITED STATES" for the USGS bulletin (g71) and "Precious Coral" for Hänni and others (g72).

## For other lanes

- **people, `19-differ.html`:** two disputes for the board, in the sources' words: (1) sharpening on sandstone: a9b2a526 (the dossier: "by applying sand, it becomes completely sharp") against 5ed98bd1 (the 261-minute session: "it becomes completely blunt and ruined"; raw Hindi "बिल्कुल शार्प नष्ट हो जाएगा"); Fig. 44 draws it. (2) Brass in the diamond tool: 1a5b0092 (now with D'source and 5219fcc7: "its joint welding has been done with brass") against 53f7dea1 ("brass is not used, it requires a diamond", the session's English rendering); Fig. 45 draws the gold-coloured joints the photograph shows.
- **people, `17-kin.html`:** chapters 8 and 9 now cite these kin facts as labelled comparisons; the kin chapter should not tell them again: 4d876a1d, db60eee1, 26cb85da, 6b305304, e231384e, f49dc7f0 (Mahabalipuram), 89af04fa, ce42ae67, 121bdb9c, ed48e60e, a6187186 (Agra), addcc357 (Varanasi), 871b757b (Mysuru).
- **people, `18-reading.html`:** the glossary may gloss *matha* (3024d7bd: smoothing with a diamond, "matha means cleaning it up") and *peedha* (b3bd97fb).
- **science, `04-inside.html`:** fact 967aae98 (D'source: a drilling machine carves the fine folding) was kept as "sources differ" by the gate; no differ entry names its partner.

## For the lead

- Fig. 40's hammer and mallet now read 10.7 and 11.3 in, the traced lengths; the other tools keep their crop-box lengths.
- `img/field-seal-stone-grid-18fe0388b956` now sits in Fig. 40; Fig. 44 shows no photograph.

## Quick renders

| Run | Commit | Hard gates | Checks on chapters 6, 8, 9, 10 |
|---|---|---|---|
| 48460692439 | 0f1ac4fb | all six pass (764 of 764 sentences cited, 146 sources, 99 figures, first load 1,265,520 bytes) | blank columns 0, small labels 0, small targets 0, **dark strokes 8, all in ch. 9** (lens rings and leaders in the line token on the light plate; the plate's grid lines; one lens fill's stroke on the panel), told twice: only the masthead's sanctioned retellings (662d1930, 571bdc8d, bf67e5a1) |
| **48462150746** | **89d24cdb** | all six pass | blank columns 0, small labels 0, small targets 0, **dark strokes 0**, told twice: only the masthead's sanctioned retellings |

Fixes between the two: Figs. 43 and 45 drawn whole on the light grid plate, their rings and leaders in fixed ink (lesson 37); the plates' grid drawn as fills, not strokes; Fig. 42's mallet traced as head and handle hulls and its length dimension moved clear of the head; the film strip's single credit written by hand (a data-credit carries one frame's time); Fig. 37's photographs full width at 360 (`sizes` and `width: 100%`, since a w-descriptor sized them at 45vw); every note in chapters 8 and 9 kept whole, so none breaks mid-sentence across columns.

Screens read at 1440 light, 360 light and 360 dark for chapters 6, 8, 9 and 10, beside Bamboo's toolkit and its "Four edges, four cuts".

## What remains

- G15, G16: no source gives the heats, quench or temper colours of Odisha's chisels; Fig. 43 says so once, in its notes, and draws only the EPCH report's two edges.
- The weights of the strikers and the force of a blow: no source; Fig. 42 is traced and measured, not weighed.
- The physics of the blow (EPCH lines 504-507) and the five kinds of tool were refused as too general; Fig. 42 links Figs. 1 and 14 instead.
- Fig. 47's belt is a labelled band, not trees: no open photograph of the Konark casuarina belt was traced.

## Tokens and minutes

About 2 hours 40 minutes of wall time; research about 70 minutes (45 proposals, 4 source additions, about 25 source reads), the figures and two renders about 90 minutes. Tokens: about 1.1 million input (mostly cached) and 60 thousand output, by the session's own estimate.
