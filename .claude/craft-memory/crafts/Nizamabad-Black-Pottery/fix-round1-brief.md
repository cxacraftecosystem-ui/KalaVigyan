# Nizamabad Black Pottery: fix round 1

Review round 1 (`review-round1.md`, render 48462228534, page 8ad61968) failed 17 of 19 chapters with 97 numbered defects, D1 to D97. Every hard gate was green, and the page brings new ideas (the periodic-table dispute, the air as the control, the furnace from the film, bidri as the mirror). It failed on the people rules (D2 to D4), on works of its own (D1: 99 against Bamboo's 116, weaker grades, ten encyclopaedia entries), on figure craft (silhouettes, icon rows, empty figures, half-blank panels, blacks that vanish in dark mode, a placeholder vase) and on thin chapters. Four lanes fix them in parallel, each owning whole chapters; the lead merges, renders and calls review round 2. A defect is fixed when a fresh reviewer, looking at the screens beside Bamboo Root Carving's and Ajrakh's, would no longer write it.

## Read first

1. `review-round1.md`: your chapters in full, "The whole page" (D1 to D4, D8, D9, D28 and the rest are page-wide: fix them in your own files), and every defect number your lane owns.
2. The skill `kalavigyan-craft-monograph` (the builder's rules and the check loop), with `kalavigyan-design`, `kalavigyan-interactives` and `frontend-practices`. `.claude/craft-memory/ground-rules.md` and `lessons.md` (36 and 48 to 60).
3. Beside this file: `build-brief.md` (figure ids, traced figures, tokens, homes, and "The lead's decisions during the build"), `storyboard.md` (your chapters, "New ideas", per-chapter targets), `build-integrate.md`, `research-gaps.md`, `supplied-sources.md`, `state.md`.
4. `frontend/public/monographs/nizamabad-black-pottery/pictures.md` and `chapters/README.md`.
5. Bamboo Root Carving's matching chapters (`frontend/public/monographs/bamboo-root-carving/chapters/`), the page to beat. The screens of round 1 are in `C:/Users/anujk/AppData/Local/Temp/nbp-r1/shots/` (`page/`, `best/` = Bamboo, `ajrakh/`).

## The lanes

| Lane | Owns (files) | Defects | Research to reach (at least) |
|---|---|---|---|
| **wheel** | `02-work`, `05-wheel`, `06-shine`, `07-nakkashi`, their `figures/` scripts | **D9 first** (below); D5, D6, D11, D12, D18, D19, D21, D29, D30, D38, D39, D40, D41, D74, D79, D80, D82, D83, D81 (Fig. 24) | ch. 5 and 7 to their storyboard targets; ch. 6 (shine) 24 cited sentences, with published sources for burnishing and the sheen that name an Indian black or burnished ware; at least 6 new works of the page's own, A or B |
| **clay** | `03-clay`, `04-kabiz`, `12-land`, their scripts | D15, D16, D17, D20, D25, D31, D32, D33, D34, D35, D36, D37, D53, D54, D55, D75, D76, D77, D78, D89 | ch. 3 (clay) 56; ch. 4 a mechanism for each part of the slip (G04 to G07: the tannins of mango bark, the leaves, what the soda does); at least 8 new works, A or B |
| **fire** | `masthead-lede.html`, `masthead-picture.html`, `01-answer`, `08-fire`, `09-black`, `10-inlay`, `11-health`, their scripts | D7, D10, D13, D22, D23, D24, D27, D42, D43, D44, D45, D46, D47, D48, D49, D50, D51, D52, D84, D85, D86, D87, D88, D97, D81 (Fig. 37), and Fig. 55's part of D3 | ch. 10 (inlay) 34; ch. 11 its works (D24); at least 8 new works, A or B |
| **people** | `13-history`, `14-market`, `15-people`, `16-what-if`, `17-kin`, `18-reading`, `19-differ`, `data-credits.html`, their scripts; **every author line in `img/credits.json`** (D2); the memory's `source-classes.json`, `source-titles.json`, `source-works.json` (D73, D96) | D2 (the credits, and its chapters' captions), D3 (chapter 15's opener), D4 (its chapters), D14, D26, D56 to D73, D90 to D96, D1's grades and counting | ch. 16 per D14; ch. 15 its target; the differ board's quotes right (D71, D72); at least 4 new works, A or B |

**Page-wide defects, in your own files:** D1 (re-cite every Wikipedia or Wiktionary sentence in your chapters to the stronger source the page or the site holds, or cut it; never leave an encyclopaedia entry where a journal, report or the GI states the same), D2 and D4 (names, below), D8 (dark mode, below), D9 (the vase, below), D28 (blank panel width inside your figures: pair narrow drawings or set their notes beside them with `.fig-dn`). The page must end with at least 125 works of its own, counting each reference work (CAMEO, Digitalfire) once and no encyclopaedia entry: the four lanes' new works together must add at least 26 beyond what the cut Wikipedia entries take away.

## The lead's decisions for this round

- **D9, the traced vase and band, first.** The wheel lane hand-traces, before anything else, the vase and its floral band once from the high-resolution P1 original (`pictures.md` names it; the Drive copy is in `C:/dev/IIT/nbp-drive/files/`): clean strokes, the mouth, the foot and the band, every flower and leaf readable, never an auto-threshold. It puts the tracing in Fig. 30 (the band) and Fig. 1's vase shape, commits, pushes `craft-lane/nbp-wheel`, writes the paths and their transforms into `build-fix1-wheel.md` under "The traced vase", and then sends the lead a message (`SendMessage` to `main`) saying it is pushed. The lead merges it into the craft branch and tells the other lanes, who then merge `deploy/craft/Nizamabad-Black-Pottery` into their lane branches and copy the paths (never `<use>`) into every figure of theirs that draws the vase. Until then, the other lanes work on everything else.
- **D2, Deepak Prajapati.** He is named in exactly two film captions: the mustard oil (Fig. 26, wheel) and one inlay still (chapter 10, fire). Nowhere else: not chapter 11's opener (it ties a named man to mercury), not Fig. 3, not the stall, not a credit's film title. Films are described by their steps, never by their file titles. The grid and tool photographs are credited to "the Centre's field team, IIT Kharagpur, 2026" (the people lane rewrites every author line in `credits.json`). The stall is captioned without names, its name cards cropped out, and the struck-through name is dropped.
- **D3, the person at the electric wheel.** The person in the white shirt, navy trousers and lanyard may be a student, and no age is recorded. He is shown nowhere: chapter 15's opener (people) takes a frame of an adult master potter or hands only; Fig. 21's still (wheel) is cropped to hands and wheel or replaced; Fig. 55 (fire) is retraced from a still of an adult or drawn as hands and stool only. Never show a person whose age is unrecorded and who may be a minor; when in doubt, crop to hands.
- **D4, makers' words and awards.** The page never credits words to a named maker, even when a newspaper or magazine printed the name: "a Nizamabad potter, to Ceramics Technical (2014)", "a potter, to the Times of India (2015)", "a Nizamabad black potter at the Centre's 2026 workshop". Awards are stated without names ("an Azamgarh potter received the National Award for Master Craftsman in 2004"). The citation's own quote, shown when a reader opens the citation, is the source's words and stays as the source printed it; the page's own sentences, captions, blockquotes and figure labels carry no maker's name. No personal details: family, health, deaths, schooling, home, a named person's money.
- **D5 and D6, drawings with no cited fact.** A figure draws only what a cited fact states. Find published sources for burnishing and for the sheen surviving the fire, that name Indian black or burnished wares (northern black polished ware, black-slipped ware, Nizamabad itself). If none is found, Fig. 25 draws the act the facts state (the stone on the leather-hard pot, the pressure, the shine) and sets the platelet mechanism as a dispute with Fig. 8's source (which found no aligned platelets in a kin ware), and Fig. 27 draws only what its facts state, separating oil-and-rebake from sheen that survives.
- **D7, Fig. 37's sound.** The title, dek, drawing and caption say plainly what the clip is (a fired black plate flicked with a finger, from the Centre's film of step 12) and what it is not (not the potters' ring test of a sound or cracked pot, which no recording holds). Drop the drawn "well baked" and "damaged" vases unless a cited fact gives both rings; no clip-art ticks for sound (D81): a waveform computed from the clip, labelled so, or nothing.
- **D8, dark mode.** Material colours (clay, slip, kabiz, black, silver, the inlay) are the same in both themes. A drawing of a black pot sits on a card that stays light in dark mode, or carries a fixed pale rim of at least 2 px. Never let a material invert. The dark-strokes check does not measure fills: look at every figure of yours at 360 dark yourself.
- **The Hindi and Urdu** stay labelled unchecked machine translations; a reader is the owner's to arrange.
- **The after-scroll weight** (3.86 MB) is accepted; the first load stays under 3 MB.
- **Never ship an empty form.** If a figure's research is not found, take the storyboard's fallback, fold its notes into a neighbour that holds a fact, or draw the cited fact another way. Say which in your notes.

## Research

Research comes first in the chapters that need it, through the KalaVigyan MCP: `search_sources` and `read_source` with quote checks, then `propose_facts` and `get_proposal` until each is DONE. Never type a quote. New science must name Nizamabad, Azamgarh, its clays, or a named kin ware: the gate refuses general science (lesson 46), and general text belongs as labels inside drawings, not as walls of side research. Prefer A and B sources: journals, government reports, museum catalogues, the GI journal, theses, the Centre's own record. Log every source and fact id in `research-fix1-<lane>.md`, with idempotency keys `nbp-fix1-<lane>-NNN`.

## Pictures

Trace from held photographs (`pictures.md`, the Drive copy, the Field Repository's photographs through `list_field_photos`). Add open pictures (Commons, the Met, V&A, British Museum, Openverse, BHL for botanical plates; NC is fine) with their `credits.json` entries. Never an image generated by a model.

## Where you work

- **Worktree** `C:/dev/IIT/kvb-nbp-<lane>`, branch `craft-lane/nbp-<lane>`, both made by the lead from `craft/Nizamabad-Black-Pottery` at the commit that added this brief.
- **Alone.** No subagents and no forks, for any part of the work.
- **You own** your files above, the pictures you add with their `credits.json` entries, and your notes. Never edit another lane's chapters, `frame.html` or `stitch.mjs`. Only the people lane edits existing `credits.json` author lines and the memory's `source-*.json`; the others list each new source's class, grade, title and byline in their notes under "Sources for the lead" as JSON shaped like `source-classes.json`'s entries (`kind`, `grade`, `group`, `reason`, `apart`, `byline`) and `source-titles.json`'s (`title`, `byline`, `year`), each block preceded by the file name it belongs to.
- **No comments** in HTML, CSS or JS.
- **Commit** as `git -c user.name=ankits1802 -c user.email=ankits1802@gmail.com commit`, no trailers. **Push** with `bash /c/dev/IIT/science-behind-craft/.lead/tools/push.sh deploy craft-lane/nbp-<lane>`. Open no pull request.
- **Stitch** with the full command; the page is whole on every lane, so `--strict` works:
  ```
  node .claude/craft-memory/crafts/Nizamabad-Black-Pottery/stitch.mjs --fetch --strict --with Bidriware --with Blue-Pottery-Of-Jaipur --with Khurja-Pottery
  ```
  Commit the stitched `index.html`.
- **Quick render** (about 4 minutes), then read its gates and screens:
  ```
  GH_TOKEN=$(gh auth token -u ankits1802) gh workflow run "Craft page" --ref craft-lane/nbp-<lane> -f slug=Nizamabad-Black-Pottery -f quick=true -R cxacraftecosystem-ui/KalaVigyan
  ```
  Download `craft-page-review-gates` first; download the screens in the foreground with `timeout 590` into `C:/Users/anujk/AppData/Local/Temp/nbp-<lane>/`. A new dispatch on your branch cancels your run in progress.
- **Look at your chapters' screens** at 360 light, 360 dark and 1440 light, beside Bamboo's matching chapter, for what no check measures: black fills that vanish in dark mode, blank width inside a panel, labels about 10 px inside a drawing, labels clipped by their own drawing, a stock form the storyboard ruled out (bars, waffles, icon rows, clip art, silhouettes).
- **Before your last stitch and render,** merge `deploy/craft/Nizamabad-Black-Pottery` into your lane branch, so your told-twice check sees the other lanes' merged chapters.
- **Done** when every defect your lane owns is fixed or its reason for staying is written, your chapters reach their research row or name the gap, every hard gate passes, and every advisory check on your chapters reads 0 (the masthead's sanctioned retelling excepted).

## Your notes

`build-fix1-<lane>.md` beside this file: each defect and what you did; each figure rebuilt (id, form, facts drawn, what it was traced from); research added (facts and works, by chapter, counts before and after); "Sources for the lead"; "For other lanes"; "For the lead"; the quick renders (run, commit, gates, checks); what remains and why; tokens and minutes.
