# Konark Stone Carving: build lane strike

Lane strike, 2026-12-09, worktree `C:/dev/IIT/kvb-ksc-strike`, branch `craft-lane/ksc-strike`. One agent, no subagents. Owns the masthead (`masthead-lede.html`, `masthead-picture.html`), `01-answer`, `03-stones`, `04-inside`, `09-tools`, and `figures/fig-one-blow.js`, `fig-stone-names.js`, `fig-temple-stones.js`, `fig-wet-test.js`, `fig-two-kits.js`. No new pictures were added to `img/`, so `img/credits.json` is unchanged.

## Sentences

106 cited sentences against the lane's target of 134: masthead 6 (target 6), answer 4 (6), stones 57 (58), inside 18 (30), tools 21 (34). Every sentence cites published facts read whole from `citations.json` after `--fetch`; each fact sits in one figure, and the other figures name it in a phrase with a link. Chapters 4 and 9 stay short because research did (`research-gaps.md` 9.3 and `research-e.md`, "Named gaps"): G07, G10 and G19 for chapter 4; G12, G15, G16 and G18 for chapter 9. No fact held for these chapters was left out.

## Figures

| Fig. | Id | Form as built | Facts drawn or cited | Gap, or a change from the storyboard |
|---|---|---|---|---|
| 1 | `fig-one-blow` | The signature lab: four blocks in the carvers' order, each in its sampled colour and already struck, its striker above (wooden mallet over khadi and kochila, iron hammer over sahana and muguni), the outcome under it: groove and powder curl, shaved flake, lifted chip, crushed crater with a flying chunk. A stone picker and "Strike" replay the blow (striker drops, chips fly to rest); 2 by 2 at 360, one row of four from 1200 px. | 17301c64 (lede), 4202c465 (dek: soft, semi-hard, hard), 7687427a, 7e4e9aa0; draws a3d4627c, 6de2355b | The lens (G07) is dropped: no source ties the minerals' hardness to a steel edge for these stones. The hammer-on-khadi toggle is dropped: no fact says what it does. 7e4e9aa0 is homed here, not in Fig. 14 (both are this lane's). 41f4d626 stays in Fig. 17 and is linked. |
| 7 | `fig-stone-names` | A typographic bridge: each carvers' name, its colour sample (or the no-reading cross-hatch), and every rock the sources give it, with the source named on each branch; khadi, sahana and muguni fork and carry the sources-differ hatch. A toggle shows only the forked names. | a3d4627c (dek), 29aff0d5, cedf2a86, 252096ab, 0a5dc98c, 9a95bad2, 19ea9e56, 69f32b52, 1ac5f421, c2dbf258, a60cfa41, 3a4089ab, 1f66491d, 9515d458, e95da041, 3179217e, a9a74bda, 604fd151; draws 4202c465 | G06 (Odia script for the names) is a named gap: the names stand in Latin letters. |
| 8 | `fig-serpentine-sheets` | Two formulas counted atom by atom: serpentine (Mg, Fe)3 Si2O5(OH)4 and soapstone 3MgO 4SiO2 H2O, each atom a dot, Mg or Fe drawn half and half, the counts and the Mg to Si ratio labelled as counted. | cec4de57 (dek), f43b653f, dc6ab7e7, 4723be51, 8432eea7, 092f685f | G05: no sheet structure for Odisha's serpentine, so no lattice is drawn (the storyboard's fallback). |
| 9 | `fig-khondalite` | The Rushikonda khondalite photograph (Andhra Pradesh, captioned as not Konark), and under it the name "quartz-feldspathic garnetiferous sillimanite schist or gneiss" read part by part, with leaders to Jajpur's mineral list. | d840ea52 (dek), c82b8bc2, 06071b11, 79416438, b514715c | G01's origin of the name (the Khond hills) is not held, so it is not said. No hand specimen of Konark khondalite is open (P15). |
| 10 | `fig-temple-stones` | A section: above ground in outline (not to scale) the jagamohana faced in khondalite, a chlorite doorframe, the laterite core of the platform; below ground to scale, the 10.82 m layered foundation over 11.5 m of sand, the 5.5 m stone layers around it and the load spread near 60°. A picker isolates each stone. | e89b1b6f (dek), 53987351, f90ec199, 6aa54c96, acf7d7ef, 07301244, 2ecc11e4, 7c60a67f, a75c92a1, 33df83ed, 1d287748, c39d774d, 2948d986 | No measured plan is open (P26), so the superstructure is an outline. Laterite is drawn in the site's red ochre token, chlorite in the page's chlorite sample; both are said in a note. |
| 11 | `fig-lost-stones` | A column of four beds, oldest at the bottom, each sealed at its top, the carver's own words beside each, and the three generations standing on the kochila bed. | bfb7d580 (dek), 058d00fe, 8049e38f, 80525496 | 6dedf85a (a second carver's account) is homed in Fig. 25 (land) by lane A's log, so it is linked, not drawn as a second column. G04 (is kenduadi Kendumundi?) is said to be unresolved. |
| 12 | `fig-stone-uses` | A rack of six stones, each with its cited use and a size tag. | 80415a43 (dek), d22666e2, b8e656ba, 39b7f93e, 9ab4ff99, 4975cf5c, 9e3f62e3, 090fdce6 | Built as an HTML rack, not as traced objects on blocks: no photographs of the objects by stone are held. The blocks are hatched for no sample. |
| 13 | `fig-micrographs` | Four lenses, each listing the minerals its source names (soapstone, khondalite, Konark's chlorite, pyrophyllite), the mineral the source says softens it underlined. | 1e0c0f70 (dek), e5c102d3 (chapter lede), 8a849942, 8347aebf, e243acf1, 268986df, 3688b867; draws c82b8bc2 | G19: no open thin sections, so these are not micrographs, and the note says so. |
| 14 | `fig-edge` | Two sections of one khondalite surface: the mason's stroke at about 90° shattering the stone beneath, each pass lowering it; the lettering stroke at about 30° cutting beneath; two hard grains labelled with the Orissa Review's Mohs values. | 23fac351 (dek), 748abd48 | G07: no hardness for the chisel's steel, so the edge carries none. 23fac351 was logged for Fig. 41; it is homed here, where the angles are drawn, and Fig. 41 links it. |
| 15 | `fig-water-vein` | Two blocks under the same chisel: the thick vein holds, the thin one has split open; under them the carver's own likeness, water finding its channel down a hill. | 8968cb01 (dek), 8493a4b2 | G09 (what fills a vein) and P22 are open. The murti's tracing (bench lane, Fig. 32) was not pushed, so no murti is placed in the block; the reader's drag of the murti is not built. |
| 16 | `fig-wet-test` | One stone in four surfaces: dry (hazed), worked or washed (green), abraded with emery (colour, pattern, sheen), oiled (a layer in the surface, in section). A slider wipes the dry swatch wet from the left. | 6010b815 (dek), 67517f45, d401d221 | G10: the optics of wetting are not held, so no section of scattered light is drawn. No serpentine sample exists, so the swatch is the page's chlorite sample, as the note says. |
| 17 | `fig-grain` | Two struck blocks of layered stone, one taking the blow cleanly, one throwing off a chunk; two compass dials with the foliation trends of Jajpur (NW to SE) and Khordha (NE to SW, joints aligned). | 41f4d626 (dek), b4e0e1b6, 0d4bf5f6, 3d8fe139 | No source says khondalite splits along its foliation, so the turning block of the storyboard is not built; the two outcomes are the carver's two stones. a7606e41 (all four sides) is Fig. 18's and is linked. |
| 40 | `fig-two-kits` | Thirteen of the Field Repository's grid photographs, each cut by CSS to its tool and scaled from its own grid so that every tool stands at one scale (20 px an inch at 360, 28 at 768, 32 from 1200) on a drawn one-inch grid, in two bands: Jambeswar Behera's and Draupadi Gedi's kits. Each tile is a button that opens the whole photograph at the same scale; lengths are measured from the grids. | e0a30b6d (dek), 7f0b4bb6 (chapter lede), bf8b2a9b, 3895c912, 22b9dc08, 49b46ce3, e6d389a4 | Not true size on screen (a 12-inch file would not fit at 928 px); one shared scale instead. The sandpaper and the seal stones are left to Figs. 37 and 44. Odia names are not put on the tiles: no record pairs a photograph with a GI name. G18 (tuli) is said to be unglossed. |
| 41 | `fig-tagi-gunati` | Three chisel ends in side section: tagi (one bevel), guna tagi (two), muna (pointed). | d666263a (dek), c24e7073, 8f6618df | The cut each leaves and the edge or cut toggle are not built: no fact gives the cuts. |
| 42 | `fig-mallet-hammer` | The wooden mallet and the iron hammer traced at one scale from their grid photographs, with measured lengths and heads. | 6de2355b (dek), 989843ee | G11 (impulse) is open; the note says no weight or force is held. |
| 43 | `fig-blacksmith` | One chisel in four states, iron bar, forged with the carver beside, heat treated (the end marked, no temper colour), at the workshop. | de63b40f (dek), ead50a54, 9be9508a, 956cecbd | G15, G16: no heats or temper colours. Mahabalipuram's quenching is a kin fact and is left to the kin chapter. |
| 44 | `fig-ghasa` | A chisel's edge in three states on the sandstone (worn, sharp with sand, shone with water), and the seal stone's second grid photograph. | a9b2a526 (dek), a2cb93f5 | The note flags lane A's doubt: the 261-minute session may say "blunt". |
| 45 | `fig-diamond-brass` | The diamond tool's working end, magnified: steel, a brass braze layer (drawn yellow, in the site's turmeric token) and diamond particles standing in it. | 1a5b0092 (dek), b22cb620, a65a496a | G12: drawn only as the carver names the parts; said in a note. |

