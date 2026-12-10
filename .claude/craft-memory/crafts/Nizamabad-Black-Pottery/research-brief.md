# Research lanes: the brief every lane follows

Nizamabad Black Pottery of Azamgarh, Uttar Pradesh (`Nizamabad-Black-Pottery`). Research runs in lanes split by field and chapter, so no two lanes propose the same facts. Each lane owns the gaps named for it in `research-gaps.md`, beside this file.

## Method

1. Load the skill `kalavigyan-craft-pages`, and read only its research references: sources and licences, quotes and locators, the sixteen fields, and how `propose_facts`, `get_proposal`, `propose_source`, `propose_structure` and `supply_source` work. Never use `propose_page`, `edit_draft` or `compose_component`.
2. Read `.claude/craft-memory/ground-rules.md` and `.claude/craft-memory/lessons.md`, especially lessons 3, 4, 41 and 46:
   - **File each fact under the field a reader looks in.**
   - **A fact says nothing beyond its quote.** No added date, cause, number or place.
   - **The gate refuses facts too general to be about this craft.** Aim at sources that name the craft, its materials, its place or its makers.
3. For each gap:
   - Search with `search_sources` (and `lookup` for compounds, places and taxa).
   - Read with `read_source`, checking every quote against the text.
   - Propose with `propose_facts` under the craft `Nizamabad-Black-Pottery`, each fact with its verbatim quote and locator, its idempotency key (`nbp-<lane>-NNN`) and its chapter and home figure in your log.
4. Search `citations.json` (refresh with the stitch's `--fetch` once the page exists) and `get_page`'s brief before proposing: a fact the page holds is refused as a duplicate.
5. Never type a quote you have not read in the source's text. Never press a confirm link.

## Sending proposals (lesson 10)

- Send in batches of at most 20. Check outcomes later with `get_proposal` on a few keys; never poll in a loop.
- At most 100 proposals per lane in a wave.
- Log every key and proposal id as you send it. A settle pass reads every outcome once the queue drains and re-sends the fixable refusals.

## The Centre's own record comes first

`supplied-sources.md` lists the Centre's documents and the Field Repository's transcribed interviews, already supplied to KalaVigyan. The gate reads their supplied text, so quote them verbatim, at most 300 characters a quote, with the line's locator.
- **Their texts are on this machine.** The paths are in `supplied-sources.md`. Reading them costs no source reads.
- **The transcripts give each line in its language**, then an English rendering marked (machine) or (edited). Quote either, exactly as written.
- **Credit an artisan's words to the craft's makers at the Centre's 2026 workshop**, as `supplied-sources.md` says. Never quote personal details: family, health, deaths, or a named person's money.

## Targets

The bar is Bamboo Root Carving, the best page live: 669 cited sentences and 133 sources, 116 of them its own. The storyboard sets each chapter's target at or above its counterpart there (`node .claude/craft-memory/tools/chapter-counts.mjs Bamboo-Root-Carving`).
- The build starts only when every chapter is at target, or its shortfall is a named gap in `research-gaps.md` with what was searched (lesson 48).
- The account reads at most 480 sources an hour, shared by every lane of both crafts (lesson 35).
