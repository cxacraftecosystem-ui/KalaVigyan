# Nizamabad Black Pottery, fix round 1: the people lane

Lane people, 2026-12-10, alone on `craft-lane/nbp-people` (worktree `C:/dev/IIT/kvb-nbp-people`), no subagents. Owns chapters 13 to 19, `data-credits.html`, every author line in `img/credits.json`, and the memory's `source-*.json`. Research in `research-fix1-people.md`. Generators (scratch, not committed): `scratchpad/people/tools/*.js`.

## The people rules (D2, D3, D4)

- **D2, credits.** Every author line in `img/credits.json` rewritten:
  - the twelve Field Repository grid and tool photographs: "the Centre’s field team, IIT Kharagpur, 2026" (was three makers' names);
  - the five stills whose `changes` named a film by its file title ("Deepak (…)"): now the film by its steps ("the Centre’s film of the lead, zinc and mercury fill rubbed into the carved lines of the pots"; "the Centre’s film of mustard oil rubbed on the pots for shine");
  - the stall: the name-card picture deleted; a new crop of the same Drive original (`bLACK POTTERY .CONTD.jpg`, x 0–1500, y 1180–2290 of 4000×3000) shows the pieces only, with no card, no person and no struck-through name (`workshop-stall-pieces`), captioned without names.
  - Deepak Prajapati is now named nowhere in `credits.json` or in chapters 13 to 19. The two captions the brief allows are in other lanes' chapters.
  - **For the lead:** nine piece credits still read "piece by Vikash Prajapati" or "piece by Vivek Prajapati", as the lead decided on 2026-12-09 (`pictures.md`, "The lead's decisions"). The fix brief did not revoke it, so I left them; but the poster at the wheel names "Vivek Prajapati", the person at the electric wheel may be a student, and interview `e9114cd7` has a speaker say he is "not of age yet" for a scheme with a 25-year limit. Say the word and they become "a piece made at the Centre’s 2026 workshop".
- **D3, chapter 15's opener.** The still of the person in the white shirt and lanyard is deleted (files and entry). The opener is now a new frame of the step 6 film (1:45, `workshop-film-hands-carving-vase-neck`), cropped to two adult hands carving the neck of a slipped vase; no face, no shirt, no lanyard.
- **D4, names and awards.** In chapters 13, 14, 15, 17 and 19: every sentence that credited words to a named maker now reads "a Nizamabad potter told Ceramics Technical (2014)" or "a potter told the Times of India (2015)"; the National Award is "an Azamgarh potter", the state award "another Nizamabad potter"; Fig. 63's labels and table read "a potter, to the Times of India, 2015"; Fig. 66's and Fig. 86's drawing titles no longer name the pot's maker. On the differ board, the summaries are anonymous and the quotes that named a maker show the span without the name, the name replaced in brackets ("[His] ancestors…", "[एक कारीगर लोकल 18 से बताते हैं कि] …"); the board's lead says so.
- `data-credits.html`: the sound's line now says what the clip is (a fired plate flicked with a finger) and what it is not (the potters' ring test of a sound pot against a cracked one; no recording of that is held).

## Figures rebuilt

