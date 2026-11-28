from collections.abc import AsyncIterator
from typing import Any

import pytest
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.errors import InvalidInput, Refused
from app.models import AuditLog, ComponentProposal, KnowledgePiece
from app.research.own_proposals import ComponentProposalBody
from app.research.page_proposals import PageBundle
from app.services.component_proposals import propose_component
from app.services.monograph_generated import generated_document_of
from app.services.open_work_subjects import craft_subject
from app.services.page_proposals import propose_page
from app.services.review_queue_components import approve_component

from .component_lifecycle_seed import (
    ADMIN,
    NOW,
    OWN,
    OWN_PROPOSAL,
    PROPOSER,
    STEWARD,
    STRANGER,
    lifecycle_seed,
    person,
    replacement,
)
from .page_documents_seed import CRAFT, CRAFT_SLUG
from .test_page_bundles_db import tools
from .testimony_seed import rolled_back_session

pytestmark = pytest.mark.db

DATED = "Plain alum table, with the year of each print"
OLD_TITLE = "Plain alum table"
NOT_YOURS = f"{OWN} is registered by another account: only its proposer or an Admin delivers a new version"


@pytest.fixture
async def session() -> AsyncIterator[AsyncSession]:
    async for opened in rolled_back_session():
        await lifecycle_seed(opened)
        yield opened


def version(**changes: Any) -> dict[str, Any]:
    return replacement(label=OWN, title=DATED, replaces=None) | changes


async def own_piece(session: AsyncSession) -> KnowledgePiece:
    piece = await session.scalar(
        select(KnowledgePiece).where(KnowledgePiece.label == OWN).execution_options(populate_existing=True)
    )
    assert piece is not None
    return piece


async def drawn_title(session: AsyncSession) -> str:
    document = await generated_document_of(session, await craft_subject(session, CRAFT_SLUG))
    assert document is not None
    return next(component.title for component in document.content.components if component.label == OWN)


async def test_the_proposer_s_new_version_under_its_own_label_is_drawn_and_the_old_one_kept_in_the_record(
    session: AsyncSession,
) -> None:
    before = await own_piece(session)
    piece_id, old_hash = before.id, before.contentHash
    assert await drawn_title(session) == OLD_TITLE
    body = ComponentProposalBody.model_validate(version())
    stored = await propose_component(session, await person(session, PROPOSER), body, now=NOW)
    assert (stored.outcome, stored.status) == ("STORED", "PENDING")
    row = await session.get(ComponentProposal, stored.proposal_id)
    assert row is not None and (row.versionOf, row.craftId, row.replacesLabel) == (piece_id, CRAFT, None)
    with pytest.raises(InvalidInput, match="already waits for review"):
        await propose_component(session, await person(session, PROPOSER), body, now=NOW)
    assert stored.proposal_id is not None
    await approve_component(session, stored.proposal_id, await person(session, ADMIN), note=None, now=NOW)
    after = await own_piece(session)
    assert (after.id, after.title, after.craftId) == (piece_id, DATED, CRAFT)
    assert after.payload["proposalId"] == str(stored.proposal_id) and after.contentHash != old_hash
    assert await drawn_title(session) == DATED
    kept = await session.get(ComponentProposal, OWN_PROPOSAL)
    assert kept is not None and (kept.status, kept.title) == ("APPROVED", OLD_TITLE) and kept.spec is not None
    audit = await session.scalar(select(AuditLog).where(AuditLog.action == "component.versioned"))
    assert audit is not None and audit.actorId == ADMIN
    assert (audit.detail["label"], audit.detail["proposal"]) == (OWN, str(stored.proposal_id))
    assert (audit.detail["before"]["title"], audit.detail["before"]["contentHash"]) == (OLD_TITLE, old_hash)


async def test_someone_else_s_same_label_is_refused_and_an_admin_s_new_version_is_drawn_at_once(
    session: AsyncSession,
) -> None:
    body = ComponentProposalBody.model_validate(version())
    for other in (STRANGER, STEWARD):
        with pytest.raises(Refused) as refused:
            await propose_component(session, await person(session, other), body, now=NOW)
        assert refused.value.message.startswith(NOT_YOURS)
    assert (await own_piece(session)).title == OLD_TITLE
    stored = await propose_component(session, await person(session, ADMIN), body, now=NOW)
    assert (stored.outcome, stored.status) == ("STORED", "APPROVED")
    assert (await own_piece(session)).title == DATED and await drawn_title(session) == DATED


async def test_a_new_version_keeps_its_kind_and_replaces_nothing_else(session: AsyncSession) -> None:
    admin = await person(session, ADMIN)
    other_kind = ComponentProposalBody.model_validate(version(kind="chart"))
    with pytest.raises(InvalidInput, match=f"{OWN} is a fact_table, and a new version keeps its kind"):
        await propose_component(session, admin, other_kind, now=NOW)
    both = ComponentProposalBody.model_validate(version(replaces="shared/chemistry/page-docs-bare-alum"))
    with pytest.raises(InvalidInput, match=f"A new version of {OWN} replaces nothing else"):
        await propose_component(session, admin, both, now=NOW)
    assert (await own_piece(session)).title == OLD_TITLE


async def test_a_bundle_s_new_version_keeps_the_page_s_layout_and_is_drawn_in_its_place(
    session: AsyncSession,
) -> None:
    bundle = PageBundle.model_validate(
        {
            "subject": {"kind": "craft", "slug": CRAFT_SLUG},
            "components": [{"proposal": version(), "cites": {}}],
        }
    )
    proposed = await propose_page(session, await person(session, ADMIN), bundle, tools=tools(), now=NOW)
    assert [(part.part, part.outcome, part.status) for part in proposed.parts] == [
        ("component", "ACCEPTED", "APPROVED")
    ]
    assert await drawn_title(session) == DATED
    original = await session.scalar(
        select(ComponentProposal.id).where(
            ComponentProposal.label == OWN, ComponentProposal.versionOf.is_(None)
        )
    )
    assert original == OWN_PROPOSAL
