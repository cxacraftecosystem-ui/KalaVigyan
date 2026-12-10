# Konark Stone Carving of Odisha: storyboard

The design of a hand-built monograph for Konark Stone Carving, the stone carving of Odisha (slug `Konark-Stone-Carving`), to beat Bamboo Root Carving, the best page live, over the Kutch Ajrakh floor. It holds the craft's story, nineteen chapters (seventeen of them the craft's own, then the reading tools and the sources), every figure with its one fact, its facts or its gap, its form, what the reader does, how it reads at 360 px and on paper, and why the form beats a stock chart, then the homes, the targets, the pictures and the new ideas. The research it needs is in `research-gaps.md` beside this file, split into four lanes.

Written 2026-12-09 by the storyboard lane. The craft did not start from nothing: the site held 110 cited facts (the GI application and journal, Odisha Tourism, the EPCH project report, the Millennium Post, World History Encyclopedia, UNESCO, the V&A, the district administrations), 32 field photographs of two carvers' tools on one-inch grids, and the Centre's own record of its 4th workshop, *Sristi and Anusandhan: Stone-based Crafts* (November 2026). This lane read all 17 transcribed field interviews with three Odisha makers and the Odisha passages of the 14–15 November field dossier, and proposed 60 facts from them alone (`ksc-sb-001` to `ksc-sb-060`, logged with their proposal ids in `research-gaps.md`, section 6). Read once after the queue drained: **47 published at once, 13 refused** (10 by NOVELTY, 3 by QUOTES); the 3 QUOTES refusals were fixed and re-sent as `b` and all 3 published, so the page now holds **160 facts**. The Drive copy (`C:/dev/IIT/ksc-drive/`) was not yet on this machine when this was written: the film, the volunteers' photographs and the expert–artisan recording are designed for here by slot (P-numbers), for the pictures lane to fill.

## How to read this file

