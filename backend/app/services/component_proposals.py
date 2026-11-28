from __future__ import annotations

import re
import uuid
from collections.abc import Mapping, Sequence
from dataclasses import dataclass
from datetime import datetime
from typing import Any

from sqlalchemy import ColumnElement, or_, select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.errors import InvalidInput
from app.core.roles import PROFESSOR, has_rank
from app.models import ComponentProposal, Compound, Concept, Craft, KnowledgePiece, User
from app.models.knowledge_pieces import PLACE_KEY_PATTERN
from app.models.open_work import LIVE_PROPOSALS
from app.research.component_proposals import (
    SUBJECT_LINK,
    WAYS_ON,
    ComponentMatch,
    ComponentProposalDraft,
    ComponentProposalResult,
    close_matches,
    proposal_crafts,
    task_problem,
)
from app.research.component_showing import delivered_showing
from app.research.crafts import QUESTION_MAX_CHARS
from app.research.knowledge_api import ComponentSummary
from app.research.open_work_texts import counted

from .clip_stills import delivered_stills
from .component_library import library_components, library_showings, showing_components
from .component_lifecycle import live_piece
from .component_proposals_register import register_component, registers
from .component_proposals_spec import NO_KNOWN, CheckedDelivery, checked_delivery
from .component_versions import proposal_owner, version_target
from .component_withdrawals import retirement_waits
from .knowledge_api import known_craft
from .object_store import media_bucket
from .open_work_components import registered_pieces
from .review_queue_errors import DecisionConflict
from .task_reservations import complete_task

__all__ = ["CheckedProposal", "checked_proposal", "propose_component", "registers_at_once", "stored_proposal"]

APPROVED = "APPROVED"
PENDING = "PENDING"
VERSION_WAITS = (PENDING,)
OPEN_CONCEPT = "OPEN"
PLACE_KEY = re.compile(PLACE_KEY_PATTERN)
WAITING = "A proposal for {label} already waits for review or building."
LABEL_KEPT = (
    "{label} is kept in the record by a component withdrawn, hidden or replaced; give the new one a label of "
    "its own."
)
NOT_IN_LIBRARY = "{labels} {verb} not in the component library; list_components gives the labels."
REFUSED = "{count} in the library already {verb} this; nothing was stored. Take one of the two ways on."
STORED = {
    PENDING: "Stored for review: an Admin approves or rejects it. Who proposed it is kept privately, never shown.",
    APPROVED: "Approved at once as a reviewer's own proposal; it waits to be built and registered.",
}
REGISTERED = {
    PENDING: (
        "Stored for review with its spec: an Admin's approval registers it in the library, and every page it "
        "applies to draws it. Who proposed it is kept privately, never shown."
    ),
    APPROVED: (
        "Registered at once in the library, because your account reviews components: every page it applies to "
        "draws it from its spec."
    ),
}
LINKED = {
    PENDING: (
        "Stored for review: an Admin's approval keys the registered component to its new subjects. Who proposed "
        "it is kept privately, never shown."
    ),
    APPROVED: "Linked at once to its new subjects, because your account reviews components.",
}


@dataclass(frozen=True)
class CheckedProposal:
    draft: ComponentProposalDraft
    owner: Craft | None
    waits: bool
    delivery: CheckedDelivery | None
    refused: ComponentProposalResult | None = None
    version_of: uuid.UUID | None = None


async def propose_component(
    session: AsyncSession,
    user: User,
    draft: ComponentProposalDraft,
    *,
    now: datetime,
    known: Mapping[uuid.UUID, Sequence[str]] = NO_KNOWN,
) -> ComponentProposalResult:
    checked = await checked_proposal(session, user, draft, known=known)
    if checked.refused is not None:
        return checked.refused
    return await stored_proposal(session, user, checked, now=now)


