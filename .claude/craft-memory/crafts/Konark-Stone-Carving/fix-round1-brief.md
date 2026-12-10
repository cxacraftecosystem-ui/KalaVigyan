# Konark Stone Carving: fix round 1

Review round 1 (`review-round1.md`, render 48395686625, page 743d9d70) failed 12 of 20 sections with 47 numbered defects, D1 to D47. Every hard gate was green. Four lanes fix them in parallel, each owning whole chapters, then the lead merges, renders and calls review round 2. A defect is fixed when a fresh reviewer, looking at the screens beside Bamboo Root Carving's and Ajrakh's, would no longer write it.

## Read first

1. `review-round1.md`: your lane's chapters in full, "The whole page", and every defect number your lane owns (below).
2. The skill `kalavigyan-craft-monograph` (the builder's rules and the check loop), with `kalavigyan-design`, `kalavigyan-interactives` and `frontend-practices`. `.claude/craft-memory/ground-rules.md` and `lessons.md` (36 and 48 to 60).
3. Beside this file: `build-brief.md` (figure ids, traced figures, tokens, homes), `storyboard.md` (your chapters, "New ideas", per-chapter targets), `build-integrate.md` (what the last pass did and left), `research-gaps.md` (sections 9.1 and 9.3: the named gaps), `supplied-sources.md` (the Centre's transcripts and dossier, and how to cite them), `state.md`.
4. `frontend/public/monographs/konark-stone-carving/pictures.md` and `chapters/README.md`.
5. Bamboo Root Carving's matching chapters (`frontend/public/monographs/bamboo-root-carving/chapters/`): the page to beat. Its screens are in `C:/Users/anujk/AppData/Local/Temp/ksc-r1/shots/best/`, this page's in `.../ksc-r1/shots/page/`, Ajrakh's in `.../ksc-r1/shots/ajrakh/`.

## The lanes

| Lane | Owns (files) | Defects | Research to reach (cited sentences / works, at least) |
|---|---|---|---|
| **science** | `01-answer`, `04-inside`, `05-block`, their `figures/` scripts | D3, D4 (ch. 1, 4, 5), D5, D9, D12, D26, D32, D35, D37 | ch. 1: 6 / 7; ch. 4: 28 / 12; ch. 5: 23 / 12; and at least 5 works the page does not yet cite |
| **making** | `06-quarry`, `08-making`, `09-tools`, `10-weathering`, their scripts | D4 (ch. 8, 9), D11, D19, D34, D39, D45 | ch. 8: 65 / 15; ch. 9: 34 / 18; and at least 5 new works |
| **work** | `masthead-lede.html`, `masthead-picture.html`, `02-work`, `03-stones`, `11-land`, `data-credits.html`, their scripts | D6, D7, D8, D10, D18, D20, D21, D22, D23, D25, D27, D36, D43, D44, and the masthead's half of D26 and of the told-twice note | ch. 3: 58 / 22; hold ch. 2 and 11 at or above their counts |
| **people** | `12-history`, `13-market`, `14-dust`, `15-people`, `16-what-if`, `17-kin`, `18-reading`, `19-differ`, their scripts | D1, D2, D4 (ch. 15, 18, differ), D13, D14, D15, D16, D17, D24, D28, D29, D30, D31, D33, D38, D40, D41, D42, D46, D47 | ch. 15: 50 / 19; ch. 18: 79 with at least 28 translated / 25; the differ board: 42 / 44; and at least 3 new works (the dust chapter's Indian studies) |

The page must end with more works of its own than Bamboo's 116 (it has 104): the four lanes' new works together must add at least 13.

`07-measure` passed and is nobody's; a lane that needs a phrase in it asks the lead under "For the lead".

## The lead's decisions for this round

- **D1, Fig. 71.** The figure's lead does not name the traced carver. The still is credited only as "traced from a still of the Centre's 2026 workshop film". The lead says plainly that the hurts are several carvers' words placed on one traced body.
- **D2, chapter 15's opener, and every frame of Draupadi Gedi.** The Centre's record names her but does not record her age. Crop the opener to her hands, the mallet and the relief, with no face, and keep her name in the credit as the maker of the relief. Check every other picture of her on the page (Fig. 88's step 4 above all) and crop any that shows her face. The named men (Ashok Kumar Mohapatra, Jambeswar Behera) stay as they are, but no quote is ever attributed to a named person: the makers' words are credited "an Odisha stone carver at the Centre's 2026 workshop", and a photograph set beside quotes is captioned so that it does not read as their speaker.
- **D42.** Cut "a primary school dropout" and "He lives at Sujanagar near Gop, in Puri district". Never quote family, health, deaths, schooling, home or a named person's money.
- **D34 and D16, the transcripts.** The Centre's transcripts are supplied (`supplied-sources.md`): read them to settle "sharp or blunt" (D34) and to take each voice's original line (D16). A dispute that stays open goes on the differ board in the sources' own words; no note on the page talks to the editors.
- **D40.** Hindi is dropped from the storyboard. The Odia reaches at least 28 translated sentences and stays labelled unchecked; a reader of Odia is the owner's to arrange.
- **D5 and every "not found" figure.** Never ship an empty form. If the research for a figure's form is not found, take the storyboard's fallback: fold the figure's notes into a neighbour that holds a fact, or draw the cited fact another way. Say which in your notes.
- **The after-scroll weight** (3.2 MB) is accepted; the first load stays under 3 MB.

## Research

Research comes first, in the chapters that need it, through the KalaVigyan MCP: `search_sources` and `read_source` with quote checks, then `propose_facts` and `get_proposal` until each is DONE. Never type a quote. Start from the sources the review names as unread: the EPCH report's process pages, the Sukhuapada study's stage list, the workshop dossier's timings by stage, the transcripts, the conservation papers' plates (for micrographs), and Indian stone-worker health studies that name Odisha, soapstone or khondalite. Then search wider. New science must name Odisha, its stones or a named kin ware: the gate refuses general science (lesson 46). Log every source and fact id in `research-fix1-<lane>.md`. Use idempotency keys `ksc-fix1-<lane>-NNN`.

## Pictures

Trace from held photographs: the workshop's own (`pictures.md`), the Fig. 40 grid photographs, the page's museum pictures. Add new open pictures (Commons, the Met, V&A, British Museum, Openverse; NC is fine) with their entries in `img/credits.json`. Never an image generated by a model. Never a person whose age is unrecorded and who may be a minor.

## Where you work

- **Worktree** `C:/dev/IIT/kvb-ksc-<lane>`, branch `craft-lane/ksc-<lane>`, both made by the lead from `craft/Konark-Stone-Carving` at the commit that added this brief.
- **Alone.** No subagents and no forks.
- **You own** your files above, the pictures you add with their `credits.json` entries, and your notes. Never edit another lane's chapters, `frame.html`, `stitch.mjs`, `07-measure.html`, or the memory's `source-*.json`: list each new source's class, grade and title in your notes under "Sources for the lead", as JSON the lead can merge.
- **No comments** in HTML, CSS or JS.
- **Commit** as `git -c user.name=ankits1802 -c user.email=ankits1802@gmail.com commit`, no trailers. **Push** with `bash /c/dev/IIT/science-behind-craft/.lead/tools/push.sh deploy craft-lane/ksc-<lane>`. Open no pull request.
- **Stitch** with the full command; the page is whole on every lane, so `--strict` works:
  ```
  node .claude/craft-memory/crafts/Konark-Stone-Carving/stitch.mjs --fetch --strict --with Mysuru-Stone-Carving --with Mahabalipuram-Stone-Sculpture --with Varanasi-Soft-Stone-Jali-Work --with Agra-Marble-Inlay --with Meghalaya-Stone-Carving
  ```
  Commit the stitched `index.html`; never commit `citations.json`.
- **Quick render** (about 4 minutes), then read its gates and screens:
  ```
  GH_TOKEN=$(gh auth token -u ankits1802) gh workflow run "Craft page" --ref craft-lane/ksc-<lane> -f slug=Konark-Stone-Carving -f quick=true -R cxacraftecosystem-ui/KalaVigyan
  ```
  Download `craft-page-review-gates` first; download the screens in the foreground with `timeout 590` into `C:/Users/anujk/AppData/Local/Temp/ksc-<lane>/`. A new dispatch on your branch cancels your run in progress.
- **Look at your chapters' screens** at 360 light, 360 dark and 1440 light, beside Bamboo's matching chapter, for what no check measures: labels clipped by their own drawing or running into one another, a blank column, a figure that fades in dark mode, a stock form the storyboard ruled out (bars, waffles, box trees, icon sets, clip art).
- **Done** when every defect your lane owns is fixed or its reason for staying is written, your chapters reach their research row or name the gap, every hard gate passes, and every advisory check on your chapters reads 0 (the masthead's sanctioned retelling excepted).

## Your notes

`build-fix1-<lane>.md` beside this file: each defect and what you did; each figure rebuilt (id, form, facts drawn, what it was traced from); research added (facts and works, by chapter, with the counts before and after); "Sources for the lead"; "For other lanes"; "For the lead"; the quick renders (run, commit, gates, checks); what remains and why; tokens and minutes.