| Fig. | Defect | What it is now |
|---|---|---|
| 69 `fig-price-ruler` | D26 | Three drawings that fill the panel at 1440 (one column at 360): the traced vase twice on a light card, plain at Rs 100 to 150 and carved and filled at Rs 300, the finish being the difference; a row per rupee price (slightly inferior, well finished, 7-inch plain, 7-inch carved, to a trader, most sales) on one log ruler, each with its value in its own column; a row per anna price (six, from 1883 to 1895) on a linear ruler. No overprint, no sentence punctuation in labels. Slider and script removed. |
| 68 `fig-who-checks` | D59 | The traced vase large on a light card; four leaders touch the parts the GI's papers describe (slip and black on the body, carving on the band's border, silver on the flower, look on the shoulder). Area and clay, not parts of a pot, are a list beside it. Empty tick boxes and script removed. |
| 70 `fig-roads-to-buyers` | D60 | Below 640 px the place labels and the outline credit leave the map for a list under it; the potters' Google, Facebook, Instagram and WhatsApp channels added (`fca77f32`). |
| 71 `fig-breakage-box` | D91 | A small vase thrown in transit, drawn cracked, with its path; the tag carries a drawn breakable-glass mark, "breakable, do not throw". |
| 72 `fig-schemes` | D57, D58, D91 | Each counter-note headed by its source ("A 2025 review", "The Wire, 2022", "Said at the workshop"); the icon row of four tools removed; a sixth card, the exhibitions' charges (`54019d70`), fills the grid. |
| 63, 64, 65 | D56, D90 | Fig. 64 at 360: other accounts dimmed until chosen, place labels in a list under the map. Fig. 65: the strip drawn on a 928-wide scale from 1024 px and hidden below (the cards are the list); a new 1881 card, the Talukdars' papers (`01c306d3`). The opener's two spreads merged, so the margin picture no longer leaves 140 px blank. |
| 66 | D8, D9 | The traced vase with the motif, a 2 px silver rim in dark mode. |
| 73 `fig-how-many` | D64, D92 | Each unit its own mark at a countable size: a figure for people, an arched door for homes and families, a roofed unit for workshops; each card states its scale (one mark = 1, 10 or 1,000); the 2014 colony's 60 gone outlined in red, 2014's naqqashi homes emphasised; the last card spans two columns. |
| 74 `fig-seven-hands` | D62 | Six steps as six squares: five new frames of the Centre's film cropped to the hands (make, finish, coat, scrub, fire: S1 17:30, S2 2:50, S4 0:28, S5 1:40, S7 0:30) and the dry step drawn as the traced vase turned white. Not traced line drawings, as the storyboard had it: real hands at each step read better than six copied outlines, and no face shows. |
| 75, 76 | D92 | "1 month" moved below "10 days"; the links list no longer runs words into "Fig."; the English named as the machine transcript's own; two new voice cards (ChatGPT, other crafts: `1fa19938`, `1f6fa00a`); `a3844e6c` in Fig. 75. |
| 77 `fig-work-stops` | D63 | A spine of years, leaving on the left in madder and coming back on the right, nine rows each tied to its cited year; the "60 families gone" repeat dropped; the wheel and field pictograms gone. |
| 78 to 90 what-if | D14, D65, D66, D67, D93 | Rebuilt as Bamboo's lab: the traced vase large on a light card beside four rows of single-choice changes (clay, kavish, before the fire, the fire) that combine; twelve tiles (Figs. 79 to 90), each the vase changed where the change acts, on a light card, three a row at 1440 with none blank, each with what is drawn, what follows and its home, and "Elsewhere" where another black ware's source says the same. New changes: pebbles and polythene, no oil, an open kiln, an electric bhatti. The cow-dung tile draws the cakes stopping above small pots, the pots below cross-hatched "not stated" (D66). The lede is the potters' own check (`ae0bae41`, D65). |
| 86 `fig-mirror-crafts` | D94, D8 | The two sections stacked at full width, labels outside the shapes; black fills with a fixed pale rim. |
| 87 `fig-black-wares` | D68, D94, D1 | Cards cut to their comparison (27 sentences out, eight Wikipedia ones among them); barro negro dropped (no source but Wikipedia); San Ildefonso re-sourced to three museums (Smithsonian, Iowa State, the Met); the timeline on a true year scale broken between 200 and 1750 CE, wide at 1024 px and up, vertical below, undated wares listed; black dots with a pale rim in dark mode. |
| 91 `fig-story` | D69 | Eight distinct drawings on light cards, each with what acts on the pot: the lump over the pond, the wheel head, the white dried pot, the slip tub, the cloth and shine, the cut band, the matka in section with its siai, the black and silver pot. Not the film's stills: each step's still is already placed once (Fig. 20 and the step figures). |
| 89 `fig-lang` | D70, D95 | Chapter retitled "The page in Hindi and Urdu, retold for a student"; each language panel opens with its own notice, in Hindi and in Urdu, that it is an unchecked machine translation; the dek no longer says "still". |
| 97 `fig-differ` | D71, D72 | Every reading's quote re-chosen: the gazetteer's imprint and "local celebrity" lines replaced by the stating lines; OCR errors set right in brackets ("[the]", "[placed]", "[white]", "[Nizamabad]", "[highly]", "[be]", "[Rs]"); the repeated "Black or reddish brown" and "The look of bidri" readings removed; the Wikipedia reading cut. |

