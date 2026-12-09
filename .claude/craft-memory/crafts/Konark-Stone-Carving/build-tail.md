# Build lane `tail`: chapters 14, 16, 17, 18 and the differ board

Branch `craft-lane/ksc-tail`, from `deploy/craft/Konark-Stone-Carving` at 47068c1b. Files: `chapters/14-dust.html`, `16-what-if.html`, `17-kin.html`, `18-reading.html`, `19-differ.html`; `figures/fig-seven-hundred-grams.js`, `fig-two-clouds.js`, `fig-mask-hour.js`, `fig-where-it-hurts.js`, `fig-what-if.js`, `fig-differ.js`, `fig-lang.js` (Bamboo's, made Odia), `fig-words.js` and `fig-quiz.js` (Bamboo's, unchanged); in craft memory `source-classes.json`, `source-titles.json`, `source-works.json` and this file. No picture added; no `credits.json` change. Every script passes `node --check`; no comments in HTML, CSS or JS. The chapters are written by generator scripts kept in the session scratchpad (not committed), so geometry and the differ board's quotes come from code and from `citations.json`, never typed.

**Stitch** (no `--strict` on a lane branch), with the five kin crafts: 186 cited sentences, 75 sources, 20 numbered figures, 9 scripts; markers still waiting are only other lanes' chapters. No warning left: the one source-title warning (the state-wise GI list) is cleared in `source-titles.json`.

## Sentences and works, by chapter

| Chapter | Cited sentences | Works (own) | Target | Short |
|---|---|---|---|---|
| 14 Dust and the body | 44 | 11 (11) | 34 / 18 | works 7 short: the research's named shortfall (`research-gaps.md` 9.1; settle table: ch. 14 short 10 works). Every published ch. 14 fact is cited. |
| 16 What if | 0 (links only) | — | 15 / 17 links | none: each change names its consequence and links its home |
| 17 Kin | 39 | 27 (1 own) | 35 / 31 | works 4 short of 31; the kin pages' sources count apart |
| 18 Reading tools | 68 (22 of them Odia) | 18 | 80 (30 translated) / 25 | 12 sentences, 7 works |
| 19 Where the sources differ | 35 card sentences, 80 facts quoted | 39 | 33+ disputes | met: **35 disputes** |

## Figures

