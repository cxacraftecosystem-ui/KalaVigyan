# Nizamabad Black Pottery: build notes, lane silver

Lane silver, 2026-12-10, alone on `craft-lane/nbp-silver` (worktree `C:/dev/IIT/kvb-nbp-silver`), no subagents. Chapters `10-inlay`, `16-what-if`, `17-kin`, `18-reading`, `19-differ`; their scripts in `figures/`; `source-classes.json`, `source-titles.json`, `source-works.json` beside this file.

## What the lane holds (lane stitch, no `--strict`)

| Chapter | Cited sentences (translations once) | Target | Numbered figures | Against target |
|---|---|---|---|---|
| 10 Silver without silver | 22 | 34 | 5 (Figs. 47 to 51) | 12 short |
| 16 What if | 2 | 14 | 8 (Figs. 78 to 85) and `#not-measured` | 12 short |
| 17 Kin | 60 | 36 | 3 (Figs. 86 to 88) | met |
| 18 Reading | 60, plus 22 in Hindi and 22 in Urdu | 80 | 4 (lang, words, story, quiz) | 20 short |
| 19 Where the sources differ | 51, on 40 disputes | 44 | 1 (Fig. 97) | met |
| **All five** | **195** (239 with the translations) | 208 | 21 | 13 short |

The lane stitch prints 239 cited sentences, 76 works, 21 numbered figures, 8 scripts, and **no warning** about sources or these chapters. Every fact cited carries a quote in `citations.json`. Four general facts with no quoted source (`c55380a3`, `e05cdc7d`, `029c2f0b`, `3d61759f`) were tried and taken out.

**Said plainly.** Chapters 17 and 19 reach their targets. Chapters 10 and 16 are short because, once every lane pushed, the inlay's and the gaps' remaining facts turned out to be other lanes' homes (record's 11, 13 and 15, wheel's 7): ten of my sentences were turned into links so that no fact is told twice (the measured check found 0 at render 3, and the later cross-check against all four lanes' pushed chapters finds 0). Chapter 16 is now a lab, seven cards and fifteen gap rows that name and link; only its lede and one gap row cite. Chapter 18 is short of Bamboo's 79 because its student version is 20 sentences, not a longer retelling.

## Each figure

