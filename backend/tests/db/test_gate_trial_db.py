from collections.abc import AsyncIterator

import pytest
from sqlalchemy import func, select, text
from sqlalchemy.exc import DBAPIError
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import CandidateCheck, Claim, ClaimSource, Source
from app.research.candidate_gates import DUPLICATE_GATE
from app.services.fact_proposals import propose_fact
from app.services.gate_trial import TrialFact, gate_trial, read_only_scope

from .contribution_seed import NOW, adapters, fact, person, same_session, seeded_session

pytestmark = pytest.mark.db

VERBATIM = "The cloth is dipped in the vat four times."
TABLES = (Claim, ClaimSource, CandidateCheck, Source)


@pytest.fixture
async def session() -> AsyncIterator[AsyncSession]:
    async for opened in seeded_session():
        yield opened


async def counts(session: AsyncSession) -> list[int]:
    return [int(await session.scalar(select(func.count()).select_from(table)) or 0) for table in TABLES]


async def test_a_trial_fact_meets_the_store_without_the_facts_it_leaves_out_and_writes_nothing(
    session: AsyncSession,
) -> None:
    professor = await person(session, "PROFESSOR")
    held = await propose_fact(
        session, fact(VERBATIM), professor, "CONTRIBUTION", adapters=adapters(), now=NOW
    )
    before = await counts(session)
    trial = [
        TrialFact(ref="kept", kind="control", proposal=fact(VERBATIM)),
        TrialFact(ref="left", kind="control", proposal=fact(VERBATIM), without=[held.claim_id]),
    ]
    found = await gate_trial(lambda: same_session(session), trial, adapters())
    kept, left = (outcome.as_dict() for outcome in found)
    assert kept["refusedAt"] == DUPLICATE_GATE
    assert kept["gates"][-1]["related"] == [str(held.claim_id)]
    assert left["refusedAt"] is None
    assert left["heldAt"] is None
    assert [gate["gate"] for gate in left["gates"]] == ["QUOTES", "SOURCE", "SUPPORT", "DUPLICATE", "NOVELTY"]
    assert await counts(session) == before


async def test_a_trial_session_refuses_any_write_and_the_session_carries_on(session: AsyncSession) -> None:
    before = await counts(session)
    with pytest.raises(DBAPIError, match="read-only transaction"):
        async with read_only_scope(lambda: same_session(session)) as trial:
            await trial.execute(text('UPDATE "Craft" SET "name" = "name"'))
    assert await counts(session) == before
