# Konark Stone Carving: fix round 1, lane people

Branch `craft-lane/ksc-people`, worktree `C:/dev/IIT/kvb-ksc-people`, 2026-12-10. One agent, no subagents. Chapters 12 to 19 (history, market, dust, carvers, what if, kin, reading tools, the differ board). Research log: `research-fix1-people.md`.

## Defects

| Defect | What was done |
|---|---|
| **D1** Fig. 71 | The dek no longer names the traced carver: "One carver at work, traced from a still of the Centre’s 2026 workshop film. The seven hurts are several Odisha carvers’ words, not his". The still beside the tracing (which named him in its caption and alt) is taken out; a line under the drawing credits only "a still of the Centre’s 2026 workshop film". The picture file stays in `img/`, unused. |
| **D2** chapter 15's opener and every frame of Draupadi Gedi | The opener is re-cut from the original Drive photograph (20261116_113239.jpg) to her hands, the mallet and the relief, the crop starting below the chin; new files `workshop-draupadi-gedi-hands-mallet-relief-500/960.jpg`, the old full-face files and their credit removed. The caption keeps her name as the relief's maker. Checked every other picture of her: Fig. 88's steps 3 and 4 (`-mallet-and-chisel`, `-badge-and-stone-powder`) show hands, sari and badge only (the badge reads "Draupadi Gedi, Master Artisan, Stone Craft", no portrait); Fig. 40's tool photographs show no person. No quote on the page is attributed to a named person; Fig. 72's photograph of a named carver is gone (see D16). |
| **D42** | Cut "A primary school dropout" (ch. 15) and "He lives at Sujanagar near Gop, in Puri district" (ch. 12); also cut "whose father carved wooden figures" (Pravakara Maharana, family) and, in the kin chapter, "his wife is quoted saying" (now "a report from Mysuru says"). |
| **D13** Fig. 64 | The murti of costs: the page's traced murti (Fig. 32's silhouette as a clip, its pen outline on top) is filled from its base, one band for each day of labour, the ₹500 margin as a dark crown; its height reads ₹0 to ₹16,000 on a ruler beside it; dashed lines cross it at the EPCH's list prices (₹8,500 sandstone, ₹10,000 granite). At rest 8 days at ₹1,000 fill it exactly to the sandstone price. The day and rate buttons rebuild the bands (`fig-murti-price.js` rewritten). Stone is not drawn: no source weighs a piece, said under the drawing. New fact `8eb6a5ef` (Khiching stone, a 6-foot stone 1.5 lakh at retail) in the stone note. |
| **D14** Fig. 66 | Four rooms, each with its cited piece drawn: a temple niche holding the traced murti above a dashed 12-inch line, a home shelf with it below the line (`3e51cc98`), a hotel's doorway with a stone Dola Vimana, and the vimana on its carrying poles at Dola Purnima (`712fc799`). The vimana is traced from a Commons photograph of Dola Jatra at Fategarh, Odisha (DashNistha, CC BY-SA 4.0), credited under the figure as a festival vimana of wood and cloth, the carver's own not photographed. New fact `d95abe00` (Radha-Krishna pieces for temples and festivals; a kunja for a Bhubaneswar matha). |
| **D15** Fig. 69 | Two benches at rest, one above the other, both the carver traced for Fig. 71: by hand, with a small cloud at the chisel; by machine, a cutter in the chisel's place and a large cloud reaching the face, with the cloth on four sides, the water with the cutter, the syringe and the fan each drawn where it acts and labelled. The buttons now light one part (`fig-two-clouds.js` rewritten); nothing is hidden at rest. |
| **D16** Fig. 72 | Six voices in four themes (the stone, the work, machines, the young), each set as the transcript's line in the language spoken (Odia in Odia script; Odia written in Devanagari letters, said so; Hindi) above a clean English rendering, both cited, with the locator. The garbled pension and I-card lines, the family line and the named carver's photograph are gone; the Pathuria title voice moved to Fig. 73, the stipends voice to Fig. 75. Fonts for the two scripts load on demand (`fig-in-their-words.js`). New facts `07d6b8bd`, `29b719d3`, `1fa1188d`, `3f725e25`; two more voices were refused by NOVELTY and left out. |
| **D17** Figs. 73 and 74 | Fig. 73: one lane of Pathuria Sahi from the temple wall, drawn twice with 45 house fronts on its two sides, carving houses in stone colour and the uncertain ones hatched, once per count. No lane plan is held (Fig. 55 is a map of the three towns), so the lane is drawn as counts set along a lane, said in the desc. Fig. 74: the fourteen counts notched on one stone log ruler (1 to 100,000), each with a leader to what it counts and who counted, and when; state-wide counts emphasised. |
| **D24** Fig. 61 | One stone ruler of five years, with each length measured off from zero as a dimension line: five years (needed), two years (the courses once, at Bhubaneswar, Konark and Balasore), one year (district and master courses, Baulagadia from 2015), four or six months (the three now; the four-to-six stretch hatched; Balasore's 4-month design course). |
| **D28** Fig. 84 | Agra's piece is now traced from the inlaid-plant photograph Agra's page shows (Agra Fort, Vijay Tiwari09, CC BY-SA 4.0, credited in the note): black stone leaves and stem, red flowers on white marble. The grid is 2 across at 360 with Odisha's block full width, about half the earlier scroll. **Stays in part:** Mysuru, Mahabalipuram and Varanasi have no photograph on their KalaVigyan pages (`get_page` layout is empty), none is in the Centre's Drive, and Commons and Openverse returned none of their pieces I could license and trace in the time; their blocks stay drawn from their facts. |
| **D29** Fig. 60 | The two columns re-laid: Sahoo's labels to the left of his line, Mohapatra's to the right (ending by x 306 of 328), heads anchored apart, the decade marks centred between the columns, so "1974 or 1976 PS" and "2013 or 2018 PV" sit whole and "1940" clears "1939 born". |
| **D30** Fig. 68 | The vertical "respirable" and its bracket moved to the right edge of the two respirable frames, with the label set horizontally under them. |
| **D31** Fig. 70 | The dial's numerals moved inside the ring, clear of the arc. |
| **D33** | Fig. 71's hurt list now splits across both note columns; the 1848 lithograph is set in the column under its sentence instead of in the margin; the what-if cards are centred 4 + 3 (and 2 + 2 + 2 + 1 centred below 1024 px) with flex, so no empty slot. |
| **D38** | The tablet is headed "Application 87 · certificate 69". |
| **D40** | 28 Odia sentences: two more words that can mislead (muguni, gunati) and four more chapter lines (price, the two clouds, the voices, the water vein), each with its English. Still labelled machine-translated and unchecked. Hindi is not added: the lead dropped it; the storyboard's Fig. 90 line still names Hindi (for the lead). |
| **D41** | Two Odisha sources: the NHRC note holding up Orissa's Silicosis Board (`b619ebac`, in "Not counted in Odisha") and Odisha's draft OSH Rules of 2021 declaring work on stone with free silica dangerous (`41cc6374`, replacing the Thai sandstone note). The other Thai figure (measured silica) now says it is the nearest measurement found and that none has been made at an Odisha bench. No Indian study measuring soapstone or khondalite dust was found (searches in the research log). |
| **D46** | When Fig. 76 shows the murti in muguni, a khadi-coloured plinth now stands behind it, so the dark murti reads on a light ground in both themes. |
| **D47** | **Stays.** Fig. 63's trucks are unchanged: a pictures search found no open photograph of a stone truck in India to trace, and the time went to the severe defects. |
| **D4** (ch. 15, 18, differ) | Met: see the counts below. |

## Figures rebuilt

Fig. 60 (relaid), 61 (ruler of years), 64 (murti of costs, traced murti), 66 (rooms with traced murti and traced vimana), 68 (label moved), 69 (two traced benches), 70 (numerals), 71 (unnamed, still removed), 72 (voices in their languages), 73 (lane of house fronts), 74 (log ruler), 76 (plinth), 84 (Agra traced, 2-across grid); the differ board (42 cards), the glossary (32 words), the retelling (28 Odia sentences).

## Research, by chapter (cited sentences / works, stitched page)

| Chapter | Before (743d9d70) | After (7244ba84) | Target |
|---|---|---|---|
| 12 History | 63 / 35 | 62 / 34 | held |
| 13 Market and law | 47 / 25 | 50 / 25 | 50 |
| 14 Dust and the body | 43 / 11 | 44 / 13 | 34 / 18 (median) |
| 15 The carvers | 43 / 18 | 50 (6 translated) / 19 | 50 / 19 |
| 18 Reading tools | 68 (22) / 17 | 92 (28) / 27 | 79 (28) / 25 |
| Where the sources differ | 38 / 39 | 44 / 48 | 42 / 44 |
| The page | 723 / 137 | 804 / 146 (after merging the making lane) | |

New facts published: 9 (`07d6b8bd`, `1fa1188d`, `3f725e25`, `8eb6a5ef`, `d95abe00`, `2a2392fd`, `29b719d3`, `b619ebac`, `41cc6374`). New works on the page: the NHRC background note and the Odisha Gazette's draft OSH Rules (two works the page did not cite before); the page went from 137 to 142 works on this branch. Ch. 14 stays below the median chapter's 18 works: no further Indian study naming Odisha's stones was found.

## Sources for the lead

```json
{
 "https://nhrc.nic.in/assets/uploads/activity_events/Background%20Note%20on%20Silicosis.pdf": { "kind": "government record", "grade": "B", "group": "Government records", "reason": "The National Human Rights Commission's background note for its national conference on silicosis", "apart": false, "byline": "National Human Rights Commission, India" },
 "https://labour.odisha.gov.in/sites/default/files/2021-07/1003_0.pdf": { "kind": "government record", "grade": "B", "group": "Government records", "reason": "The Odisha Gazette's notification of the draft Occupational Safety, Health and Working Conditions Rules", "apart": false, "byline": "Labour & E.S.I. Department, Government of Odisha" }
}
```

For `source-titles.json` (the NHRC record carries a junk title, lesson 17):

```json
{
 "https://nhrc.nic.in/assets/uploads/activity_events/Background%20Note%20on%20Silicosis.pdf": { "title": "Background note on silicosis, National Conference on Silicosis" },
 "https://labour.odisha.gov.in/sites/default/files/2021-07/1003_0.pdf": { "title": "Draft Odisha Occupational Safety, Health and Working Conditions Rules, 2021 (Odisha Gazette Extraordinary No. 1003)", "year": 2021 }
}
```

Report the NHRC title with `report_site_gap` if the site's record keeps "Microsoft Word - Background Note on Silicosis".

## The lead's three items (after the making lane's merge)

- **The board:** two more disputes in the sources' words, "Sharpened on sandstone, or blunted by it?" (`a9b2a526` against `5ed98bd1`, drawn in Fig. 44) and "Is the diamond held in brass?" (`1a5b0092` against `53f7dea1`, drawn in Fig. 45): 44 cards.
- **Kin:** chapter 17 cites none of the thirteen kin facts chapters 8 and 9 now hold; each kin note now links where its comparison sits (Figs. 33, 36, 39, 41, 42, 43, 45 by id).
- **Glossary:** *matha* (`3024d7bd`, Fig. 37) and *peedha* (`b3bd97fb`, Fig. 32): 34 words.
- `deploy/craft/Konark-Stone-Carving` (27f7ea68) merged into the lane (7244ba84); `index.html` settled by stitching.

## For other lanes

- **science, `04-inside.html`:** chapter 14's Fig. 68 used to link `#fig-micrographs` for the stones that hold quartz; it now links `#fig-khondalite` (Fig. 9) so it survives if Fig. 13 is dropped (D5). Nothing to change in `04-inside`.
- **bench, `08-making.html`:** Figs. 64 and 66 copy Fig. 32's tracing (the silhouette `ksc-m-s` of the last state and the `ksc-m-pen` outline). If Fig. 32's tracing changes, these copies should follow.
- **making, `09-tools.html`:** the differ board has no "sharp or blunt" card from this lane; if D34's transcript leaves the dispute open, the making lane's sentence in the sources' words can join the board as a 43rd card (the board's counts are in its toolbar and lead).

