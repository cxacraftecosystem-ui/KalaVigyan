# Konark Stone Carving (Odisha): state

**Phase:** LIVE (2026-12-11), through #317, released with Nizamabad Black Pottery (#319); the Vercel production build is READY and `/crafts/Konark-Stone-Carving` serves the page (`review.md`, Page 79460c1168dcb0b4). Reviews: round 1 FAIL 8/20 (47 defects), round 2 FAIL 14/20 (20), round 3 FAIL 19/20 (one blocking, fixed by the lead), round 4 PASS 20/20 (beats Bamboo Root Carving: 844 cited sentences, 128 works of its own, 88 numbered figures), round 5 PASS (confirming). Follow-ups after release, from round 5: notes split mid-paragraph across the two columns beside about a dozen figures at 1440 (Fig. 68's right column opens on 'night.'); Fig. 45's 'belt' label at 2.5:1 in dark mode; probable duplicate sources 21/114 and 135/139; a repeated year in a chapter 6 margin note; Varanasi's kin block (no open jali photograph). Set up 2026-12-09. **Branch:** `craft/Konark-Stone-Carving`, claimed 2026-12-09 by the lead's session on the owner's word ("Go ahead with Nizamabad Black Pottery (3rd workshop) with Odisha (Konark) stone carving"). Built alongside its pair (`craft/Nizamabad-Black-Pottery` and `craft/Konark-Stone-Carving`) for one release. Worktree `C:/dev/IIT/kv-ksc`.

## Held at start

- **Facts.** The facts the site already holds: see `get_page`'s brief.
- **The Centre's 4th workshop.** Drive material is copied privately to `s3://kalavigyan-media-626159998512/research/konark-stone-carving/iit-drive-2026-12-09/`, with `manifest.jsonl`; the local copy is in `C:/dev/IIT/ksc-drive/`.
- **Field interviews.** The Field Repository's transcribed interviews are synced into KalaVigyan as field-testimony sources (grade A). Each is cited at its address `https://kalavigyan.vercel.app/voices/<id>`; its lines and English renderings are at `/api/field-voices/recordings/<id>`.
- **Field photographs.** The Field Repository's photographs: see `list_field_photos`.

## The bar

Bamboo Root Carving, live 2026-12-06, is the best page live: 669 cited sentences, 133 sources (116 of its own), 70 numbered figures and 83 in all, and 37 disputes. `node .claude/craft-memory/tools/chapter-counts.mjs Bamboo-Root-Carving` gives its counts by chapter, which set this page's targets.

## Plan

The skill's phases, with its new loop (`.claude/skills/kalavigyan-craft-monograph/SKILL.md`, lessons 48 to 60):
1. Storyboard with per-chapter targets.
2. Research to target before the build.
3. Build lanes, each clearing its chapters with the quick render and the measured checks.
4. Review rounds.
5. Release with its pair.

## Build prepared (2026-12-09)

The frame, the chapter contract and the lanes' brief are ready; the five build lanes start when every chapter is at target or its shortfall is a named gap (lesson 48).

- **Frame.** `frontend/public/monographs/konark-stone-carving/frame.html`, from Bamboo Root Carving's (lesson 9): title, kicker "Stone · Stone carving" and place "Puri and Konark, Odisha"; 18 chapter markers, `01-answer` to `18-reading`, and `19-differ` inside Sources; `template/frame-additions.css` as `<style id="kv-frame-additions">` after `kv-frame`; the stone tokens `--dye-ksc-khadi`, `-kochila`, `-sahana`, `-muguni` and `-khondalite`, each sampled with sharp from a named photograph, and the line token `--dye-ksc-line` under both dark-mode selectors (lesson 52). No GI seal in the masthead: the GI is masthead sentence 6 and Fig. 62.
- **Contract.** `chapters/README.md`, copied from the template with the names filled.
- **Brief.** `build-brief.md` beside this file: where the lanes work, the lanes table, the figure ids, the traced figures, the tokens with their photographs and facts, and the homes.
- **Lanes.** strike (masthead, 01, 03, 04, 09: 18 figures), bench (05, 07, 08: 17, traces the murti), land (06, 10, 11 and the data credits: 17), record (02, 12, 13, 15: 18, traces the wheel), tail (14, 16, 17, 18, 19: 15 and the site's tools).
- **Stitch.** The full command, with the kin crafts the page cites:
  ```
  node .claude/craft-memory/crafts/Konark-Stone-Carving/stitch.mjs --fetch --strict --with Mysuru-Stone-Carving --with Mahabalipuram-Stone-Sculpture --with Varanasi-Soft-Stone-Jali-Work --with Agra-Marble-Inlay --with Meghalaya-Stone-Carving
  ```
  Run without `--strict` and with no chapter files, it stitched the frame alone: 130,353 bytes, every marker waiting, and `citations.json` read for the six pages (1,518 facts, 314 sources; 480 of the facts this craft's). No placeholder chapter file was needed, and none was made. `--strict` refuses until every chapter has a file, as it should. **Render:** `gh workflow run "Craft page" --ref craft/Konark-Stone-Carving -f slug=Konark-Stone-Carving`.
- **For the lead.**
  - The stitch warns that one source shows a file path as its title: `https://ipindia.gov.in/frontend/pdf/gi/registered/State_wise_Registered_GI_of_India.pdf`. Give it its title in a new `source-titles.json` beside this file.
  - The stitch wrote a frame-only `index.html` and the six-page `citations.json`; commit both, or leave `index.html` for the first stitch with chapters.
  - **For the skill** (lesson 60): the check loop's step 1 says to stitch with `--strict`, which a lane branch cannot pass while other lanes' chapters have no file. The brief tells lanes to drop `--strict` and check that only other lanes' markers wait; the skill should say the same.
  - No token for serpentine, laterite, naali or Barbil's pink stone: no photograph in `img/` shows a stone named as any of them (the brief, "No token yet").

## Integrated (2026-12-10)

The five build lanes are merged and the integration lane made them one page (`build-integrate.md`): 723 cited sentences, 137 sources, 90 numbered figures. Next: the first review round.

**Checks left, with the reason** (the skill's review step: a check left is named here):
- **Facts told in two chapters: 9, all the masthead's.** `a3d4627c`, `17301c64`, `7687427a`, `662d1930`, `5183470f`, `bfb7d580`, `571bdc8d`, `81a14b29` and `bf67e5a1` are told in the masthead's six sentences and in their home figures (Figs. 7, 1, 34, 69, 11, 23, 62, 46). The build brief makes the masthead the one sanctioned retelling of its homes' facts, and the check counts the masthead (`#opening`) as a chapter. Every body chapter's fact has one home.