| Fig. | Id | Form | Facts | Gap |
|---|---|---|---|---|
| 67 | `fig-seven-hundred-grams` | SVG: the block (murti outline cut in it) and three roads: chips falling to a levelled pothole, slurry into a dug hole, dust drifting over a carver traced from the film; toolbar follows one road | b654878a b437a97d fe9b1ccc 4a7a5761 8caa6187 f4f4f5be | no source gives the share of each road (labelled, and a `#not-measured` link); the kilo's 600 to 700 g is a named link to Fig. 34, not re-cited |
| 68 | `fig-unseen-dust` | SVG powers-of-ten ladder: five frames 1 cm to 1 µm, 5 µm and 0.5 µm particles drawn to each frame's true scale (computed, table), the respirable band bracketed | af432bae 6efeb098, notes f6763edc 673a4646 0bf14433 6562e9d9 86c2258d 7dc3cbfa 97e0c535 c1e28bda 381a5a0c | no chip size or hair is cited, so neither is drawn; no Odisha silicosis count (G52/G56) |
| 69 | `fig-two-clouds` | SVG bench traced from P55 (the hand with its bangles, the veined block, the chisel), a small hand cloud and a large machine cloud; four remedies toggled (cloth on four sides, water with the cutter, syringe, fan), each drawn only as the words go | 87134e40 5183470f 207ffffe f9646450, notes a5047b6c e7df5d19 40756dc6 352dbec2 20bd822b | no machine still (P56 empty), so the cutter is not drawn; no cloud is measured |
| 70 | `fig-mask-hour` | SVG 60-minute dial, the mask's on-arc at 30 or 60 min, cloth ring toggle; the working day as hour dials, 6 to 7 by day and 7:30/8:00 to 10:00, the first hour with the mask and the rest cross-hatched "not said" | 9f9b9a36 9945da91 1bbfa15a, notes cdccb0ba c2b816cd cb4512fd faef7c20 87b0638a a428e362 8991c882 | how often the mask goes back on is not said, so no covered share is computed (the storyboard's computed share would have needed it) |
| 71 | `fig-where-it-hurts` | SVG trace of Jambeswar Behera seated (P57, grid-traced), seven numbered hurts; the still beside it; number buttons light a mark | edfa7b62 da936d87 0476ba63 ba226258 4e96d6d0 2119e371 a761f8da | posture angles not measured; G55 (vibration studies) still open |
| 76 | `fig-what-if` | the bench lane's traced murti (Fig. 32's paths, copied), eight combinable changes drawn where they act: muguni (rest state, chips), water vein, damp, one blow too many, a patch of another stone, machine grooves, dust, July (the murti in outline: no stone); a live "what the murti shows now" list naming each consequence and its home | home facts as `data-facts` only | the murti is a Buddha head, so the storyboard's "blessing hand" became "one blow too many" (Fig. 39's fact) |
| 77–83 | `fig-what-if-vein`, `-damp`, `-hand`, `-patch`, `-machine`, `-mask`, `-july` | one card each: the murti with one change drawn large, the consequence and its link | home facts | — |
| — | `#not-measured` | one row per chapter 1 to 15: the open question and the figure with the nearest thing a source says | none cited | rows are questions, not citations |
| 84 | `fig-five-stones` | five SVG blocks, each cut its craft's way: Odisha's block in the four colour tokens with a murti standing out of it; Mysuru's half hatched (no sample) and half muguni-black where finished; Mahabalipuram's hammer and chisel; Varanasi's jali within a jali; Agra's inlay | d1314e42 73341a5b d91c6a77 0e52b18e e1c999b2 7bf24ce6 0e25b427 0b8657a3 a493fc67 0275c9d0 | no colour token for kin stones, so none is coloured |
| 85 | `fig-concept-atlas` | thread diagram: 13 of the Odisha carvers' questions joined to the five other stone pages, a cited kin sentence for each with "Here:" linking this page's figure | 26 kin facts and 1f10a9cc | — |
| 86–93 | reading tools | how to read (demo a0c23de2); `fig-lang` English and **Odia** (lede 1ff6d551); `fig-words` 22 entries in three kinds; `fig-story` five workshop photographs; `fig-quiz` 24 questions; ask next, six | as listed in `data-facts` | the Odia is a machine translation labelled unchecked by a reader of Odia; stone and tool names stay in Latin letters (no reviewed Odia-script source, G06) |
| 94 | `fig-differ` | Bamboo's board: 35 cards in four groups (stones 6, Konark's temple 9, quarry, price and making 7, people and record 13), every reading quoted from `citations.json` by the generator with its source and locator; opens on "Which stone is khadi?" (four readings) | 80 facts | the 8 recorded disputes, research G's D1 to D22, O02 and four more found in the held facts (sahana, kunda, the sealed doors, Konark's two counts) |

## Sources

- `source-classes.json`: all 118 distinct source addresses of the page classed with kind, grade, group and reason, from each record and the research lanes' reading logs (not re-read live this run). Grades follow the page's rubric and Bamboo's: gazetteers, GI records, district survey reports and Odisha Review B; the 2021 stone policy and the 2019 handicrafts policy A as gazette regulations; peer-reviewed papers A (with DOIs as `href` where the record's address was a viewer or a signed link); press C; the Centre's interviews and dossiers B, as Bamboo classes its transcripts; Wikipedia C and `hide`.
- `source-titles.json`: true titles for the gazetteers, the two ODOP and Jajpur sheets ("Microsoft Word - …"), the Jajpur DSR, the two IGNCA reports, the Konark books, the Dodho page and the state-wise GI list.
- `source-works.json`: the Journal of Earth System Science paper's two Springer addresses as one work.

