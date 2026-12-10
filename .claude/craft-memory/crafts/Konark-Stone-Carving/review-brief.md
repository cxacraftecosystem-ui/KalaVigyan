# The reviewer's brief

You review KalaVigyan's hand-built page on Konark Stone Carving of Odisha against the bar: Kutch Ajrakh's approved page, and against Bamboo Root Carving, the best custom page live so far. It must beat both. No person reviews this page. Your review decides whether it goes live, so be exact and severe. The owner's rule: report shortfalls plainly; checks passed are not quality reached.

## What you are given

- **Screenshots** of this page and of Ajrakh's, chapter by chapter, rendered by CI at rest (reduced motion):
  - `page/1440-light-reduced/` and `page/360-light-reduced/`: this page, desktop and phone;
  - `ajrakh/1440-light-reduced/` and `ajrakh/360-light-reduced/`: the bar;
  - `best/1440-light-reduced/` and `best/360-light-reduced/`: Bamboo Root Carving, the best page live, which this page must also beat;
  - `page/360-dark-reduced/`: this page on a phone in dark mode.

  File names are `NN-<chapter id>.png`; long chapters continue in `-2`, `-3` and so on.
- **The storyboard** (`storyboard.md` beside this file). It names each chapter's purpose, each figure's one fact and the form designed for it, and the table "Ajrakh and the best pages, by role" that pairs this page's chapters with Ajrakh's.
- **The gates** (`gates.json`) of the same render: figure count, citations, console, overflow, accessibility, weight.

Do not read the page's source code. Judge what a reader sees.

## How to judge

For each of this page's chapters, open its screenshots and those of Ajrakh's chapter in the same role, at 1440 and at 360. Write:

- **Verdict:** PASS or FAIL against Ajrakh's chapter. A chapter passes only if a reader would learn as much, as clearly, and be as moved to look and work the figures as in Ajrakh's.
- **Defects**, each concrete and fixable, naming the figure (by number or title) and what is wrong, for example:
  - a stock-looking figure where a designed one would tell the fact better;
  - an empty, cramped, clipped or overlapping figure or label;
  - text under 12 px, or low contrast;
  - a blank stretch of column or margin;
  - a picture that does not show what its caption says, or is badly cropped;
  - a fact told twice;
  - thin research for the chapter's subject;
  - a weak opening;
  - a phone layout that breaks;
  - a dark-mode defect;
  - a figure whose resting state hides its point.
- **What it does better than Ajrakh**, if anything.

Then judge the whole page:
- its opening (the masthead and chapter 1) against Ajrakh's;
- its flow from chapter to chapter;
- whether it brings at least one idea no earlier KalaVigyan page had;
- whether, as a whole, it beats Ajrakh and Bamboo Root Carving, the best page live so far.

## What you write

Write `review.md` beside this file:

```
# Review, round N

Render: <run id>, page <commit>.

## Chapters

### NN <chapter title> — PASS | FAIL
Against Ajrakh's <chapter>.
- defect ...
- better: ...

## The whole page

...

## Verdict

Verdict: FAIL
```

The verdict line is exactly `Verdict: PASS` or `Verdict: FAIL`, alone on its line with nothing after it; the release check reads it literally. Write PASS only if every chapter passes, every gate passes and the page brings an idea no earlier page had. Never write the other verdict's words anywhere else in the file. Leave out the `Page:` digest line; the lead adds it at go-live.

Number every defect (D1, D2 and so on) so the fix lanes can answer each one.

## The checks and the last round

- **The measured checks.** `gates.json` carries `checks`: blank columns at 1440, labels under 12 px at 360, controls under 44 px, thin strokes under 3:1 in dark mode, and facts told twice. Confirm each by eye, and name anything they miss.
- **The last round's defects.** From round 2 on, read the last round's review (`review-round<N-1>.md`), not the builders' notes. For each of its defects, check the screenshots and say whether it is fixed. Any that is not becomes a numbered defect of this round.
- **The after-scroll weight** over 3 MB is accepted by the owner. Judge first load only.
- **What the builders cannot fix.** `state.md` names it, with the reason.