## Sources (D1, D73, D96)

- **Hidden** (`hide: true`): Wikipedia's Nizamabad, Uttar Pradesh (its fact keeps the Times of India) and both Wiktionary entries (their glossary lines now say only what the potters' lines hold).
- **Cut** from my chapters: every remaining Wikipedia sentence (history's silver origin, kin's eight, the board's reading). The fire lane's `d63e2c29` in chapter 10 is theirs.
- **Regraded:** Ovla's 2023 paper A to C (no venue named; the site grades it C).
- **Completed:** IJFMR 2024 (Farozan and Kumari), IJFMR 2025 (Wankar, Rao and Sharma), IJPAS (Basu and others, 2023, with DOI), Longpi (LR Worchuirin Kazingmei, not Themyaola Luiram), Kalita and Devi (2026, History of Science and Technology, DOI), Tiwari (journal, DOI); Swadesh Online's page titled; the legitquest host dropped; the 1961 census monograph undated, its series in the title.
- **Counted once:** CAMEO's four pages and Digitalfire's four pages each one work (`source-works.json`).
- **Thirteen interviews, thirteen works:** each Field Repository recording titled by its topic, date and length, so the stitch no longer folds thirteen recordings into four by date (Bamboo lists its transcripts the same way).

## Research added, by chapter (cited sentences / works, round 1 → now)

| Ch. | Round 1 | Now | Target |
|---|---|---|---|
| 13 History | 48 / 27 | 48 / 27 (a Wikipedia sentence out, the 1881 papers in) | 48 / 20 |
| 14 Market | 70 / 34 | 72 / 38 | 50 / 20 |
| 15 People | 58 / 28 | 63 / 33 (8 of them the Hindi of voice cards) | 50 / 18 |
| 16 What if | 2 / 7 | 14 / 18 | 14 / 17 |
| 17 Kin | 75 / 40 | 52 / 39 (27 cut to the comparison, 4 museum sentences in) | 36 / 31 |
| 18 Reading | 104 / 30 | 104 / 32 | 80 / 25 |
| Differ board | 48 / 46 | 48 / 48 | 44 / 44 |

**The page's works of its own:** 104 in the source list before the fire lane's merge, 7 of them encyclopaedia entries, so 97 without them (A 16, B 58, C 23); after merging the fire lane, 103 with 2 encyclopaedia entries, so 101 (A 14, B 64, C 23); after merging the clay lane, 108 with 1 encyclopaedia entry, so **107** (A 19, B 65, C 23), CAMEO and Digitalfire each counted once. Round 1's 99 came to about 85 by the same count; the thirteen interviews, which the stitch had folded into four by date, give nine of the gain, and three new museums and the 1881 papers the rest.

## Sources for the lead

None outside my files: the new sources' classes and titles are already in `source-classes.json` and `source-titles.json`.

## For other lanes

- **fire, `10-inlay.html`:** `d63e2c29` cites only Wikipedia's Nizamabad black clay pottery; re-cite or cut it (D1). Fig. 50's `desc` names "Vikash Prajapati"; Fig. 26's and chapter 10's captions are the two the brief allows.
- **wheel, `07-nakkashi.html`:** Fig. 30's `desc` says "a small pot by Vikash Prajapati" (D4: no maker's name in figure labels).
- **wheel, `07-nakkashi.html`:** Fig. 31's dek still reads "In Ram Jatan’s account to Ceramics Technical" (D4): "In a Nizamabad potter’s account to Ceramics Technical".
- **fire, `08-fire.html`:** Fig. 38 still names "the master craftsperson Ramjatan" (D4).
- **wheel, `02-work.html`:** the 7-inch pot's prices (`91208f46`) are drawn in Fig. 69, the figure that shows price by finish; Fig. 2 could link it (D74).

