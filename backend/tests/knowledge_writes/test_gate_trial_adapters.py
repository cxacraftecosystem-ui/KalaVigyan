import json
from pathlib import Path

import pytest

from app.research.fetcher import FetchRefused, FetchRequest
from app.scripts.gate_trial import stored_replies, trial_facts, written_pending
from app.services.gate_trial_adapters import (
    CachedFetcher,
    JudgeDeferred,
    JudgeReply,
    ReplayJudge,
    request_key,
)

from .fakes import PAGE_URL, QUOTE, STATEMENT, FakeFetcher, page

SYSTEM = "You compare facts."
USER = "Is fact 1 the same as fact 2?"
SCHEMA = {"type": "object", "properties": {"same": {"type": "boolean"}}, "required": ["same"]}
OPUS = "claude-opus-5-5 via Claude Code"


def test_a_request_is_keyed_by_its_words_and_schema_whatever_the_order_of_the_schema_s_keys() -> None:
    reordered = {"required": ["same"], "properties": {"same": {"type": "boolean"}}, "type": "object"}
    assert request_key(SYSTEM, USER, SCHEMA) == request_key(SYSTEM, USER, reordered)
    assert request_key(SYSTEM, USER, SCHEMA) != request_key(SYSTEM, USER + " ", SCHEMA)
    assert len(request_key(SYSTEM, USER, SCHEMA)) == 64


async def test_a_replayed_judge_answers_what_it_holds_and_keeps_what_it_lacks_for_the_next_run() -> None:
    key = request_key(SYSTEM, USER, SCHEMA)
    judge = ReplayJudge({key: JudgeReply(text='{"same": true}', model=OPUS)})
    reply = await judge(system=SYSTEM, user=USER, schema=SCHEMA)
    assert (reply.text, reply.model, reply.degraded) == ('{"same": true}', OPUS, False)
    with pytest.raises(JudgeDeferred) as deferred:
        await judge(system=SYSTEM, user="Is fact 1 the same as fact 3?", schema=SCHEMA)
    other = request_key(SYSTEM, "Is fact 1 the same as fact 3?", SCHEMA)
    assert deferred.value.key == other
    assert judge.pending == {
        other: {"key": other, "system": SYSTEM, "user": "Is fact 1 the same as fact 3?", "schema": SCHEMA}
    }


async def test_a_page_is_read_once_and_every_later_run_reads_the_same_text(tmp_path: Path) -> None:
    inner = FakeFetcher({PAGE_URL: page()})
    cached = CachedFetcher(inner, tmp_path)
    first = await cached.fetch(FetchRequest(url=PAGE_URL))
    again = await CachedFetcher(FakeFetcher({}), tmp_path).fetch(FetchRequest(url=PAGE_URL))
    assert inner.asked == [PAGE_URL]
    assert again == first


async def test_a_refused_page_stays_refused_for_every_later_run(tmp_path: Path) -> None:
    inner = FakeFetcher({PAGE_URL: FetchRefused(PAGE_URL, "ROBOTS_DISALLOWED", "disallowed")})
    with pytest.raises(FetchRefused):
        await CachedFetcher(inner, tmp_path).fetch(FetchRequest(url=PAGE_URL))
    with pytest.raises(FetchRefused) as again:
        await CachedFetcher(FakeFetcher({}), tmp_path).fetch(FetchRequest(url=PAGE_URL))
    assert (again.value.reason, again.value.detail) == ("ROBOTS_DISALLOWED", "disallowed")


def test_the_script_reads_its_facts_and_replies_and_writes_what_is_still_unanswered(tmp_path: Path) -> None:
    facts, replies, pending = tmp_path / "facts.jsonl", tmp_path / "replies.jsonl", tmp_path / "pending.jsonl"
    proposal = {
        "subject": {"kind": "craft", "slug": "Kutch-Ajrakh"},
        "field": "PROCESS",
        "statement": STATEMENT,
        "sources": [{"url": PAGE_URL, "title": "Indigo in Ajrakh", "quotes": [{"text": QUOTE}]}],
    }
    facts.write_text(
        json.dumps({"ref": "c1", "kind": "control", "proposal": proposal}) + "\n\n", encoding="utf-8"
    )
    replies.write_text(json.dumps({"key": "k1", "text": "{}", "model": OPUS}) + "\n", encoding="utf-8")
    assert [fact.ref for fact in trial_facts(facts)] == ["c1"]
    assert stored_replies(replies) == {"k1": JudgeReply(text="{}", model=OPUS)}
    assert stored_replies(tmp_path / "none.jsonl") == {}
    judge = ReplayJudge({})
    judge.pending["k2"] = {"key": "k2", "system": SYSTEM, "user": USER, "schema": SCHEMA}
    assert written_pending(pending, judge) == 1
    assert json.loads(pending.read_text(encoding="utf-8")) == judge.pending["k2"]