## For the lead

- `storyboard.md`, Fig. 90: drop "and Hindi" from the language switch, per the round's decision (D40). Not edited here: the storyboard is the lead's.
- `pictures.md`: the opener is now `workshop-draupadi-gedi-hands-mallet-relief` (cropped from the Drive original, no face); `workshop-film-jambeswar-behera-seated-at-work` and `workshop-film-jambeswar-behera-carving-name-card` are unused now (stay in `img/` with their credits).
- The stitch's warnings still name the seven held Wikipedia-only facts the page does not cite (integration note).
- `citations.json` was refreshed with `--fetch` for the stitch and is not committed.

## Quick renders

| Run | Commit | Gates | Checks on my chapters |
|---|---|---|---|
| 48461329259 | 10c084ec | all pass; 759 of 759 cited, 142 sources, 99 figures, console 0, overflow none, accessibility pass, weight pass | blank columns 0, small labels 0, small targets 1 (Fig. 69's "All", 43 px), dark strokes 9 (Figs. 60, 64, 66, 74, 76), told twice 9 (the masthead's only) |
| 48462655536 | cfd7342e | all pass | small targets 0, dark strokes 3 (Fig. 64's axis and price lines over its full-width bands), the rest as before |
| 48463434101 | 7ae0e140 | completed cancelled (superseded by the merge) | not read |
| **48463657019** | **7244ba84** (merged with the making lane, 27f7ea68) | **all pass**: 804 of 804 cited, 146 sources, 99 figures, console 0, overflow none, accessibility pass, weight pass; page digest 15c6f8835f94cda9 | **blank columns 0, small labels 0, small targets 0, dark strokes 0; told twice 9, all the masthead's sanctioned retelling** |

## What remains, and why

- D47 (Fig. 63's trucks) and the rest of D28 (three kin pieces untraced): no open photograph held or found in time.
- Ch. 14 at 13 works against the median chapter's 18: the Indian occupational literature found names Rajasthan, Tamil Nadu and Gujarat, not Odisha's stones.
- The Odia is unchecked by a reader of Odia; the owner arranges one.

## Tokens and minutes

About three hours of wall time on 2026-12-10 (from about 07:45 to 10:45 IST), one agent. Tokens: roughly 2.5 million read (brief, review, skill, lessons, storyboard, chapters, transcripts, renders and rasters) and about 150,000 written; the session's own meter is the authority. Gate cost: 13 fact proposals, about $0.07.

Screens read: run 48461329259 at 1440 light, 360 light and 360 dark for chapters 12 to 19 (contact sheets, Fig. 72 at twice its size), and run 48463657019 at 360 dark for chapter 13 (Fig. 64 after its last change). Each rebuilt drawing was also rasterised locally from its SVG (sharp, no browser) in light and dark before pushing.