## Quick renders

- 48476121113 (`6054d09d`): every gate green (109 figures, 779 of 779 cited, no console error, no overflow, accessibility clean, first load 1.26 MB). Checks: blank columns 0, small labels 0, small targets 0; dark strokes 10, all on the what-if's light cards (madder coil and outlines, which turn pale in dark mode) and Fig. 68's leader, fixed after; told twice 7, the masthead's sanctioned retelling.

- 48477489760 (`3f5ab072`): every gate green; blank columns, small labels and small targets 0; dark strokes 14, all strokes on fills (cards with translucent fills, which the check composites over the dark panel, and leaders ending on the black vase), fixed after with opaque card fills, a pale rim on the what-if's black vases and kabiz leaders in Fig. 68; told twice 7, the masthead's retelling.
- 48478994384 (`2ea3a755`): Fig. 69 in two columns, the kin and documents scales one at a time, the what-if at 14 sentences.
- 48479879740 (`aab36b34`): after merging the fire lane (superseded).
- 48480448865 (`9ccd75c4`): the last dark-mode and blank-column fixes (superseded).
- **48481018737 (`a82077c9`), the last:** after merging the fire and clay lanes. Every gate green: 110 figures, 796 of 796 sentences cited, no console error, no overflow, accessibility clean, first load 1.32 MB. Checks on chapters 13 to 19: blank columns 0, small labels 0, small targets 0, dark strokes 0; told twice 2, both the masthead's sanctioned retelling (`19e247ed` in chapter 15, `98c4bb03` in chapter 14).

## The lead's items after the fire and clay lanes' merges

- The clay lane's six sources (Singh and Prasad 2020, Nainwal and others 2016, Singh and others 2024, Singh and Mishra 2026, Ram and others 2010, Watt vol. V 1891) classed and titled from its notes; `img/credits.json` merged by hand (its three botanical plates in, its four deleted pictures out, every author line of mine kept).

- Its nine sources classed and titled in `source-classes.json` and `source-titles.json` (one-space indent, LF); the 1881 papers kept with their full title; the two undated references (Wealth of India, KVIC's Pottery Profile) given `"year": null` in the classes so no scan date shows.
- `workshop-stall-inlaid-vases`: "and a peacock" dropped from its `shows`.
- The kiln card: a fifth reading, "A sealed iron vessel", IANS 2025 (`cd2b686a`), in the source's words.
- `01c306d3`: placed in Fig. 65's ledger as the 1881 card.

## What remains, and why

- D14 is at target (14 sentences, 18 works), but six of the potters' own reasons were refused as not new (NOVELTY), so most "Elsewhere" notes come from kin wares, not from Nizamabad's potters.
- New works A or B: three museums are new (Smithsonian, Iowa State, the Met), plus the fire lane's 1881 papers placed here. The brief asked for four of this lane's own; the fourth searched for (DEPC's Azamgarh export plan, india.gov.in, NABARD's GI page, Platts) could not be read by the gate.
- D95: no fact quotes ओखली, उपला, कंडा, सुतुवा, घोंट or छोलनी in Devanagari, so the glossary keeps its stated rule (Devanagari only where a source prints the word).

## Tokens and minutes

About 4 hours of wall time; roughly 3 million tokens read, about 120,000 written.