async def checked_proposal(
    session: AsyncSession,
    user: User,
    draft: ComponentProposalDraft,
    *,
    known: Mapping[uuid.UUID, Sequence[str]] = NO_KNOWN,
    page: str | None = None,
) -> CheckedProposal:
    problem = task_problem(draft)
    if problem is not None:
        raise InvalidInput(problem)
    version = await version_target(session, user, draft)
    await _check_labels(session, draft, waiting=LIVE_PROPOSALS if version is None else VERSION_WAITS)
    replaced = None if draft.replaces is None else await live_piece(session, draft.replaces)
    waits = False if replaced is None else await retirement_waits(session, user, replaced)
    owner = await proposal_owner(session, draft, version=version, replaced=replaced, page=page)
    await _check_subjects(session, draft)
    candidates = [c for c in await _candidates(session, draft) if version is None or c.label != draft.label]
    showings = await library_showings(session, {candidate.label for candidate in candidates})
    matches = close_matches(draft, candidates, showings)
    if matches:
        return CheckedProposal(draft, owner, waits, None, _refused(draft, matches))
    delivery = await checked_delivery(session, draft, known=known) if draft.delivered else None
    version_of = None if version is None else version.id
    return CheckedProposal(draft, owner, waits, delivery, version_of=version_of)


def registers_at_once(user: User, checked: CheckedProposal) -> bool:
    return has_rank(user, PROFESSOR) and not checked.waits and checked.delivery is not None


async def stored_proposal(
    session: AsyncSession,
    user: User,
    checked: CheckedProposal,
    *,
    now: datetime,
    own_page: uuid.UUID | None = None,
) -> ComponentProposalResult:
    draft, delivery = checked.draft, checked.delivery
    approved = has_rank(user, PROFESSOR) and not checked.waits
    row = _proposal(checked, user, now=now, approved=approved)
    await _stored(session, row)
    if delivery is not None and delivery.clips:
        await delivered_stills(media_bucket(), delivery.clips)
    if draft.task_key is not None:
        await complete_task(session, user.id, draft.task_key, now=now)
    if row.status == APPROVED and registers(row):
        await _registered_at_once(session, row, own_page)
    return ComponentProposalResult(
        outcome="STORED", proposal_id=row.id, status=row.status, label=draft.label, message=_message(row)
    )


def _message(row: ComponentProposal) -> str:
    if row.extension == SUBJECT_LINK:
        return LINKED[row.status]
    return (REGISTERED if row.spec is not None else STORED)[row.status]


def _refused(draft: ComponentProposalDraft, matches: list[ComponentMatch]) -> ComponentProposalResult:
    verb = "shows" if len(matches) == 1 else "show"
    return ComponentProposalResult(
        outcome="REFUSED",
        label=draft.label,
        message=REFUSED.format(count=counted(len(matches), "component"), verb=verb),
        matches=matches,
        ways_on=list(WAYS_ON),
    )


async def _stored(session: AsyncSession, row: ComponentProposal) -> None:
    try:
        async with session.begin_nested():
            session.add(row)
    except IntegrityError as taken:
        raise InvalidInput(WAITING.format(label=row.label)) from taken


async def _registered_at_once(
    session: AsyncSession, row: ComponentProposal, own_page: uuid.UUID | None
) -> None:
    try:
        await register_component(session, row, own_page=own_page)
    except DecisionConflict as conflict:
        raise InvalidInput(str(conflict)) from None


async def _check_labels(
    session: AsyncSession, draft: ComponentProposalDraft, *, waiting: Sequence[str]
) -> None:
    named = [*draft.considered_labels, *([draft.extends] if draft.extends else [])]
    known = set(
        await session.scalars(
            select(KnowledgePiece.label).where(KnowledgePiece.label.in_(named), *registered_pieces())
        )
    )
    missing = [label for label in named if label not in known]
    if missing:
        verb = "is" if len(missing) == 1 else "are"
        raise InvalidInput(NOT_IN_LIBRARY.format(labels=", ".join(missing), verb=verb))
    if draft.extension == SUBJECT_LINK:
        return
    retired = await session.scalar(
        select(KnowledgePiece.id).where(
            KnowledgePiece.label == draft.label,
            or_(KnowledgePiece.hiddenAt.is_not(None), KnowledgePiece.supersededById.is_not(None)),
        )
    )
    if retired is not None:
        raise InvalidInput(LABEL_KEPT.format(label=draft.label))
    found = await session.scalar(
        select(ComponentProposal.id).where(
            ComponentProposal.label == draft.label,
            ComponentProposal.status.in_(list(waiting)),
            ComponentProposal.extension.is_distinct_from(SUBJECT_LINK),
        )
    )
    if found is not None:
        raise InvalidInput(WAITING.format(label=draft.label))


