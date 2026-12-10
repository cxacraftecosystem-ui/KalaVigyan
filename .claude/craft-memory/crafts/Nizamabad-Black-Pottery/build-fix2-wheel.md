# Nizamabad Black Pottery: fix round 2, wheel lane

Owns `masthead-lede.html`, `masthead-picture.html`, `02-work` to `07-nakkashi` and their scripts. Research log: `research-fix2-wheel.md` (keys `nbp-fix2-wheel-NNN`).

## Each defect and what was done

| Defect | What was done |
|---|---|
| D5 (ch. 6) | Research first: 17 proposals, 13 published (3 new works of the page's own, below). Fig. 26 rebuilt as the passes the sources name, scraper, stone, cloth, oil, each a station with the Centre's still (three new frames, each cropped to the hands and the work) or, for the stone, the toolkit's soft stone traced by hand from its grid photograph on its own inch grid (1.32 by 1.26 in), and under each the same wall cut through at one scale, smoother and shinier pass by pass, said plainly to be drawn to no scale. Fig. 27's section redrawn: the slip's uneven top, the oil filling it in one smooth line, scratches without it, on a card that stays light. Fig. 28 gains a row of three readings of where the old black ware's gloss is made (a burnished slip; a film fused in the firing; a coat after the firing, linked to Fig. 92), on the 1946 chemist's "before or after the firing". Chapter 6: 20 → 30 cited sentences, 15 → 19 works. |
| D9, Fig. 26 | The four stations fill the panel at 1440 (four columns), two a row on a phone. |
| D21 | The masthead is the same stall photograph cropped from the full-size original to the two inlaid vases (920 × 1200, portrait): no bag, no cloth, the vases large at 360. |
| D7 (Fig. 30) | The band's silver lines are drawn at the width of their grooves: inside a corridor of 1.1 units round each of round 1's hand-traced centrelines (1.5 at the rosette), the full-size original's bright lines were found with a top-hat filter, cleaned, and drawn as filled shapes, so every line keeps the width and the ragged edge of its groove and the rosette its lobed petals and ringed centre. No line was added that round 1's hand tracing did not choose, and nothing outside its corridors was taken. The centrelines in `traced-vase.json` stay the page's vase for every other figure. |
| D3 (Fig. 29) | The two lenses are a light card in both themes (#F2EFE8, a 2 px rim of #857D6E); the kalaam (black with a 1 px rim of #857D6E), the metal point, the slip and the clay are fixed material colours. |
| D27 (Fig. 32) | The note "Black and silver" (`f12eb825`, the masthead's) is cut. |
| D34 (Fig. 2) | The plain vase, the round pot and the flower vase have their mouths drawn as a dark opening with a silver rim, and a foot line traced from their photographs; every feature line on the pieces is silver at 1.5 px (it was a grey 1 px that vanished at 136 px tall). |
| D28 (Fig. 3) | The shelf photograph spans its card. |
| D8 (Fig. 23 at 360) | Below 640 px the ruler drawing is replaced by one row per tool: its name in HTML at 12 px above its strip, every strip on the same 0–9 inch scale under one shared ruler, the ring and the stone a row each. |
| D9 (Figs. 15, 19, 20, 22) | Fig. 15 scaled to 820 px, Fig. 19 to 780 px; Fig. 20's four vases run in one row from 768 px; Fig. 22's drawing widened to 520 px and the photograph narrowed to 300 px, so the two columns end near level. |
| D16 (Fig. 15) | "×10 by mass" sits above and left of its lens; "areas in proportion to mass" is under the heaps, clear of the leaders; the leaf heaps are about 21 px wide at 1440. |
| D15 (Fig. 16) | One plate a row below 640 px, each at most 260 px wide. |
| D12 (Fig. 13) | "dark with water" wraps to two lines inside the frame; "white: dry" set at the same x. |
| D13 (Fig. 12) | The step 1 film was read at 30-second frames end to end: it shows only the throwing at the wheel and the talk, no pit, cloth, pug mill or pinda, so there is no still for any station. Each of the seven stations is drawn 1.7 times larger in the wide layout (about 90 px each at 1440), each still under its numbered marker and label. |
| D33 (ch. 7) | Chapter 7 keeps the carving, its own subject; after merging tail2, chapter 15 opens on hands loading the matka, so the two openers no longer share a film. |

## Research added

See `research-fix2-wheel.md`. Published: `7b09f3bd`, `2897eb63` (Perryman 2000, chapter 7: an umbrella spoke sharpened to a point; freehand, the engraver's own floral motifs); `df79e53e`, `db064339`, `cb7f6040`, `880777a0`, `2f360a3e` (Sharmin and Okada 2012); `0eb566f6`, `a77a353a`, `d08fd6c2` (Ancient India No. 1, 1946); `ff3601f1` (Perryman 2000); `75397de7`, `83639da9` (Mukharji 1895). Refused for NOVELTY: 005, 007, 011; for DUPLICATE: 015 (held as Watt's `860ceac4`).

## Sources for the lead

The site grades all three new works C at the addresses read (a Wayback copy and two archive.org texts); the page's own rubric should grade them as below.

`source-classes.json`
```json
{
  "https://web.archive.org/web/20230203042317/https://www.ancient-asia-journal.com/articles/10.5334/aa.12305/": {"kind": "journal article", "grade": "A", "group": "Journals and theses", "reason": "Peer-reviewed journal article (DOI 10.5334/aa.12305), CC BY, read at the Wayback copy of the journal's page", "apart": false, "byline": "Dilruba Sharmin and Fumio Okada, Ancient Asia", "year": 2012},
  "https://archive.org/stream/ancient-india-1_202601/Ancient%20India%201_djvu.txt": {"kind": "journal article", "grade": "B", "group": "Journals and theses", "reason": "The Archaeological Survey of India's bulletin, with its archaeological chemist's report", "apart": false, "byline": "Krishna Deva and R. E. M. Wheeler, with M. Sana Ullah, Archaeological Survey of India", "year": 1946},
  "https://archive.org/stream/in.ernet.dli.2015.107092/2015.107092.Monograph-On-The-Pottery-And-Glassware-Of-Bengal_djvu.txt": {"kind": "government report", "grade": "B", "group": "Government and law", "reason": "Provincial industrial monograph printed by the Government of India", "apart": false, "byline": "T. N. Mukharji, Indian Museum, Calcutta; Superintendent of Government Printing, India", "year": 1895}
}
```

`source-titles.json`
```json
{
  "https://web.archive.org/web/20230203042317/https://www.ancient-asia-journal.com/articles/10.5334/aa.12305/": {"title": "Surface Coating Technique of Northern Black Polished Ware by the Microscopic Analysis", "byline": "Sharmin and Okada, Ancient Asia", "year": 2012, "href": "https://doi.org/10.5334/aa.12305"},
  "https://archive.org/stream/ancient-india-1_202601/Ancient%20India%201_djvu.txt": {"title": "Northern Black Polished Ware, with the Report of the Archaeological Chemist (Ancient India, No. 1)", "byline": "Krishna Deva and R. E. M. Wheeler; M. Sana Ullah", "year": 1946},
  "https://archive.org/stream/in.ernet.dli.2015.107092/2015.107092.Monograph-On-The-Pottery-And-Glassware-Of-Bengal_djvu.txt": {"title": "Monograph on the Pottery and Glassware of Bengal", "byline": "T. N. Mukharji", "year": 1895}
}
```

## New pictures (each in `credits.json`)

- `workshop-film-turned-pot-close` (step 2, 0:14.0), `workshop-film-pot-rubbed-in-cloth-hands` (step 2 continued, 0:18.0), `workshop-film-oiled-bottle-in-cloth` (the mustard-oil film, 2:20.0): Fig. 26's stations, each cropped to the hands and the work, no face; 500 px only (they show at about 240 px).
- `workshop-stall-inlaid-vases`: the same Drive original recropped to the two vases; its `shows` and `changes` updated.

## For other lanes

- **fire2** (`10-inlay.html`): Mukharji's 1895 Bengal monograph says Sewan's red and black wares are etched and an amalgam of mercury and tin rubbed in; the gate holds it already as Watt's `860ceac4` (in Fig. 91), so it is not a new account for Fig. 48.
- **tail2** (`15-people.html`, D33): chapter 15's opener is the same carving film as chapter 7's a minute apart; the review's fix is to open chapter 15 on another step's hands.
- **tail2** (`17-kin.html`): Fig. 28 now links Fig. 92 (`#fig-black-wares`) for Lal's after-the-firing reading; keep that id.

## For the lead

- `pictures.md`: P2's entry should read the new crop (920 × 1200, two vases); the three new stills above are not listed there.

## Quick renders

| Run | Commit | Gates | Checks on my chapters |
|---|---|---|---|
| 48499991784 | 65fcbaa7 | all pass (110 figures, 826/826 citations, 144 sources, console 0, overflow none, accessibility clean, first load 1,532,154 bytes) | blank columns 1 (Fig. 26's stone column ended early: captioned since), small labels 0, small targets 0, thin dark strokes 13 (12 in chapters 3, 4, 6 and 7, all under 2 px on fills of the same contrast in both themes, plus Fig. 29's tool edge: each thickened to 2 px or recoloured since), told twice 6 (the masthead's sanctioned retellings) |

## Chapter counts (stitched page, before → after)

| Chapter | Cited sentences | Works | Target |
|---|---|---|---|
| 2, the work | 30 → 30 | 18 → 18 | 30 |
| 3, pond clay | 56 → 56 | 26 → 26 | 56 |
| 4, kabiz | 41 → 42 | 16 → 17 | 34 |
| 5, wheel and kharad | 33 → 33 | 18 → 18 | 30 |
| 6, ghont and oil | 20 → 30 | 15 → 19 | 24 |
| 7, nakkashi | 28 → 29 | 18 → 19 | 28 |

## What remains, and why

## Tokens and minutes
