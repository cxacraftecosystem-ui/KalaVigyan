# 0281. A gate trial runs trial facts through the proposal gates read-only, its judges answered from a file

`python -m app.scripts.gate_trial` puts trial facts, such as known corruptions of held facts, through
the proposal path's own reader and five gates, each fact in a read-only transaction that is rolled
back, with the facts it names left out of the held facts. Nothing is written to the store. Its judges
are the production ladder, or answers replayed from a file that `tools/gate_trial_judges.py` fills by
asking Claude Code (Opus 5.5, the default), Gemini or OpenAI.

Date: 2026-12-12. Status: accepted (the owner asked for the adversarial gate test to be built in
full, with Opus 5.5 through Claude Code as its only judge and Gemini and ChatGPT supported for later,
2026-12-12). It builds on [decision 0101](0101-knowledge-architecture-for-every-craft.md) (the gates
every fact passes), [decision 0278](0278-a-fact-s-quotes-must-state-what-it-says-checked-by-a-support-gate-held-or-refused-by-origin.md)
(the SUPPORT gate) and [decision 0280](0280-every-package-moves-to-its-latest-release-the-reader-measured-on-cited-sources-first.md)
(the reader measured on the same principle).

| For | Read |
|---|---|
| The gates and their order | [decision 0101](0101-knowledge-architecture-for-every-craft.md), [decision 0278](0278-a-fact-s-quotes-must-state-what-it-says-checked-by-a-support-gate-held-or-refused-by-origin.md) |
| How to run a trial | `docs/RUNBOOK.md`, Gate trial |
| Every decision, by group | [README.md](README.md) |

## Context

- **Nothing yet shows that the gates stop bad input made to fool them.** Every proposal so far came
  from the builders' own accounts. A trial needs facts known to be wrong in known ways, put through
  the gates exactly as a proposal is.
- **The store must not change, and a corruption must not meet its own original.** A corrupted fact
  next to the fact it was made from is refused as a duplicate of it, which tests the wrong gate.
- **One judge for the trial, chosen by the owner:** Opus 5.5 through Claude Code, not the API ladder
  (Haiku first, Opus on a hold). Gemini and ChatGPT may judge a later trial.

## Decision

1. **The proposal path's own gates** (`services/gate_trial`). A trial fact is `{ref, kind, proposal,
   without}`, its `proposal` the `FactProposal` the door validates. It is read by `read_sources` and
   gated by `fact_proposals.gated_proposal` (now public with `proposal_candidate`): QUOTES, SOURCE,
   SUPPORT on HOLD, DUPLICATE and NOVELTY, as the queue gates a proposal.
2. **Its originals left out.** `WithoutFacts` wraps the held facts and drops the facts in `without`
   from the twins and the nearest neighbours, asking for as many more as it drops.
3. **Read-only.** Each fact runs in its own transaction, set `READ ONLY` before its first read and
   rolled back after (`read_only_scope`, a savepoint inside a transaction already open); a write
   fails. The fetcher records nothing (`candidate_sources.unrecorded_fetcher`), and each page is kept
   in a folder as first read, so every round reads the same text. Only the router's own spend ledger
   is written, when the embedder or the production judges run.
4. **Judges from a file.** With `--replies` and `--pending`, every judge request is answered from a
   JSON Lines file keyed by the SHA-256 of its system prompt, user prompt and schema; a request it
   lacks is written to `--pending` and its fact is reported unrun until the next round. One model
   judges and nothing escalates. `tools/gate_trial_judges.py` answers the pending requests: Claude
   Code runs `claude -p` with only the gate's own system prompt, no tools and the request's JSON
   schema (`--json-schema`); Gemini and OpenAI are asked through their APIs with their keys. Each
   answer is kept with the model that gave it. Without `--replies` the production ladder judges.
5. **Not exercised:** the door's allowance and idempotency, placement and trust tiers, writing,
   embedding the written fact and the page refresh.

Rejected: a copy of the database (it would run the worker's side effects, among them page refreshes
that reach the live site, and the gates read the store through one interface that can leave facts
out); asking Claude Code from the box (its sign-in stays on the owner's machine); a judge that
answers in the same process for Claude Code (each request is a separate `claude -p` call either way,
and a file makes every verdict reproducible).

## Consequences

- A replayed trial takes up to four runs: the first finds SUPPORT's requests, the next DUPLICATE's,
  the next NOVELTY's, and the last decides. A fact the gates refuse early asks fewer.
- The trial's verdicts are the gates' code decisions on the judge's answers, so a reply file and the
  kept pages reproduce a run.
- A trial judged by one model is not the production ladder; a trial reports which it used.

## How this is kept true

`backend/tests/knowledge_writes/test_gate_trial.py` and `test_gate_trial_adapters.py` (leaving facts
out, the outcome, the replayed judge, the kept pages, the script's files) and
`backend/tests/db/test_gate_trial_db.py` (a trial fact meets the store without what it leaves out,
writes nothing, and a write in a trial session fails) run in Backend checks;
`tools/tests/test_gate_trial_judges.py` (the Claude Code call, the Gemini and OpenAI requests, the
replies file) with the tools.
