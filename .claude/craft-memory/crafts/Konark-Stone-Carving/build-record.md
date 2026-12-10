# Konark Stone Carving: build lane record (chapters 2, 12, 13, 15)

Lane **record**, worktree `C:/dev/IIT/kvb-ksc-record`, branch `craft-lane/ksc-record`, built 2026-12-09/10 by one agent, no subagents. Chapters `02-work.html`, `12-history.html`, `13-market.html`, `15-people.html`; scripts `figures/fig-record.js`, `figures/fig-murti-price.js`. No new picture was added to `img/`, so `credits.json` is unchanged: every plate uses a picture the pictures lane already credited.

The chapter files were written by a generator kept in the session scratchpad (`scratchpad/ksc-record/ch02.mjs`, `ch12.mjs`, `ch13.mjs`, `ch15.mjs`, `lib.mjs`): it computes the drawings' coordinates and checks every fact id against `citations.json` before it writes the HTML. The committed files are plain static HTML; the generator is not needed to read or edit them.

## Counts (stitched, `tools/chapter-counts.mjs`)

| Ch. | Chapter | Cited sentences (target) | Works (target) | Figures |
|---|---|---|---|---|
| 2 | The work | 40 (28) | 18 (10) | 5 |
| 12 | History | 64 (50) | 33 (22) | 4 |
| 13 | Market and law | 47 (50) | 25 (21) | 5 |
| 15 | The carvers | 43 (50) | 19 (19) | 4 |
| | **Lane** | **194 (178)** | **57 distinct** | **18** |

Counts after the last commit (`e5be597e`).

Ch. 13 and 15 are short of their sentence targets because their published facts are used up: every fact homed in Figs. 62 to 66 and 72 to 75 by the research logs is cited, except where another lane holds the home (`3973a7f0` Fig. 25, `12bf3b1d` Fig. 57). Ch. 15 was already named 6 facts short by lane G; the four queued lane-G facts that have since landed (`f55a1dbd`, `fffd6867`, `778f178a`, `d33f76ce`) are all used. No sentence was padded to reach a number.

## The traced wheel (pushed first, commit `6bbebeb9`)

