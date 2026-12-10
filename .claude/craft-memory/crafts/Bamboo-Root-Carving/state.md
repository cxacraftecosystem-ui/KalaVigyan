# Bamboo Root Carving (Tripura): state

**Phase:** LIVE (2026-12-06), through #307 with Udayagiri's follow-up #306 in one release; the Vercel production build is READY and `/crafts/Bamboo-Root-Carving` serves the page. Follow-ups found after release by the dark-fill check (`tools-gates-notes.md`, 2026-12-10): five fills fade or invert in dark mode. The spade in `fig-harvest-dig`, the chisels in `fig-mk-stuck` (1.13:1) and the chisel's cream bevel in `fig-mk-life` (1.87:1) are steel drawn in `--ink-3`. The culm in `fig-ppl-life` and `fig-ppl-start` is `--dye-brc-culm` at 55 per cent. **Branch:** `craft/Bamboo-Root-Carving`, deleted after merge. Claimed 2026-12-05 on the owner's word ("Go ahead with the Tripura one"; "ship it once it is done").

**Stitch:** `node .claude/craft-memory/crafts/Bamboo-Root-Carving/stitch.mjs --fetch --strict`. **Render:** `gh workflow run "Craft page" --ref craft/Bamboo-Root-Carving -f slug=Bamboo-Root-Carving`.

## Held at start

- No facts on KalaVigyan, and no field photographs.
- The Centre's seven documents are supplied as sources (`supplied-sources.md`).
- Ten workshop photographs of finished pieces, five by Shri Kartik Shil and five by Shri Arjun Das.

## The bar

Udayagiri Wooden Cutlery, live 2026-12-05: 83 figures, 656 cited sentences, 120 sources (101 of its own).

## Plan

1. Storyboard and pictures lanes.
2. Research in waves.
3. A settle pass.
4. Builders.
5. Integration.
6. Source classes.
7. Review rounds until PASS. Fold any follow-up into the open PR (lesson 45).
8. Release, with Udayagiri's small follow-up: round 5's D1 and D2, and fact `f7fee886`'s card.

## Reviews

| Round | Chapters failing | Defects |
|---|---|---|
| 1 | 8 | 71 |
| 2 | 7 | 91 |
| 3 | 1 | 41 |
| 4 | PASS | 17 minor |
| 5 | PASS | 17 minor, after the clearest of round 4's were folded in |

`review.md` is round 5 with `Page: 597a529c5fa60571`.

At go-live the page holds:
- 669 cited sentences;
- 133 sources, 116 of them works of its own;
- 83 figures (70 numbered);
- 37 disputes.

All six gates pass. Round 4 judged it beats Udayagiri as a whole.

## Accepted at go-live: round 5's minor defects

The lead accepted these rather than run another round, since each fold risks new blanks (round 5's D15 came from one). They are the first work of any follow-up.

- **Blanks of 214 to 330 px at 1440:**
  - Fig. 12;
  - Figs. 15 and 16;
  - Fig. 19 beside Fig. 18;
  - Fig. 23 and Fig. 24;
  - Fig. 29's steps 10 and 11;
  - the honours columns;
  - Huizhou beside Jiading;
  - the reading opener;
  - Fig. 2's "Who asks for what" (D15).
- **At 360:** Fig. 49's rail labels "1959" and "2004-08" stand 3 px apart.
- **Told twice:**
  - the winter dormancy, in Figs. 22 and 36;
  - the card's "Roots elsewhere" and "The carvers" rows;
  - the what-if's "The eyes cut in haste".
- **Gaps no published source closes:**
  - the Bengali month spans, still from Wikipedia;
  - muli's flowering, with no tie to barak or the carvers;
  - the root carvers' earnings, pieces a month, households and apprentices;
  - root carving in Assam.
- **The owner's to arrange:**
  - a reader of Bengali for the machine translation;
  - the Centre's field photographs of the carvers at work.