async def _check_subjects(session: AsyncSession, draft: ComponentProposalDraft) -> None:
    for subject in draft.subjects:
        if subject.kind == "CRAFT":
            await known_craft(session, subject.key)
        elif subject.kind == "PLACE" and not PLACE_KEY.match(subject.key):
            raise InvalidInput(f"{subject.key} is not a place key such as lgd:<district code>.")
    await _check_ids(session, draft, "CONCEPT", Concept.id, Concept.sensitivity == OPEN_CONCEPT)
    await _check_ids(session, draft, "COMPOUND", Compound.id)


async def _check_ids(
    session: AsyncSession, draft: ComponentProposalDraft, kind: str, column: Any, *rules: ColumnElement[bool]
) -> None:
    keys = [subject.key for subject in draft.subjects if subject.kind == kind]
    wanted = {key: _uuid(key, kind) for key in keys}
    if not wanted:
        return
    found = set(await session.scalars(select(column).where(column.in_(list(wanted.values())), *rules)))
    missing = [key for key, value in wanted.items() if value not in found]
    if missing:
        raise InvalidInput(f"No {kind.lower()} has the id {', '.join(missing)}.")


def _uuid(key: str, kind: str) -> uuid.UUID:
    try:
        return uuid.UUID(key)
    except ValueError as wrong:
        raise InvalidInput(f"A {kind.lower()} subject is named by its id; {key} is not one.") from wrong


async def _candidates(session: AsyncSession, draft: ComponentProposalDraft) -> list[ComponentSummary]:
    words = f"{draft.title} {draft.description}"[:QUESTION_MAX_CHARS]
    found = [
        *await _same_label(session, draft.label),
        *(await library_components(session, query=words)).components,
    ]
    for slug in proposal_crafts(draft):
        found += (await library_components(session, slug=slug, kind=draft.kind)).components
    if draft.spec is not None:
        shown = delivered_showing(draft.kind, draft.spec, draft.units)
        found += await showing_components(session, draft.kind, shown)
    return found


async def _same_label(session: AsyncSession, label: str) -> Sequence[ComponentSummary]:
    row = (
        await session.execute(
            select(KnowledgePiece, Craft.slug)
            .outerjoin(Craft, Craft.id == KnowledgePiece.craftId)
            .where(KnowledgePiece.label == label, *registered_pieces())
        )
    ).first()
    if row is None:
        return []
    piece, owner = row
    return [
        ComponentSummary(
            label=piece.label,
            title=piece.title,
            description=piece.description,
            kind=piece.kind,
            field=piece.facet,
            fields=piece.fields,
            craft_slug=owner,
            subjects=[],
        )
    ]


def _proposal(checked: CheckedProposal, user: User, *, now: datetime, approved: bool) -> ComponentProposal:
    draft, delivery = checked.draft, checked.delivery
    return ComponentProposal(
        spec=None if delivery is None else delivery.spec,
        units=None if delivery is None else delivery.units,
        claimIds=[] if delivery is None else list(delivery.claim_ids),
        proposerId=user.id,
        label=draft.label,
        title=draft.title,
        description=draft.description,
        kind=draft.kind,
        field=draft.field,
        fields=list(draft.fields),
        craftId=None if checked.owner is None else checked.owner.id,
        subjects=[subject.model_dump(mode="json") for subject in draft.subjects],
        consideredLabels=list(draft.considered_labels),
        extendsLabel=draft.extends,
        extension=draft.extension,
        replacesLabel=draft.replaces,
        versionOf=checked.version_of,
        taskKey=draft.task_key,
        status=APPROVED if approved else PENDING,
        reviewedById=user.id if approved else None,
        reviewedAt=now if approved else None,
    )
