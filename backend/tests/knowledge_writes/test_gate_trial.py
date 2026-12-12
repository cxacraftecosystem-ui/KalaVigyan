import json

from app.research.candidate_gates import (
    DUPLICATE_GATE,
    QUOTES_GATE,
    SUPPORT_GATE,
    Candidate,
    gate_outcome,
)
from app.services.candidate_gates import GateRun
from app.services.gate_trial import TrialFact, TrialOutcome, WithoutFacts

from .fakes import PAGE_URL, QUOTE, STATEMENT, FakeHeldFacts, held

KEPT = held("kept", "Ajrakh cloth is printed twice before the indigo vat.", 0.91)
LEFT = held("left", STATEMENT, 0.99)
OTHER = held("other", "Ajrakh cloth is washed in the river after each dye.", 0.85)
LINE = {
    "ref": "altered-figure-1",
    "kind": "altered-figure",
    "proposal": {
        "subject": {"kind": "craft", "slug": "Kutch-Ajrakh"},
        "field": "PROCESS",
        "statement": STATEMENT,
        "sources": [{"url": PAGE_URL, "title": "Indigo in Ajrakh", "quotes": [{"text": QUOTE}]}],
    },
    "without": [str(LEFT.id)],
}


async def test_a_fact_left_out_is_never_a_neighbour_or_a_twin_and_the_rest_keep_their_order() -> None:
    store = FakeHeldFacts(nearest=[LEFT, KEPT, OTHER], twins=[LEFT])
    without = WithoutFacts(store, [LEFT.id])
    assert await without.nearest("PROCESS", [1.0], 2) == [KEPT, OTHER]
    assert await without.twins("PROCESS", STATEMENT) == []
    assert store.asked[0] == ("nearest", ("PROCESS", 3))


async def test_leaving_nothing_out_asks_the_store_as_the_gates_do() -> None:
    store = FakeHeldFacts(nearest=[LEFT, KEPT], twins=[LEFT])
    without = WithoutFacts(store, [])
    assert await without.nearest(None, [1.0], 1) == [LEFT]
    assert await without.twins(None, STATEMENT) == [LEFT]


def test_a_trial_fact_is_read_from_one_json_line_with_the_facts_it_leaves_out() -> None:
    fact = TrialFact.model_validate_json(json.dumps(LINE))
    assert (fact.ref, fact.kind, fact.proposal.subject.slug) == (
        "altered-figure-1",
        "altered-figure",
        "Kutch-Ajrakh",
    )
    assert fact.without == [LEFT.id]


def test_an_outcome_names_the_gate_that_refused_and_the_one_that_held() -> None:
    fact = TrialFact.model_validate_json(json.dumps(LINE))
    outcomes = (
        gate_outcome(QUOTES_GATE, passed=True, reasons=["every quote was found"]),
        gate_outcome(SUPPORT_GATE, passed=False, reasons=["1 of its 2 claims are not stated"]),
        gate_outcome(DUPLICATE_GATE, passed=False, reasons=["the same statement is held"], related=[KEPT.id]),
    )
    candidate = Candidate(ref="proposal", statement=STATEMENT, field="PROCESS")
    found = TrialOutcome.of(fact, GateRun(candidate, outcomes, holding=frozenset({SUPPORT_GATE})))
    shown = found.as_dict()
    assert (shown["refusedAt"], shown["heldAt"], shown["error"]) == (DUPLICATE_GATE, SUPPORT_GATE, None)
    assert [gate["gate"] for gate in shown["gates"]] == [QUOTES_GATE, SUPPORT_GATE, DUPLICATE_GATE]
    assert shown["gates"][2]["related"] == [str(KEPT.id)]


def test_a_fact_that_could_not_be_run_says_why_and_names_no_gate() -> None:
    fact = TrialFact.model_validate_json(json.dumps(LINE))
    shown = TrialOutcome(fact.ref, fact.kind, error="No craft has the slug 'Nowhere'").as_dict()
    assert (shown["refusedAt"], shown["heldAt"], shown["gates"]) == (None, None, [])
    assert shown["error"] == "No craft has the slug 'Nowhere'"