- **Refused keys.** sb-011, sb-012, sb-025, sb-031, sb-038, sb-043, sb-044, sb-046, sb-048 and sb-058 were refused for novelty. Lane A re-sends sb-011, sb-012, sb-025, sb-043, sb-044, sb-048 and sb-058 once, sharpened (`research-gaps.md`, section 7). Until they land: Fig. 1 rests on 17301c64, sb-019, sb-020 and sb-028b (sb-025's "hard stone fractures and chips" waits); Fig. 33 and the differ board's order card wait on sb-043; Fig. 36 draws its grooves from sb-045 and C05 and its boundary from 0451d4a5 and C10 (sb-044, sb-046, sb-048 wait); Fig. 71's shaking waits on sb-058; the differ cards on price and Fig. 64's soft-stone price wait on sb-011 and sb-012. sb-031 and sb-038 are let go: Fig. 34 draws its stages from sb-029 and sb-030, Fig. 39 its warning from sb-037 and C13. sb-028, sb-040 and sb-042 were refused for their quotes and published as sb-028b, sb-040b and sb-042b; the keys below mean those.
- **Fact keys.** An eight-character id such as `a3d4627c` is a fact the site already holds (its full id is in the brief). `sb-NNN` is this lane's proposal `ksc-sb-NNN`; when it publishes, its fact id replaces the key in the build. `C01` to `C96` (some numbers unused) are further facts in the Centre's transcripts and dossier that this lane did not send (the cap was 60); lane A sends them at no source-read cost (`research-gaps.md`, section 5).
- **Gaps** are `G01` to `G72` (numbered by lane, some numbers unused), each with its chapter, its home figure, its field, its lane and its likely sources in `research-gaps.md`. `D1` to `D6` are datasets. `P1` to `P58` are picture slots.
- **(cond.)** marks a figure whose central data is an open gap. Each says what it becomes if the research finds nothing. Nothing is drawn from memory.
- **Research** lines read: **Held** (published or this lane's proposals), **Centre** (in the Centre's record, to send), **Gap** (waits on the named gaps).
- **Forms** are SVG, canvas, three.js or film, written by hand from Bamboo Root Carving's frame and stitch (lesson 9). None is a library kind composed over MCP.
- **The layout.** Every figure that is a drawing with notes uses `.fig-dn` (lesson 49): `.fig-drawing` spans the figure, `.fig-notes` run under it in columns that balance. The "Layout" line of each figure says what is drawing and what is notes. No figure sets a drawing in one column beside its notes in another.
- **Colours** of the stones (khadi white, kochila green-grey, sahana pink, muguni black, serpentine wet green, laterite red) are specimen tokens in `<style id="kv-page-tokens">`, each sampled from a named photograph and tied to the fact that names the colour (lesson 12). Stone stays its own colour in dark mode: lines and labels drawn on a stone keep fixed material ink (lesson 37); strokes on the panel use the page's line token `--dye-ksc-line` (lesson 52).
- **At 360 px**: phone first, 44 px targets (lesson 53), every label a cap height of 9 px or more as rendered (lesson 54), every grid `minmax(0, 1fr)` with `min-width: 0` children (lesson 22), no sideways page scroll. **At 1440 px**: `.fig-dn` keeps drawing and notes level; narrow figures share a row and end level. **On paper**: the still at rest, its words kept as text.

## The rules this design obeys from the first draft

| Rule | How this storyboard keeps it |
|---|---|
| **Research to target before the build** (lesson 48) | Each chapter has its target of cited sentences and works (the table "The targets"), set at or above Bamboo Root Carving's counterpart. Every gap that feeds a chapter names that chapter and its home figure. A chapter short of target with no named gap goes back to research. |
| **One fact, one home, set before the build** (lessons 24, 51) | "Where each central fact is told" names each central fact's one figure. The what-if cards, the quiz, the retelling and the differ board name a consequence and link the home. Research logs each fact with its home (`research-gaps.md`). |
| **No blank column** (lesson 49) | `.fig-dn` everywhere a drawing has notes. Each figure's "Layout" line names its drawing and its notes. Bamboo's round 1 found 16 one-sided blanks; this page plans none. |
| **Labels at 360** (lessons 54, 58) | Every SVG laid out at 328 px for the phone with labels in `.lab` or `.ax` in a `data-fit` drawing, or a second wide SVG from 1200 px. A photograph whose labels are its point (the tool sheets) shows its labelled part whole at full width at 360. |
| **Targets of 44 px** (lesson 53) | Every control `min-height: var(--target)` below 640 px. |
| **Dark mode** (lessons 37, 52) | `--dye-ksc-line` for strokes on the panel; fixed ink on stone. Every fill at 3:1 or more against the dark panel. |
| **Build the designed form** (lesson 59) | Each figure's "Form" line is the form; "If the research fails" is the only sanctioned fallback. The integration lane checks every figure against "New ideas no earlier page had" before the first render. |
| **Prose never retells a figure's labels** (lesson 57) | Each figure's notes hold only what its drawing does not label. |
| **No stock forms** (Bamboo r1 D67) | No bar, column, pie, waffle, area or line chart, no number-line strip, no progress bar, no box tree, no icon tool. Rates and times are drawn on the object they belong to (a block, a murti, a road, a quarry pit). Tools are the carvers' own photographs on their one-inch grids, never icons. |
| **No body drawn from nothing** (Bamboo storyboard) | The carver's body (Fig. 71) and the moving of a block (Fig. 24) are traced from stills of the Centre's own film (P57, P5); until the stills are extracted, the facts stay in type. No mannequin, glove, mask or lung clip art. |
| **Trace once** (lesson 23) | Two tracings, each made once and copied: **the murti** (a 1-foot Krishna, the carvers' own example in sb-026 and 97c531be's process, traced from P3) in Fig. 32, copied into Figs. 27 to 39 and 76 to 83; **the Konark wheel** (traced from P10, the temple's wheel) in Fig. 6, the page's one ornament. No stock deity, no generic wheel. |
| **A picture once** (Bamboo) | The stitch places a picture once; the slot table gives each its one figure. |
| **Credits** | One line per figure, for example "Tools: photographs by Jambeswar Behera and Draupadi Gedi, via the Field Repository, 2026"; "Film stills: the Centre's film *Odisha Stone Carving*, 2026". The film names no artisan the page does not name; no frame with a child (lesson 42). |
| **The attribution** | Fact statements say "an Odisha stone carver at the Centre's workshop": the gate refuses a number no quote holds (Bamboo's rule), so "2026" goes in the source line, never in the cited sentence. The makers are named only as the Field Repository's credits and the workshop name them, and never with a personal detail. |
| **Kin are labelled** | Mahabalipuram's granite, Varanasi's jali and Agra's marble appear only in the kin chapter or as labelled comparisons, never as Odisha's. |

## The craft's own story

In Pathuria Sahi, by the Jagannath temple at Puri, and at Konark, Bhubaneswar, Lalitgiri, Khiching and Baleswar, carvers reduce a block of stone to a god (a92948b8, e1c51a25, 7bc98c4f, 4c63973e). They do it in a family of stones they name by how each takes a blow: ultra soft white khadi, slightly harder greenish kochila, still harder pinkish sahana or baula, hardest black muguni (a3d4627c), with serpentine, pink stone, naali, saan patar and granite beside them (29aff0d5, c2dbf258, 39b7f93e, d22666e2, b8e656ba). The craft's science is the science of what a steel edge can do to each of these: scrape a soft stone, break a hard one (17301c64; G07). Everything else follows: the mallet or the hammer (sb-028), the time (sb-023, sb-040), the waste (sb-029), the dust (sb-054, sb-056), and which stone a family can still get (sb-001).

1. **One blow, four stones.** A carver knows a stone the moment he strikes it (sb-019). On soft stone one can carve with feeling; hard stone fractures and chips on impact (sb-025). Harder stones are chiselled out, softer ones scraped with a flat-edged iron tool (17301c64). Soft stone takes a wooden mallet, hard stone another hammer (sb-028). Why: the soft stones are sheet minerals (talc, chlorite, serpentine; cec4de57 gives serpentine's formula) a steel edge can shear, the hard ones carry quartz, feldspar and garnet a steel edge cannot cut (G01 to G07).
2. **The stones, by their names.** Khadi, kochila, sahana, baula, muguni, naali, saan patar, kenduadi, kenthumundi: the carvers' names and the geologists' rocks do not map one to one, and the sources disagree (29aff0d5 calls serpentine khadi pathara; a3d4627c calls soapstone khadipathara; the transcripts gloss muguni as black chlorite, the tourism page as black granite). The chapter lays them side by side and says where they differ.
3. **Reading a block.** A stone bought by its surface can hide pebbles and black spots (sb-022), a water vein along which it splits (sb-021), a grain that sends a chunk flying (sb-020). Carvers splash water on it for its colour, strike it for its hardness, and turn it to all four sides (sb-019, sb-020). Damp or defective stone turns one day into four (sb-023).
4. **The vanishing stones.** One family worked kochila, then kenduadi, then green stone, then red stone, and each was stopped in turn (sb-001). The stone of 15 to 20 years ago is gone (sb-018). Quarries are closed or not auctioned (sb-014), flood from June to September or July to November (sb-005, sb-006), and the stone that leaves them went to temple parikrama projects (sb-017). A rupee of stone at the quarry costs eight to ten by the bench (sb-008).
5. **The law stops the block, not the god.** Raw stone in transport is seized as theft; carved work travels free (sb-015).
6. **A kilo becomes three hundred grams.** Of every kilo worked, only 300 to 350 grams stays in the murti; of ten kilos, 3 to 3.5 (sb-029, sb-030). The rest of the time goes into crevices, four days to one (sb-040), and into the face, which a buyer sees first (sb-039).
7. **Steel against stone.** The tagi and the guna tikki are made by Puri's blacksmiths with the carvers sitting beside them (sb-052, 7f0b4bb6); they are sharpened on a ghasa stone (bf8b2a9b); hard stone needs diamond, brazed in brass and bought from Rajasthan (sb-047).
8. **Konark's own stone is crumbling.** The Sun Temple was built of khondalite, chlorite and laterite (e89b1b6f); the main belief is that its poor khondalite led to its decay (bf67e5a1), and why its sanctum fell is not known (1f0a3e31). The carvers replicate its sculptures in fresh stone (4c63973e). Salt, sand and iron are its weathering story (G40 to G45); lime and tamarind seed its old glue (sb-050).
9. **Dust and the body.** Dust is the biggest issue and many die of TB (sb-056); machines make young workers breathe more of it than hand work (sb-054); masks are worn half an hour to an hour before they suffocate (sb-057); grinders shake the hand (sb-058); crevice work blisters it (sb-053).

### The page checklist's three lists

- **Mechanisms:**
  - hardness relative to a steel edge: a sheet silicate is scraped, a framework silicate is broken (G07; 17301c64);
  - cleavage of talc, chlorite and serpentine sheets (G02, G03, G05; cec4de57);
  - foliation in khondalite, a garnet–sillimanite gneiss, and the grain it gives a block (G01, G08);
  - a vein as a plane of weakness that opens under the chisel's wedge (G09; sb-021);
  - light scattered by a dry, rough surface and passed by a wet one (G10; sb-019, 6010b815);
  - the wedge, the blow and the size of the chip: impulse of a wooden mallet against an iron hammer (G11, cond.; sb-028);
  - abrasion through grits from 36 to 3000, slate and polishing powder (sb-042, sb-041, 5582fd41; G14);
  - quench hardening and tempering of a carbon-steel chisel (G15, G16);
  - diamond grit held in a brazed brass bond (sb-047; G17);
  - lever, packing stone and roller (C01 to C03);
  - feldspar weathering to clay and garnet to iron oxide in khondalite (G40, G41);
  - salt crystallising in pores near the sea (G42);
  - lime and tamarind seed as a mortar; epoxy (Araldite) and polyester putty (car patch) as adhesives (sb-050, 7ee6796b, ee1ddad3; G46);
  - respirable crystalline silica from quartz-bearing stone and talc dust from soapstone (G50 to G53);
  - hand-arm vibration from a grinder (sb-058; G55).
- **Ambiguous terms, each glossed where it first appears:**
  - khadi, khadi pathara, soft stone (soapstone or serpentine: the sources differ);
  - kochila, kuchila, kochilapathara (chlorite; a greenschist);
  - sahana pathara, baula pathara (khondalite, pinkish);
  - muguni (black granite, or black chlorite in the transcripts' gloss);
  - naali (soft red stone), saan patar (sandstone), pink stone (from Barbil), kenduadi, kendumundi, kenthumundi (one quarry's stone under three spellings, G04);
  - khondalite (named for the Khond hills, G01), granite, chlorite, serpentine, steatite, laterite;
  - tagi, tanki, taki (the single-bevel chisel); gunati, guna, guna tikki (the double-edged chisel: the GI says "double sided chisel", a transcript's gloss says "try square"); thuk thuka, mugura, mugur (wooden mallets); matama, motam (the iron angle, mason's square); ghasa (sharpening or grinding stone); ouha (file); tuli, muna, guntha (named in the GI without a gloss, G18);
  - khutto (the sized rough block), pethia (packing stone), kila (log roller), sabal (crowbar);
  - murti, parswadevata, alasa kanya, salabhanjika, nava graha;
  - Pathuria, Pathuria Sahi, Maharana;
  - parikrama (the temple-surround projects);
  - "soft stone" and "hard stone" as the carvers use them;
  - "water vein" (a vein or joint in the block).
- **Signature fact:** a steel chisel does two different things to Odisha's stones: on khadi and kochila it scrapes, on sahana and muguni it breaks; so the carver chooses mallet or hammer, the hours and the dust by the stone he struck, and knows the stone the moment he strikes it (a3d4627c, 17301c64, sb-019, sb-025, sb-028; G07). This is the page's counterpart to Ajrakh's vat, Agra's hardness ladder and Bamboo's grass under the face: the reader strikes four stones and sees the craft divide.

## The chapters and their order

The order follows a block: what the craft makes, which stones, what is inside them, how a block is read, how it leaves the hill, how it is sized and drawn, how it is carved, with what steel, how stone weathers and is held, the country it comes from, then history, market and law, the dust and the body, the people, the what-if, kin, reading and sources. The stone gets four chapters (its names, its inside, its reading, its weathering) because the craft is a dialogue with a material that is running out.

| # | Chapter (rail name) | Its question | Figures |
|---|---|---|---|
| 1 | The answer (Answer) | What does a chisel do to Odisha's stones? | 1 |
| 2 | The work (Work) | What do the carvers make, and from which temple? | 5 |
| 3 | Khadi to muguni (Stones) | Which stones, by whose names, and what are they? | 6 |
| 4 | Inside the stone (Inside) | Why does one stone scrape and another break? | 5 |
| 5 | Reading a block (Reading a block) | How does a carver judge a stone before carving? | 4 |
| 6 | Out of the hill (Quarry) | Where does the stone come from, when, and at what price? | 5 |
| 7 | The block and the measure (Measure) | How is a block sized and a figure set out on it? | 5 |
| 8 | Carving (Making) | What happens, in what order, and where do the days go? | 8 |
| 9 | Steel against stone (Tools) | Which tools, from whom, and how are they hardened? | 6 |
| 10 | Konark's stone and the sea (Weathering) | Why does Konark's stone crumble, and what holds stone together? | 6 |
| 11 | Odisha's stone country (Land) | Where are the stones and the carvers, and why there? | 6 |
| 12 | History (History) | How old is the craft, and who carried it? | 4 |
| 13 | Market and law (Market) | What protects it, what does a murti cost, who buys? | 5 |
| 14 | Dust and the body (Dust) | What does the stone do to the carver? | 5 |
| 15 | The carvers (People) | Who carves, in whose words, and who will next? | 4 |
| 16 | What if (What if) | Change one thing about one murti: what goes wrong? | 8 |
| 17 | Kin (Kin) | Who else carves stone, and how is theirs different? | 2 |
| 18 | Reading tools (Reading) | How to read, hear, test and cite the page, in English and Odia (Hindi dropped by the lead, fix round 1) | 8 |
| 19 | Sources (Sources) | Where the sources differ, and every source numbered once | 3 |
| | **All** | | **96** |

Of the 96, 11 are the site's own tools (Fig. 85, the concept atlas; Figs. 86 to 93, the reading tools; Figs. 95 and 96, the source list and the credits); **85 are bespoke**, the differ board (Fig. 94) among them, against Bamboo Root Carving's 75 planned and 70 numbered live. Fifteen bespoke figures are conditional on an open gap (Figs. 13, 14, 16, 29, 31, 42, 43, 46, 47, 48, 49, 53, 56, 68, 74) and say what each becomes; if every conditional search failed, six would be dropped (Figs. 13, 47, 48, 49, 68, and 71 if no film still shows a seated carver), the rest would fall back to a smaller form, and the page would hold 79 bespoke figures. **Said plainly:** the science of these stones is written about the temple (khondalite's decay) and about mining (soapstone, chlorite, granite) far more than about the carving; the figures that tie mineral to chisel rest on G01 to G10 finding sources that name Odisha's stones.

---

## 1. The answer

The masthead and one figure.

**Masthead sentences.** Six sentences answer "What is Konark stone carving?", each cited:
1. Odisha's stone carvers reduce a block to a finished god with hammers and chisels, at Konark and Puri, Bhubaneswar and their outskirts (a92948b8, e1c51a25, 9e191521).
2. They work a family of stones by their own names, from ultra soft white khadi through greenish kochila and pinkish sahana to black muguni, hardest of all (a3d4627c).
3. The harder stones are chiselled away, the softer scraped with a flat-edged iron tool, and a carver knows which he holds the moment he strikes it (17301c64, sb-019).
4. Of every kilo worked, only 300 to 350 grams stays in the murti (sb-029), and the dust is the trade's biggest issue (sb-056).
5. The stones their fathers carved have closed one after another (sb-001), and a rupee of stone at the quarry costs eight to ten by the bench (sb-008).
6. The GI certificate for Konark Stone Carving is dated 2008 (81a14b29); the craft is named for the 13th-century temple whose poor khondalite, the main belief holds, led to its decay (df56ff68, bf67e5a1).

Beneath it, "The answer, part by part" sends each sentence to the figure that draws it (Figs. 1, 7, 34, 67, 11, 62), as running text with links, not a figure (Udayagiri r1 D1).

**Plate P1, masthead.** A finished Odisha stone murti, the strongest picture the pictures lane finds: a volunteers' photograph of a finished piece at the workshop (Drive), or a museum's open image of an Odisha sculpture in chlorite or khondalite (the Met CC0, P30), never a generic temple stock image. Its name in English and Odia once a reviewed source prints the Odia. The place line (Puri and Konark, Odisha) and the grade line by work (lessons 17, 18).

### Fig. 1. One blow, four stones

- **One fact:** a chisel scrapes the soft stones and breaks the hard ones; the carvers' four stones, in their own order, each answer the same blow differently.
- **Shows, at rest:** four blocks side by side in the carvers' order (a3d4627c): khadi (white), kochila (greenish), sahana or baula (pinkish), muguni (black), each drawn in its sampled colour from a held photograph (P11 to P14), each already struck once with a tagi: on khadi a curl of scraped powder and a clean groove; on kochila a shaved flake; on sahana a chip lifted along the grain; on muguni a small crushed crater and a flying chunk (sb-020). Under each block its striker: a wooden mallet over khadi and kochila, an iron hammer over sahana and muguni (sb-028; the field photographs of the wooden mallet and the iron hammer on their grids, P17, P18). A lens over each strike shows the grains at the edge (Fig. 13's micrographs, cond.): sheets the edge slides between, against grains it cannot enter.
- **Form:** SVG, four blocks drawn from the stone photographs, the chips a short canvas animation on each strike that ends on the drawn rest state. The lens is an inset circle per block.
- **Reader:**
  - "Strike" (44 px) strikes the chosen block again; the chip falls and the groove deepens, and the carver's words for that stone open in the notes (sb-019 "the moment you strike it with a tool, it becomes known"; sb-025 for soft against hard).
  - A "mallet / hammer" toggle lets the reader strike khadi with the iron hammer: the drawing shows the chunk that shears off (sb-020; sb-025 "hard stone fractures easily upon impact"), and the note links Fig. 42.
  - Keyboard: arrows choose the block, Enter strikes.
- **Layout:** `.fig-dn`. Drawing: the four blocks in one row at 1440 (928-wide SVG), 2 by 2 at 360 (328-wide SVG). Notes: three short notes in balanced columns: "Scraped" (17301c64), "Broken" (17301c64, sb-025), "Struck to know" (sb-019, sb-020).
- **360 / paper:** 2 by 2 blocks, each about 150 px, labels in `.lab`; the lens insets drop to one shared lens under the grid that follows the chosen block. On paper: the four struck blocks with their strikers and words.
- **Research:** Held: a3d4627c, 17301c64, sb-019, sb-020, sb-025, sb-028. Gap: G07 (each mineral's hardness against a steel chisel, in a source that names Odisha's stones or stone carving), G01 to G05 (what each stone is made of), P11 to P14 (a photograph of each stone).
- **If the research fails:** without G07 the lens is dropped and the figure rests on the carvers' words and 17301c64 alone; it still shows four answers to one blow.
- **Why this form:** Ajrakh's answer is a colour change, Agra's an order of hardness on one scale, Bamboo's a god turned back into its plant. This craft's answer is a gesture: the stone answers the blow, and the whole kit, the hours and the dust follow from that answer. A scale would rank the stones; four struck blocks show what the ranking does to a carver's day.

---

## 2. The work

What the carvers make, and from which temple.

**Opener P2:** a carver's finished murti photographed at the workshop (Drive, volunteers' photographs), or a P30 museum piece, cropped to the figure and its base.

### Fig. 2. Four kinds of sculpture, as the GI divides them

- **One fact:** the GI journal divides the carvers' endless variety into four categories (fda62360); the pieces the sources name fall into them.
- **Shows:** four shelves, one per GI category, each holding outlines traced from real pieces (P2, P3, P30, P31, the volunteers' photographs): gods and goddesses (dc6068c6: Krishna and Radha, Laxmi, Vishnu, Durga, Buddha, Ganesh, Haraparvati), dancers in Odissi poses (41f73005, dba2a089), the temple's motifs (399f8eb2: the nava grahas, the Konark wheel and horse; 54afeeca: alasa kanyas, salabhanjikas), and the household pieces (4b56939b, c0e5a4ec: ash trays, paperweights, candle stands, cups). Each outline names its stone where a source or the photograph's record does.
- **Form:** traced outlines, one per real piece, the stone tinted by its token; not photographs, which appear once elsewhere.
- **Reader:** press an outline to light the sentence that names it and the figure that shows its photograph.
- **Layout:** `.fig-dn`. Drawing: four shelves stacked (360) or in two rows of two (1440). Notes: one note per category, each a cited sentence the shelf does not label.
- **360 / paper:** one shelf a row, outlines at 72 px. On paper: all four shelves.
- **Research:** Held: fda62360, dc6068c6, 41f73005, dba2a089, 399f8eb2, 54afeeca, 4b56939b, c0e5a4ec, 2bfc66d7, 7832da94. Gap: G60 (the GI journal's four category names, read whole from the journal).
- **Why this form:** a category list is a table; traced pieces on shelves let a reader see that a cup and a goddess come from the same benches.

### Fig. 3. A temple in miniature

- **One fact:** the carvers carve exact replicas of the temple sculptures (e57d16f8, 4c63973e), so a piece on a shelf has a model on a wall.
- **Shows:** three pairs, each a sculpture on Konark's walls (P8, P9, P10: Commons photographs of an alasa kanya, a musician on the jagamohana, a wheel) beside a carver's replica (P2, P31, volunteers' photographs), at matched height, with leaders joining the same features (the tribhanga bend, the ornament band, the spokes).
- **Form:** photograph pairs with leader lines in `--dye-ksc-line`; outlines, never fills, over the photographs.
- **Reader:** a toggle "wall / bench" swaps which of each pair is large.
- **Layout:** `.fig-dn`. Drawing: three pairs in a row at 1440, stacked at 360. Notes: two notes, "Replicas" (e57d16f8, 4c63973e) and "The models" (54afeeca).
- **360 / paper:** one pair a row at full width. On paper: all three pairs.
- **Research:** Held: e57d16f8, 4c63973e, 54afeeca, 06fca810. Gap: P8 to P10 (Commons photographs of Konark sculptures, licences checked), G61 (a source naming which Konark sculptures are most replicated).
- **Why this form:** "replica" is a claim about two objects; set side by side and joined feature to feature, the claim can be checked by eye.

### Fig. 4. Dance in stone: the poses the carvers keep

- **One fact:** the figures generally carved depict Odissi dance poses, and Konark specialises in figures in dance poses (41f73005, dba2a089).
- **Shows:** the traced murti (Fig. 32's tracing) set in three of the poses the GI names, with the body's axis drawn as a bent line through head, torso and hips; beside each, a Konark wall dancer traced from P9 in the same pose.
- **Form:** SVG tracings with their axes; the axis line in fixed ink.
- **Reader:** step through the poses; the axis bends and the matching wall figure lights.
- **Layout:** `.fig-dn`. Drawing: three poses in a row (1440), one at a time with a stepper (360). Notes: "What the GI says" (41f73005), "Mudras and dress" (41f73005 second half).
- **360 / paper:** one pose at a time, 44 px stepper. On paper: all three.
- **Research:** Held: 41f73005, dba2a089. Gap: G62 (the names of the poses in a reviewed source on Odissi and Konark's sculpture, for example the tribhanga), P9.
- **If the research fails:** the poses are shown unnamed, captioned "dance poses (41f73005)", with no axis names.
- **Why this form:** a dance pose is a bend of the body; the drawn axis makes the bend the subject.

### Fig. 5. From a lentil to a thirteen-foot wall

- **One fact:** the carvers work at every scale, from a Durga on a lentil to borders of 13 feet and sculptures of 8 feet (C20, C69, dossier), and a stone's size limits what can be made of it (4975cf5c pink stone only in small pieces; sb-007 a 4-foot piece needs stone the rains withhold).
- **Shows:** a scale stair, each step ten times the last, with a traced object at its real size class on each: a lentil-borne Durga (C20), a small Jagannath from waste stone (C60), the 1-foot Krishna (97c531be), a 4-foot temple image (sb-007), an 8-foot granite sculpture and a 13-foot border (dossier M1). The pink stone's ceiling (4975cf5c) and the rains' ceiling (sb-007) are drawn as horizontal bars across the stair.
- **Form:** a logarithmic stair drawn as steps of stone, the objects traced; the ceilings in the stone's colour.
- **Reader:** press a step to open its source.
- **Layout:** `.fig-dn`. Drawing: the stair, rising left to right at 1440, bottom to top at 360. Notes: "Small" (C20, C60), "Large" (dossier), "What limits size" (4975cf5c, sb-007).
- **360 / paper:** the stair vertical, labels in `.lab` beside each step. On paper: the whole stair.
- **Research:** Held: 4975cf5c, sb-007. Centre: C20, C60, the dossier's sizes (C69, to send). 
- **Why this form:** Bamboo's true-size ruler set value against size; this stair sets the craft's whole range on one object-scale, with the two ceilings a material and a season put on it.

### Fig. 6. The wheel, traced once

- **One fact:** the Konark wheel is among the craft's popular motifs (399f8eb2); the temple has 24 carved wheels (3bfa0079, a4e2849a).
- **Shows:** one wheel traced from P10, its spokes, hub and rim bands drawn once; this tracing is the page's one ornament, copied as the chapter rule and into Figs. 3 and 58. Beside it, the chariot plan (3bfa0079): twelve pairs of wheels and seven horses, set out on the temple's platform outline (traced from an open plan, P26).
- **Form:** SVG tracing, the plan beside.
- **Reader:** press a wheel on the plan to light it; press the hub to open the claims about what the wheel measures (G63, the sundial reading, if a source states it, with its dispute on the differ board).
- **Layout:** `.fig-dn`. Drawing: the wheel and the plan. Notes: "On the walls" (3bfa0079, a4e2849a, 3913a661), "On the shelf" (399f8eb2).
- **360 / paper:** wheel above, plan below. On paper: both.
- **Research:** Held: 399f8eb2, 3bfa0079, a4e2849a, 3913a661. Gap: G63 (what the wheel's spokes are said to represent or measure, from ASI, UNESCO or a scholarly source), P10, P26.
- **Why this form:** the motif the carvers sell most is a drawing; tracing it once from the temple keeps every copy on the page true to its model.

---

## 3. Khadi to muguni: the carvers' stones

Which stones, by whose names, and what they are.

**Opener P11–P14:** the four stones side by side as rough blocks, from the volunteers' photographs or the film (Drive), each cropped to its surface; if none shows all four, a pair of the workshop's own stones.

### Fig. 7. Four names, one ladder, two languages

- **One fact:** Odisha's carvers handle ultra soft white khadipathara, slightly harder greenish kochilapathara, still harder pinkish sahanapathara or baulapathara and, hardest, black mugunipathara (a3d4627c); each name stands for a rock the geologist names differently.
- **Shows:** a bridge in three columns: on the left the carvers' names in Odia script and Latin letters, in the order of a3d4627c; in the middle a swatch of each stone, dry; on the right the rock names the sources give (soapstone, chlorite or greenschist, khondalite, granite; 29aff0d5, cedf2a86), with a second rung for the others the sources name: serpentine, the soft green stone of kenthumundi (6010b815, ed847308); pink stone from Barbil (c2dbf258); naali, the soft red stone (39b7f93e); saan patar, sandstone (d22666e2); granite from Mayurbhanj (b8e656ba). Where two sources join one name to two rocks, the bridge forks, and the fork carries a "sources differ" hatch linking Fig. 94.
- **Form:** a typographic bridge with swatches; the forks drawn as split leaders.
- **Reader:** press a name to light its rock, its swatch and its sources; press a fork to open both readings.
- **Layout:** `.fig-dn`. Drawing: the bridge. Notes: "Soft" (a3d4627c, 29aff0d5), "Hard" (a3d4627c, b8e656ba, 604fd151), "Where names fork" (29aff0d5 against a3d4627c; sb-003's gloss against a3d4627c).
- **360 / paper:** one row per stone, name over swatch over rock. On paper: all rows.
- **Research:** Held: a3d4627c, 29aff0d5, cedf2a86, 6010b815, ed847308, c2dbf258, 39b7f93e, d22666e2, b8e656ba, 604fd151, a9a74bda, 80415a43. Gap: G01 to G05 (what each rock is), G06 (Odia spellings in a reviewed source), G04 (kenduadi, kendumundi, kenthumundi: one stone or three).
- **Why this form:** the craft's first ambiguity is its vocabulary. A bridge with forks shows the names and the disagreement at once, where a glossary would hide the forks.

### Fig. 8. Serpentine, sheet by sheet

- **One fact:** serpentine's formula is (Mg, Fe)3 Si2O5(OH)4 (cec4de57); it is a sheet: a layer of silica tetrahedra bonded to a layer of magnesium hydroxide, which is why it is soft and greasy to the touch (8432eea7, 4723be51).
- **Shows:** the formula drawn as its structure: one tetrahedral sheet over one octahedral sheet, the magnesium (and iron) atoms placed and counted against the formula, the hydroxyls marked; the pair stacked into layers, with the weak bond between layers drawn dashed. Beside it, the GI's words: grey at first, translucent green when worked or washed (6010b815).
- **Form:** SVG structure diagram, atoms counted to the formula, never a stock ball-and-stick.
- **Reader:** a toggle "count" numbers the atoms of one formula unit; a toggle "slide" moves one layer over the next.
- **Layout:** `.fig-dn`. Drawing: the layered structure with the formula above it. Notes: "Twenty minerals" (dc6ab7e7), "Colour and lustre" (8432eea7), "Named for a snake" (092f685f).
- **360 / paper:** structure full width, formula above in HTML. On paper: the still with counts.
- **Research:** Held: cec4de57, dc6ab7e7, 8432eea7, 092f685f, 4723be51. Gap: G05 (serpentine's sheet structure in a source tied to Odisha's carving stone or Indian serpentine deposits; else the GI's own words).
- **If the research fails:** the structure is dropped; the formula is drawn as its counted elements only.
- **Why this form:** a formula on a page is a string; drawn as the sheets it describes, it explains the softness the carvers prize.

### Fig. 9. Khondalite: a rock named for the Khond hills

- **One fact:** khondalite is a metamorphic rock of garnet, sillimanite, quartz and feldspar, named after the Khond country of Odisha (G01), and Konark's temple is built of it (e89b1b6f).
- **Shows:** a hand specimen drawn from an open photograph of Konark khondalite (P15), its foliation bands, the garnets as red dots, the sillimanite needles and the quartz–feldspar matrix each with a leader; a scale bar from the photograph's record.
- **Form:** annotated specimen, outlines over regions, never fills.
- **Reader:** press a mineral to light every grain of it on the specimen and open its source.
- **Layout:** `.fig-dn`. Drawing: the specimen. Notes: "The name" (G01), "The temple's stone" (e89b1b6f), "Sahana or baula" (a3d4627c, cedf2a86).
- **360 / paper:** specimen full width, leaders become a numbered key in HTML. On paper: the specimen with its key.
- **Research:** Held: e89b1b6f, a3d4627c, cedf2a86. Gap: G01 (khondalite's composition and the origin of its name: GSI, papers on the Eastern Ghats khondalite or Konark's stone), P15.
- **Why this form:** a rock is its minerals; pointing at them on the temple's own stone turns "khondalite" from a word into a thing.

### Fig. 10. One temple, three stones

- **One fact:** Konark's temple used khondalite throughout, chlorite for doorframes and a few sculptures, and laterite in the foundation, the platform's core and the stairs (e89b1b6f), none of it found near the site (33df83ed).
- **Shows:** a section through the temple's platform and jagamohana, drawn from an open measured drawing (P26), each part coloured by its stone token: laterite in the hidden core, khondalite on every visible face, chlorite at the doorframe; the distances each stone travelled, if G43 gives them, as leaders off the section.
- **Form:** SVG section, stone colours as tokens.
- **Reader:** press a stone to show only its parts; "x-ray" lifts the khondalite skin to show the laterite core.
- **Layout:** `.fig-dn`. Drawing: the section. Notes: "Three stones" (e89b1b6f), "Brought from afar" (33df83ed), "Carved in place" (2948d986).
- **360 / paper:** section full width, legend in HTML. On paper: section with legend.
- **Research:** Held: e89b1b6f, 33df83ed, 2948d986. Gap: G43 (where Konark's khondalite, chlorite and laterite came from), P26.
- **Why this form:** "three stones" is a statement about where each stone sits; a section shows the hidden laterite that a photograph never can.

### Fig. 11. Four stones in three generations

- **One fact:** one family worked kochila stone, then kenduadi, then green stone, then red stone, and each was stopped in turn (sb-001); the stone of 15 to 20 years ago is no longer available (sb-018).
- **Shows:** a column of strata drawn as four beds, oldest at the bottom: kochila, kenduadi, green stone, red stone, each in its colour, each closed by a drawn seal at its top; beside the column, a family line of three generations (the carver's words: "my father, his father, grandfather") drawn as steps down the column, each step on the bed its generation carved; the top bed half sealed. A second column for the dossier's account (C70, "Kochila, Kendraudi, green, red"), and for a second carver's account (9e09fc40 3:00–3:48: Kendujhri, kochila and green stone closed), side by side so the reader sees they agree.
- **Form:** SVG strata column and steps; the seals in fixed ink.
- **Reader:** press a bed to open its carver's words and the place it came from (Fig. 52).
- **Layout:** `.fig-dn`. Drawing: the columns. Notes: "In their words" (sb-001), "Fifteen to twenty years" (sb-018), "Why closed" (sb-016, sb-014; link Fig. 25).
- **360 / paper:** one column, the others as tabs. On paper: all columns.
- **Research:** Held: sb-001, sb-018, sb-016, sb-014. Centre: C70 (dossier M1), C71 (9e09fc40, Kendujhri closed). Gap: G04 (which rock each of the four is: kenduadi as kendumundi serpentine?), G25 (the closure dates, if any record gives them).
- **Why this form:** a succession of lost stones is a geological column in a family's lifetime; drawing it as strata with the generations walking down it makes the loss visible in one look.

### Fig. 12. What each stone is for

- **One fact:** the GI sorts the stones by use: sandstone for rough, big, cheap sculpture; granite for heavy work; naali for fine lines; serpentine for its look; soft stone for household pieces (d22666e2, b8e656ba, 39b7f93e, 6010b815, 80415a43); and pink stone only in small pieces (4975cf5c).
- **Shows:** each stone as a block, and on each block the object the sources give it: a large rough figure on sandstone, a heavy image on granite, a finely lined panel on naali, a household piece on soft stone, a small piece on pink stone, each traced from a held photograph.
- **Form:** SVG blocks with traced objects, sized by the sizes the sources give.
- **Reader:** press a block for its GI sentence.
- **Layout:** `.fig-dn`. Drawing: six blocks in a row (1440), 2 by 3 (360). Notes: two notes, "By the GI" and "By the carvers" (sb-025, C76).
- **360 / paper:** 2 by 3. On paper: all.
- **Research:** Held: d22666e2, b8e656ba, 39b7f93e, 6010b815, 80415a43, 4975cf5c, sb-025.
- **Why this form:** a use matrix is a table; objects standing on their own stones say the same in a glance and keep the stone's colour in view.

---

## 4. Inside the stone

Why one stone scrapes and another breaks.

**Opener P16:** a thin-section micrograph of khondalite under crossed polars, from an open-access paper or Commons (G01).

### Fig. 13. Four stones under the microscope (cond.)

- **One fact:** the soft stones are made of sheet minerals in flakes; the hard ones of interlocking grains of quartz, feldspar and garnet (G02, G03, G01, G19).
- **Shows:** four circular fields of view, one per stone of Fig. 7, each an open micrograph (P16, P19 to P21) at its stated magnification with a scale bar from its source; one grain type outlined per field (a talc flake, a chlorite flake, a garnet, a quartz grain).
- **Form:** four micrographs as lenses, outlines over grains, a shared scale bar where the magnifications match.
- **Reader:** press a field to light its grain type and link the block of Fig. 1 it explains.
- **Layout:** `.fig-dn`. Drawing: four lenses in a row (1440), 2 by 2 (360). Notes: one per stone, each the source's description.
- **360 / paper:** 2 by 2, scale bars kept. On paper: all four.
- **Research:** Gap: G01, G02, G03, G19 (micrographs of khondalite, chlorite schist, soapstone and granite from Odisha, with open licences), P16, P19 to P21.
- **If the research fails:** micrographs of Indian samples of the same rocks, labelled with their place; if none, the figure is dropped and Fig. 14 carries the mechanism in words.
- **Why this form:** the answer of Fig. 1 lives at this scale; four lenses side by side are the only honest way to show it.

### Fig. 14. Why the edge slides through sheets and stops at grains (cond.)

- **One fact:** a steel edge harder than talc and chlorite shears their sheets apart, but quartz and garnet are harder than the steel, so the edge cannot cut them and the blow breaks them out instead (G07).
- **Shows:** a chisel edge in section meeting two stones: on the left a stack of sheets that part along the edge, the scraped powder curling ahead; on the right interlocking hard grains, the edge stopped at a grain boundary and a crack running round the grains, a chip lifting. A hardness rung under each mineral and under the steel, only where G07 gives the values for these minerals in a carving or Odisha source.
- **Form:** SVG section, animated once from contact to chip, resting at the end state.
- **Reader:** "Push" moves the edge; at rest both outcomes are drawn.
- **Layout:** `.fig-dn`. Drawing: the two sections side by side (1440), stacked (360). Notes: "Scraping" (17301c64), "Breaking" (sb-025), "Harder than steel" (G07).
- **360 / paper:** stacked. On paper: both end states.
- **Research:** Held: 17301c64, sb-025. Gap: G07.
- **If the research fails:** the hardness rungs are dropped and the drawing carries the two cited behaviours only; it is captioned as the page's drawing of 17301c64.
- **Why this form:** Agra's ladder ranked hardness; this section shows what hardness does at the edge of the carver's own tool.

### Fig. 15. The water vein

- **One fact:** a stone can split along a water vein under the pressure of work; where the vein is thick it holds, where thin it splits (sb-021), and a piece of a month's work can be lost to it (2ef09cf3 11:05–12:07; C12).
- **Shows:** a block with a vein running through it, drawn from a volunteers' photograph of a veined stone (P22) or the dossier's description; the murti's outline set in the block; a "wedge" (the chisel's blow) applied at three points: on the thin vein the block opens along it, on the thick vein it holds. A section of the vein (G09) shows what fills it.
- **Form:** SVG block and section; the crack an animated line that rests open.
- **Reader:** drag the murti's outline within the block to keep the vein out of the face; the drawing marks whether the vein crosses the neck, the arm or the base.
- **Layout:** `.fig-dn`. Drawing: block and section. Notes: "In their words" (sb-021), "Mending it" (sb-049 links Fig. 38), "What a vein is" (G09).
- **360 / paper:** block full width, section below. On paper: both, outline in its safe place.
- **Research:** Held: sb-021. Centre: C12. Gap: G09 (veins, joints and their filling minerals in Odisha's carving stones), P22.
- **Why this form:** the carver's "water vein" is a plane in a solid; only a drawn block with the figure placed inside it shows why its position decides the piece.

### Fig. 16. Wet it: why water shows a stone's colour (cond.)

- **One fact:** carvers splash water on a stone to see its colour (sb-019), and serpentine looks solid grey until it is worked or washed, then turns translucent green (6010b815): a wet surface stops scattering the light that a dry, rough one throws back white (G10).
- **Shows:** a swatch of serpentine, half dry and grey, half wet and green (sampled from P12 dry and wet, or a volunteers' photograph); under it a magnified section of the surface: the dry side rough, light rays scattering back white; the wet side filled with a film of water, the rays passing into the stone and returning coloured.
- **Form:** SVG with the swatch photograph; rays drawn in fixed ink on the stone.
- **Reader:** drag a wet cloth across the swatch; the wet area grows and the section follows.
- **Layout:** `.fig-dn`. Drawing: swatch over section. Notes: "The splash" (sb-019), "Grey to green" (6010b815), "Why" (G10).
- **360 / paper:** stacked. On paper: half wet, half dry.
- **Research:** Held: sb-019, 6010b815. Gap: G10 (the optics of wetting a stone surface, in a source on stone colour or conservation that names an Indian stone), P12.
- **If the research fails:** the section is dropped; the swatch and the two cited sentences remain.
- **Why this form:** the test is a gesture the reader can repeat; wiping the swatch does what the carver does.

### Fig. 17. Grain: strike along it, strike across it

- **One fact:** carvers test every stone with chisel blows to find its grain, because on some stone a blow shears off another chunk (sb-020); khondalite is foliated, and it splits more easily along its foliation (G08).
- **Shows:** a block of khondalite with its foliation drawn as bands; two strikes, one along the bands (a clean flake, controlled), one across (a ragged chunk); the carver's "all 4 sides" (200aea7a 10:14–11:22) drawn as four arrows round the block.
- **Form:** SVG block; the reader's strike animates and rests.
- **Reader:** rotate the block in 90-degree steps and strike; the outcome changes with the bands' direction.
- **Layout:** `.fig-dn`. Drawing: the block and its four sides. Notes: "In their words" (sb-020), "Foliation" (G08).
- **360 / paper:** one block, four small side views below. On paper: all four sides with both outcomes.
- **Research:** Held: sb-020. Centre: C77 ("all 4 sides", to send). Gap: G08 (foliation and splitting of khondalite in a source on Odisha's building or carving stone).
- **Why this form:** grain is direction; a block the reader turns is the only form that holds direction.

---

## 5. Reading a block

How a carver judges a stone before carving it.

**Opener P23:** vehicle-loads of stone piled at a workshop (200aea7a 10:14 "vehicle-loads of stone arrive and lie piled up"), from the volunteers' photographs or the film; else a Commons photograph of a stone yard at Pathuria Sahi.

### Fig. 18. Strike, wet, turn: four tests on one block

- **One fact:** before carving, the carvers look, splash water, strike and turn the block to all four sides (sb-019, sb-020, C77), because a stone bought by its surface can hide what ruins it (sb-022).
- **Shows:** one block drawn four times round a centre, each a station: **look** (the eye on the surface; 97c531be 0:40–0:49 "just by looking"), **wet** (the splash and the colour it brings, link Fig. 16), **strike** (the blow and its sound line, link Fig. 1), **turn** (the four sides, link Fig. 17). Under each station, what it finds: colour, hardness, grain, hidden flaw.
- **Form:** SVG, one block traced from P23, four stations in a ring.
- **Reader:** go round the ring (arrows or press); each station opens its carver's words.
- **Layout:** `.fig-dn`. Drawing: the ring. Notes: "By eye" (C90), "By water" (sb-019), "By blow" (sb-020), "By the four sides" (C77).
- **360 / paper:** the ring becomes a column of four stations. On paper: all four.
- **Research:** Held: sb-019, sb-020, sb-022. Centre: C77, C90 (97c531be 0:40–0:49, 15:37–15:55, to send).
- **Why this form:** a checklist would list the tests; a block passed round the ring shows that all four read the same stone, each for a different flaw.

### Fig. 19. What the surface hides

- **One fact:** a stone can hide pebbles and black spots inside that no one can see before it is cut (sb-022), and a carver who cannot discard it works the defective stone anyway (C37).
- **Shows:** a block the reader slices like a loaf: each slice reveals what is inside, drawn from a volunteers' photograph of the flawed stone the carver showed (P24, "look inside it, it has pebbles"): a pebble, a black spot, a vein (Fig. 15). The murti's outline sits in the block; a slice that meets a flaw in the face turns the outline red.
- **Form:** SVG with a slice slider (44 px); five slices drawn at rest as a stack.
- **Reader:** slide through the block; move the outline to dodge the flaws.
- **Layout:** `.fig-dn`. Drawing: block and slices. Notes: "Bought by the surface" (sb-022), "Worked anyway" (C37), "What the flaws are" (G09, G19: inclusions in Odisha's carving stones).
- **360 / paper:** block above, slice below. On paper: the five slices in a row.
- **Research:** Held: sb-022. Centre: C37. Gap: G09, G19 (inclusions), P24.
- **Why this form:** the hidden is shown only by cutting; the reader cuts.

### Fig. 20. The price of a flaw: one day becomes four

- **One fact:** soft, damp or defective stone turns one day's work into four (sb-023), and flawed stone sells for about half the good (sb-010).
- **Shows:** two blocks of the same size, good and flawed, each with its price above it (sb-010: within 2000–2500 against 4000–4500) and its days drawn as the carver's working days on the murti's outline (1 against 4); a running "earned per day" counter computed from the carver's own sum (sb-023's "if we work 4 days for 100 rupees") and labelled computed.
- **Form:** SVG, two blocks and two strips of days, each day a filled shape on the murti, not a bar.
- **Reader:** a toggle "good / flawed" swaps the cheaper stone in and shows the days and earnings change.
- **Layout:** `.fig-dn`. Drawing: the two blocks and their days. Notes: "Cheap stone" (sb-010), "Slow stone" (sb-023), "The buyer never sees the stone" (C91).
- **360 / paper:** blocks stacked. On paper: both.
- **Research:** Held: sb-023, sb-010. Centre: C91 (97c531be 14:55–15:31: the customer never thinks about the stone).
- **Why this form:** the trade-off is a carver's sum; drawing it on the murti's working days keeps it on the object.

### Fig. 21. Which mountain?

- **One fact:** stone differs with the mountain it comes out of (sb-024); carvers ask the supplier which mountain, because one mountain's stone turned out bad (97c531be 2:52–3:23); the stone of 15 to 20 years ago is gone (sb-018).
- **Shows:** a hill profile from the site's relief data along a line through the Keonjhar quarries (D2), with two named hillsides and their stones drawn as cores pulled from each; the core from one hillside clean, the other with flaws, as the carver describes.
- **Form:** SVG profile from site data; cores drawn as cylinders in the stone's colour.
- **Reader:** press a hillside for its core and its carver's words.
- **Layout:** `.fig-dn`. Drawing: profile and cores. Notes: "Mountains differ" (sb-024), "Then and now" (sb-018), "Why" (G24: variation of soapstone or chlorite quality across Keonjhar's deposits).
- **360 / paper:** profile full width, cores below. On paper: both.
- **Research:** Held: sb-024, sb-018. Gap: G24, D2 (the site's elevation along the line).
- **If the research fails:** the profile stays, the cores are drawn without named hillsides, captioned as the carver's account.
- **Why this form:** "from which mountain" is a question about a place; a profile through the quarry hills puts the answer on the ground.

---

## 6. Out of the hill

Where the stone comes from, when, and at what price.

**Opener P25:** a quarry in Keonjhar or Mayurbhanj, a Commons or Flickr photograph with its licence (G22); else the film's quarry footage if the Drive holds any.

### Fig. 22. A quarry's year: under water from the monsoon

- **One fact:** for at least four months, June to September, stone is not available because the quarries fill with rainwater (sb-005); another carver puts it at July to about November, and stocks 5 to 10 quintals from January to March (sb-006).
- **Shows:** a quarry pit in section, drawn from P25, month by month: the water level rising and falling with the district's monthly rainfall normals for Keonjhar (D1, from `/api/map/districts/{lgd}`), the carvers' two accounts of the closed months as two brackets above the months, and the carver's stock as a pile of blocks at the bench beside the pit, shrinking month by month.
- **Form:** SVG section with a month scrubber; at rest, August, the pit full, both brackets drawn.
- **Reader:** scrub the year; the pit fills and drains, the stock pile shrinks; press a bracket to read its carver.
- **Layout:** `.fig-dn`. Drawing: the pit, the rain on its rim as drops scaled to D1, the stock pile. Notes: "June to September" (sb-005), "July to November" (sb-006), "Pumping out" (the dossier's minutes, G23), "The stock" (sb-007).
- **360 / paper:** the pit full width, the scrubber below. On paper: four months as small multiples (March, June, August, November).
- **Research:** Held: sb-005, sb-006, sb-007. Gap: D1 (Keonjhar's monthly rainfall normals), G23 (pumping time and cost, from the 15 November minutes or another source).
- **Why this form:** a rainfall chart would show rain; a pit that fills shows why rain stops a carver in Puri, 300 km away.

### Fig. 23. A stone's road: one rupee at the quarry, ten at the bench

- **One fact:** stone that costs 1 rupee near the quarry costs at least 8 to 10 rupees per kg by the time it reaches the carver, after 3 or 4 checkpoints, loading and unloading, the truck and the trolley (sb-008); another account puts it at ₹1,000 a quintal at the quarry and ₹3,500 to 4,000 at the bench (sb-009).
- **Shows:** a road drawn on the site's map of Odisha (D4) from Dhaukota in Keonjhar (sb-002) to an unloading point at Bhubaneswar or Puri (sb-013) and on by trolley to Pathuria Sahi; at each stage a stone block that grows, its price written on it: the quarry owner, the checkpoints (three or four gates), loading and unloading, the truck, the agent, the trolley. Two endpoints: 8–10 rupees per kg (sb-008) and ₹35–40 per kg computed from sb-009's quintal (labelled computed), set side by side, with a sources-differ hatch.
- **Form:** SVG map route with growing blocks, not a stacked bar.
- **Reader:** step along the road; each stage opens its words.
- **Layout:** `.fig-dn`. Drawing: the road. Notes: "The gates" (sb-008, C73), "The agent" (sb-013), "Two accounts" (sb-008, sb-009; link Fig. 94).
- **360 / paper:** the route as a vertical strip with the map inset. On paper: the whole road.
- **Research:** Held: sb-002, sb-008, sb-009, sb-013. Centre: C73. Gap: D4 (the site's Odisha map and road distance, computed from its own data).
- **Why this form:** a price chain is a journey; the block that grows at every gate makes the tenfold rise a thing the reader follows with a finger.

### Fig. 24. Moving a five-foot stone: lever, packing stone, roller, chain

- **One fact:** 5 to 7 carvers lift a 4- or 5-foot stone with a crowbar, a sabal, propping it on packing stones, pethia, one by one, rather than pay for a crane (C01); logs, kila, roll it (C02); a chain pull lifts it from logs tied together (C03); a Hydra crane is easier but costs more (C26).
- **Shows:** a block traced from a film still (P5, if the film shows a move; else drawn from the carvers' description), lifted in four steps: the sabal under one edge, the first pethia slid in, the second, the block tipped onto kila. Beside it the lever drawn with its fulcrum and arms (G26: the mechanics, only if a source ties them to stone handling).
- **Form:** SVG step drawing, one block, four states.
- **Reader:** "Lift" advances a step; the gap under the block grows by one packing stone.
- **Layout:** `.fig-dn`. Drawing: the four states. Notes: "Pethia" (C01), "Kila" (C02), "Chain pull" (C03), "The crane" (C26), "Hands crushed" (C04; link Fig. 71).
- **360 / paper:** one state at a time with a stepper. On paper: four states in a row.
- **Research:** Centre: C01, C02, C03, C04, C26. Gap: P5, G26.
- **Why this form:** the carvers' answer to a crane is a sequence of small lifts; drawing the sequence shows why it works.

### Fig. 25. Who may take stone from the hill

- **One fact:** the government stopped stone mining by not auctioning the quarries (sb-014); the carvers were told it was to save the forest (sb-016, C71); the stone that does leave went to the State's parikrama projects round the temples (sb-017); what reaches the carvers is brought out at night (97c531be 20:38–20:58).
- **Shows:** a hill with its quarry, three gates drawn on the paths out of it: the auction gate (closed), the forest gate (closed), the project gate (open, to temples drawn at the end of its path: Puri, Sambalpur, Jajpur, Bhubaneswar, sb-017); and a narrow night path to the carvers' bench. Each gate carries its rule's name when G27 to G29 find it (the Odisha Minor Mineral Concession Rules, the forest clearance law, the Srimandir Parikrama project's stone).
- **Form:** SVG hillside, gates drawn as gates.
- **Reader:** press a gate for its rule and its carvers' words.
- **Layout:** `.fig-dn`. Drawing: the hill and its gates. Notes: "No auction" (sb-014), "The forest" (sb-016), "To the temples" (sb-017), "The law" (G27 to G29).
- **360 / paper:** hill full width, gates listed below in order. On paper: all gates.
- **Research:** Held: sb-014, sb-016, sb-017. Centre: C34, C71. Gap: G27 (Odisha's minor-mineral rules for soapstone, chlorite and khondalite), G28 (forest clearance and quarrying in Keonjhar), G29 (the stone used in Puri's Srimandir Parikrama and other temple projects).
- **Why this form:** a policy is a set of gates on a path; drawing them on the hill shows which path is left.

### Fig. 26. What fits in a carver's stock

- **One fact:** small artisans can stock at most 5 or 10 quintals, in pieces within 1 foot, so a 4-foot sculpture cannot be made in the rains (sb-007); a truckload bought direct needs 5 to 7 lakh rupees (sb-013).
- **Shows:** a carver's yard drawn to scale with 10 quintals of 1-foot pieces (the number of pieces computed from the stone's density, G05, and labelled computed), beside the outline of a 4-foot murti that cannot be cut from any of them, and the outline of one truck.
- **Form:** SVG plan and elevation at one scale.
- **Reader:** press the 4-foot outline to see it fail to fit each piece.
- **Layout:** `.fig-dn`. Drawing: yard, murti, truck. Notes: "Small artisans" (sb-007), "A truckload" (sb-013).
- **360 / paper:** elevation only. On paper: both.
- **Research:** Held: sb-007, sb-013. Gap: G05 (soapstone's density, if a source names Odisha's stone; else pieces are drawn as the carver states, without a count).
- **Why this form:** "within 1 foot" against "4 feet" is a geometric impossibility; drawn at one scale, the reader sees it.

---

## 7. The block and the measure

How a block is sized and a figure set out on it.

**Opener P27:** a block marked with a pencil centre line, from the film or the volunteers' photographs (Drive).

### Fig. 27. Truing the base: the first face

- **One fact:** a 5-foot stone is sized with only a pointed chisel and hammer, first truing the base that sits on the ground against an L-shaped motam or a large ruler (sb-033); small blocks are cut with a saw, and soft stone with a hand saw into a khutto (sb-026).
- **Shows:** a rough stone in four steps: reference lines drawn with the motam (the field photograph of the L scale on its grid, P28); the base chipped to the lines; the base trued; the second face set square to it. The khutto beside it for soft stone.
- **Form:** SVG steps with the motam drawn from its photograph.
- **Reader:** step; the waste chips at each step fall to a pile (linked to Fig. 34's mass).
- **Layout:** `.fig-dn`. Drawing: four steps. Notes: "Pointed chisel and hammer" (sb-033), "Khutto" (sb-026), "The matama" (7f0b4bb6).
- **360 / paper:** one step a row. On paper: all four.
- **Research:** Held: sb-033, sb-026, 7f0b4bb6. Centre: C82 (the most strength goes into cutting big blocks to size).
- **Why this form:** squaring a stone is a sequence of faces; steps show the order.

### Fig. 28. The centre line and the four-to-two block

- **One fact:** the outline is drawn directly on the stone and a ruler is used only to find the centre line (sb-034); a 4-foot figure needs a 2-foot wide stone (C15); proportions are estimated, head, hands and feet (C79).
- **Shows:** a block with its centre line, and the traced murti (Fig. 32) set out on it in pencil: the head marked first (2ef09cf3 19:00–19:21), the hands and feet estimated from the centre line; the block's 4-to-2 proportion dimensioned.
- **Form:** SVG on a block photograph (P27), pencil lines in fixed graphite ink on the stone.
- **Reader:** move the centre line off true; the figure tilts and the outline leaves the block.
- **Layout:** `.fig-dn`. Drawing: block and outline. Notes: "Only the centre line" (sb-034), "Four to two" (C15), "The head first" (C79).
- **360 / paper:** full width. On paper: the set-out.
- **Research:** Held: sb-034. Centre: C15, C79.
- **Why this form:** the craft's only measured line is the axis; letting the reader move it shows why.

### Fig. 29. The proportion in the hand and in the text (cond.)

- **One fact:** a murti has specific proportions learned from the father and kept in mind while carving (sb-035), and Odisha's sculptors follow Shilpa texts (f915553f, 1ff6d551) that set a figure's parts in a unit of the face (G30, the tala system as an Odishan text gives it).
- **Shows:** the traced murti with a grid of the text's units laid over it (G30), and beside it the carver's words; the reader can lay the grid on a photograph of a finished piece (P2) and see where hand and text agree.
- **Form:** SVG grid over the tracing and the photograph.
- **Reader:** drag the grid's unit to fit the face; the grid scales the body; press a part to read its proportion and its source.
- **Layout:** `.fig-dn`. Drawing: tracing and photograph with grids. Notes: "From the father" (sb-035), "The texts" (f915553f, 1ff6d551), "The unit" (G30).
- **360 / paper:** one figure at a time with a toggle. On paper: both.
- **Research:** Held: sb-035, f915553f, 1ff6d551. Gap: G30 (the proportions of an image in an Odishan Shilpa text, such as the Shilpa Prakasha, from a scholarly edition or study).
- **If the research fails:** the grid is dropped; the figure shows the carver's words and a set of the piece's own measured ratios (head to height, from P2), labelled as measured from the photograph.
- **Why this form:** a canon of proportion is a grid; laying it on a real piece tests it.

### Fig. 30. Pencil, then the tool's line

- **One fact:** the pencil sketch is scored over with a tool because pencil rubs off as the work goes on (sb-027); the scoring tool is the guna tikki (dossier M1; sb-052).
- **Shows:** a strip of the block's surface in three states: the pencil line; the line scored with the guna tikki; the surface after a session of roughing, the pencil gone, the scored line kept. A section of the scored groove.
- **Form:** SVG strip and section.
- **Reader:** "Rough it" wipes the pencil and keeps the groove.
- **Layout:** `.fig-dn`. Drawing: the three states and the section. Notes: "Why score it" (sb-027), "With which tool" (sb-052).
- **360 / paper:** stacked. On paper: all three.
- **Research:** Held: sb-027, sb-052.
- **Why this form:** a line that survives the work is the point; showing it survive is the proof.

### Fig. 31. Clay, fibre, stone: enlarging with a pointing compass (cond.)

- **One fact:** a large commission is first modelled in clay, then cast in fibre, then carved in stone, enlarged with a three-dimensional pointing compass (sb-036); clients choose from photographs and a small sketch is made on paper first (C80).
- **Shows:** three objects in a row: a small clay model, its fibre cast, and the large block being carved; the pointing compass (G31: its geometry, three fixed points and a needle) transferring one point from cast to block, the distance scaled.
- **Form:** SVG with an animated transfer of one point; at rest, three points transferred.
- **Reader:** press a point on the model to transfer it; the block's drill depth appears.
- **Layout:** `.fig-dn`. Drawing: model, cast, block, compass. Notes: "Clay to stone" (sb-036), "From a photograph" (C80), "How pointing works" (G31).
- **360 / paper:** stacked. On paper: all three with the transferred points.
- **Research:** Held: sb-036. Centre: C80. Gap: G31 (the pointing machine's method, in a source on stone sculpture in India or Odisha).
- **If the research fails:** the compass's geometry is dropped and the three objects carry the carver's words only.
- **Why this form:** enlargement is a transfer of points; the reader transfers one.

---

## 8. Carving: from khutto to murti

What happens, in what order, and where the days go.

**Opener P29:** a carver's hands at a block, a still from the Centre's film (Drive), cropped to the hands and stone, no face unless the film names the maker.

### Fig. 32. One murti through its stages

- **One fact:** the GI's stages (2ce41198, 334a8ef6, 7cc31d2e, 0c70f61d, 63305081) and the carvers' own (97c531be 9:07–11:40; b5950f62 4:48–5:16; 664d8f9e 0:45–2:05) take one block to a finished murti.
- **Shows:** the traced 1-foot Krishna (the carver's own example, 97c531be 9:07–11:15) in seven states: block with pencil; outline scored; outer stone knocked off with tagi and mallet; the main planes (334a8ef6); drilled recesses (7cc31d2e); fine detail (0c70f61d); polished. Each state is the same tracing with what that stage removed or added actually drawn (Bamboo r1 D30): the bulk, the planes, the drill holes, the ornament, the sheen. Beside each state, its film still (P29 to P34) where the pictures lane finds one.
- **Form:** SVG stage player written for this figure, seven drawn states, a still beside each; not a library player.
- **Reader:** step through the states (arrows, 44 px); each opens its stage's words, GI and carver side by side.
- **Layout:** `.fig-dn`. Drawing: the state and its still. Notes: "The GI's stages" (2ce41198, 334a8ef6, 7cc31d2e, 0c70f61d, 63305081), "In the carvers' words" (C16, C81), "Hard and soft" (a929a541, 17301c64).
- **360 / paper:** one state at a time, still below. On paper: all seven in a strip.
- **Research:** Held: 2ce41198, 334a8ef6, 7cc31d2e, 0c70f61d, 63305081, a929a541, 17301c64. Centre: C16, C81. Gap: P29 to P34 (film stills by stage).
- **Why this form:** the stage player is Ajrakh's strongest idea; here every state is the same traced murti, so the reader sees the stone leave it.

### Fig. 33. Two orders: polish then carve, or carve then polish

- **One fact:** one carver carves the fine details, ornaments and clothing, after the piece is polished (sb-043); the GI and another carver finish the surfaces last (0c70f61d, 664d8f9e 1:18–2:05).
- **Shows:** two sequences of the same four steps on the murti, side by side, the polish step lit at a different place in each; the reason each gives drawn as a note.
- **Form:** SVG twin strips.
- **Reader:** press a step to see it in both orders.
- **Layout:** `.fig-dn`. Drawing: two strips. Notes: "Polish first" (sb-043), "Polish last" (0c70f61d, C16), "Why it matters" (sources differ; link Fig. 94).
- **360 / paper:** stacked strips. On paper: both.
- **Research:** Held: sb-043, 0c70f61d. Centre: C16.
- **Why this form:** a dispute about order is a dispute about sequence; two strips show it at a glance.

### Fig. 34. A kilo becomes three hundred grams

- **One fact:** of 1 kg of stone worked into a sculpture only 300 to 350 grams remains, and 600 to 700 grams is removed (sb-029); another carver gives 3 to 3.5 kg left of 10 (sb-030).
- **Shows:** a 1 kg block, drawn at true volume for soapstone if G05 gives its density (labelled computed), carved down by stage beside a pan of a balance on which the removed stone piles up; the pile is not split by stage, since no published fact gives the split (sb-031 was refused). The two carvers' fractions as two marks on the balance arm, nearly level.
- **Form:** SVG block and balance; the pile drawn as chips and powder in the stone's colour.
- **Reader:** carve stage by stage; the block shrinks and the pile grows; "where does it go" links Fig. 67.
- **Layout:** `.fig-dn`. Drawing: block and balance. Notes: "One kilo" (sb-029), "Ten kilos" (sb-030), "Thrown away" (sb-032), "Not reused" (C11).
- **360 / paper:** block over balance. On paper: before and after.
- **Research:** Held: sb-029, sb-030, sb-032. Centre: C11. Gap: G05 (density, else no true volume).
- **Why this form:** a ratio becomes physical when the removed stone is weighed against what is kept.

### Fig. 35. Where the days go: the crevices take four

- **One fact:** the crevices take four days for every one spent on the rest, because the tools cannot get in (sb-040); the face takes more time because a buyer sees it first (sb-039); finer detailing takes most of the carving time (0b2b9374); the design carved at the end is the most critical stage (sb-037).
- **Shows:** the finished murti as a time map: each region shaded by its share of the days (crevices, face, ornaments and garments, the rest) as the sources give them; a hand-lens on a crevice shows the tool that cannot enter it.
- **Form:** SVG time map on the tracing, shades from one ramp in the stone's colour.
- **Reader:** press a region for its days and its words.
- **Layout:** `.fig-dn`. Drawing: the time map. Notes: "Crevices" (sb-040), "The face" (sb-039, C76), "Ornaments and garments" (C09, 0b2b9374), "The last cut" (sb-037).
- **360 / paper:** tracing full width, a key in HTML. On paper: the map with its key.
- **Research:** Held: sb-040, sb-039, sb-037, 0b2b9374. Centre: C09, C76.
- **Why this form:** time spent on a sculpture belongs to its parts; mapping it onto the figure shows where the craft's skill sits.

### Fig. 36. Machine and hand: grooves, then the chisel

- **One fact:** a cutter machine cuts grooves inch by inch and the stone between falls to the pointed chisel (sb-044); the die grinder bores into recesses and turns stone to powder (sb-045); machines cut only the outside stock (sb-046), on soft stone only for large pieces and never for ornaments (sb-048).
- **Shows:** a block in section: the cutter's parallel grooves, the chisel knocking out the fins between them, the die grinder's hole in a recess and the powder blown from it; a line across the murti marks where machine work stops and hand work begins.
- **Form:** SVG section; a still from the film (P35) of the cutter in use beside it.
- **Reader:** "Machine / hand" toggles which regions light.
- **Layout:** `.fig-dn`. Drawing: section and still. Notes: "Grooves" (sb-044), "The die grinder" (sb-045, C05), "The line" (sb-046, sb-048, C10), "Cost" (C06, C36).
- **360 / paper:** section, still below. On paper: both.
- **Research:** Held: sb-044, sb-045, sb-046, sb-048. Centre: C05, C06, C10, C36. Gap: P35.
- **Why this form:** the boundary between machine and hand is a line on the sculpture; drawing it there answers the workshop's question.

### Fig. 37. Sand, slate, powder: the finish

- **One fact:** the surface is rubbed on an earthen slate before polishing (sb-041), sanded with papers from 36 to 3000 grit, the highest not used on soft stone (sb-042), smoothed of file marks (69681ced), polished with a traditional powder on moist muslin and finally with zinc powder (5582fd41).
- **Shows:** a surface in section at each finish, from the file's ridges through slate, the grits and the powder, the roughness drawn to scale only where G14 gives it; the field photographs of the sandpaper (P36, its grit printed on its back) and of the "seal stone" (P37) beside the steps they belong to.
- **Form:** SVG sections with the two photographs.
- **Reader:** step through the finishes; a light ray reflects more evenly at each.
- **Layout:** `.fig-dn`. Drawing: sections and photographs. Notes: "Slate" (sb-041), "Grits" (sb-042, 3c23fc03), "Muslin and zinc" (5582fd41), "Water" (C72).
- **360 / paper:** one section at a time. On paper: all.
- **Research:** Held: sb-041, sb-042, 3c23fc03, 69681ced, 5582fd41. Centre: C17, C72. Gap: G14 (grit sizes and surface roughness in a source on finishing soapstone or Indian sculpture), P36, P37.
- **Why this form:** a finish is a surface getting smoother; sections at each step show it, where a list of materials would not.

### Fig. 38. A broken hand: rejoin it, rebuild it, never patch it

- **One fact:** a piece that breaks off is joined back; where it has turned to dust, its own dust is mixed with Araldite to rebuild it (sb-049); a chip cannot be replaced with another stone because the seam shows (sb-051); Araldite takes 12 to 24 hours, car patch bonds fast (7ee6796b, ee1ddad3).
- **Shows:** the murti's blessing hand in three repairs: the broken piece rejoined on its own fracture face (the fracture surfaces drawn interlocking); a dust-and-epoxy rebuild, the dust in the stone's colour; and a patch of another stone, its seam drawn showing.
- **Form:** SVG close-ups of one hand.
- **Reader:** choose a repair; the seam's visibility is drawn.
- **Layout:** `.fig-dn`. Drawing: three hands. Notes: "Its own piece" (C12), "Its own dust" (sb-049), "Never another stone" (sb-051), "The glues" (7ee6796b, ee1ddad3, C25).
- **360 / paper:** one hand a row. On paper: all three.
- **Research:** Held: sb-049, sb-051, 7ee6796b, ee1ddad3. Centre: C12, C25.
- **Why this form:** the carvers' rule is about what a seam looks like; only drawing the three seams shows it.

### Fig. 39. One blow too many

- **One fact:** the designs carved at the end are done very lightly and with patience, because a tool slightly askew breaks the piece (sb-037); a blessing hand cut away cannot be brought back (C13); the second stage of shaping is where most mistakes happen (C83).
- **Shows:** the murti's raised blessing hand and a strike-force control; at low force a fine chip, at the right force the finger freed, at too much the hand lost and the stump left.
- **Form:** SVG with a force control (44 px slider), resting at the right force.
- **Reader:** set the force and strike.
- **Layout:** `.fig-dn`. Drawing: the hand in three outcomes. Notes: "Lightly" (sb-037; the figure links Fig. 35, its home), "Lost" (C13), "Where mistakes happen" (C83).
- **360 / paper:** the hand full width, one outcome at a time. On paper: the three outcomes.
- **Research:** Held: sb-037 (named only; its home is Fig. 35). Centre: C13, C83. (sb-038, the carver's crane waiting for a fish, was refused for novelty and is let go.)
- **Why this form:** the carver's warning is a threshold; a control that crosses it teaches it.

---

## 9. Steel against stone: the tools and their temper

Which tools, from whom, and how they are hardened.

**Opener P39:** the complete kit of one carver laid out on the A3 grid, composed from the field photographs (P17, P18, P28, P36, P37, P40 to P48), each at its true scale from its own grid.

### Fig. 40. Two kits on one grid

- **One fact:** two carvers' kits, photographed on one-inch grids: one from Puri's hard-stone bench (Jambeswar Behera's: iron hammer, compass, diamond blade chisel, both-side carving chisels, sculpting tools, chisel set), one from Baleswar's soft-stone bench (Draupadi Gedi's: wooden mallet, sandpaper, brush, seal stone, filer, divider, fine sculpting chisels, L scale, engraving tools); the traditional tools the GI names (7f0b4bb6, bf8b2a9b) and the machines of the last ten years (C07).
- **Shows:** the 32 field photographs (P17, P18, P28, P36, P37, P40 to P48), each cut out of its grid and set at one true scale (one inch = 96 CSS px on screen, true size on paper) on a shared drawn grid, the two kits in two bands; each tool carries its name as the Field Repository captions it and, where the GI or a transcript gives it, its Odia name (tagi, gunati, thuk thuka, mugura, matama, ghasa, ouha; 7f0b4bb6, bf8b2a9b). The labelled parts are shown whole at 360 (lesson 58).
- **Form:** photographic composite at true scale, a drawn grid behind, no icons.
- **Reader:** filter by kit or by job (rough, fine, finish, measure); press a tool for its photograph on its own grid and its words.
- **Layout:** `.fig-dn`. Drawing: the two bands (a 928-wide layout at 1440; at 360 each band scrolls inside `.fig-scroll`, tools at full width one by one). Notes: "Odia names" (7f0b4bb6, bf8b2a9b), "Old and new" (C07), "Hard and soft" (sb-028).
- **360 / paper:** each tool full width in a horizontal scroller, its grid kept; on paper, both bands at true size across two pages.
- **Research:** Held: 7f0b4bb6, bf8b2a9b, 9e191521, sb-028, the 32 field photographs. Centre: C07, C88.
- **Why this form:** Bamboo showed one kit on its labelled sheets; this page sets two carvers' kits, hard and soft, at true scale on one grid, so the reader sees the soft stone's wooden mallet beside the hard stone's diamond.

### Fig. 41. Tagi and gunati: one edge, two edges

- **One fact:** the tagi is a single-bevel chisel, sharp on one side and struck on the other, and the guna or gunati is double-edged (7f0b4bb6, 97c531be 9:07–11:15); if it is not struck properly its sharpness is ruined (C92).
- **Shows:** the two tools traced from their field photographs (P41, P42) in elevation and in section at the edge: the single bevel and the double bevel drawn with their angles measured from the photographs (labelled measured from the photograph); the cut each leaves in stone beside it.
- **Form:** SVG tracings and sections.
- **Reader:** a toggle "edge / cut" swaps the section for its cut.
- **Layout:** `.fig-dn`. Drawing: two tools, two sections, two cuts. Notes: "Tagi" (7f0b4bb6), "Gunati, or a try square?" (7f0b4bb6 against 203575ab's gloss; link Fig. 94), "Struck right" (C92).
- **360 / paper:** one tool a row. On paper: both.
- **Research:** Held: 7f0b4bb6, sb-052. Centre: C92 (97c531be 9:07–11:15: sharpness ruined if not struck properly).
- **Why this form:** a bevel is a section; only a section shows why one edge scrapes and two edges cut.

### Fig. 42. Wood on soft stone, iron on hard (cond.)

- **One fact:** a wooden mallet is used on soft stone and a different hammer on hard (sb-028); the GI names the thuk thuka and the heavy mugura (7f0b4bb6); the field photographs give each striker's size on its grid.
- **Shows:** the wooden mallet and the iron hammer from their grids (P17, P18), each with its measured head drawn as a section; a blow from each on a chisel into khadi and into muguni, the chip drawn as Fig. 1 draws it; where G11 gives it, the impulse each delivers (labelled with its source).
- **Form:** SVG tracings from the photographs, sections, two strikes.
- **Reader:** swap the strikers between the stones (as in Fig. 1's toggle, but here the strikers are measured).
- **Layout:** `.fig-dn`. Drawing: two strikers, two stones. Notes: "Which striker" (sb-028), "The GI's names" (7f0b4bb6), "Why" (G11).
- **360 / paper:** stacked. On paper: both.
- **Research:** Held: sb-028, 7f0b4bb6. Centre: C89. Gap: G11 (the mechanics of a mallet against a hammer on soft and hard stone, from a stone-carving source).
- **If the research fails:** the impulse is dropped; the measured strikers and the cited rule stay.
- **Why this form:** Fig. 1 shows the stone's answer; this figure shows the striker's, measured from the carvers' own tools.

### Fig. 43. Made by the blacksmith: forge, quench, temper (cond.)

- **One fact:** the tagi and the guna tikki are not sold in the market but made by Puri's blacksmiths, the carvers sitting by them to say what they need (sb-052); a chisel's hardness comes from heating, quenching and tempering its steel (G15, G16); a kin carver of Mahabalipuram quenches his father's chisels in water (labelled as Mahabalipuram's, dossier M1).
- **Shows:** a chisel's life at the forge: the bar heated (its colour drawn to the temperature G15 gives), hammered to an edge, quenched, tempered (the temper colour band along the edge), and taken to the carver; the carver at the blacksmith's side as the dossier describes.
- **Form:** SVG sequence of one chisel; temper colours from G16's source only.
- **Reader:** step through the forge; "too hot / too soft" shows the edge that chips or the edge that bends.
- **Layout:** `.fig-dn`. Drawing: the chisel in five states. Notes: "The blacksmith" (sb-052, C33), "Quench and temper" (G15, G16), "At Mahabalipuram" (kin, dossier M1, labelled).
- **360 / paper:** one state at a time. On paper: all five.
- **Research:** Held: sb-052. Centre: C33. Gap: G15, G16 (heat treatment of stone carvers' chisels in a source on Indian blacksmiths or stone tools), G17 (Puri's blacksmiths).
- **If the research fails:** the temperatures and colours are dropped; the sequence is drawn as the carvers describe it.
- **Why this form:** a temper is a history of heat; one chisel through its heats shows it.

### Fig. 44. The ghasa stone

- **One fact:** the GI lists the ghasa stone, a sharpening stone (bf8b2a9b); a Puri carver sharpens on sandstone with water (C66); when the edge is lost it goes back to the ghasa (9e09fc40 8:43–9:17).
- **Shows:** the edge of a tagi in section before and after sharpening, on a sandstone drawn from the field photograph of the "seal stone" (P37) or a dossier photograph; the water film and the grit drawn.
- **Form:** SVG section and photograph.
- **Reader:** rub; the edge's flat returns to a line.
- **Layout:** `.fig-dn`. Drawing: the edge and the stone. Notes: "Ghasa" (bf8b2a9b), "With water" (C66), "When the edge is lost" (C93).
- **360 / paper:** stacked. On paper: both states.
- **Research:** Held: bf8b2a9b. Centre: C66, C93 (9e09fc40 8:43–9:17).
- **Why this form:** a sharpening is a change in an edge's section; the section shows it.

### Fig. 45. Diamond brazed in brass

- **One fact:** hard stone needs diamond tools, with small diamond particles joined by brass brazing, bought from Rajasthan (sb-047); granite's tools are different and need diamond (C94, dossier M1).
- **Shows:** the diamond blade chisel from its grid photograph (P43), with a magnified section of its working edge: diamond grains in a brass bond on steel (G12: the structure of a brazed diamond tool, from a source on stone-working tools in India); a strike of the steel tagi and a stroke of the diamond tool on muguni side by side.
- **Form:** photograph and SVG section.
- **Reader:** toggle steel / diamond on the muguni block.
- **Layout:** `.fig-dn`. Drawing: tool, section, two cuts. Notes: "From Rajasthan" (sb-047), "For granite" (C94), "Machines need a master" (C19).
- **360 / paper:** stacked. On paper: all.
- **Research:** Held: sb-047. Centre: C94, C19. Gap: G12, P43.
- **Why this form:** the diamond's grip on the tool is invisible in the photograph; the section shows what does the cutting.

---

## 10. Konark's stone and the sea

Why Konark's stone crumbles, and what holds stone together.

**Opener P8:** the Konark jagamohana's weathered khondalite, a Commons photograph showing the rounded, flaking sculpture.

### Fig. 46. Konark's khondalite, crumbling (cond.)

- **One fact:** the main belief is that poor-quality khondalite led to the temple's decay (bf67e5a1); khondalite weathers as its feldspar turns to clay and its garnet and iron minerals rust (G40, G41).
- **Shows:** a block of khondalite in section from fresh to weathered, its minerals changing in bands (feldspar to clay, garnet to iron oxide) as G40 and G41 describe; above it a photograph of a weathered Konark sculpture (P8) with the same bands marked by leaders.
- **Form:** SVG section and annotated photograph.
- **Reader:** scrub through weathering; the section's bands advance.
- **Layout:** `.fig-dn`. Drawing: section and photograph. Notes: "The belief" (bf67e5a1), "The mechanism" (G40, G41), "Unknown" (1f0a3e31: why the sanctum fell is not known).
- **360 / paper:** stacked. On paper: fresh and weathered.
- **Research:** Held: bf67e5a1, 1f0a3e31. Gap: G40, G41 (studies of Konark's khondalite weathering: ASI's Science Branch, papers in Indian or conservation journals), P8.
- **If the research fails:** the section is dropped; the photograph with the two held sentences remains.
- **Why this form:** decay is a front moving into the stone; a section with a scrubber shows the front.

### Fig. 47. Salt from the sea (cond.)

- **One fact:** the temple stands on the shore of the Bay of Bengal (723082ec), and sea salt crystallising in the stone's pores pushes its grains apart (G42).
- **Shows:** a pore in khondalite, magnified, through wet and dry cycles: salt water enters, the water dries, a salt crystal grows and presses the walls, a grain loosens. The cycle count, if G42 gives one, along the bottom.
- **Form:** SVG pore with a four-state cycle.
- **Reader:** run the cycles; each loosens a grain.
- **Layout:** `.fig-dn`. Drawing: the pore. Notes: "By the sea" (723082ec), "Salt" (G42).
- **360 / paper:** pore full width. On paper: four states.
- **Research:** Held: 723082ec. Gap: G42 (salt weathering at Konark, from a study naming the temple), D1 (Puri's climate from the site's data).
- **If the research fails:** dropped; Fig. 46 carries the sea in one sentence.
- **Why this form:** salt weathering happens in a pore; drawing one pore makes an invisible process visible.

### Fig. 48. A hall full of sand (cond.)

- **One fact:** in the early 1900s the jagamohana was filled with sand and sealed to keep it standing (G44), and the sand's removal is recent (G48).
- **Shows:** the jagamohana in section (P26), filled to its crown with sand, the doors walled; a second state with the sand removed and the inside braced, each with its date from G44.
- **Form:** SVG section in two states.
- **Reader:** toggle "sealed / opened".
- **Layout:** `.fig-dn`. Drawing: the two states. Notes: "Why sand" (G44), "Opened" (G48), "The collapse" (1f0a3e31).
- **360 / paper:** one state at a time. On paper: both.
- **Research:** Held: 1f0a3e31. Gap: G44, G48 (ASI, UNESCO or a scholarly source for the sand filling and its removal), P26.
- **If the research fails:** dropped.
- **Why this form:** a hall full of sand is a section; nothing else shows it.

### Fig. 49. Iron in the stone (cond.)

- **One fact:** iron beams and clamps hold Konark's stones (G45), as lime and tamarind seed once held Odisha's temple stones (sb-050).
- **Shows:** a joint between two khondalite blocks with its iron clamp drawn in its slot; the rust's swelling (G45) drawn against the stone.
- **Form:** SVG joint section.
- **Reader:** "Rust" grows the clamp's oxide and cracks the stone.
- **Layout:** `.fig-dn`. Drawing: the joint. Notes: "The iron" (G45), "The old glue" (sb-050).
- **360 / paper:** full width. On paper: the joint.
- **Research:** Held: sb-050. Gap: G45 (the iron beams and clamps of Konark, from a metallurgical or ASI source).
- **If the research fails:** dropped; sb-050 moves to Fig. 50.
- **Why this form:** a clamp's danger is its swelling inside stone; only a section shows that.

### Fig. 50. Lime and tamarind seed: the old glue

- **One fact:** the artisans of temples like Konark and Puri made their adhesive by boiling or processing lime with tamarind seed (sb-050); wood apple and jaggery mixtures were used too (C14); today Araldite takes 12 to 24 hours and car patch bonds fast (7ee6796b, ee1ddad3).
- **Shows:** a joint in three glues on one timeline of setting: lime and tamarind seed, Araldite (12 to 24 hours), car patch (minutes, as the GI says "quick bond"); each glue's ingredients drawn as its sources name them; the chemistry of the lime–tamarind mortar only where G46 gives it.
- **Form:** SVG joint and a setting clock per glue, each clock drawn on the joint.
- **Reader:** set a clock; the glue line hardens.
- **Layout:** `.fig-dn`. Drawing: three joints. Notes: "Lime and tamarind" (sb-050, G46), "Wood apple, jaggery" (C14), "Araldite and car patch" (7ee6796b, ee1ddad3).
- **360 / paper:** one joint a row. On paper: all three.
- **Research:** Held: sb-050, 7ee6796b, ee1ddad3. Centre: C14. Gap: G46 (a study of lime and tamarind or other organic mortars in Odisha's temples).
- **Why this form:** glues differ in what they are made of and how long they take; a clock on each joint shows both.

### Fig. 51. Replica and original

- **One fact:** the carvers replicate the temple's sculptures (e57d16f8, 4c63973e) in fresh stone, while the originals on Konark's walls have weathered (bf67e5a1).
- **Shows:** one sculpture as it stands (P9) beside a carver's fresh replica (P31), the same detail cropped from each at the same scale: the crisp ornament and the softened one.
- **Form:** paired photographs with matched crops, outlines over the lost detail.
- **Reader:** a slider wipes between the two.
- **Layout:** `.fig-dn`. Drawing: the pair. Notes: "Replicas" (e57d16f8), "What the sea took" (bf67e5a1; links Figs. 46, 47).
- **360 / paper:** the wipe at full width; on paper side by side.
- **Research:** Held: e57d16f8, 4c63973e, bf67e5a1. Gap: P9, P31 (the same sculpture's original and a replica).
- **Why this form:** weathering is measured against the uncarved; a replica is the uncarved, made today.

---

## 11. Odisha's stone country

Where the stones and the carvers are, and why there.

**Opener P49:** the Konark Sun Temple on its plain near the shore, Commons.

### Fig. 52. Where each stone comes out, and where it is carved

- **One fact:** the carving centres are Konark and Puri, Bhubaneswar, Lalitgiri and Khiching (e1c51a25, 7bc98c4f, a9a74bda); soft stone comes from Keonjhar, 300 to 350 km beyond Puri (sb-002), muguni from Keonjhar and Khiching (sb-003), the quarries at Nilgiri, Lalitgiri and Khiching (sb-004), pink stone from Barbil (c2dbf258), granite from Mayurbhanj (b8e656ba).
- **Shows:** Odisha on the Survey of India outline (D4) with the site's relief (D2): the quarries as stone-coloured dots, each in its stone's token; the carving centres as bench marks; the roads between them drawn from D4; the GI's coordinates for Konark and Bhubaneswar (f27cac36) as crosshairs.
- **Form:** SVG map from the site's own map layers.
- **Reader:** press a quarry for its stone and its carver's words; press a centre for its carvers.
- **Layout:** `.fig-dn`. Drawing: the map. Notes: "The centres" (e1c51a25, 7bc98c4f), "The quarries" (sb-002, sb-003, sb-004), "Others' accounts" (c2dbf258, b8e656ba, C35).
- **360 / paper:** map full width, labels in `.lab`, a key below. On paper: the map.
- **Research:** Held: e1c51a25, 7bc98c4f, a9a74bda, f27cac36, sb-002, sb-003, sb-004, c2dbf258, b8e656ba, 723082ec. Centre: C35. Gap: D2, D4.
- **Why this form:** the craft's geography is the distance between stone and bench; a map that holds both is the first fact of the stone's road.

### Fig. 53. Two belts: khondalite by the coast, soft stone in the north (cond.)

- **One fact:** Odisha's khondalite belongs to the Eastern Ghats belt along the coast, and its soapstone, chlorite and serpentine to older rocks in the north (Keonjhar, Mayurbhanj) (G32, G33).
- **Shows:** the map of Fig. 52 with the geological belts from the Geological Survey's open map (D3) behind the quarries, each belt in a muted fill, the stone dots on top; a cross-section along a line from Konark to Keonjhar with the belts.
- **Form:** SVG map and section from D3.
- **Reader:** toggle belts; press the section to light its belt on the map.
- **Layout:** `.fig-dn`. Drawing: map and section. Notes: "Eastern Ghats" (G32), "The northern stones" (G33).
- **360 / paper:** map, section below. On paper: both.
- **Research:** Gap: G32, G33, D3 (GSI Bhukosh lithology, its licence checked).
- **If the research fails:** the belts are dropped; the section is drawn only from the site's elevation.
- **Why this form:** why the stones are where they are is a geological map; the cross-section makes the two belts legible to a non-geologist.

### Fig. 54. Forest and quarry: Keonjhar's hills

- **One fact:** the carvers were told stone is not extracted to save the forest land (sb-016); Keonjhar's quarries lie in forested hills (G28, D5).
- **Shows:** Keonjhar district (D4) with its forest cover from the Forest Survey's district table (D5) and the quarry sites (sb-002, Dhaukota) placed on it.
- **Form:** SVG district map with a forest fill.
- **Reader:** press a quarry for its words.
- **Layout:** `.fig-dn`. Drawing: the district. Notes: "The forest reason" (sb-016, C71), "The law" (G28).
- **360 / paper:** full width. On paper: the map.
- **Research:** Held: sb-016. Centre: C71. Gap: G28, D5 (India State of Forest Report, Keonjhar).
- **Why this form:** the carvers' reason is spatial: forest and quarry on the same hills.

### Fig. 55. Pathuria Sahi by the temple

- **One fact:** in Puri the carvers' settlement is Pathuria Sahi, near the Jagannath temple (C51; 4c63973e); the work is confined to the Pathuria caste, as an Odia inscription of 1604 mentions (c352c81c).
- **Shows:** a plan of Puri's old town round the Jagannath temple from the site's map (D4) or OpenStreetMap (its licence), Pathuria Sahi marked, its lanes drawn; a photograph of the lane (P50) beside it.
- **Form:** SVG plan and photograph.
- **Reader:** press the settlement for its words.
- **Layout:** `.fig-dn`. Drawing: plan and photograph. Notes: "By the temple" (C51), "The Pathurias" (c352c81c, C53), "Replicas" (4c63973e).
- **360 / paper:** plan, photograph below. On paper: both.
- **Research:** Held: c352c81c, 4c63973e. Centre: C51, C53. Gap: P50, D6 (OpenStreetMap, ODbL).
- **Why this form:** "near the temple" is a distance; the plan gives it.

### Fig. 56. Konark by the sea (cond.)

- **One fact:** the temple stands on the shore of the Bay of Bengal, about 35 km northeast of Puri (723082ec); early sailors called it the Black Pagoda (52d8fbcc); the shoreline has moved since it was built (G47).
- **Shows:** the coast from Puri to Konark from D4, the temple marked, the 35 km measured, and the shoreline of G47's date drawn if a source gives it; a ship's sightline from the sea to the dark tower.
- **Form:** SVG coastal map.
- **Reader:** toggle "then / now" if G47 holds.
- **Layout:** `.fig-dn`. Drawing: the coast. Notes: "Thirty-five kilometres" (723082ec), "The Black Pagoda" (52d8fbcc), "The shore" (G47).
- **360 / paper:** map full width. On paper: the map.
- **Research:** Held: 723082ec, 52d8fbcc. Gap: G47 (Konark's past shoreline from a scholarly or ASI source), D4.
- **If the research fails:** the shoreline is drawn as today's only.
- **Why this form:** a temple named by sailors is a landmark seen from the sea; the sightline makes the name make sense.

### Fig. 57. Where the stone went: the temple projects

- **One fact:** the stone from Odisha's quarries went to the State Government's parikrama projects round temples such as Puri's (sb-017); a project's stone and its source (G29).
- **Shows:** Fig. 52's map with arrows from the quarries to the temples named (Puri, Sambalpur, Jajpur, Bhubaneswar; sb-017), drawn in the stone's colour, and the carvers' benches left without an arrow.
- **Form:** SVG flow map, arrows whose width is the stone's tonnage only if G29 gives it; else equal widths, captioned.
- **Reader:** press a temple for its project and its source.
- **Layout:** `.fig-dn`. Drawing: the map. Notes: "To the temples" (sb-017), "The projects" (G29).
- **360 / paper:** full width. On paper: the map.
- **Research:** Held: sb-017. Gap: G29.
- **Why this form:** the carvers' complaint is a diversion of a flow; a flow map draws it.

---

## 12. History: from the Kalinga temples to Pathuria Sahi

How old the craft is, and who carried it.

**Opener P51:** the Dhauli elephant, Commons (4e3d8b67's 2,200-year-old elephant).

### Fig. 58. What the record holds

- **One fact:** the record runs from the 2,200-year-old elephant at Dhauli (4e3d8b67) and the GI's claim of the late 6th or early 7th century (e47cc71b), through Konark in the 13th century (df56ff68, c613347d), the Pathurias' inscription of 1604 (c352c81c), the sand of the early 1900s (G44), UNESCO's listing (19df5a14, G64), Sudarshan Sahoo's museum of 1977 and village of 1991 (d792ff27, 384b7008), to the GI of 2008 (81a14b29).
- **Shows:** a time rail drawn as a column of stone courses, each course a century, each record a carved mark on its course with its source on a leader; claims (the GI's origin date) drawn hatched, records (a dated inscription, a dated building) solid.
- **Form:** SVG rail built as courses of stone; the wheel tracing (Fig. 6) marks the 13th century.
- **Reader:** press a mark for its source; a toggle "claims / records" hides one kind.
- **Layout:** `.fig-dn`. Drawing: the rail. Notes: "Claims" (e47cc71b, 5def7714), "Records" (c352c81c, df56ff68), "The modern masters" (Fig. 60 link).
- **360 / paper:** vertical rail, labels in `.lab`. On paper: the rail.
- **Research:** Held: 4e3d8b67, e47cc71b, 5def7714, df56ff68, c613347d, cf889616, c352c81c, 19df5a14, d792ff27, 384b7008, 81a14b29. Gap: G44, G64 (UNESCO's inscription year from UNESCO's own record), G65 (the Kalinga temples' dates: Lingaraj, Mukteswar, from ASI).
- **Why this form:** history built in stone courses tells the eye which centuries the record actually holds, and which are claims.

### Fig. 59. Built, then carved

- **One fact:** on the Konark temple the designs were carved after the stones were set in place (2948d986); a legend UNESCO records gives 1,200 workers and 12 years under the architect Bisu (6a63cf51); a source contemporary with a relief suggests its artist (2acf7209).
- **Shows:** one course of the temple wall in three states: blocks laid rough, the wall carved in place, the finished frieze (traced from P9); the legend's 1,200 and 12 drawn as a tally only as the legend, hatched.
- **Form:** SVG wall in three states.
- **Reader:** step through; the hatched legend opens its source.
- **Layout:** `.fig-dn`. Drawing: the wall. Notes: "Carved in place" (2948d986), "The legend" (6a63cf51, 84a09b19), "An artist named" (2acf7209).
- **360 / paper:** one state at a time. On paper: three states.
- **Research:** Held: 2948d986, 6a63cf51, 84a09b19, 2acf7209.
- **Why this form:** "carved after setting" overturns the bench image the rest of the page builds; drawing the wall carved in place makes the contrast.

### Fig. 60. Masters and their teachers

- **One fact:** the named masters of the modern craft and whom they trained under: Sudarshan Sahoo (born in Puri in 1939; b2afe9a7; National Award 1981, Padma Shri 1988, Shilp Guru 2003, Padma Vibhushan 2021; 5464b32b, 79dae297), Pravakara Maharana (trained under Bhubaneswar Mahapatra and Satyabadi Maharana; 07c7536e, 272843aa), Raghunath Mohapatra (G66).
- **Shows:** a lineage drawn as chisel lines from teacher to student, each master a node marked with a carved piece of theirs from an open photograph (Dhauli's Jataka panels, 4da9fe74; P52); awards as small marks on the node with their years.
- **Form:** SVG lineage; nodes are pieces, not portraits.
- **Reader:** press a master for the record.
- **Layout:** `.fig-dn`. Drawing: the lineage. Notes: one note per master.
- **360 / paper:** vertical lineage. On paper: the tree.
- **Research:** Held: b2afe9a7, 5464b32b, 79dae297, 07c7536e, 272843aa, 4da9fe74, 992f50d5, d792ff27, 384b7008. Gap: G66 (Raghunath Mohapatra and other masters, from Padma citations or the Ministry's records), P52.
- **Why this form:** a craft's history after the temples is a history of teachers; a lineage shows who taught whom.

### Fig. 61. Three training centres, then months

- **One fact:** Odisha had three handicraft training centres, at Bhubaneswar, Konark and Balasore, with two-year courses; training now runs four to six months, where a carver says five years are needed (C55); the government's group schemes need 15 members (C56).
- **Shows:** three centres on the map (D4) and a training's length drawn as a block a learner carves: five years (the carver's need), two years (the old course), four to six months (today), the murti carved only as far as each allows.
- **Form:** SVG map and three murti blocks at three stages.
- **Reader:** press a length to see how far its murti gets.
- **Layout:** `.fig-dn`. Drawing: map and blocks. Notes: "Three centres" (C55), "Five years" (C55), "Fifteen members" (C56).
- **360 / paper:** blocks stacked, map below. On paper: both.
- **Research:** Centre: C55, C56. Gap: G67 (the centres' names and dates from Odisha's handicrafts department).
- **Why this form:** a training's length is only meaningful as what it lets a learner carve; the half-carved murti shows it.

---

## 13. Market and law

What protects the craft, what a murti costs, who buys.

**Opener P53:** a sales shelf of carved pieces at Pathuria Sahi or a state fair, from the volunteers' photographs or Commons.

### Fig. 62. GI 69: filed, registered, to be renewed by 8 April 2027

- **One fact:** the Orissa State Cooperative Handicrafts Corporation filed application 87 (3a8c554a), published in March 2008 (d785b094), class 19 (577e0d04); certificate 69 is dated 10 July 2008 and valid until 8 April 2027 (81a14b29); the registry lists two authorised users (1af62301); the inspection body is the corporation's (0a182cc1).
- **Shows:** the GI's life as a stone tablet with its dates incised in order, a blank course left for the renewal due on 8 April 2027; the two authorised users as two marks against the craft's counted carvers (Fig. 74).
- **Form:** SVG tablet.
- **Reader:** press a date for its document.
- **Layout:** `.fig-dn`. Drawing: the tablet. Notes: "Filed and registered" (3a8c554a, d785b094, 81a14b29), "Two users" (1af62301), "Who inspects" (0a182cc1, be2a68c1), "What machines cannot" (0451d4a5).
- **360 / paper:** full width. On paper: the tablet.
- **Research:** Held: 3a8c554a, d785b094, 577e0d04, 81a14b29, 1af62301, 0a182cc1, be2a68c1, 0451d4a5, 93bd4e83. Gap: G68 (the renewal's status, from the GI registry).
- **Why this form:** a registration has a term; the blank course makes the coming renewal the figure's point.

### Fig. 63. The law stops the block, not the god

- **One fact:** raw stone in transport is seized as stone theft, and carved work travels free (sb-015); the rule that makes it so (G27).
- **Shows:** one block on a truck at a checkpoint, twice: raw, stopped, a seizure note on it; carved into a murti, waved through; the same mass of stone drawn in both.
- **Form:** SVG pair, the block and the murti traced (Fig. 32).
- **Reader:** carve the block on the truck; the gate opens.
- **Layout:** `.fig-dn`. Drawing: the pair. Notes: "In their words" (sb-015), "The rule" (G27), "The gates' price" (C73; link Fig. 23).
- **360 / paper:** stacked. On paper: both.
- **Research:** Held: sb-015. Centre: C73. Gap: G27.
- **Why this form:** the paradox is one object in two states; drawing the same mass twice makes the law's logic visible.

### Fig. 64. A murti's price

- **One fact:** a carver's sum: stone at 60 rupees a kilo, 8 to 15 days of work at 500 to 1,000 rupees a day, and a middleman's margin of 500 (C30); soft stone at 25 to 30 rupees a kilo (sb-012); the price kept higher to allow a broken piece to be remade (C22).
- **Shows:** the murti built up as a stack of what it costs, each layer carved as part of the figure: the stone (its weight times its price, computed and labelled), the days (each day a band of the figure), the middleman's margin as the crown; the remake margin drawn as a ghost second murti.
- **Form:** SVG built into the murti's tracing, not a stacked bar.
- **Reader:** change the stone (soft at 25–30, the 60 a kilo stone) and the days; the murti's layers re-proportion.
- **Layout:** `.fig-dn`. Drawing: the murti of costs. Notes: "The sum" (C30), "Soft stone" (sb-012), "The remake" (C22), "Machine cost" (C06, C36).
- **360 / paper:** full width. On paper: at rest.
- **Research:** Held: sb-012. Centre: C30, C22, C06, C36.
- **Why this form:** a price made of stone, days and a margin is drawn on the thing it prices.

### Fig. 65. How the work is sold

- **One fact:** Bhubaneswar's carvers sell from home and at national and state fairs (3e4a20f8); customers come from other states to collect, or it is delivered (C44); a carver in the mofussil is hard for patrons to reach (C45); exports went through dealers (6555322b).
- **Shows:** the roads from a bench to buyers drawn on the map (D4): home, fair, delivery, export, each road's words on it.
- **Form:** SVG map paths.
- **Reader:** press a road.
- **Layout:** `.fig-dn`. Drawing: the roads. Notes: one per road.
- **360 / paper:** full width. On paper: the map.
- **Research:** Held: 3e4a20f8, 6555322b, b26d2581. Centre: C44, C45.
- **Why this form:** a market is the set of roads a piece can take.

### Fig. 66. Who buys: temples, homes, hotels, festivals

- **One fact:** carvers make presiding deities and parswadevatas for temples (bcfb8592), decorative and utilitarian pieces (4b56939b), Buddha heads for Buddha Purnima (C38), a Dola Vimana for Dola Purnima that can also stand at a hotel's entrance (C40).
- **Shows:** four settings drawn as rooms, each with its piece traced and placed: a temple niche, a home shelf, a hotel entrance, a festival procession.
- **Form:** SVG rooms, pieces traced.
- **Reader:** press a room.
- **Layout:** `.fig-dn`. Drawing: the four rooms. Notes: one per room.
- **360 / paper:** one room a row. On paper: all four.
- **Research:** Held: bcfb8592, 4b56939b, 1db51c54. Centre: C38, C39, C40.
- **Why this form:** a buyer is a place a piece will stand; rooms say it without a pie of shares no source gives.

---

## 14. Dust and the body

What the stone does to the carver.

**Opener P54:** a carver working in a cloud of dust, a film still (Drive), the face unnamed and uncropped only if the film names the maker; no child.

### Fig. 67. Where seven hundred grams goes

- **One fact:** of a kilo, 600 to 700 grams leaves the block (sb-029): most as chips thrown on roads and pits (sb-032), some as powder the die grinder blows out (sb-045), and some into the air the carver breathes (sb-054).
- **Shows:** Fig. 34's removed stone followed outward: a pile of chips to the road, a fan of powder to the floor, a cloud to the face; the share of each only where G50 measures it in stone carving, else the three paths drawn without shares and captioned so.
- **Form:** SVG flow from block to road, floor and air.
- **Reader:** "hand / machine" switches the cloud's size between sb-054's two cases.
- **Layout:** `.fig-dn`. Drawing: the flow. Notes: "Chips" (sb-032), "Powder" (sb-045), "Air" (sb-054), "Slurry" (C59).
- **360 / paper:** vertical flow. On paper: the flow.
- **Research:** Held: sb-029, sb-032, sb-045, sb-054. Centre: C59. Gap: G50 (dust generation by hand and machine carving, from an Indian occupational study).
- **Why this form:** Fig. 34 weighs what leaves; this follows it into the body.

### Fig. 68. Dust you cannot see (cond.)

- **One fact:** the dust that reaches the lung is the finest (G51), and it is silica from quartz-bearing khondalite and granite, talc from soapstone (G52, G53).
- **Shows:** a true-scale ladder from a chip to a respirable particle, a human hair beside it for scale (G51's sizes only), each rung coloured by the stone it comes from, with the mask's filter drawn at the size it stops (G54).
- **Form:** SVG logarithmic ladder of drawn particles.
- **Reader:** press a stone to show its dust's rungs.
- **Layout:** `.fig-dn`. Drawing: the ladder. Notes: "Respirable" (G51), "Silica" (G52), "Talc" (G53), "The mask" (G54).
- **360 / paper:** vertical ladder. On paper: the ladder.
- **Research:** Gap: G51 to G54.
- **If the research fails:** dropped; Fig. 69 carries the carvers' account.
- **Why this form:** "fine dust" is a size; a ladder at true scale shows how far below sight the danger is.

### Fig. 69. Hand or machine: two clouds

- **One fact:** young workers using machines inhale more dust the faster the work comes out; hand work inhales less (sb-054); dust is the biggest issue and many die of TB, and water flowing with the cutter would help (sb-056); on big hard stone they hang cloth on four sides and use water (C59); a syringe of water settles the dust (C61); a fan blows it (C63).
- **Shows:** one carver's bench in two states traced from film stills (P55, P56): hand work with a small cloud, machine work with a large one; three remedies drawn on the machine bench: the cloth screen, the water jet, the syringe, each with its carver's words.
- **Form:** SVG benches traced from stills.
- **Reader:** add each remedy; the cloud shrinks only as the sources say (no invented reduction: each remedy's effect is the carver's own word, "it settles the dust").
- **Layout:** `.fig-dn`. Drawing: two benches. Notes: "More dust" (sb-054), "TB" (sb-056), "Cloth and water" (C59), "The syringe" (C61), "The fan" (C63).
- **360 / paper:** stacked. On paper: both.
- **Research:** Held: sb-054, sb-056. Centre: C59, C61, C63. Gap: P55, P56; G56 (a source on silicosis and TB among Odisha's stone workers, for the note's context).
- **Why this form:** the carvers' own comparison is hand against machine; two benches side by side are their comparison drawn.

### Fig. 70. The mask's hour

- **One fact:** a mask is worn half an hour to an hour, then taken off because the wearer feels suffocated (sb-057); carvers wrap cloth over the mask to work a day shift (sb-055); a machine mask costs 2,000 to 2,500 (C62).
- **Shows:** a working day as a clock face on the bench; the mask's on-periods drawn as arcs of 30 to 60 minutes with gaps between them, the cloth over the mask as a second ring; the cost as a note.
- **Form:** SVG clock.
- **Reader:** set the on-period between the two values the source gives; the covered share of the day is computed and labelled computed.
- **Layout:** `.fig-dn`. Drawing: the clock. Notes: "Suffocated" (sb-057), "Cloth over the mask" (sb-055), "Its price" (C62).
- **360 / paper:** full width. On paper: at rest.
- **Research:** Held: sb-057, sb-055. Centre: C62.
- **Why this form:** a mask protects only while worn; a clock of a day shows how much of it that is.

### Fig. 71. Where it hurts

- **One fact:** crevice rubbing blisters the hands and draws blood (sb-053); the dry grinder shakes the hand (sb-058); roughing out aches the body for two to four days (sb-059); stone dust falls in the eyes (C21); rolling stones crush hands and break backs, and a breaking blade pierces the body (C04); carvers sit on the ground because a table makes the stone jump (C64); work up to three feet is done seated, larger standing (C65).
- **Shows:** a carver at work traced from a film still (P57), seated on the ground; each complaint placed on the body where its source puts it, as a mark with its words; the posture's angles measured from the still (labelled measured).
- **Form:** SVG tracing from the still; no body drawn from nothing.
- **Reader:** press a mark for its words and its source.
- **Layout:** `.fig-dn`. Drawing: the traced carver. Notes: "Hands" (sb-053, C04), "Shaking" (sb-058), "Aches" (sb-059), "Eyes" (C21), "On the ground" (C64, C65).
- **360 / paper:** tracing full width, marks numbered with a key below. On paper: the tracing and key.
- **Research:** Held: sb-053, sb-058, sb-059. Centre: C04, C21, C64, C65. Gap: P57 (a seated carver, from the film), G55 (hand-arm vibration in Indian stone workers).
- **If the research fails:** if no still shows a seated carver, the facts stay in type in a body-free list, and the figure is dropped (no body is drawn from nothing).
- **Why this form:** a body map traced from the carver's own posture puts each hurt where it happens.

---

## 15. The carvers: Pathuria Sahi and after

Who carves, in whose words, and who will next.

**Opener P58:** a carver at work in the Centre's film, the maker named only as the film names them.

### Fig. 72. In their words

- **One fact:** the three makers' own words on the stone, the work and the joy: the stone gives a carver his identity (dossier M2), the moment the murti emerges is a joy greater than money (C48), handwork cannot be learned by a machine (C10, b5950f62 11:03–11:04), the craft is linked with Odisha's culture (C39).
- **Shows:** a wall of quoted lines in each maker's original language (Odia, Hindi) and its English rendering, set as incised lines on a stone panel, one panel per theme (stone, work, joy, the future), each line with its locator.
- **Form:** typographic panels, letter-cut style, the original script beside the English.
- **Reader:** press a line to hear it (the site's Listen voice for the English; the recording itself if the site serves it).
- **Layout:** `.fig-dn`. Drawing: the panels. Notes: none (the panels are the words; each line is cited).
- **360 / paper:** one panel a row. On paper: all panels.
- **Research:** Centre: C10, C39, C48, C95 (dossier M2: "that stone has given me my identity", to send). Gap: none.
- **Why this form:** voices told twice was a Bamboo defect (r1 D53); each line here is said once, in its own language and in English, with nothing retelling it.

### Fig. 73. Pathuria Sahi: forty-five families, then fifteen to twenty

- **One fact:** Pathuria Sahi had 45 families, every one carving, of one caste; 15 to 20 still do stone work (C51, C52); the stone association counted 40 to 45 and now 28 to 30 (C54); the Pathuria title was given by a Raja (C53).
- **Shows:** the settlement's lane (Fig. 55's plan) with 45 house plots drawn, the carving houses filled in stone colour: 15 to 20 at one account, 28 to 30 at the other, the difference hatched as sources differ.
- **Form:** SVG plot plan.
- **Reader:** toggle the two accounts.
- **Layout:** `.fig-dn`. Drawing: the plots. Notes: "Forty-five" (C51), "One caste" (C52, c352c81c), "Two counts" (C51, C54), "The title" (C53).
- **360 / paper:** full width. On paper: both accounts.
- **Research:** Centre: C51 to C54. Held: c352c81c.
- **Why this form:** a settlement's decline is houses that stop carving; drawing the houses counts them.

### Fig. 74. How many carve in Odisha? (cond.)

- **One fact:** a carver puts Odisha's stone artists at 30,000 to 40,000 (sb-060); the EPCH heard that most skill at Bhubaneswar is concentrated in few hands (ed525f0d); the GI lists two authorised users (1af62301); an official count (G69).
- **Shows:** counts of different things on one stone column, each a course of its own width, labelled with what it counts: the carver's estimate, the census or handicrafts department's count (G69), the GI's two users, Pathuria Sahi's families (C51).
- **Form:** SVG column of courses, each count a course; not a bar chart of like things, since these are not like things.
- **Reader:** press a course for what it counts.
- **Layout:** `.fig-dn`. Drawing: the column. Notes: one per count.
- **360 / paper:** full width. On paper: the column.
- **Research:** Held: sb-060, ed525f0d, 1af62301. Centre: C51. Gap: G69 (an official count of Odisha's stone carvers).
- **If the research fails:** the official course is dropped.
- **Why this form:** counts of different things on one axis mislead; courses labelled by what each counts keep them apart.

### Fig. 75. Why the young leave

- **One fact:** the youth are not learning; those who learn give up because of the dust and the stone crisis (C28); this work does not give food, so the young turn to other trades (dossier M2, C96); women mostly take up the craft as a secondary occupation (93d4834b).
- **Shows:** a carver's bench with its tools laid down and three paths leading from it, each labelled with its cause and its words: dust, stone, income.
- **Form:** SVG bench and paths, traced from a still.
- **Reader:** press a path.
- **Layout:** `.fig-dn`. Drawing: the bench. Notes: one per cause; "Women" (93d4834b).
- **360 / paper:** full width. On paper: the bench.
- **Research:** Held: 93d4834b. Centre: C28, C96 (dossier M2: "this work does not give us food").
- **Why this form:** a vacated bench is the subject; the causes lead away from it.

---

## 16. What if

### Figs. 76 to 83. One murti, seven changes

- **Shows:** the traced 1-foot Krishna (Fig. 32) standing, and seven changes, each drawn on the same murti with only its consequence and a link to the figure that holds its fact:
  - **Fig. 76, the lab (rest state): carve it in muguni instead of khadi.** The blow breaks where it scraped; the mallet becomes a hammer; the days lengthen (Fig. 1; a3d4627c, sb-028).
  - **Fig. 77, buy the block with a water vein.** It opens at the neck in the last week (Fig. 15; sb-021).
  - **Fig. 78, buy the cheap, damp stone.** Half the price, four times the days (Fig. 20; sb-010, sb-023).
  - **Fig. 79, strike too hard at the blessing hand.** The hand is lost and cannot be brought back (Fig. 39; C13).
  - **Fig. 80, patch the chip with another stone.** The seam shows (Fig. 38; sb-051).
  - **Fig. 81, machine the ornaments.** The beauty is not seen (Fig. 36; sb-046, C05).
  - **Fig. 82, work the cutter without water or mask.** The cloud reaches the face (Fig. 69; sb-054, sb-056).
  - **Fig. 83, take a 4-foot order in July.** No stone (Fig. 22; sb-005, sb-007).
- **Form:** Fig. 76 is the murti with seven switches, combinable; Figs. 77 to 83 are the same murti with one change each, drawn large. At 1440 a grid of cards about 313 px wide beside the lab; none retells a sentence; each names the consequence and links its home.
- **360 / paper:** the lab on top, the cards one a row at full width, the change drawn at 328 px. On paper: all eight.
- **Research:** Held for every change.
- **Why this form:** one object keeps every contrast on the same thing, as Agra's, Udayagiri's and Bamboo's did; here every change is a carver's own warning.

**`#not-measured`, after the lab:** one card, "What nobody has measured", one cited row per chapter: the hardness of each named stone against a steel chisel (ch. 4, G07); the stone's moisture when "damp" (ch. 5); the flooded quarries' pumping time (ch. 6, G23); a murti's days by stage (ch. 8); the dust a carver breathes, by hand and machine (ch. 14, G50); the number of carvers (ch. 15, G69).

---

## 17. Kin

### Fig. 84. Five stones of the Centre's workshop

- **One fact:** the Centre's 4th workshop gathered five stone traditions (the dossier): Odisha's khondalite and soft stone, Mahabalipuram's granite, Varanasi's soft-stone jali in pyrophyllite (dossier M1), Agra's marble inlay, and a fifth (the dossier names it; G70); each works a different stone with a different steel.
- **Shows:** five blocks in a row, each in its stone's colour and with its own tool, labelled with its craft's page (find_crafts: Mahabalipuram-Stone-Sculpture, Varanasi-Soft-Stone-Jali-Work, Agra-Marble-Inlay, Mysuru-Stone-Carving, Meghalaya-Stone-Carving), each with one line from its own page or the dossier: Mahabalipuram's father quenching iron (dossier M1), Varanasi's pyrophyllite and its cutter (dossier M1), Agra's emery wheel (Agra's page).
- **Form:** SVG blocks with traced tools, each a link to its page; labelled as other crafts, never as Odisha's.
- **Reader:** press a block to open its page.
- **Layout:** `.fig-dn`. Drawing: five blocks. Notes: one per craft.
- **360 / paper:** one block a row. On paper: all five.
- **Research:** Gap: G70 (each kin craft's stone from its own page's held facts, linked, not restated; the fifth tradition's name from the dossier), G71 (museum Odisha sculptures for comparison, P30).
- **Why this form:** kin is a set of stones; one row shows them as the workshop did.

### Fig. 85. The same science on other pages

The site's concept atlas across every monograph that names soapstone, chlorite, khondalite, granite, marble, silica dust, quenching, abrasion or epoxy (G72).

---

## 18. Reading tools

Figs. 86 to 93, the site's own:
- Fig. 86, "How to read this page": every numeral opens a source on a live sentence, with the grade rubric;
- Fig. 87, listen;
- Fig. 88, check yourself: at least 24 questions, each a blank from a cited sentence, among them "Which stone do the carvers call khadi?", "Why does water show a stone's colour?", "How much of a kilo is left in the murti?", "Which stone is seized on the road, raw or carved?";
- Fig. 89, ask next;
- Fig. 90, the language switch: English and Odia (Hindi dropped by the lead in fix round 1, D40); **the first page in Odia**, with the label the Telugu and Bengali pages carry (machine translation checked by a second reading, not yet by a person who reads the language); the stone and tool names in Odia script from a reviewed source (G06);
- Fig. 91, the student version, with the glossary of the ambiguous terms above; each tool's thumbnail cropped from its grid photograph;
- Fig. 92, cite this page;
- Fig. 93, the story panels: one block's road from a Keonjhar hill to a Puri shelf, in eight panels, until the team draws them with Gemini or ChatGPT (ground rule 6), as film stills and traced figures, never clip art.

---

## 19. Sources

### Fig. 94. Where the sources differ

- **Shows:** each disagreement as a card with every reading in its source's words, its locator and a link to the figure that draws it. It opens on the most telling one: **is khadi soapstone or serpentine?** Odisha Tourism calls the ultra soft white stone khadipathara, soapstone (a3d4627c); the Millennium Post calls serpentine khadi pathara (29aff0d5). Then:
  - muguni: black granite (a3d4627c, cedf2a86) or black chlorite (the transcript's gloss, sb-003);
  - gunati: a double-sided chisel (the GI, 7f0b4bb6) or a try square (the transcript's gloss, 203575ab 0:43–1:33);
  - the quarries' closed months: June to September (sb-005) or July to November (sb-006);
  - the stone's price: flawed against good (sb-010) or then against now (sb-011);
  - the quarry-to-bench markup: eight to ten times per kg (sb-008) or three and a half to four times per quintal (sb-009);
  - polish before or after the fine carving (sb-043 against 0c70f61d);
  - Pathuria Sahi's carvers: 15 to 20 families (C51) or 28 to 30 in the association (C54);
  - the craft's age: the late 6th or early 7th century (e47cc71b) against the oldest dated record (c352c81c);
  - why Konark decayed: poor khondalite (bf67e5a1) against "not yet known" (1f0a3e31);
  - the legend of 1,200 workers and 12 years (6a63cf51) as legend;
  - the Konark wheel as a sundial, if G63 finds both readings;
  - Araldite: 12 to 24 hours (7ee6796b) against "a good glue" in the carver's words (C25).

  Target: 15 or more, as the research lands.
- **Form:** Bamboo's board of cards with the sources-differ hatch between readings; at 360 every card keeps its frame.

### Fig. 95. Every source, numbered once

The site's source list: each work numbered once, titled truly, graded by work (lessons 17, 18); the Centre's 17 interviews graded A as field testimony and the dossier as an institution record (lesson 42); kin sources counted apart; no encyclopaedia carrying a fact a stronger source states (lesson 26).

### Fig. 96. Pictures and data

The site's credits, naming only datasets a figure draws: the district normals for Keonjhar, Puri and Khordha (D1), the site's elevation (D2), the Geological Survey's lithology (D3), the Survey of India outline and roads (D4), the Forest Survey's district table (D5), OpenStreetMap for Puri's old town (D6).

---

## Where each central fact is told

| Fact | Drawn in | Elsewhere, only named |
|---|---|---|
| The four stones in the carvers' order | Fig. 7 | Fig. 1 (struck), masthead sentence 2 |
| Soft stones scraped, hard stones chiselled | Fig. 1 | Fig. 14 (mechanism), Figs. 42, 76 link |
| Mallet for soft, hammer for hard | Fig. 42 | Fig. 1 draws the strikers, Fig. 40 names them |
| A carver knows the stone at the blow | Fig. 1 | Fig. 18 links |
| Serpentine's formula and sheets | Fig. 8 | Fig. 14 links |
| Khondalite's minerals and name | Fig. 9 | Figs. 13, 46 link |
| Konark's three stones | Fig. 10 | masthead sentence 6 |
| The succession of lost stones | Fig. 11 | masthead sentence 5, Fig. 21 links |
| What each stone is for | Fig. 12 | Fig. 5 draws the pink stone's ceiling only |
| The water vein | Fig. 15 | Figs. 19, 38, 77 link |
| The wet test | Fig. 16 | Fig. 18 links |
| Grain and the four sides | Fig. 17 | Fig. 18 links |
| Hidden flaws | Fig. 19 | Fig. 18 links |
| One day becomes four; flawed stone's price | Fig. 20 | Fig. 78 links |
| Quarries under water; stock | Fig. 22 | Figs. 26, 83 link |
| A rupee becomes ten | Fig. 23 | masthead sentence 5, Fig. 63 links |
| Moving a block | Fig. 24 | Fig. 71 links the crushed hands |
| Closed quarries; parikrama | Fig. 25 (rules), Fig. 57 (flow) | Fig. 11 links |
| Truing a block; khutto | Fig. 27 | Fig. 32's first state names it |
| The centre line; proportion | Fig. 28, Fig. 29 | none |
| Clay, fibre, stone | Fig. 31 | none |
| The stages | Fig. 32 | Fig. 33 shows only the order dispute |
| A kilo becomes 300 grams | Fig. 34 | masthead sentence 4, Fig. 67 follows it |
| Where the days go | Fig. 35 | none |
| Machine and hand | Fig. 36 | Fig. 81 links |
| The finish | Fig. 37 | Fig. 32's last state names it |
| Repairs and glues | Fig. 38 (repairs), Fig. 50 (glues) | Fig. 80 links |
| The kits and their names | Fig. 40 | Fig. 41 sections two of them |
| The blacksmith | Fig. 43 | Fig. 41 links |
| Diamond tools | Fig. 45 | Fig. 76 links |
| Khondalite's decay | Fig. 46 | masthead sentence 6, Fig. 51 links |
| The map of stones and centres | Fig. 52 | Figs. 23, 57 draw on its base |
| Pathuria Sahi | Fig. 55 (place), Fig. 73 (families) | Fig. 72 names it |
| The record of dates | Fig. 58 | none |
| The GI | Fig. 62 | masthead sentence 6 |
| Raw seized, carved free | Fig. 63 | Fig. 25 links |
| A murti's price | Fig. 64 | none |
| Dust and TB | Fig. 69 | masthead sentence 4, Fig. 82 links |
| Masks | Fig. 70 | Fig. 69 links |
| The body's hurts | Fig. 71 | Fig. 24 links |
| How many carve | Fig. 74 | Fig. 62 names the two users |

## Research behind the figures

As of 2026-12-09: 110 facts held before this lane; 60 proposals sent from the Centre's record, 50 published (47 at once, 3 after their quotes were fixed), 10 refused for novelty, 7 of them to be re-sent by lane A (`research-gaps.md`, sections 6 and 7); about 75 more Centre facts listed for lane A (`C01` to `C96`, section 5). **The page holds 160 facts.**

| State | Figures |
|---|---|
| **Held (published or proposed by this lane)** | 2, 3, 7, 11, 12, 15, 18, 19, 20, 23, 25, 27, 28, 30, 32, 33, 34, 35, 36, 38, 39, 40, 41, 44, 50, 51, 55, 57, 58, 59, 62, 63, 64, 65, 66, 69, 70, 72, 73, 75, 76 to 83 |
| **Held in part; a gap or a Centre fact adds a layer** | 1 (G07), 4 (G62), 5 (C20, C60, C69), 6 (G63), 8 (G05), 9 (G01), 10 (G43), 17 (G08), 21 (G24, D2), 22 (D1, G23), 24 (C01 to C04), 26 (G05), 31 (G31), 37 (G14), 42 (G11), 45 (G12), 52 (D2, D4), 54 (D5, G28), 60 (G66), 61 (G67), 67 (G50), 71 (P57), 74 (G69), 84 (G70) |
| **Conditional (cond.)** | 13, 14, 16, 29, 31, 42, 43, 46, 47, 48, 49, 53, 56, 68, 74 |
| **Grows with the research** | 94, the differ board: 13 disputes are visible in the held facts and the Centre's record already |
| **Site tools** | 85 to 93, 95, 96 |

**The signature figure is held in its words and waits for its lens.** Fig. 1's four stones, their order, the scrape against the break, the strikers and the carvers' words are held (a3d4627c, 17301c64, sb-019, sb-020, sb-025, sb-028). Its lens, the minerals at the edge, needs G07 and Fig. 13's micrographs.

## The targets

Each chapter's cited sentences and works at or above its counterpart in Bamboo Root Carving's stitched page (`node .claude/craft-memory/tools/chapter-counts.mjs Bamboo-Root-Carving`, run 2026-12-09). A chapter with no counterpart takes Bamboo's median chapter: 34 sentences and 18 works. "Held now" counts the distinct facts this storyboard already names in the chapter's figures (held facts and this lane's proposals), before research.

| # | Chapter | Bamboo's counterpart (sentences / works) | Target sentences | Target works | Held now | To find |
|---|---|---|---|---|---|---|
| 0 | Opening | Opening (5 / 8) | 6 | 9 | 12 | 0 |
| 1 | The answer | The answer (5 / 6) | 6 | 7 | 16 | 0 (G07 for the lens) |
| 2 | The work | The work (26 / 8) | 28 | 10 | 19 | 9 |
| 3 | Khadi to muguni | Barak (56 / 20) | 58 | 22 | 28 | 30 |
| 4 | Inside the stone | Inside a grass (28 / 12) | 30 | 13 | 9 | 21 |
| 5 | Reading a block | Old enough to carve (23 / 12) | 25 | 13 | 9 | 16 |
| 6 | Out of the hill | Out of the ground (33 / 17) | 36 | 18 | 11 | 25 |
| 7 | The block and the measure | Reading the root (19 / 9) | 22 | 10 | 11 | 11 |
| 8 | Carving | Carving (65 / 14) | 66 | 15 | 33 | 33 |
| 9 | Steel against stone | none: median (34 / 18) | 34 | 18 | 9 | 25 |
| 10 | Konark's stone and the sea | Keeping a grass (33 / 19) | 36 | 20 | 8 | 28 |
| 11 | Odisha's stone country | Barak's Tripura (61 / 27) | 62 | 28 | 15 | 47 |
| 12 | History | History (47 / 20) | 50 | 22 | 22 | 28 |
| 13 | Market and law | Market and law (49 / 20) | 50 | 21 | 17 | 33 |
| 14 | Dust and the body | none: median (34 / 18) | 34 | 18 | 10 | 24 |
| 15 | The carvers | The carvers (50 / 18) | 50 | 19 | 6 | 44 |
| 16 | What if | What if (14 / 17) | 15 | 17 | links | 0 |
| 17 | Kin | Kin crafts (34 / 31) | 35 | 31 | 0 | 35 |
| 18 | Reading tools | Reading tools (79, 28 translated / 25) | 80 (30 translated) | 25 | site | 0 |
| 19 | Where the sources differ | Where the sources differ (42 / 44) | 45 | 45 | 20 | 25 |
| | **The page** | **669 / 133 (116 its own)** | **768** | **≥ 145 sources, ≥ 125 its own** | **160 published** | **about 445 facts** |

**What the totals mean.** 768 cited sentences, of which 30 are translations, needs about 600 published English-source facts (a sentence cites one to three facts; each fact has one home). The page holds 160 (this lane's 50 among them). The four research lanes must bring about 445 accepted facts, lane A's ~75 remaining Centre facts and 7 re-sends among them. The works: the page already cites 18 works of the Centre's own (the 17 interviews and the dossier) and about 20 others in the held facts (the GI application, journal and form, Odisha Tourism, the EPCH report, the Millennium Post, World History Encyclopedia, UNESCO, the V&A, Paramparik Karigar, the Orissa Reference Annual, the district administrations); it needs about 90 more works of its own to pass 125.

After the settle pass, the research lead writes each chapter's published facts and new works beside these targets (the skill, phase 2).

## Published against target (settle, 2026-12-09)

Read 2026-12-09 at 17:04 UTC from the page's own record (`/api/crafts/Konark-Stone-Carving/page`, the same facts `get_page`'s brief lists): **468 published facts and 95 distinct works** (the page lists 99 source records; four are the same address twice). Every fact is counted once, in the chapter of its home figure: the lanes' logs give the home of each lane fact; a fact held before this run takes the first figure whose "Research: Held" line names it, with 26 set by hand from "Where each central fact is told" (17301c64 and sb-019 in Fig. 1; 81a14b29 in Fig. 62; 7f0b4bb6 in Fig. 40; sb-052 in Fig. 43; 0451d4a5 in Fig. 36; sb-007 in Fig. 26; sb-050 in Fig. 50; sb-028b, sb-040b, sb-042b in Figs. 42, 35, 37; and the rest by subject). Facts count against sentences one to one, as "The targets" did. "New" works are those no fact held before this run cites (77 of the 95, the Centre's own record among them). The settle pass's own outcomes are in `research-gaps.md`, section 8; the second wave is section 9.

| # | Chapter | Target sentences | Target works | Facts published, homed here | Works they cite (new this wave) | Short: facts | Short: works | Where the facts sit |
|---|---|---|---|---|---|---|---|---|
| 0 | Opening | 6 | 9 | 0 (cites homes elsewhere) | all its facts published | 0 | 0 | masthead sentences 1 to 6 name a92948b8, e1c51a25, 9e191521, a3d4627c, 17301c64, sb-019, sb-029, sb-056, sb-001, sb-008, 81a14b29, df56ff68, bf67e5a1: all published |
| 1 | The answer | 6 | 7 | 2 | 2 (1) | 0 by links | 0 by links | Fig. 1 homes 17301c64 and sb-019; it draws a3d4627c, sb-020, a-003 (7e4e9aa0), sb-028b, d-060 (4080d41e). Its lens waits on G07 (named gap below) |
| 2 | The work | 28 | 10 | 40 | 17 (10) | **met (+12)** | met | Fig. 2: 10, Fig. 3: 12, Fig. 4: 8, Fig. 5: 4, Fig. 6: 6 |
| 3 | Khadi to muguni | 58 | 22 | 48 | 23 (15) | **10** | met | Fig. 7: 17, Fig. 8: 6, Fig. 9: 6, Fig. 10: 14, Fig. 11: 4, Fig. 12: 1 |
| 4 | Inside the stone | 30 | 13 | 12 | 7 (7) | **18** | **6** | Fig. 13: 2, Fig. 14: 3, Fig. 15: 2, Fig. 16: 0, Fig. 17: 5 |
| 5 | Reading a block | 25 | 13 | 11 | 7 (6) | **14** | **6** | Fig. 18: 4, Fig. 19: 0, Fig. 20: 2, Fig. 21: 5 |
| 6 | Out of the hill | 36 | 18 | 39 | 20 (20) | **met (+3)** | met | Fig. 22: 7, Fig. 23: 8, Fig. 24: 3, Fig. 25: 20, Fig. 26: 1 |
| 7 | The block and the measure | 22 | 10 | 15 | 10 (8) | **7** | met | Fig. 27: 4, Fig. 28: 5, Fig. 29: 3, Fig. 30: 1, Fig. 31: 2 |
| 8 | Carving | 66 | 15 | 33 | 10 (7) | **33** | **5** | Fig. 32: 9, Fig. 33: 0, Fig. 34: 4, Fig. 35: 5, Fig. 36: 4, Fig. 37: 7, Fig. 38: 4, Fig. 39: 0 |
| 9 | Steel against stone | 34 | 18 | 18 | 12 (10) | **16** | **6** | Fig. 40: 7, Fig. 41: 2, Fig. 42: 3, Fig. 43: 2, Fig. 44: 1, Fig. 45: 3 |
| 10 | Konark's stone and the sea | 36 | 20 | 56 | 15 (12) | **met (+20)** | **5** | Fig. 46: 12, Fig. 47: 10, Fig. 48: 12, Fig. 49: 12, Fig. 50: 4, Fig. 51: 6 |
| 11 | Odisha's stone country | 62 | 28 | 36 | 23 (19) | **26** | **5** | Fig. 52: 12, Fig. 53: 7, Fig. 54: 2, Fig. 55: 1, Fig. 56: 6, Fig. 57: 8 |
| 12 | History | 50 | 22 | 63 | 29 (16) | **met (+13)** | met | Fig. 58: 24, Fig. 59: 4, Fig. 60: 18, Fig. 61: 17 |
| 13 | Market and law | 50 | 21 | 50 | 29 (22) | **met** | met | Fig. 62: 12, Fig. 63: 2, Fig. 64: 7, Fig. 65: 20, Fig. 66: 9 |
| 14 | Dust and the body | 34 | 18 | 29 | 8 (8) | **5** | **10** | Fig. 67: 2, Fig. 68: 7, Fig. 69: 7, Fig. 70: 6, Fig. 71: 7 |
| 15 | The carvers | 50 | 19 | 16 | 10 (9) | **34** | **9** | Fig. 72: 0, Fig. 73: 5, Fig. 74: 5, Fig. 75: 6 |
| 16 | What if | 15 | 17 | links | links | 0 | 0 | each card links a home above |
| 17 | Kin | 35 | 31 | 0 here (kin facts stay on their pages) | 12 kin facts chosen on 4 pages (`research-d.md`) | **about 23 kin facts to choose** | **to count once chosen** | cited with the stitch's `--with`, never proposed here |
| 18 | Reading tools | 80 (30 translated) | 25 | site | site | 0 | 0 | the site's tools |
| 19 | Where the sources differ | 45 | 45 | 8 disputes recorded on the page | the works of the facts they join | **about 14 more disputes to record** | as they land | recorded: khadipathara, the main stone, the Narasimha panels' stone, the horses, the wheels, who inspects, the GI filing year, Sudarshan Sahoo's Milton Keynes panel; 5 open questions also recorded; 16 candidates are listed in `research-gaps.md`, section 9 |
| | **The page** | **768** | **≥ 145 (≥ 125 its own)** | **468** | **95 (77 new)** | **163 in nine chapters** (48 over in five do not offset) | **52 in eight chapters; 50 to reach 145** | |

**What the table says.** Chapters 2, 6, 10, 12 and 13 are at or over target. Nine are short: most of all **8 Carving (33)**, **15 The carvers (34)**, **11 Odisha's stone country (26)**, **4 Inside the stone (18)** and **9 Steel against stone (16)**, then 5 (14), 3 (10), 7 (7) and 14 (5). Works are short in eight chapters, most in 14 (10) and 15 (9). Of the 768 sentences, 187 (Opening, the answer, what-if, reading tools, kin and the differ board) are carried by links, site tools, kin pages and disputes; the other 581 rest on facts homed in chapters 2 to 15, which hold 466. The build does not start until each short chapter reaches target or names its shortfall as a gap (lesson 48): the second wave and the named gaps are in `research-gaps.md`, section 9.

## Pictures, slot by slot

Licences under ground rule 7. Every picture recompressed before review (lesson 30). **No picture in two slots.** The 32 field photographs are the tools on their grids; the Drive's film and volunteers' photographs (still downloading when this was written) fill the slots marked "Drive", by the pictures lane.

| Slot | Picture | Source and licence | Placed in |
|---|---|---|---|
| **P1** | a finished Odisha stone murti, whole | Drive (volunteers' photographs) or P30's museum | masthead |
| **P2** | a carver's finished murti at the workshop | Drive | ch. 2 opener; Fig. 29 (measured) |
| **P3** | a 1-foot Krishna or similar, front view, for the page's one tracing | Drive (film or photographs) | traced for Fig. 32, copied into 4, 27 to 39, 63, 64, 76 to 83 |
| **P5** | the block being levered onto packing stones | Drive (film), else none | Fig. 24 |
| **P8** | Konark's weathered jagamohana sculpture | Commons | ch. 10 opener; Fig. 46 |
| **P9a to P9d** | four different Konark wall sculptures (dancers, an alasa kanya, a frieze) | Commons | one each: Figs. 3, 4, 51, 59 |
| **P10** | a Konark wheel, frontal | Commons | Fig. 6 (traced once) |
| **P11 to P14** | the four stones as rough blocks: khadi, kochila, sahana, muguni | Drive; else Commons or a GSI or paper plate | Fig. 1, ch. 3 opener (one each) |
| **P15** | Konark khondalite hand specimen | an open paper or Commons | Fig. 9 |
| **P16, P19 to P21** | micrographs of khondalite, soapstone, chlorite schist, granite | open-access papers (CC BY) | ch. 4 opener, Fig. 13 |
| **P17, P18** | the wooden mallet and the iron hammer on their grids | field photographs (Draupadi Gedi; Jambeswar Behera) | Figs. 1, 42 |
| **P22** | a veined block | Drive | Fig. 15 |
| **P23** | stone piled at a workshop | Drive or Commons | ch. 5 opener, Fig. 18 |
| **P24** | the flawed stone a carver showed ("it has pebbles") | Drive (film or photographs of 16 November) | Fig. 19 |
| **P25** | a quarry in Keonjhar or Mayurbhanj | Commons, Flickr, Openverse | ch. 6 opener, Fig. 22 |
| **P26** | an open measured plan and section of the Konark temple | ASI, an old survey out of copyright, or Commons | Figs. 6, 10, 48 |
| **P27** | a block marked with its centre line | Drive | ch. 7 opener, Fig. 28 |
| **P28** | the L scale on its grid | field photograph | Fig. 27 |
| **P29 to P34** | film stills of one piece through its stages | Drive (the film), no child, no unnamed face | ch. 8 opener (P29), Fig. 32 |
| **P30** | museum Odisha sculptures in chlorite or khondalite | the Met (CC0), the British Museum (CC BY-NC-SA), the V&A (768 px, lesson 31) | masthead fallback, Fig. 2, Fig. 84 |
| **P31** | a carver's replica of a Konark sculpture | Drive or Commons | Figs. 3, 51 |
| **P35** | the cutter machine at work | Drive (film) | Fig. 36 |
| **P36** | the sandpaper on its grid | field photograph | Fig. 37 |
| **P37** | the "seal stone" on its grid | field photograph | Figs. 37, 44 (two photographs of it are held: one each) |
| **P39** | one kit laid out, composed from its grid photographs | field photographs | ch. 9 opener |
| **P40 to P48** | the remaining tools on their grids: compass, diamond blade chisel (P43), both-side carving chisels (P41), sculpting tools, chisel set (P42), filer, divider, fine chisels, engraving tools, brush | field photographs | Figs. 40, 41, 45 |
| **P49** | the Konark Sun Temple on its plain | Commons | ch. 11 opener |
| **P50** | a lane of Pathuria Sahi | Commons, Flickr, or Drive | Fig. 55 |
| **P51** | the Dhauli elephant | Commons | ch. 12 opener |
| **P52** | Dhauli's Jataka panels or another named master's piece | Commons | Fig. 60 |
| **P53** | a sales shelf of carved pieces | Drive or Commons | ch. 13 opener |
| **P54 to P57** | the carver in dust; hand work; machine work; a seated carver | Drive (film) | ch. 14 opener, Figs. 69, 71 |
| **P58** | a carver at work, named as the film names | Drive (film) | ch. 15 opener |

**The pictures lane, first** (lesson 11): extract the film's stills by stage before any chapter is built; crop off burned-in captions; leave out every frame with a child; name no artisan the film does not name (lesson 42). Cut each field photograph's tool out of its grid at its true scale, keeping a second copy whole for Fig. 40's "on its own grid" view.

## Ajrakh and the best pages, by role

Ajrakh as live; Bamboo Root Carving as it passed in round 5 (the best page live). Agra Marble Inlay is named where the stone family's page already did something this page must not repeat.

| # | Konark Stone Carving | Ajrakh's chapter in the same role | Bamboo Root Carving's | How this page means to beat both (and not repeat Agra) |
|---|---|---|---|---|
| 1 | **The answer.** One blow, four stones | Fig. 1, the vat dip | A god's head turned back into its plant | The answer is a gesture the reader makes. Agra ranked its stones on one hardness scale; this page strikes four stones and shows what the blow does to each. |
| 2 | **The work.** The GI's four kinds; replicas beside their models; dance poses; a lentil to a 13-foot wall; the wheel traced once | Fact table, specimen photograph, swatch cards | Ten pieces by what each keeps of the plant; halo and hood; masks from a culm; sizes and value; motifs | The replica set against its model on the temple wall is new; the scale stair carries the material and the season's ceilings. |
| 3 | **The stones.** Four names bridged to rocks with forks; serpentine sheet by sheet; khondalite's minerals; one temple, three stones; four lost stones in three generations; what each stone is for | Material cards | Barak cut at true size; names; a clump growing | Agra's palette was the GI's nine materials; this chapter is the carvers' own vocabulary forked against the geologists', and the succession of lost stones drawn as strata a family walked down. |
| 4 | **Inside the stone.** Four micrographs; the edge in sheets and grains; the water vein; the wet test; grain | None | Freckles are bundles; dots across and streaks along | The mechanism of the answer, at the edge of the carver's own tool; the wet test's optics is new. |
| 5 | **Reading a block.** Four tests in a ring; slicing a block; one day becomes four; which mountain | None | Four signs on one root; strike it; lift it | The reader slices a block to find the flaw a carver fears. |
| 6 | **Out of the hill.** A quarry under water; a stone's road with its tolls; lifting with lever and packing stone; gates on the hill; a carver's stock | None | The carvers' Bengali year; the dig; waiting times | The quarry pit that fills with the district's own rain, and the block that grows in price at every gate, are new. |
| 7 | **The block and the measure.** Truing the base; the centre line; the text's grid on the hand's proportions; pencil then the tool's line; pointing from clay to stone | None | Where is the face; three marks; two faces in one root | A canon of proportion tested on a real piece. |
| 8 | **Carving.** One murti through seven drawn states with stills; two orders; a kilo to 300 grams on a balance; the time map; machine and hand; the finish; repairs; one blow too many | The stage player | Eleven steps on one head; the toolkit; the carvers' ruler; three edges | Each state draws what was removed (Bamboo r1 D30); the mass balance and the time map are new. |
| 9 | **Steel against stone.** Two kits at true scale on one grid; the bevels; the strikers measured; the forge; the ghasa; diamond in brass | None | (inside its carving chapter) | Two carvers' kits, hard and soft, at true scale; the chisel's temper and the diamond's bond are new. |
| 10 | **Konark's stone and the sea.** Khondalite's decay; salt in a pore; a hall full of sand; iron in the stone; the glues; replica and original | Four reaction players | The hidden crack; the borer's food; fungus and moisture | Agra's was gypsum crust from city air; this is a seaside temple's own stone, its salt, its sand and its iron. |
| 11 | **Land.** Stones and centres on one map; two geological belts; forest and quarry; Pathuria Sahi; Konark by the sea; where the stone went | Why Kachchh: rain and river maps | Tripura's forest; homestead to hill; rubber | The diversion of stone to temple projects, drawn as a flow, ties policy to the bench. |
| 12 | **History.** The record in stone courses; carved in place; masters and teachers; training centres | One timeline map | An old trade, a young craft | The claim against the record, drawn as hatched and solid courses. |
| 13 | **Market and law.** The GI tablet with its renewal; raw seized, carved free; the murti of costs; roads to buyers; rooms | Two bars, GI card, timeline | One root one piece; a rupee ruler; bench to buyer | The law's paradox, one mass of stone in two states, is new. |
| 14 | **Dust and the body.** Where 700 g goes; dust you cannot see; two clouds; the mask's hour; where it hurts | (in people) | (the body, conditional) | Agra measured silica at benches; this follows the removed stone into the body and sets the mask against the clock. |
| 15 | **The carvers.** Lines in their languages; Pathuria Sahi's houses; counts kept apart; why the young leave | A dot chart and the Khatris' words | A road to the bench, in their words | Each voice once, in Odia or Hindi beside its English. |
| 16 | **What if.** One murti, seven changes | A lab, three toggles | One head, seven changes | Level in form; every change is a carver's own warning. |
| 17 | **Kin.** Five stones of the Centre's workshop | Kin cards, concept atlas | Bamboo roots carved elsewhere | The workshop's own five traditions, each linked to its page. |
| 18 | **Reading.** English and Odia; 24 questions | Hindi and Urdu | Bengali | The first page in Odia. |
| 19 | **Sources.** 15 or more disputes opening on khadi | "Experts differ" | 37 disputes | Must reach 125 or more works of its own. |
| | **Research** | 68 sources, 348 sentences | 133 sources, 669 sentences | **Starts at 110 facts and 18 works of the Centre's own.** About 435 more accepted facts and 90 works needed. |

## New ideas no earlier page had

Not Ajrakh's, Agra's (the hardness scale, the acid test, the palette, gypsum crust, the court's map, grit by grit), Udayagiri's, Sanganeri's, Blue Pottery's or Bamboo's (the piece turned back into its plant, anatomy read off the artwork, the Bengali calendar, the true-size value ruler, one root one piece).

1. **One blow, four stones (Fig. 1).** The reader strikes four stones with the carvers' own strikers and sees the craft divide: scraped or broken.
2. **The names forked (Fig. 7).** A bridge from a craft's vocabulary to geology that shows where the sources disagree on the bridge itself.
3. **Four lost stones in three generations (Fig. 11).** A family's working life drawn as strata it walked down as each stone closed.
4. **Wet it (Fig. 16).** The reader wipes a grey stone green and sees why, in a section of the surface.
5. **Slice the block (Fig. 19).** The reader cuts a bought block to find what its surface hid, and moves the murti to dodge it.
6. **A quarry that fills with the district's rain (Fig. 22).** A pit in section driven by the site's own monthly normals.
7. **A stone's road (Fig. 23).** A block that grows in price at every gate from the quarry to the bench.
8. **A kilo on a balance (Fig. 34).** What the murti keeps weighed against what it lost.
9. **The time map (Fig. 35).** Where a carver's days go, painted on the figure.
10. **Two kits at true scale on one grid (Fig. 40).** Hard and soft stone's tools from two carvers' own photographs.
11. **The law stops the block, not the god (Fig. 63).** One mass of stone, seized raw and free carved.
12. **The mask's hour (Fig. 70).** Protection drawn as the minutes it is actually worn.
13. **The first page in Odia.**

## Figures by kind of form

| Form | Count | Figures |
|---|---|---|
| Labs and simulations the reader works | 15 | 1, 15, 16, 17, 19, 22, 24, 29, 31, 34, 39, 42, 47, 63, 76 |
| What-if panels on one object | 7 | 77 to 83 |
| Photographs annotated, matched or measured | 9 | 3, 9, 37, 40, 44, 45, 46, 51, 55 |
| Sections and micro views | 11 | 8, 10, 13, 14, 30, 36, 41, 43, 48, 49, 50 |
| Step sequences on one object | 6 | 27, 32, 33, 38, 59, 64 |
| Maps, routes and flows | 9 | 23, 25, 52, 53, 54, 56, 57, 65, 67 |
| Rails, columns and ladders | 6 | 5, 11, 58, 62, 68, 74 |
| Plates, bridges, lineages, rooms and traced figures | 13 | 2, 4, 6, 7, 12, 18, 20, 21, 26, 28, 35, 60, 66 |
| Bodies, benches and voices | 7 | 61, 69, 70, 71, 72, 73, 75 |
| Kin | 1 | 84 |
| The differ board | 1 | 94 |
| The site's own tools | 11 | 85 to 93, 95, 96 |
| **All** | **96** | |

No figure is a rain series, a temperature stripe, a bar, a pie, a waffle, an area chart or an icon grid. The district's rainfall appears once, as the water in a quarry pit (Fig. 22).

## The wow list

1. **Fig. 1, one blow, four stones.** Strike khadi and it curls into powder; strike muguni and a chunk flies.
2. **Fig. 16, wet it.** A swipe turns grey serpentine translucent green.
3. **Fig. 11, four stones in three generations.** Kochila, kenduadi, green, red: a family walking down the strata as each closed.
4. **Fig. 23, a rupee becomes ten.** Follow one block through the gates and watch its price grow.
5. **Fig. 63, the law stops the block, not the god.** Carve the block on the truck and the gate opens.
6. **Fig. 34, a kilo on a balance.** Two-thirds of the stone on the other pan.
7. **Fig. 70, the mask's hour.** The day the mask protects, and the day it does not.

## Shortfalls foreseen

Said plainly, before research and build spend anything (ground rule 10):

1. **The mineral science may not be tied to the craft.** Hardness against steel, cleavage, foliation and wetting optics are textbook science; the gate refuses facts about the world in general (lesson 46). Figs. 1 (lens), 13, 14 and 16 rest on G01 to G10 finding sources that name Odisha's stones, Konark's khondalite or Indian stone carving. Konark's khondalite has conservation literature; the soft stones have mining and mineralogy literature on Odisha's deposits. If those fail, the figures keep the carvers' words and drop the mechanism.
2. **The names do not map cleanly.** Khadi, kochila, kenduadi, kenthumundi and muguni carry translators' glosses and sources that disagree. Fig. 7's forks and the differ board are the honest answer; no name is resolved by this page's guess.
3. **The Drive was not on this machine.** The film's stills (Figs. 24, 32, 36, 69, 71; the openers of chapters 8, 14 and 15) are designed by slot. If the film shows no seated carver or no move of a block, Figs. 24 and 71 fall back to type (no body drawn from nothing).
4. **Quarry closures, licences and the parikrama claim are the carvers' accounts.** The dossier itself asks for them to be verified (its minutes). The page cites them as the carvers' words and seeks the official record (G25, G27 to G29); it never states them as established.
5. **Health claims are reported, not diagnosed.** TB, deaths from dust and the mask's hour are the carvers' words (sb-056, sb-057). The dust chapter's science (G50 to G56) must come from occupational studies that name Indian stone workers, ideally Odisha's.
6. **The number of carvers.** A carver's 30,000 to 40,000 (sb-060) against two GI users; an official count may not exist (G69).
7. **The Odia reading needs a reader** of Odia before it is called checked; the stone and tool names in Odia script need a reviewed source (G06).
8. **Kin is thin on the site.** Mahabalipuram (148 facts), Mysuru (91), Varanasi (90) and Meghalaya (99) hold facts; the kin chapter links them rather than restating them.
9. **Personal details stay out.** The transcripts hold a carver's disability, family deaths, a father-in-law's age and named people's earnings; none is quoted. The dossier names relatives and teachers in a family line; Fig. 60 uses only published masters' records.

## Build notes

- **Path:** hand-built into `frontend/public/monographs/konark-stone-carving/` from Bamboo Root Carving's `frame.html` and `stitch.mjs` (lesson 9), with `template/frame-additions.css` as `<style id="kv-frame-additions">` and `--dye-ksc-line` in `kv-page-tokens` (lesson 52); `template/chapters/README.md` copied into `chapters/` with `{Craft}`, `{Slug}`, `{slug}` and `{abbr}` (ksc) replaced. Nothing through `propose_page`, `edit_draft` or `compose_component`.
- **Trace first** (lesson 23): before any chapter, one lane traces the murti from P3 into Fig. 32 and the wheel from P10 into Fig. 6; every later figure copies them.
- **Pictures first** (lesson 11): the pictures lane extracts the film's stills and cuts the 32 tool photographs from their grids at true scale before the build.
- **three.js:** none planned; every figure is SVG or canvas, which keeps the first load light.
- **Every number** is a cited value or a value from the site's district data; computed values (the per-kg price from a quintal, a block's volume from density, the day's covered share) are labelled computed.
- **Order of build:**
  1. once lane A's Centre facts settle: chapters 5, 7, 8, 9, 14 and 15, and Fig. 1's words;
  2. once lane B's stone science settles: Fig. 1's lens, chapters 3, 4 and 10;
  3. once lane C's land and law settles: chapters 6, 11 and 13;
  4. once lane D's history, people and kin settles: chapters 2, 12, 15 and 17;
  5. last: 16, 18 and 19, which read the rest.

## Tokens and minutes

This storyboard lane, 2026-12-09, one agent, no subagents:
- **Minutes:** about 35, from 19:46 to about 20:20 IST (reading the skill, ground rules, lessons, Bamboo's storyboard and reviews, the brief, the 32 field photographs, the 17 transcripts' English lines and the dossier's Odisha passages; 60 proposals in three batches and 3 re-sends; outcomes read once; this file and `research-gaps.md`).
- **Tokens:** about 230,000 of context read and about 55,000 written, estimated from the conversation's size; the session's own meter is the authority.
- **Gate cost** of the 63 proposals, as the gates reported: about 0.10 USD.
