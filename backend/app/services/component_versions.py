from __future__ import annotations

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.errors import InvalidInput, Refused
from app.models import Craft, KnowledgePiece, User
from app.models.knowledge_pieces import SHARED_LABEL_PREFIX
from app.research.component_proposals import ComponentProposalDraft
from app.research.component_specs_general_delivery import DELIVERED_KEY

from .component_library_applies import registered_pieces
from .component_lifecycle import NOT_RETIRING
from .component_retirers import may_retire
from .knowledge_api import known_craft

__all__ = ["NOT_YOURS", "proposal_owner", "version_target"]

NOT_YOURS = (
    "{label} is registered by another account: only its proposer or an Admin delivers a new version under "
    "its label. Give yours a label of its own."
)
OTHER_KIND = (
    "{label} is a {kind}, and a new version keeps its kind: propose the {asked} under a label of its own, "
    "with replaces {label}."
)
NOT_DELIVERED = (
    "{label} is drawn from its page's own records, so a new version cannot be delivered under its label: "
    "propose one under a label of its own, with replaces {label}."
)
REPLACES_TOO = (
    "A new version of {label} replaces nothing else: propose the replacement of {other} on its own."
)


async def version_target(
    session: AsyncSession, user: User, draft: ComponentProposalDraft
) -> KnowledgePiece | None:
    if draft.extension is not None or not draft.delivered:
        return None
    piece = await session.scalar(
        select(KnowledgePiece).where(KnowledgePiece.label == draft.label, *registered_pieces())
    )
    if piece is None:
        return None
    if not await may_retire(session, user, piece):
        raise Refused(NOT_RETIRING, NOT_YOURS.format(label=draft.label))
    if piece.kind != draft.kind:
        raise InvalidInput(OTHER_KIND.format(label=draft.label, kind=piece.kind, asked=draft.kind))
    if not isinstance((piece.payload or {}).get(DELIVERED_KEY), dict):
        raise InvalidInput(NOT_DELIVERED.format(label=draft.label))
    if draft.replaces is not None:
        raise InvalidInput(REPLACES_TOO.format(label=draft.label, other=draft.replaces))
    return piece


async def proposal_owner(
    session: AsyncSession,
    draft: ComponentProposalDraft,
    *,
    version: KnowledgePiece | None,
    replaced: KnowledgePiece | None,
    page: str | None,
) -> Craft | None:
    if version is not None:
        return await _craft(session, version)
    if draft.craft_slug is not None:
        return await known_craft(session, draft.craft_slug)
    if replaced is None or draft.label.startswith(SHARED_LABEL_PREFIX):
        return None
    if replaced.craftId is not None:
        return await _craft(session, replaced)
    return None if page is None else await known_craft(session, page)


async def _craft(session: AsyncSession, piece: KnowledgePiece) -> Craft | None:
    return None if piece.craftId is None else await session.get(Craft, piece.craftId)