## Masthead

- Picture: `workshop-buddha-head-front-hands` (P1), cropped by CSS to 4:5, no maker named, as the lead decided.
- Lede: the storyboard's six sentences, each citing its home facts (the sanctioned retelling), and "The answer, part by part" linking Figs. 1, 7, 34, 67, 11 and 62 by their ids, as plain links (see "For the lead").

## Renders

| Run | Commit | What it showed | Cleared |
|---|---|---|---|
| 48373540116 | f3e28a44 | (filled below after the run) | |

## For other lanes

- **record, `02-work.html`, Fig. 5:** Fig. 12 (strike) cites 4975cf5c (pink stone only in small pieces). Fig. 5 should draw the pink stone's ceiling from it without a cited sentence, or link `#fig-stone-uses`.
- **land, `06-quarry.html`, Fig. 25:** 6dedf85a (Kendujhri, kochila and green stone closed) stays yours; Fig. 11 links `#fig-quarry-rules`. Fig. 11 cites 8049e38f (stone not extracted for the forest), so Fig. 25 should link `#fig-lost-stones` for it.
- **land, `11-land.html`:** Fig. 7 cites the stone localities 1f66491d, 9515d458, e95da041, 3179217e and a60cfa41; Fig. 52 should draw them as places without a cited sentence. 80525496 (Kendumundi in Mayurbhanj) is cited in Fig. 11; 6639ed7a and befd15f5 are left to Figs. 53 and 52.
- **bench, `05-block.html`, Fig. 18:** 7687427a (the strike tells hard from soft) is cited in Fig. 1 and the masthead; 4080d41e (the stone known by its sound) and a7606e41 (all four sides) are left to Fig. 18. Fig. 17 links `#fig-four-tests`.
- **bench, `08-making.html`:** Figs. 15 and 40 link `#fig-repairs`, `#fig-slice-block` and `#fig-finish` as plain anchors.
- **tail, `19-differ.html`:** Figs. 7 and 41 link `#fig-differ` for the khadi fork (soapstone, serpentine, sandstone), the sahana fork (khondalite, sandstone), the muguni fork (granite, black chlorite) and gunati (double sided chisel, try square).
- **Every lane:** 17301c64, 4202c465, 7687427a, 7e4e9aa0, a3d4627c and 23fac351 are told here; link `#fig-one-blow`, `#fig-stone-names` or `#fig-edge` instead of citing them.

## For the lead

- **Links to other lanes' figures are plain anchors on this branch** (`#fig-kilo-balance`, `#fig-seven-hundred-grams`, `#fig-gi-69` in the masthead; `#fig-quarry-rules`, `#fig-scale-stair`, `#fig-repairs`, `#fig-slice-block`, `#fig-four-tests`, `#fig-finish`, `#fig-differ` in the chapters), because the stitch refuses `data-fig-ref` to a figure that is not on the page. After the merge they can take `class="kv-figref inline" data-fig-ref` and an empty body; the masthead's list keeps its own text.
- **Told twice, by design:** the masthead cites a3d4627c, 17301c64, 7687427a, bfb7d580 and others that their home figures also cite. The check counts the opening as a chapter, so these will show under "facts told in more than one chapter"; the brief calls the masthead the one sanctioned retelling.
- **The stitch's warning** about the GI registry PDF's title (`State_wise_Registered_GI_of_India.pdf`, a source of 81a14b29) needs a line in `source-titles.json`.
- **No new tokens.** Fig. 10's laterite uses the site's `--dye-red-ochre` and Fig. 45's brass `--dye-turmeric`, each named in its figure; the frame may want sampled tokens for serpentine and laterite.

## Tokens and minutes

(filled at the end of the run)
