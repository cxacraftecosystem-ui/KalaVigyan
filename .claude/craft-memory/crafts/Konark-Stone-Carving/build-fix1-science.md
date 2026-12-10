# Fix round 1, lane science: notes

Branch `craft-lane/ksc-science`, worktree `C:/dev/IIT/kvb-ksc-science`, 2026-12-10, about 07:30 to 10:45 IST. One agent, no subagents. Owns `01-answer`, `04-inside`, `05-block`, `figures/fig-one-blow.js`, `figures/fig-wet-test.js`, the four `ksc-lens-*` pictures and their `credits.json` entries. Research log: `research-fix1-science.md`.

## Defects

| Defect | What was done |
|---|---|
| **D3** Fig. 1 icons | Rebuilt. Four blocks traced from held photographs (khadi from the workshop's pale block, kochila from the chlorite schist specimen, sahana from the film's pink block, muguni from the base of the black stone piece), each filled in its sampled token with a speckle filter, its top lit and its side shaded, and its own veins or foliation traced on it. The wooden mallet and the iron hammer are cut from their Fig. 40 grid photographs by contour (OpenCV on the mask, simplified), scaled by each grid's inches, and drawn at one scale with each other and with a chisel traced from the chisel grid photograph; each strikes the chisel along its axis. Each block carries what the blow did (khadi: groove and curl of powder, powder at its foot; kochila: a shaved flake; sahana: a notch and a chip; muguni: crater, cracks, a chunk and a fragment). Each strike has a lens: sheets parting before the edge on the soft stones, the edge stopped against grains with a crack round them on the hard ones, from Agra's wear fact `4800f2a2` and Fig. 13's scale. Under the drawing, a row of four photographs of the stones themselves, close (`ksc-lens-*`: the workshop's pale block, Konark's chlorite Surya, Konark khondalite in the Indian Museum, Khiching's temple stone), each captioned without naming a Centre stone. Labels sit left of the strikers; each note is `keep`; the strike toolbar is inside the drawing; the floating "All 4 stones" table is gone (the drawing's desc holds every value). |
| **D26** (ch. 1's half) | The opener no longer retells masthead sentence 3: the lede is D'source's soapstone against sandstone (`edb33abe`). `17301c64` stays in its home, Fig. 1's notes, in other words. The masthead's half is the work lane's. |
| **D4** ch. 1, 4, 5 | See "Research" below: ch. 1 4 → 7 sentences, 6 → 12 works; ch. 4 17 → 32, 9 → 17; ch. 5 9 → 21, 6 → 15. |
| **D5** Fig. 13 empty lenses | No open micrograph of an Odisha carving stone exists that the searches found (log: Commons, Openverse, scholarly; one CC BY Boringpadar paper read, its plates are ore). The storyboard's fallback taken: "draw the cited fact another way". Fig. 13 (id kept, `fig-micrographs`, since ch. 14 and 16 link it) is now the chapter's scale: Mohs from 0 to 7 with talc 1, a fingernail 2.5, a knife 5.5, a hardened steel file 6.5 (drawn as the traced chisel lying on the scale), quartz 7 and garnet 6.5 to 7.5, the band above the file shaded "harder than the steel"; the four traced stones on the right joined to the minerals their sources name (kochila: "no value"). The kin values are labelled as Varanasi's GI and the geology text on Agra's page. |
| **D9** Fig. 16 | Rests half wiped (range at 50): green where wet, grey under a dry haze; the swatch is the chlorite schist's traced lump; the note says plainly that chlorite's colour stands in for serpentine. The "in section", emery and oil panels are cut; those facts are notes. Script reads `data-x0`/`data-w`. |
| **D12** Fig. 18 icon ring | One block (traced from the film's pink block) drawn four times, the test on the block each time: 1 look (veins read, three pebbles dashed, unseen), 2 wet (half wetted), 3 strike (chisel, notch, chip), 4 turn (faces 1 and 2 numbered, 3 and 4 below and behind, an arrow about the long axis). |
| **D32** Fig. 15 | Labels moved off the hill (to its right). Both blocks now carry the traced murti pencilled inside, the vein across its neck: thick holds, thin splits with the head's part lifted. The drag lab is not built (time); the split state shows the consequence Fig. 77 names. |
| **D35** Fig. 21 bell curves | Redrawn on Fig. 52's base: the district outlines and the marks at district centres copied from `11-land.html` as paths, Kendujhar, Jajpur and Cuttack shaded, a core drawn at each (Keonjhar's two mountains, one cracked; Sukhuapada cracked, brittle; Gobindapur clean, mined instead), labels with each stone's fate. |
| **D37** Fig. 20 units | Prices read "₹4000–4500" and "₹2000–2500", each with "(a quintal)"; the note says the carver named no unit and that the bracketed unit is the field meeting's, where the same sums are prices then and now (links Fig. 64 and the differ board). No figure number is typed. |

## Figures rebuilt

| Fig. | Id | Form | Facts drawn | Traced from |
|---|---|---|---|---|
| 1 | `fig-one-blow` | four struck blocks, strikers at one true scale, a lens per strike; four photograph lenses | 17301c64, 4202c465, a3d4627c, 6de2355b, 7687427a, 7e4e9aa0, 4800f2a2, 4c8dcb82, 748abd48 | blocks: `workshop-film-two-carvers-hands-pale-block`, `chlorite-schist-specimen-geodil`, `workshop-film-pink-block-roughing-out`, `workshop-film-black-stone-openwork-figure`; strikers: `field-wooden-mallet-grid-056d71731965`, `field-iron-hammer-grid-a281ef5ca3ab`, chisel `field-chisels-grid-b8e7480df7b1` |
| 13 | `fig-micrographs` | Mohs scale with the steel file on it and the four traced stones | 748abd48, 4c8dcb82, cd623aba, 50c964d2, 9aac0aa5, e5c102d3, 1e0c0f70, 2fe1f72e | stones as Fig. 1; chisel as Fig. 1 |
| 15 | `fig-water-vein` | two traced blocks with the murti and a vein at the neck; the hill | 8968cb01, 8493a4b2, 4eb7ab32 | block: pale block; murti: Fig. 32's tracing (copied path) |
| 16 | `fig-wet-test` | one lump half wetted, a wipe slider | 6010b815, 67517f45, d401d221 | lump: chlorite schist specimen |
| 18 | `fig-four-tests` | one block four times | a7606e41, 4080d41e, 7687427a | the film's pink block |
| 21 | `fig-which-mountain` | Fig. 52's district map with cores | abe2be57, 80762ac5, d6f74725, 2bdf9f2d, a5c7ff08 | Fig. 52's paths |

Figs. 14, 17, 19, 20 keep their drawings; 14 lost its Mohs note to Fig. 13 and gained the wear ratio (`6d0f097b`); 19 gained two notes; 20 its units and one note.

## Research

Proposals `ksc-fix1-science-001` to `-022`: **11 published, 11 refused** (10 NOVELTY, 1 DUPLICATE of another lane's same D'source line). Kin facts cited as labelled comparisons: 18 (`research-fix1-science.md`).

| Chapter | Sentences before → after (target) | Works before → after (target) |
|---|---|---|
| 1 The answer | 4 → 7 (6) | 6 → 12 (7) |
| 4 Inside the stone | 17 → 32 (28) | 9 → 17 (12) |
| 5 Reading a block | 9 → 21 (23) | 6 → 15 (12) |

**Ch. 5 stays 2 sentences short (named gap).** Every stone-judging line in the Centre's transcripts that is not held was sent (001, 002, 003, 005, 007, 008) and refused by NOVELTY as covered by the held transcript facts; the 261-minute session and the Mohapatra interaction hold no further judging lines; the DI study, the EPCH report, OrissaPOST's quality reports and the GI journal's archived copy were read for selection and quality lines, and what they hold is held. No source outside the Centre's record found describes how an Odisha carver judges a block.

**New works the page did not cite before (6):** D'source, *Stone Carving - Bhubaneswar, Orissa: Making Process* (the page's own work: facts 55f75063, 6a56bf6e, edb33abe, 061239a4); and five works through kin facts: *2.6 Mineral Properties, Physical Geology* (9aac0aa5), *Wear by hard particles* (4800f2a2), *The Effect of Rock Properties on the High Stress Abrasive Wear Behavior of Steels* (6d0f097b), NABARD's *Varanasi Soft Stone Jali Work* (4eb7ab32), *From megalith to monoliths* (71a190a1, 2b780875). **Said plainly:** only one of the six is a work of this page's own; the kin works do not count toward "works of its own". The own-works shortfall stays with the other lanes.

## Sources for the lead

```json
[
  {"url": "https://dsource.in/resource/stone-carving-bhubaneswar-orissa/making-process", "class": "craft documentation", "grade": "C", "title": "Stone Carving - Bhubaneswar, Orissa: Making Process (D'source, IIT Bombay)"}
]
```

## For other lanes

- **work lane (`masthead-lede.html`, the masthead's half of D26):** masthead sentence 3 still retells `17301c64` and `7687427a`; ch. 1 no longer opens on them. The masthead's layout rules (`.kv-mast:has(+ #answer) …`, the 2-column parts list behind D25's blank column) live at the top of `01-answer.html`'s style; tell me or the lead what they should become and they will be changed there.
- **work lane (`03-stones.html`):** `1ac5f421` (Dhakotha colours and soft granite) is close to `f7e28c63` (Fig. 13) and `6e184adc` (Fig. 16); if Fig. 7 or 12 cites `1ac5f421`, keep its soft-granite half to a link to Fig. 13.
- **making lane:** the 261-minute session, line 2292 (`docs-text/expert-interaction.txt`), "sand comes out from inside the stone, inside the soft stone. So due to the sand, it becomes completely blunt", is D34's line; I sent nothing from it. D'source's tools page (`…/tools-and-raw-materials`) lists a red oxide solution for stencils, wax polish, Araldite and diamond-tipped tools from Rajasthan; the DI study's lines 297-300 (soft stone hard to get beyond 3 feet) and 329-332 (soft stone at 350 a quintal from the mines, 500-600 locally) bear on Figs. 23 and 26.
- **people lane (`17-kin.html`):** this lane now cites the kin facts listed in `research-fix1-science.md` (`4c8dcb82`, `cd623aba`, `50c964d2`, `ccc8e61f`, `9aac0aa5`, `4800f2a2`, `6d0f097b`, `4eb7ab32`, `4d876a1d`, `7db143e9`, `929eb7f5`, `6c81a64c`, `341fd3a7`, `71a190a1`, `22c17098`, `b725de0a`, `36cf169e`, `2b780875`); the kin chapter should not cite them again.

## For the lead

- Pictures added: `ksc-lens-pale-block`, `ksc-lens-konark-chlorite` (Commons, G41rn8, CC BY-SA 4.0, newly downloaded), `ksc-lens-konark-khondalite`, `ksc-lens-khiching-stone`. Three are crops of held pictures no chapter placed (`workshop-film-two-carvers-hands-pale-block`, cropped clear of the hands; `museum-indian-museum-surya-shiva-konark-khondalite`; `khiching-kichakeswari-temple-carving`): those three full pictures should stay unplaced, or the lens goes.
- The stitch needs no new `--with`: every kin fact is on the five pages already named.

## Quick renders

| Run | Commit | Gates | Checks on my chapters |
|---|---|---|---|
| 48461153700 | 015accb5 | all pass (99 figures, 750 of 750 cited, 147 sources, 0 console errors, no overflow, no accessibility failure, first load 1.32 MB) | blank 0, small labels 0, targets 0, dark strokes 26 (all in my figures: outlines on light stone, grain at reduced opacity, translucent overlays above the grain), told twice 9 (the masthead's) |
| 48462656096 | 3bf43541 | all pass | dark strokes 10; Fig. 18 wide and narrow; Fig. 21's labels clipped at 360 (seen in the screens) |
| 48463690056 | 164ddd75 | all pass | dark strokes 2 (a lens grain on muguni, the wet-test streaks) |
| **48464497391** | **6f976bfb** | **all pass**: 99 figures, 753 of 753 cited, 148 sources, 0 console errors, no overflow, no accessibility failure, first load 1.31 MB (3.29 MB after scrolling, accepted) | **blank 0, small labels 0, targets 0, dark strokes 0; told twice 9, all the masthead's sanctioned retelling** |

## What remains, and why

- The page's own works: this lane adds one (D'source); the other five new works come through kin facts.

- Ch. 5 two sentences short of 23 (named above).
- Fig. 15's drag (move the murti to dodge the vein) and Fig. 1's mallet/hammer swap are not built; both figures are complete at rest.
- Fig. 13 is not a micrograph: none open exists for these stones that the searches found.

## Tokens and minutes

About three and a half hours of wall time, one agent, four quick renders. Tokens: roughly 1.3 million read (the brief, review, skill, lessons, storyboard sections, the chapters, citations, transcripts, sources read through the MCP, screenshots and previews) and about 110,000 written; the session's own meter is the authority. Gate cost of 22 proposals: about $0.10.