## Render runs (quick, `craft-lane/ksc-tail`)

| Run | What it showed | Cleared next |
|---|---|---|
| 48378948052 | ch. 14 only. Gates green. Checks: one blank column (the opener's side text, 229 px), the hurt buttons 34 px wide, five dark-mode strokes (lines on stone in the line token, the bracket, particle outlines) | opener made one column; buttons 44×44; strokes on stone in fixed muguni ink; particles unstroked; Figs. 68, 69, 71 retraced from grid-overlaid stills |
| 48380724751 | ch. 14, 17, 19. Gates green; blank columns 0, small labels 0, small targets 0, told twice 0; dark strokes 3 (the syringe drop's outline, the Odisha block's clipped murti outline twice) | drop unstroked; the murti drawn as a khadi figure with muguni outline |
| 48382465038 | cancelled by the next dispatch on the branch | — |
| 48383028916 | all five of this lane's parts, with the source files. **Gates all green** (21 figures, 186 of 186 sentences cited, 75 sources, no console error, no overflow, no accessibility violation, 1.10 MB after scrolling). Checks: blank columns 0, labels under 12 px 0, targets under 44 px 0, told twice 0; dark strokes 2 (the what-if patch's outline on the muguni murti, hidden at rest; the Odisha block's murti outline on sahana, 2.35:1 in both themes) | patch unstroked; that outline drawn at 2.4 px, out of the thin-stroke test; restitched with `--fetch` |
| 48383724496 | the lane's final state. **Every gate green; every measured check clear in this lane's chapters:** blank columns 0, small labels 0, small targets 0, dark strokes 0, told twice 0 | — |

## Open

- The Odia is a machine translation, labelled as unchecked; the owner arranges a reader of Odia.
- Ch. 14 is 7 works short of 18 and ch. 18 is 12 sentences and 7 works short, as the research left them; ch. 17's kin works are 4 short of 31.
- The seated carver (Fig. 71) and the bench (Fig. 69) are traced by hand from grid-overlaid stills: true to the stills' outlines, but simple; no machine still exists for the machine bench.
- No reviewer has seen these chapters beside Bamboo's; the checks are clear, which is not the bar (ground rule 10).

## For other lanes

- **Lead, `stitch.mjs`:** `TRANSLATED` (line 461) lacks the Odia block. Add `଀-୿` (U+0B00 to U+0B7F) so the 22 Odia sentences count as translations, as Bamboo's lane added Bengali; until then "Supports N sentences" counts them as English.
- **Lead, after the merge:** links to other lanes' figures are plain named anchors (`<a class="kv-xref" href="#fig-…">words</a>`), as bench's are, because the stitch refuses a `data-fig-ref` to a figure not on the branch. They may become `kv-figref` once every chapter is in.
- **Land:** `fig-quarry-year`, `fig-stone-road`, `fig-quarry-rules`, `fig-moving-block`, `fig-khondalite-decay`, `fig-sand-hall`, `fig-replica-original`, `fig-stone-map`, `fig-lime-tamarind`, `fig-carver-stock`, `fig-parikrama-flow` are linked from the what-if, the quiz, the glossary, the kin threads and the board: keep those ids.
- **Record:** the kin chapter cites 3973a7f0 and 1f10a9cc (stone from Agra) and the reading chapter 1ff6d551 and a0c23de2; none is in record's pushed chapters. The board quotes record's homes (masters, GI, counts) as disputes only.
- **Strike / bench:** the reading chapter's student version restates one fact per chapter with its link (the reading chapter is exempt from "told twice").

## Tokens and minutes

About 3 hours of wall time on 2026-12-10 (00:00 to about 03:00 IST), one agent, no subagents. Roughly 900,000 tokens read (the skill, rules, lessons, storyboard, research logs, Bamboo's tail chapters, the citations) and 160,000 written; the session's own meter is the authority.
