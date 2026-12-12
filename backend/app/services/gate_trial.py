from __future__ import annotations

import uuid
from collections.abc import AsyncIterator, Callable, Iterable, Sequence
from contextlib import AbstractAsyncContextManager, asynccontextmanager
from dataclasses import dataclass
from typing import Any

from pydantic import Field
from sqlalchemy import text
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.errors import AppError
from app.research.base import ContractModel
from app.research.candidate_gates import GateOutcome, HeldFact
from app.research.knowledge_writes import FactProposal
from app.research.support_modes import HOLD

from .candidate_gates import GateRun, HeldFacts
from .candidate_sources import read_sources
from .candidate_store import SqlHeldFacts, proposal_subject
from .fact_proposals import ProposalAdapters, gated_proposal, proposal_candidate

__all__ = [
    "READ_ONLY",
    "TrialFact",
    "TrialOutcome",
    "TrialSessions",
    "WithoutFacts",
    "gate_trial",
    "read_only_scope",
    "trial_outcome",
]

READ_ONLY = "SET TRANSACTION READ ONLY"
TRIAL_REF_CHARS = 80
TRIAL_KIND_CHARS = 40

TrialSessions = Callable[[], AbstractAsyncContextManager[AsyncSession]]


class TrialFact(ContractModel):
    ref: str = Field(min_length=1, max_length=TRIAL_REF_CHARS)
    kind: str = Field(min_length=1, max_length=TRIAL_KIND_CHARS)
    proposal: FactProposal
    without: list[uuid.UUID] = Field(default_factory=list)


class WithoutFacts:
    def __init__(self, held: HeldFacts, without: Iterable[uuid.UUID]) -> None:
        self._held = held
        self._without = frozenset(without)

    async def nearest(self, field: str | None, vector: Sequence[float], limit: int) -> list[HeldFact]:
        found = await self._held.nearest(field, vector, limit + len(self._without))
        return [fact for fact in found if fact.id not in self._without][:limit]

    async def twins(self, field: str | None, statement: str) -> list[HeldFact]:
        return [fact for fact in await self._held.twins(field, statement) if fact.id not in self._without]


@dataclass(frozen=True)
class TrialOutcome:
    ref: str
    kind: str
    outcomes: tuple[GateOutcome, ...] = ()
    refused_at: str | None = None
    held_at: str | None = None
    error: str | None = None

    @classmethod
    def of(cls, fact: TrialFact, run: GateRun) -> TrialOutcome:
        refused, held = run.refused_at, run.held_at
        return cls(
            fact.ref,
            fact.kind,
            run.outcomes,
            refused_at=None if refused is None else refused.gate,
            held_at=None if held is None else held.gate,
        )

    @classmethod
    def unrun(cls, fact: TrialFact, error: AppError) -> TrialOutcome:
        return cls(fact.ref, fact.kind, error=str(error) or type(error).__name__)

    def as_dict(self) -> dict[str, Any]:
        return {
            "ref": self.ref,
            "kind": self.kind,
            "refusedAt": self.refused_at,
            "heldAt": self.held_at,
            "error": self.error,
            "gates": [outcome.model_dump(mode="json") for outcome in self.outcomes],
        }


@asynccontextmanager
async def read_only_scope(sessions: TrialSessions) -> AsyncIterator[AsyncSession]:
    async with sessions() as session:
        transaction = await (session.begin_nested() if session.in_transaction() else session.begin())
        await session.execute(text(READ_ONLY))
        try:
            yield session
        finally:
            await transaction.rollback()


async def gate_trial(
    sessions: TrialSessions, facts: Sequence[TrialFact], adapters: ProposalAdapters
) -> list[TrialOutcome]:
    found: list[TrialOutcome] = []
    for fact in facts:
        async with read_only_scope(sessions) as session:
            try:
                found.append(await trial_outcome(session, fact, adapters))
            except AppError as error:
                found.append(TrialOutcome.unrun(fact, error))
    return found


async def trial_outcome(session: AsyncSession, fact: TrialFact, adapters: ProposalAdapters) -> TrialOutcome:
    subject = await proposal_subject(session, fact.proposal.subject)
    read = await read_sources(session, adapters.fetcher, fact.proposal, registries=adapters.registries)
    held = WithoutFacts(SqlHeldFacts(session, subject), fact.without)
    candidate = proposal_candidate(fact.proposal, subject)
    run = await gated_proposal(candidate, read, adapters, held, support_mode=HOLD)
    return TrialOutcome.of(fact, run)
