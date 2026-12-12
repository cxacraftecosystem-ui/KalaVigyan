# 0279. The SUPPORT gate refuses without a judge only what holds whatever a long quote says

SUPPORT's words-first step now refuses a fact without asking a judge only for a gap that holds
however long its quotes are: a changed unit, a number word no quote holds in any form ("one" aside)
and more negations than all its quotes hold together. A negation or hedge a quote holds and the
statement lacks, and the word "one", go to the judge. Each quote reaches the judge labelled with its
source's authors and publisher as well as its title, and the judge no longer counts as a claim a
statement's naming of that source as its sayer. Every thrifty judge asks for at most 16,000 output
tokens, so a run under a spend cap is no longer stopped by the estimate of a reply it would never
write.

Date: 2026-12-12. Status: accepted (the owner asked for the support gate to be built to be correct
at scale, 2026-12-12; this corrects what its first run on held facts showed). It amends
[decision 0278](0278-a-fact-s-quotes-must-state-what-it-says-checked-by-a-support-gate-held-or-refused-by-origin.md),
items 2 and 3 and its consequence on extra quotes. The contract is
`docs/contracts/knowledge-writes.md` (The gates, in order).

| For | Read |
|---|---|
| The gate this corrects | [decision 0278](0278-a-fact-s-quotes-must-state-what-it-says-checked-by-a-support-gate-held-or-refused-by-origin.md) |
| The answer-time checks the words-first step borrows | [decision 0277](0277-the-pipeline-s-retrieval-and-the-composer-s-checks-as-two-reading-tools-for-answers-composed-outside.md) |
| Every decision, by group | [README.md](README.md) |

## Context

- **The first dry run on shown facts held good facts.** `recheck_support --craft Kutch-Ajrakh`
  without `--write` on 2026-12-12 judged 24 of the craft's 161 facts before it stopped: 18 stated
  and 6 not. Of the 6, three named their own source as the sayer ("Karolia and Buch found",
  "Karolia and Buch record", "an ajrakh craftsman told Mongabay India"), which a quote cannot state
  because the judge saw only the source's title; one began "One account" and was refused without
  a judge because `stance_gaps` reads "one" as a figure; one was refused without a judge because its
  quote, a longer passage, held two negations about other things ("never left dry"); one ("twice")
  may be a true gap. The gate was set back to OFF for every origin the same night.
- **The answer-time checks were made for a sentence and its short span.** `stance_gaps` compares a
  composed sentence with the spans its citations quote. A fact's quotes are often whole passages,
  so a negation or hedge a quote holds may belong to another of its sentences.
- **A capped run stopped at its first escalation.** The thrifty judges asked for no output limit, so
  a request was estimated at the model's 128,000-token ceiling; at Claude Opus 5.5's output price
  that is about USD 2.56 a request, more than a USD 5 run had left once two ran together, and a
  refusal on the spend cap stops the whole re-check. The coverage job's judges, under its day
  budget, carried the same estimate.

## Decision

1. **Refuse without a judge only what is certain** (`fact_support.certain_gaps`). Of the gaps
   `stance_gaps` finds, a changed unit, a number word that no quote holds as a word, a value or a
   figure, other than "one", and a statement with more negations than its quotes hold together
   still refuse at once with the reason they give. A negation or hedge a quote holds and the
   statement lacks, and "one", go to the judge, which counts a claim said more weakly as not stated
   and a denied one as contradicted. The verbatim pass and the figure check on the judge's copied
   words are unchanged.
2. **Each quote is labelled with who it comes from.** `SupportQuote.by` carries up to three authors,
   "et al." beyond, and the publisher (`fact_support.quote_by`), from the stored source for the
   bulk re-check and a proposal that cites one, and from the evidence item for a research
   write-back. The judge's label reads "from <title>, by <authors>, <publisher>".
3. **A statement naming its own source as its sayer makes no claim of that.** The judge's prompt
   says so, naming the title, an author or the publisher its label shows; a person or body no label
   names, said to say or do something, is a claim like any other.
4. **Every thrifty judge asks for at most 16,000 output tokens** (`providers/judge_routes.JUDGE_OUTPUT_TOKENS`,
   passed through `providers/structured.router_structured_model`), room for a batch's verdicts with
   adaptive thinking; a budgeted run is estimated at that, not at the model's ceiling.

## Consequences

- An extra quote carrying an unrelated negation or hedge no longer holds a fact without a judge;
  the judge decides it. A fact that adds a denial, a figure or a unit its quotes lack is still
  refused in code.
- A fact attributing its words to a person its source quotes but does not name in its record is
  still not stated unless a quote names that person.
- The bulk re-check and the coverage job can run under a cap of a few dollars.
- The Kutch Ajrakh dry run after this release (164 facts, USD 0.43, 147 stated) still refused one fact in
  code as adding a negation: the counter shared with the answer checks and the duplicate gate
  (`research/gate_thrift.NEGATION`) read the abbreviation in "Geographical Indications Journal No. 188"
  as the word "no". "No." followed by a number is not a negation; "no 3-day wait" still is.
- The gate stays OFF for every origin until this release serves; then HOLD, and the bulk re-check
  with `--write`.
