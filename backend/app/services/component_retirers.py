from __future__ import annotations

import uuid

from sqlalchemy import ColumnElement, and_, or_, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.roles import Capability, can
from app.models import ComponentProposal, CraftSteward, KnowledgePiece, User
from app.research.component_proposals import SUBJECT_LINK

__all__ = ["may_retire", "own_proposals", "proposal_of", "stewards_piece"]

APPROVED = "APPROVED"


def proposal_of(piece: KnowledgePiece) -> uuid.UUID | None:
    payload = piece.payload if isinstance(piece.payload, dict) else {}
    try:
        return uuid.UUID(str(payload["proposalId"]))
    except KeyError, ValueError:
        return None


async def may_retire(session: AsyncSession, user: User, piece: KnowledgePiece) -> bool:
    if can(user, Capability.REVIEW_CONTRIBUTIONS):
        return True
    proposal_id = proposal_of(piece)
    if proposal_id is None:
        return False
    proposed = await session.scalar(
        select(ComponentProposal.id)
        .where(
            ComponentProposal.proposerId == user.id,
            or_(
                ComponentProposal.id == proposal_id,
                and_(*own_proposals(piece), ComponentProposal.versionOf.is_(None)),
            ),
        )
        .limit(1)
    )
    return proposed is not None


def own_proposals(piece: KnowledgePiece) -> list[ColumnElement[bool]]:
    return [
        ComponentProposal.label == piece.label,
        ComponentProposal.status == APPROVED,
        ComponentProposal.extension.is_distinct_from(SUBJECT_LINK),
    ]


async def stewards_piece(session: AsyncSession, user: User, piece: KnowledgePiece) -> bool:
    if piece.craftId is None:
        return False
    steward = await session.scalar(
        select(CraftSteward.id).where(
            CraftSteward.userId == user.id,
            CraftSteward.craftId == piece.craftId,
            CraftSteward.droppedAt.is_(None),
        )
    )
    return steward is not None