### Chapter 10, Silver without silver
- **Opener**: S13 `workshop-film-rubbing-inlay-into-vase`, beside the lede (`c0cd7c6d`: the Times of India's "Bindri", made otherwise than Bidar's).
- **Fig. 47 `fig-groove-filled`**: one groove in section in three moments (cut, rubbed in, washed and polished), unscaled and said so; S14 `workshop-film-inlaid-vase-in-palm` beside it; `.fig-dn` notes. Facts `d41395d2` (dek), `d21e6e77`, `209d014e`, `2f9e0e27`. Gap: no groove width or depth (G21), linked to `#not-measured`.
- **Fig. 48 `fig-eight-recipes`**: the periodic-table strip as designed, built as a fragment of the table (groups 11 to 14, periods 4 to 6) with Zn, Ag, Sn, Hg and Pb in their places and glass apart, each cell carrying one dot per account that names it (a hollow madder dot for "removed"); below, sixteen accounts as rows of six tiles (black with a silver symbol where named, struck in madder where removed); a toolbar filters the rows by metal and rings the cell. Sixteen accounts, not eight: the second wave brought Wikipedia, the Hindi report, the 1911 gazetteer, Notes on the industries, Saraswati, Mehta and the chandi pot. Cited rows: `17e2257a 205b54b1 a585e608 fb2d41a3 50a5fa07 34c338fd d63e2c29 73e23ae3 a20cc988 f18a7240 db1bae5a`. Five rows link their homes without citing: the Centre's process (Fig. 47), the other workshop potter (Fig. 54), and the Hindi report, Kamaladevi and Notes on the industries (wheel's Fig. 31, which cites them).
- **Fig. 49 `fig-amalgam`**: mercury, grains taken in, a soft paste, in three moments, with no proportion drawn; S13 `workshop-film-silvery-granules-on-plate`. Fact `8fc060f6` (CAMEO's amalgam). Gap G18 met only by CAMEO's definition; no paste analysis (G19).
- **Fig. 50 `fig-thumb-work`**: the thumb traced from S13's 960 px frame (crop 0,560 to 560,1000: outline, nail, crease) in `<g class="th-thumb">`, laid on **wheel's traced band** (`g.nbp-band` of `fig-fifty-designs`, copied whole, classes renamed); "Replay the stroke" covers the band ahead of the thumb and lets the silver come up behind it (JS, only when motion is allowed); `workshop-film-vase-silvered-over-pattern` beside it. Facts `2b7069f4` (dek), `1d06e725` (one hand to an order).
- **Fig. 51 `fig-inlay-rare`**: two balances, mercury against zinc in 2014 ($200 and $100 a kilogram, Ceramics Technical) and mercury once against now (Rs 6,000 to 8,000 and Rs 14,000, The Wire); a wide layout from 1024 px. Facts `6d744d6e` (dek), `b33c6bce 963a6af6` (drawn), `963a6af6`, `fe76dcd3`; links record's Figs. 73, 69 and 77.

### Chapter 16, What if
- **Fig. 78 `fig-what-if`**: the traced vase (Fig. 1's paths) with eight switches above it that combine: lid open (outlined in madder, the red kept in words, since no photograph shows one), thin kavish (sheen grey), wet dip (clay-coloured peels), undried (cracks), too hot (slump and bubbles), big cow-dung cakes (foot unreached), low-fired tumbler, fish pond (outline only, water). A list beneath names each consequence and links its home.
- **Figs. 79 to 85** (`-thin`, `-wet`, `-undried`, `-hot`, `-cow-dung`, `-low-fired`, `-fish-pond`): one card each, the same vase with one change drawn, its consequence and its home's link; `data-facts` only (lesson 51). Fig. 83 draws the vase's unreached foot, not smoke's matka.
- **`#not-measured`**: fifteen rows, chapters 1 to 15, each the gap and its home link (several also link the board's card); one cites (`1e87b848`, Watt's "organic matter in the clay itself"). Lede `594c97c9` (fast cooling cracks the ware).

### Chapter 17, Kin
- **Fig. 86 `fig-mirror-crafts`**: bidri and Nizamabad as a mirror: two heads (the Met's CC0 bidri pan box, `bidri-pan-box-met`; the traced vase, black with its band), then six aligned rows (body, silver, the black and when, soil, why black, how deep), bidri's cited from the Bidriware page (`ba429e0f 1bbc056a 54d37743 5daf44e5 69eaefa4 2d4d70a3 20a90641 5704d0a9`), Nizamabad's as links to this page's homes; a toolbar sets either craft in front; under both, one inlaid line of each cut across. Dek `860ceac4` (Watt: in imitation of bidri-ware). The bidri patina is drawn in Nizamabad's black, and the foot says no source samples its colour.
- **Fig. 87 `fig-black-wares`**: an ordinal time line (spaced by order, said so) of the one date each source gives, then eight cards balanced in columns: NBPW, Keeladi, Khavda, Longpi, khiew larnai, Gorakhpur, San Ildefonso, barro negro, each with how its colour is made, cited sentences and what it shares with Nizamabad as a link. Four pictures (`nbpw-fragments-kausambi-rajghat`, `khavda-pottery-ludia-kutch`, `longpi-pottery-manipur`, `san-ildefonso-black-on-black-bowl`); four wares have none, said in the foot. Smoke's kin facts (`a8f5e4ff 94330581 6222c268 dcad45c3 6f1e6603`, NBPW's chemistry) are linked, not cited; record's `036ee00a 0edd13b8 247ca181` likewise.
- **Fig. 88 `fig-kin-shared`**: seven threads from Nizamabad's questions to Blue Pottery of Jaipur (`7ae94119 6dbbd10d 4a9e1f93 0af0de10 3170e2fc 7e879c68`), Khurja (`4c0c158e`) and Bidriware (`356f52e2`), each with this page's home linked. A list, not Bamboo's SVG atlas (its threads drawn as lines would not read at 360).

### Chapter 18, Reading tools
- How to read this page (demo `366c1697`), grades A to D as the page's classes set them.
- **`fig-lang`**: the answer in six sentences, one sentence for each chapter 2 to 15, and two words that mislead (silver, bidri), in English, Hindi and Urdu (right to left); opens in Hindi; Noto Serif Devanagari and Noto Naskh Arabic loaded for their glyphs only. The Hindi and Urdu are my machine translations, disclosed in the figure as unchecked by a reader of either (G71).
- **`fig-words`**: 36 terms in five kinds, each glossed in a cited phrase with its by-line and its home's link. Devanagari only where a held quote prints the word: काविश and अड़हौस (`8b9b0612`, 13:23 to 15:12), कुम्हार (`95c43285`), भट्ठी (`13963b87`), कोरा (`2ee99268`, 0:37 to 0:48), नक्काशी (`68a5ec0e`), चाक (`82caf32a`), लाख (`371e56a4`). The storyboard's ओखली, उपला, कंडा, सुतुवा, घोंट and छोलनी are in no held quote, so they stand in Latin letters (okhli, kanda, sutuwa, ghont, chholni).
- **`fig-story`**: one pot in eight drawings of the traced vase in the material tokens (clay, kabiz, sheen, sealed matka, black, silver), each linking its home. No stills: each is placed once by its lane.
- **`fig-quiz`**: 26 questions, each answer linking its home. Ask next: six open questions.
- Scripts: Bamboo's `fig-lang.js` (set to Hindi and Urdu), `fig-words.js` and `fig-quiz.js` (unchanged).

### Chapter 19, Where the sources differ (`kv-part` inside Sources)
- **Fig. 97 `fig-differ`**: 40 disputes in four groups (the silver 7, fire and black 8, clay, slip and hand 13, age, place, people and law 12), opening on "Is the pattern cut before the fire, or after it?". 51 summary sentences, 149 facts; every reading's quote is taken from `citations.json` by script, never typed, with its source's true title, year and locator; each card links the figure that draws it. Bamboo's board CSS and `fig-differ.js` reused. The generator and its spec are in the lane's scratchpad (`gen_differ.py`, `differ_spec.py`); a later lane can regenerate the by-lines if a title changes.

## Sources: classes, grades, titles, works
- **`source-classes.json`**: 137 records, all 130 of the page's own that have an address, plus the kin records these chapters cite (kin marked `apart`). Grades follow Bamboo's classes: journal articles and conference papers A; the IS 9806 standard and the UP minor-minerals rules A (Courts and law); government records, gazetteers, census monographs, GI filings, museum records, CAMEO, Digitalfire, scholarly books, the IIT Madras thesis, preprints, and the Centre's 13 interviews and written process B; Wikipedia, Wiktionary, the press, Ceramics Technical (a trade magazine), Outlook Traveller, Gaatha and the student reports C.
- **`source-titles.json`**: 44 titles: the six junk titles the stitch warned of, Wikipedia's " - Wikipedia" suffixes, the long Ceramics Technical, IICD, Times of India and Lokmat titles, and the Dobbs, Watt, Birdwood and Saraswati scans.
- **`source-works.json`**: 7 works numbered once over 17 records (Dobbs ×3, Watt's Delhi catalogue ×3, Saraswati ×2, Birdwood ×2, Ceramics Technical ×2, the TOI's 2015 report ×2, Tanna's report ×2).
- **How they were read.** Classes, bylines and years come from each record's own title, publisher, address and title-page quote as held, not from re-reading the 130 documents: Mukharji's year corrected from the scan's 2016 to 1888; the two Calcutta volumes kept apart; journals whose peer review I could not see (IJFMR, IJSDR, the 2025 IJAHSS paper) graded as their kind.

## Renders
- **48386595636** (chapter 10 alone): gates pass; checks: a blank column of 232 px beside Fig. 49's plate, the wide balance SVG shown at 360 (labels 5.8 px), a divider at 1.49:1 in dark. Fixed: the plate's ratio, the narrow/wide SVG swap's specificity, the divider on the line token; Figs. 47 and 49 labels shortened after the 360 screens showed collisions; Fig. 50's groove drawn whole at rest.
- **48389756365**: cancelled by the next dispatch (one concurrency group); only its 360 light screens came down, and they showed Fig. 86's section labels running past 328, fixed.
- **48391491590** (all five chapters): every gate passes (citations 243 of 243 resolved, 80 sources); 0 small labels, 0 small targets, 0 told twice; 5 blank columns, all in chapter 17 (Fig. 87's three-column card grid, Fig. 86's two unequal halves); 2 strokes in dark (Fig. 80's peel edge, the story's carved band). Fixed: Fig. 87's cards balanced in CSS columns, Fig. 86 rebuilt as an aligned mirror, both strokes.
- **48452022596** (commit `2aacf494`: the fixes above, Fig. 50 on wheel's band, the repeats turned into links): **every gate passes** (citations 239 of 239 resolved, 76 sources, no console error, no overflow, accessibility and weight pass) and **every check is 0**: blank columns, small labels, small targets, strokes in dark, facts told twice. The screens at 1440 and 360 dark show Fig. 86's aligned mirror and Fig. 50's thumb on the band reading as designed. Open, not measured by any check: the thumb is a plain outline, and the what-if lab's vase stands small in its panel at 1440.

## For other lanes
- **wheel, `07-nakkashi.html` Fig. 31**: Fig. 48 lists the Hindi report, Kamaladevi and Notes on the industries as rows that link `#fig-before-or-after` without citing; keep citing `68a5ec0e a088336f 1ac893cb` there.
- **record, `11-health.html` Fig. 54**: Fig. 50's traced thumb (`g.th-thumb`, transform `translate(212 58) scale(0.5)` in a 328 × 236 box) can replace your own outline.
- **record, `13-history.html` Fig. 66**: Fig. 86 now places `bidri-pan-box-met`; the huqqa base is yours. Your notes ask chapters 10 and 17 to cite none of `e71c475c d7c094d0 205b54b1`; they cite neither Bidriware fact, but Fig. 48 cites `205b54b1` as a recipe row (Wikipedia: lead, mercury and zinc in equal proportion, from Gujarat under Aurangzeb), and your pushed chapter 13 does not cite it. **One home**: if Fig. 66 takes it, the lead turns Fig. 48's row into a link; until then it stays in Fig. 48 so the page keeps it.
- **record, `14-market.html`**: chapter 16's lede no longer cites `9e5543fa`; it is yours.
- **smoke**: the board's black card and firing-time card quote their readings (the board is in Sources, which the told-twice check exempts) and link Figs. 43 and 34; if the lead wants them as links only, the spec drops their summary sentences in one line each.
- **All lanes**: my chapters link other lanes' figures as plain anchors (`<a href="#fig-…">words</a>`), since the lane stitch refuses a `data-fig-ref` to a figure not on the page; the integration lane can turn them into `kv-figref` links after the merge.

## For the lead
- The Hindi and Urdu are unchecked machine translations (G71).
- `nbpw-fragment-sonkh-mathura` is unplaced; so is `bidri-huqqa-base-met` on this branch (record places it).
- The masthead's sanctioned retelling of `d21e6e77` will count as told twice once merged (smoke's note says the same).

## Tokens and minutes
About three hours of work in the session, with a long pause while renders ran. Context peaked near 200,000 tokens; about 80,000 output tokens (five chapters, eight scripts, three source files and the generators that write the board, the what-if and the reading tools); cumulative input across about 150 turns roughly 15 to 20 million tokens, almost all cached re-reads. No subagents, no facts proposed, no source reads spent. Four quick renders dispatched.