Traced from `img/konark-wheel-frontal` (P10) in Fig. 6, `<g class="ksc-wheel">`, unit radius 100 round (0, 0), placed by `transform`. Path ids: `fig-wheel-rim`, `fig-wheel-rim-band`, `fig-wheel-spokes`, `fig-wheel-thin`, `fig-wheel-knots`, `fig-wheel-medallions`, `fig-wheel-medallion-rings`, `fig-wheel-hub`, `fig-wheel-hub-rings`, `fig-wheel-boss`. Eight wide spokes swelling round a medallion at r 43, eight thin beaded spokes at 22.5°, hub rings and axle boss; stone in `--dye-ksc-khondalite` with fixed `--dye-lamp-black` ink (lesson 37). Copied, by `d` only, into Fig. 3 (four wheels on the platform), Fig. 58 (the mark for Konark's building) and Fig. 63 (the carved load). No beads are counted on the rim: the 30 beads are a newspaper's sundial reading (`3f01054d`), told as a claim.

## Figures

| Fig. | id | Form | Facts drawn or told | Gap or departure from the storyboard |
|---|---|---|---|---|
| 2 | `fig-gi-kinds` | five stone shelves of pieces drawn in stone colour: the GI's four kinds, then "outside the four" | fda62360, dc6068c6, 41f73005, dba2a089, 399f8eb2, 4b56939b, c0e5a4ec (+ lede 9136f930, 2bfc66d7; prose 7832da94, 98ffb58a) | Pieces are drawn after the held photographs, not traced one-to-one; no source names their stones, so none is tinted by a stone. The secular shelf copies Fig. 4's two bodies. No press-to-light interaction. |
| 3 | `fig-replicas` | the temple as a chariot in elevation, five numbered places its copied motifs come from; the wall wheel and a stone copy side by side as photographs | 78bf6a55, ada0bde5, 54afeeca, 87044a94, e57d16f8, 4c63973e, 06fca810, d7da2636, 22ffad30, 8031ad94, 6f2fd135, 89a5e13a, 1120dc18 | One photograph pair, not three: the only carver's copy of a Konark sculpture held is the wheel at the National Science Centre (P31). The wall/bench toggle was not built. |
| 4 | `fig-dance-poses` | two bodies in stone colour with their dashed axes: tribhanga with its three bends lettered, chowk; the wall's dancers as a photograph beside | bbb6023c, ee99db6b, cc83c0a6, 6bb39f04, ef9ce101, bf28e5ce, 98e68cab, 2878ad37 | Drawn as diagrams of the two pivots the thesis defines, not traced from single wall figures: the photograph is too small to trace three bodies faithfully, and no source says which wall figure stands in which pose. No stepper. |
| 5 | `fig-scale-stair` | six stone steps falling on a log scale from 13 feet to under an inch; the rains' 1-foot ceiling dashed across; pink stone banded on the smallest steps | 45da619f, 23e474be, de486327, 4975cf5c; draws 978f7fba (home Fig. 26, linked) | No size is given for the lentil Durga or the pink stone's pieces, and none is drawn. |
| 6 | `fig-wheel` | the traced wheel, its parts lettered; the chariot's plan with 24 wheels and seven horses, the seventh hatched | 3bfa0079, a4e2849a, 3913a661, ce5a110b, 3f01054d, e33315af | Two disputes told with `differs`: wheels 24 or 12, horses seven or six; seasons and months or a sundial. No press-the-hub interaction. |
| 58 | `fig-record` | a column of stone courses, one a century from the 3rd BC to the 21st, thick where something is dated; solid marks for records, hatched for claims; toggle records/claims | 0fe69ec4, 4e3d8b67, c8726d8f, 8fca9b29, e47cc71b, f4547a59, 5def7714, 1ebcbba1, 4385b522, df56ff68, c613347d, c39755e7, 19df5a14, cf889616, c352c81c, fc8126b4, 81ef58cd, 1a8b9bf2, 4350a750, 569b374a, ee729b77; labels for d792ff27, 384b7008 (told in Fig. 60) and 81a14b29 (Fig. 62) | G65 (Mukteswar's date) stays a named gap. The courses are not proportional in height: a century with more records is a thicker course, which is the figure's point. |
| 59 | `fig-built-carved` | one stretch of wall in three states, the figures crossing the joints; the 1,200-and-12 legend hatched; the mandapa frieze as a photograph | 2948d986, 6a63cf51, b27cf7dd, 84a09b19, 2acf7209 | The figures on the wall are Fig. 4's tribhanga body, not a frieze traced from P9d. |
| 60 | `fig-masters` | two masters on one ruler of years, their teachers above, honours as marks, disputed years hatched; Raghunath Mohapatra's Konark Horse as a photograph | f21eede3, b2afe9a7, 5464b32b, 79dae297, 4da9fe74, 992f50d5, d792ff27, 384b7008, a5a3d861, 44c1cdd3, 3af58fec, 932a7d40, fc8066be, 3d985234, 148c3085, dd6e7921, 7365c327, b3b7840c, d82c4d48, 92abfd72, 9fa1b63b, 778f178a, 07c7536e, 272843aa, e6a6648c | Pravakara Maharana has no column: his one dated event (1975) fell on Raghunath Mohapatra's disputed Padma Shri and could not be labelled at 360; he is told in the notes. Three disputes (D9, D10, D11) and the Jataka Tales' place are `differs`. |
| 61 | `fig-training` | a wall of sixty month-blocks, five courses of twelve, coloured by the course that fills them: four months, six, one year, two, the five a carver says are needed | 3f48e8c0, 591965fd, 52becf94, 42f82655, a5fe6e56, eab8c7d5, 3439f897, 189dee15, a0d49fd8, e8689225, 2e3e4a37, 6b648d52, 8222324a, 00759162, 3d9bd5b9 | The storyboard's map of the three centres (D4) was not built: the land lane's base map (Fig. 52) was not pushed. The places are named in the notes. The half-carved murti per length was not drawn: no source says how far a course carries a learner. |
| 62 | `fig-gi-69` | the GI's record cut as ten lines on a khadi-coloured tablet, the last, 8 April 2027, an open dashed course; two marks for the two users | 81a14b29, 3a8c554a, 577e0d04, dbec8b8f, d785b094, 93bd4e83, 1af62301, bbbc074c, 0a182cc1, be2a68c1, 4bb83c8a | G68 (the renewal's status) is shown as the open course. |
| 63 | `fig-block-not-god` | one truck at one checkpoint twice: a raw block with the bar down; a carved wheel with the bar up | c470d1f8 (its quotes shown whole as the carver's words), cc696686 | The carved load is drawn smaller than the block, not "the same mass": Fig. 34 says carving removes most of the stone. G27 (the rule) is open and said so. Static, no carve button. |
| 64 | `fig-murti-price` | a stone stele in rupees: the computed labour range hatched, 8 days at ₹1,000 built up its shaft with the ₹500 margin; the EPCH's two list prices marked; buttons for 8 or 15 days and ₹500 or ₹1,000 | 743671ab, b0bf5300, f5198f21, 86849137, 7b281826, d07c5f69, 1dba4a34 | The stone's ₹60 a kilo is not added: no source gives a piece's weight. The labour sums are labelled computed. |
| 65 | `fig-how-sold` | thirteen roads from one bench into four bands: the town, Odisha, India, abroad | 3e4a20f8, ecdbbf55, a5801160, f787ff7c, 0a01f9c6, 66a64b5b, 3fea4bbd, 1898a066, b26d2581, 0a2c8f5a, 48886dc4, 81ecbe1b, d6493e61, 7852a8e3, a87ff818, 6555322b, 1333244c, e21d5b3e | Bands of reach, not the storyboard's map (D4 is the land lane's). |
| 66 | `fig-who-buys` | four rooms, each with its piece: a temple niche, a home shelf, a hotel's door, a procession | bcfb8592, 3e51cc98, 1db51c54, 712fc799, 922b8fe6, fe7617f1, 02ca8220, 011d6c4d, 416dfdb2 | No press-a-room interaction. |
| 72 | `fig-in-their-words` | seven carvers' voices on stone panels in three themes, each the verbatim quote from `citations.json`, credited as `supplied-sources.md` says | a979963c, 4de3dbd9, 4c205c8e, eac90adf, f0513f54, 7e456e40, d33f76ce | In English only: every held quote is the Centre's English rendering, so no Odia or Hindi line is shown (the tail lane's Odia reading is separate). The interviewer's questions inside two facts' quotes are left out. No listen buttons. |
| 73 | `fig-forty-five-families` | two plans of 45 plots on winding lanes: a carver's 15–20 of 45 families, the association's 28–30 of 40–45 | 0b616538, 02cd90b1, a3cb2054, 105c9111, d2052ab1, 924902cc | Drawn at rest with both counts; no toggle. |
| 74 | `fig-how-many` | fourteen stone courses, each as wide as the log of its count and labelled with what it counts; the four state totals edged as differing | cb5fffb0, df00fe96, 1f556426, c65e8f75, 8fc435f3, acac7666, fffd6867, 1d0a8c95, 46b100ec, 1e19fa99, ed525f0d, f9a6b982, c4ba44fd, 7534c05e, c68ec2f5, 9e0cec68, 8d77d8ab, 70f24443, 8b8bde1c, 991c0ab5; draws 1af62301 (Fig. 62) | G69 / G-C: no census count exists; the four totals differ and are drawn so. |
| 75 | `fig-young-leave` | a bench with five dashed roads away and four solid roads back | 09c0296a, 03a1514b, e5af9bbd, 2e4ee3b0, e526eb50, b6c996b6, 16e54fe0, 93d4834b, 17ff8a5e, 3194860b, f55a1dbd | The bench is drawn, not traced from a still (the stills with people are not used: no age is recorded). |

**Openers.** Ch. 2: the grey relief panel in its box (`workshop-film-grey-relief-panel-in-box`, the EPCH's "story bases in frames"). Ch. 12: the Dhauli elephant (P51); the 1848 Fergusson lithograph beside the colonial-neglect sentence. Ch. 13: the workshop's display of carved pieces (P53). Ch. 15: the small pale seated figure (`workshop-film-white-seated-figure`), **not** a carver at work: the lead's decision says the page shows no one whose age is not recorded, and no carver's age is recorded in the transcripts or the dossier, so no photograph of a person is used in these four chapters (P58 is left for the lead to decide).

## Where these chapters fall short (said plainly)

- **Interactions.** Of the storyboard's reader actions only two are built: the records/claims toggle (Fig. 58) and the days and day-rate buttons (Fig. 64). Not built: press-to-light in Fig. 2, the wall/bench toggle (Fig. 3), the pose stepper (Fig. 4), press-a-step (Fig. 5), press-the-hub (Fig. 6), step-through (Fig. 59), carve-the-block (Fig. 63), press-a-road and press-a-room (Figs. 65, 66), listen (Fig. 72), the two-count toggle (Fig. 73). Each figure is complete at rest without them.
- **Tracing.** Only the wheel is a true tracing. The shelf pieces (Fig. 2), the two dance bodies (Fig. 4), the temple elevation (Fig. 3), the rooms (Fig. 66) and the bench (Fig. 75) are drawn after the photographs, simpler than Bamboo's traced heads; a reviewer may call the shelf pieces plain.
- **Maps.** Figs. 61 and 65 were designed on the land lane's base map (D4); neither uses it (Fig. 65 is bands of reach; Fig. 61 lists its places).
- **Prose density.** Some notes run long at 360 (Fig. 74's "One cluster, counted", seven sentences; Fig. 60's Raghunath Mohapatra note); they are the figure's own facts, not side research, but they read as walls on a phone.
- **Targets.** Ch. 13 is 3 sentences and ch. 15 is 7 short of target (above); both have used every fact the research homed there.
- **Voices.** English only (Fig. 72): no held quote is in Odia or Hindi.

## Renders

| Run | What it showed | What was fixed |
|---|---|---|
| `48376292554` (commit `a1ac3887`) | Every hard gate passed (23 figure elements on the four chapters, 192 citations all resolving, no console error, no overflow, no accessibility violation). Checks: smallLabels 0, smallTargets 0, toldTwice 0; **blankColumns 2** (the voices' three-column grid, Fig. 72); **darkStrokes 19** in my figures: lamp-black open lines on the dark panel (Figs. 2, 3, 6, 63, 66), the khadi line token over stone fills (leaders, plan wheels, the pink band, Fig. 2's inner lines), the claim marks' differ stroke on the record's courses, faint grid lines and band edges (Figs. 60, 65), the tablet's cut lines and the price stele's margin edge. | Voices set as balanced columns (`columns: 2 20rem`, each voice unbroken); every line split into "on the panel" (line token) and "inside the stone" (lamp-black); the wheel's knots kept inside the thin spokes; leaders start outside the bodies and columns; plan wheels filled sahana, unstroked; band and margin strokes dropped; the masters' grid became axis ticks; claim marks edged in lamp-black. Fig. 3's horse now the shelf's horse silhouette. |
| `48377219805` (commit `55026853`) | Every hard gate passed (weight too). Checks: blankColumns 0, smallLabels 0, smallTargets 0, toldTwice 0; **darkStrokes 2**: two lamp-black inner lines that ran off the stone onto the dark ground (the seated god's base curve, in Figs. 2 and 66; the arched figure's arms and the elephant's ear in Fig. 2). | Those three inner lines removed. Fig. 62's note sentence that retold the tablet's four 2007-08 dates (`dbec8b8f`) dropped; the fact stays in the tablet's `data-facts` (lesson 57). |
| `48377879140` (commit `e5be597e`) | **Clear.** Every hard gate passed (figures, citations, console, overflow, accessibility, weight); page digest `8d27710820d054f5`. Checks in these chapters: blankColumns 0, smallLabels 0, smallTargets 0, darkStrokes 0, toldTwice 0. | nothing left open by a check; the screens were looked at for runs 1 and 2 (1440 light, 360 light and dark) and the layout fixes above came from them |

## For other lanes

- **land** (`11-land.html`): Fig. 73 links `#fig-pathuria-sahi` and Fig. 63 links `#fig-stone-road` as plain links, since the stitch refuses a `data-fig-ref` to a figure not on the page; once merged, the integration lane can make them `kv-figref` links. Fig. 5 links `#fig-carver-stock` the same way.
- **strike** (`03-stones.html`): `399f8eb2` (the popular motifs) is told in Fig. 2 and `4975cf5c` (pink stone's small pieces) in Fig. 5 as a note; Fig. 12 should link them, not retell them.
- **bench** (`08-making.html`): no murti tracing was pushed when these chapters were built, so Figs. 59 and 2 copy Fig. 4's tribhanga body and Fig. 63's carved load is the traced wheel. If the integration lane prefers the murti there, copy Fig. 32's paths into `fig-built-carved` and `fig-block-not-god`.
- **tail** (`19-differ.html`): the disputes these chapters tell with `differs` and could feed the board: D8 (the wheel), D9–D11 (Raghunath Mohapatra's honours), D16 (Pathuria Sahi), D19 (the counts), D20 (the craft's age), D21 (the training centres), wheels 24/12 and horses 7/6, the inspection body (journal against application), the Jataka Tales' place (Dhauli against Milton Keynes).
- **all**: facts used here that no storyboard figure named, so another lane may also reach for them: `9136f930` (GI accepted goods), `98ffb58a` (the name Konark), `a5a3d861` (Sudarshan's museum and village), `e6a6648c` (Pravakara Maharana's home), `319b48ca` (Tagore), `4285ec54` (the builders' progeny). Search the stitched page before citing them again.

## For the lead

- The masthead's sentence 6 (the GI) should link `#fig-gi-69`; the history rail labels the GI only as a mark.
- `--with` kin crafts: none of these chapters cites a kin fact.

## Tokens and minutes

About 3 hours 30 minutes (23:45 to about 03:15 IST), three quick renders. Tokens: about 350,000 read and 95,000 written, estimated from the conversation's length; the session's meter is the authority.
