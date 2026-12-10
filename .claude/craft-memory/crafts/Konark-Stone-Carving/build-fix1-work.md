# Konark Stone Carving, fix round 1: the work lane

Branch `craft-lane/ksc-work`, worktree `C:/dev/IIT/kvb-ksc-work`, 2026-12-10. One agent, no subagents. Owns the masthead, chapters 2 (the work), 3 (khadi to muguni) and 11 (Odisha's stone country), `data-credits.html`, and their pictures. Research is logged in `research-fix1-work.md`.

## How the figures were traced

No figure in these chapters is drawn from nothing now. Each piece is traced from a held or newly fetched photograph, with a script in the session's scratchpad (OpenCV 5.1, not committed):
- **Free-standing pieces on a plain ground** (the workshop's seated figure, its black openwork figure, the Met's Krishna, the Bhubaneswar horse against the sky): the outline by GrabCut, a threshold or a colour mask, simplified and smoothed into a path.
- **Reliefs and old photographs, where the stone and its ground are one colour** (the alasa kanya, the wall dancer, the 1890 horse and gajasimha, the story panel): the outline by hand, point by point, on a gridded crop of the photograph, checked by overlaying it on the photograph and corrected once.
- **Inside every outline:** two bands of shadow, the darkest 22% and 45% of the photograph's own tones, traced as paths and filled in fixed ink at 16% and 32%, so the carving reads as carved. On a dark stone the bands are its highlights instead.
- **The 1822 elevation:** the drawing's own tones in three bands inside its silhouette.
- **The plantain trees:** positions of trunk, five leaves, bunch and bud read off the photograph, each leaf drawn between its base and tip at the photograph's width.

## Each defect

| Defect | What was done |
|---|---|
| **D6** Fig. 2 clip art | Five shelves, each its own small drawing in a grid (one column at 360, three across at 1440). Nine pieces, each traced: the workshop's seated figure and black figure in a flaming arch (film stills), an alasa kanya (natamandira photograph) and a wall dancer (the wall photograph of Fig. 4), red soft stone plantain trees (Odisha Crafts Museum, Commons), the gajasimha and the war horse (Konark, 1890, public domain), the workshop's story panel. Cups, candle stands and ash trays are named, not drawn: no photograph is held. A "Traced from" note credits each. |
| **D7** Fig. 3 toy temple, one unprovenanced pair | The east face of the jagamohana traced in three tones from the 1822 drawing, five numbered marks with a key in HTML (terraces, a tier's corner, the doorway, the niches). One pair joined feature to feature: Konark's war horse (1890 photograph) and Raghunath Mohapatra's Konark Horse at Bhubaneswar (side view, CC BY-SA), both traced, joined at a (the bowed head), b (the fallen man) and c (the saddle), with both photographs below. The Delhi wheel copy is dropped and the note says why. Only one pair: no other copy whose maker is a named Odisha carver was found. |
| **D8** Fig. 4 mannequins | Both poses traced by hand from photographs: tribhanga on the alasa kanya of the dance hall, chowk on the dancer at the far right of the wall photograph. Each keeps its dashed axis, now on a halo. Both photographs sit under the drawing as "traced for". |
| **D18** Fig. 5 stepped bars | One stone staircase of seven steps on a log scale, a piece on each: a lentil, nothing at 1 inch (no photograph), the Met's 11.4 cm Krishna (CC0, traced, the one piece at its own size), the page's murti (Fig. 32's paths, copied), a standing image (the alasa kanya's outline), an 8-foot granite slab, a 13-foot border with a traced frieze. The rains are a blue band at 1 foot and pink stone a pink zone over the three smallest steps, hatched at the top because no size is given; both labelled on the band. |
| **D44** keys at 8 px | Fig. 6's a–d key set at `--text-ui` (14 px) and shortened to fit. Fig. 3's key is HTML at 14 px; Fig. 5 has no key, its labels stagger at 360. |
| **D43** no Odia script | Named gap in Fig. 7's notes ("No Odia script"): no reviewed source prints the names in Odia; the Odia retelling spells them by machine. |
| **D22** Fig. 8 dot counts | No source ties a sheet structure to Odisha's stones, so no lattice is drawn (the fallback). The counts are folded into Fig. 7's serpentine and soapstone readings, and Fig. 8 now holds a fact: a cut face of soapstone drawn half talc ("usually 50%", the Yearbook) and half the minerals talc may hold, serpentine and chlorite marked, under both formulas. Three new facts in its notes (the impurities, Kendujhar's soapy pyrophyllite, soapstone in sculpture at 1,630 °C). |
| **D21** Fig. 9 box tree | Dropped. The photograph itself is marked: 1 dark red specks (garnet), 2 the pale ground (quartz and feldspar), 3 a band along the layering, 4 a pocket of pale crystals; sillimanite said to be unseen at this scale. Key in HTML. Still Rushikonda's khondalite, captioned as Andhra Pradesh: no open Konark specimen exists. |
| **D10** Fig. 11 grey beds, no walk | Kochila in its sample; red, green and kenduadi ("a greyish carving stone" in the carver's gloss) hatched in the hue of their names. A dashed stair walks down beside the beds from today to the three generations on kochila. The second carver's account (Kendujhri, kochila, green stone, closed) stands in its own column, linking Fig. 25 for his words. The dossier's column is not drawn: its list is no published fact. |
| **D23** Fig. 12 card grid | Five stone blocks, each its own small drawing in a grid (five across at 1440), with a traced piece standing on it as the source's use: a standing figure on sandstone, the gajasimha on granite, the panel on naali, the small seated figure on soft stone under a 3-foot line, nothing on pink stone. The six cited sentences moved into the notes; Kendujhar's granite volumes added to granite. |
| **D25** the masthead plate | A new plate: the same Buddha head photographed alone on the workshop carpet at 13:01 (unused till now), cropped to the head and base, no boxes or pole; a carver's bare foot shows at the left behind the head. At 1440 it shows whole, its height near the text column; the rule is in `01-answer.html`'s masthead block, which the lead opened to this lane once the science lane finished (the flex row for Save, Cite and Listen is there too). Save and Cite this answer restored (`figures/fig-mast-act.js`, Bamboo's, with this page's key); the part-by-part list names all 17 chapters. |
| **D26 (masthead half) and told twice** | Sentences 2 to 6 rewritten in the masthead's own words, each sending the reader to its figure (Figs. 7, 1, 34, 69, 11, 23, 62, 46); sentence 3 is now "The stone decides the stroke, soft stone being scraped and hard stone chiselled away, and a single blow tells a carver which kind he holds (Fig. 1)". The check still counts the 9 facts the masthead shares with its homes: the sanctioned retelling. At the lead's word, `1ac5f421` (Dhakotha's colours and soft granite), close to the science lane's `6e184adc` (Fig. 16) and `f7e28c63` (Fig. 13), is no longer cited in Fig. 7: its note now links those two figures. |
| **D27** a wall of side research | The six sentences of "What the districts' own records say" moved into Fig. 52's notes as "The districts' own records"; the section is gone. |
| **D20** Fig. 53 range bars | A map on Fig. 52's base (its district paths copied): six districts shaded by the rock their own gazetteer or survey report names (soft stones, khondalite, the delta's alluvium), numbered, with the sources' words in an HTML key. The heights stay in the table. |
| **D36** Fig. 56 triangle coast, dark sea | The shore is OpenStreetMap's coastline (12 ways, 392 points, read 10 December 2026), projected on the figure's own scale. The sea takes a tint of `--series-rain` over `--map-water`, so in dark mode it is a blue, not near-black; "Bay of Bengal" in `--ink-1`. The data credits say so. |

Also: notes paragraphs no longer break across the two note columns in these chapters (`break-inside: avoid` on `.fig-notes p`).

## Research (counts in `research-fix1-work.md`)

Chapter 3: 54 → 58 cited sentences, 28 → 28 works after the merge (row 58 / 22: met; 59 / 29 before `1ac5f421` became a link). Chapters 2 (40 / 19) and 11 (65 / 33) and the masthead (6 / 11) held. Five facts proposed, five published. New work: the Indian Minerals Yearbook 2020's talc chapter.

## Pictures added

- `konark-war-horse-1890` (public domain, ASI collection, via Commons), Fig. 3.
- `konark-horse-bhubaneswar-side` (Subhrasingh, CC BY-SA 4.0), Fig. 3.
- `workshop-buddha-head-alone-on-carpet` (the Centre, 18 November 2026, 13:01), the masthead.
- `konark-alasa-kanya-natamandira` was held but unplaced; now placed in Fig. 4.
- Traced, not placed (credited in the figures' "Traced from" notes): Kala Bhoomi 17 (SUDEEP PRAMANIK, CC BY-SA 4.0), the 1890 gajasimha (public domain), the Met's Krishna Playing a Flute (CC0).
- Now unplaced, kept in `img/` and `credits.json`: `workshop-buddha-head-front-hands` (the old plate) and `konark-wheel-replica-national-science-centre` (no recorded maker). The lead may drop both (lesson 44: drop the entry with the files).

## Sources for the lead

```json
{"https://ibm.gov.in/writereaddata/files/07132021132729Talc%20Soapstone%20Steatite%202020.pdf": {"class": "GOVERNMENT_REPORT", "grade": "B", "title": "Indian Minerals Yearbook 2020, Part III: Mineral Reviews, 30.22 Talc, Soapstone and Steatite", "byline": "Indian Bureau of Mines", "year": 2021}}
```

## For other lanes

- **science, `01-answer.html`:** done here at the lead's word: only the masthead block at the top of its style was changed (the plate whole at 1440, the flex row, Save and Cite). Nothing else in the file.
- **science, chapter 1's opener (D26):** masthead sentence 3 now reads "The stone decides the stroke, soft stone being scraped and hard stone chiselled away, and a single blow tells a carver which kind he holds (Fig. 1)". The opener should not retell it.
- **people, `18-reading.html`:** the glossary's serpentine entry links Fig. 8, which still prints the formula; nothing to change. Fig. 7's notes link `#fig-lang` for the machine-spelt Odia.
- **people, `12-history.html` (Fig. 60):** Fig. 3 now pairs Raghunath Mohapatra's Konark Horse with the temple's and links Fig. 60 for him; Fig. 60 keeps his works (`1fff84ef`).
- **making, `06-quarry.html` (Fig. 25):** Fig. 11 draws the second carver's three closed stones (`6dedf85a`) in its drawing and links Fig. 25 for his words; nothing to change.

## For the lead

- The craft branch (a96336fd) is merged into this lane (5fb94aa7); `index.html` re-stitched, `credits.json` merged cleanly (no entry without its files). The merge carried your committed `citations.json`; this lane committed no `citations.json` of its own.
- No token was added; the frame is yours. Hatches use the site's `--dye-red-ochre`, `--dye-sem-green`, `--dye-pink`, `--dye-mud`; the lentil `--dye-kesari`; the delta `--dye-river-soil`.
- Weight: index.html grew from 2.07 MB to about 2.4 MB raw (about +120 KB gzipped) with the traced paths; first load measured 1.44 MB on the first render here.

## Quick renders

`Craft page`, `quick=true`, on `craft-lane/ksc-work`.

| Run | Commit | Gates | Checks (whole page) | What it cleared, or showed |
|---|---|---|---|---|
| 48462296646 | 9c9b2243 | all pass; first load 1,436,114 | blank 0, labels 0, targets 0, dark strokes 9 (all this lane's), told twice 9 (the masthead) | chapters 2 and 3 traced, the masthead; showed thin strokes on stone in dark, small centred drawings at 1440, notes splitting a sentence across columns, the plate 240 px short |
| 48463916619 | 48dedfcb | all pass; first load 1,421,704 | dark strokes 7, told twice 9, the rest 0 | shelves and stone cells in grids, the masthead balanced, chapter 11 (Figs. 52, 53, 56) |
| 48465137070 | aed77054 | cancelled by the next dispatch | | |
| 48465768500 | 5fb94aa7 (craft branch a96336fd merged) | all pass; 838 cited sentences, 153 sources, 100 figures | dark strokes 2 (Fig. 5), told twice 10 | the merged page; the masthead's rules in `01-answer` |
| **48466579993** | **6343125c** | **all pass**: figures 100, citations 838 of 838 from 153 sources, console 0, overflow none, accessibility 0 failing at 360 light, 360 dark and 1440 light, first load 1,488,826 bytes (3,518,955 after scrolling, accepted) | **blank columns 0, labels under 12 px 0, targets under 44 px 0, dark strokes 0, told twice 10**: the masthead's nine sanctioned facts and `4d876a1d` (inside against making, not this lane's) | page digest cac0c10f6beb7996 |

Screens read at 1440 light, 360 light and 360 dark for the masthead and chapters 2, 3 and 11, beside the round-1 screens and Bamboo's.

## What remains, and why

- Fig. 3 has one wall-and-bench pair, not two or three: no other copy of a Konark sculpture by a named Odisha carver has an open photograph.
- Fig. 9 is still khondalite from Andhra Pradesh: no open photograph of a Konark or Odisha khondalite specimen.
- No Odia script in Fig. 7 (G06, named).
- Fig. 8 draws no lattice (G05): it draws the stated share instead.
- The masthead's told-twice count (9) is the sanctioned retelling.

## Tokens and minutes

About 1 hour 35 minutes of wall time on 2026-12-10 (07:50 to 09:25 IST by the machine's clock), one agent, no subagents, five quick renders (one cancelled). Tokens: roughly 1.5 million read (the brief, review, skill, lessons, storyboard sections, chapter markup, about 40 photographs and contact sheets, five renders' gates and screens) and about 120,000 written; the session's own meter is the authority. Gate cost: five fact proposals, about 0.007 USD.
