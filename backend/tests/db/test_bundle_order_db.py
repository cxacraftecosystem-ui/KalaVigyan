import uuid
from collections.abc import AsyncIterator, Sequence
from typing import Any

import pytest
from sqlalchemy import select, text
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import ComponentProposal, KnowledgePiece
from app.research.own_proposals import ComponentProposalBody
from app.research.page_layout import PageLayoutEntry
from app.research.page_proposals import PageBundle, PartReport
from app.services.component_proposals import propose_component
from app.services.open_work_subjects import craft_subject
from app.services.page_layouts import layout_of, store_layout
from app.services.page_preview import previewed_document
from app.services.page_proposals import propose_page

from ..migration_scripts import migration
from ..research.general_spec_fixtures import TABLE, table_units
from .component_lifecycle_seed import (
    ADMIN,
    FOREIGN,
    NEW,
    NOW,
    OWN,
    lifecycle_seed,
    person,
    registered_piece,
    replacement,
)
from .page_documents_seed import CRAFT, CRAFT_CLAIM, CRAFT_SLUG
from .test_page_bundles_db import tools
from .testimony_seed import rolled_back_session

pytestmark = pytest.mark.db

SUBJECT = {"kind": "craft", "slug": CRAFT_SLUG}
WHY = "Replaced by the dated record, which says when each print was made."
SHARED = "shared/chemistry/alum-dated-record"
PITS = "page-docs-test-craft/chemistry/alum-from-the-pits"
RECORD = "page-docs-test-craft/chemistry/alum-plain-record"
OLDER = "page-docs-test-craft/chemistry/alum-older-table"
NEW_PROPOSAL = uuid.UUID("9e1f0000-0000-4000-8000-0000000000a1")
SHARED_PROPOSAL = uuid.UUID("9e1f0000-0000-4000-8000-0000000000a2")


@pytest.fixture
async def session() -> AsyncIterator[AsyncSession]:
    async for opened in rolled_back_session():
        await lifecycle_seed(opened)
        yield opened


def placed(*labels: str, base: int) -> dict[str, Any]:
    entries = [
        {"ref": label, "chapter": "chem", "order": at, "role": "FIGURE"} for at, label in enumerate(labels, 1)
    ]
    return {"baseVersion": base, "entries": entries}


def replacing(**changes: Any) -> dict[str, Any]:
    return {"proposal": replacement(**changes), "cites": {}}


async def laid_page(session: AsyncSession, *labels: str) -> int:
    page = await craft_subject(session, CRAFT_SLUG)
    entries = [
        PageLayoutEntry(ref=label, chapter="chem", order=at, role="FIGURE")
        for at, label in enumerate(labels, 1)
    ]
    return (await store_layout(session, page, entries, actor=None)).version


async def page_layout(session: AsyncSession) -> tuple[int, list[str]]:
    layout = await layout_of(session, await craft_subject(session, CRAFT_SLUG))
    assert layout is not None
    return layout.version, [entry.ref for entry in layout.entries]


async def owner_of(session: AsyncSession, label: str) -> uuid.UUID | None:
    return await session.scalar(select(KnowledgePiece.craftId).where(KnowledgePiece.label == label))


def outcomes(parts: Sequence[PartReport]) -> list[tuple[str, str, str | None]]:
    return [(part.part, part.outcome, part.status) for part in parts]


async def test_a_bundle_s_replacement_then_its_layout_and_withdrawal_apply_as_one_change(
    session: AsyncSession,
) -> None:
    base = await laid_page(session, OWN)
    bundle = PageBundle.model_validate(
        {
            "subject": SUBJECT,
            "components": [replacing(craftSlug=None)],
            "layout": placed(NEW, base=base),
            "withdrawals": [{"label": OWN, "reason": WHY}],
        }
    )
    admin = await person(session, ADMIN)
    previewed = await previewed_document(session, admin, bundle, now=NOW)
    assert [(part.part, part.outcome) for part in previewed.reports] == [
        ("component", "SHOWN"),
        ("layout", "SHOWN"),
        ("withdrawal", "SHOWN"),
    ]
    drawn = {component.label for component in previewed.document.content.components}
    assert NEW in drawn and OWN not in drawn
    proposed = await propose_page(session, admin, bundle, tools=tools(), now=NOW)
    assert outcomes(proposed.parts) == [
        ("component", "ACCEPTED", "APPROVED"),
        ("layout", "ACCEPTED", "APPROVED"),
        ("withdrawal", "ACCEPTED", "REPLACED"),
    ]
    assert proposed.parts[2].message.startswith(f"{OWN} was replaced in this bundle by {NEW}")
    assert await page_layout(session) == (base + 2, [NEW])
    new_id = await session.scalar(select(KnowledgePiece.id).where(KnowledgePiece.label == NEW))
    superseded = await session.scalar(
        select(KnowledgePiece.supersededById).where(KnowledgePiece.label == OWN)
    )
    assert superseded == new_id and await owner_of(session, NEW) == CRAFT


async def test_a_layout_built_before_another_write_is_still_refused_and_the_replacement_still_takes_its_place(
    session: AsyncSession,
) -> None:
    read = await laid_page(session, OWN)
    await laid_page(session, OWN)
    bundle = PageBundle.model_validate(
        {"subject": SUBJECT, "components": [replacing()], "layout": placed(NEW, base=read)}
    )
    admin = await person(session, ADMIN)
    previewed = await previewed_document(session, admin, bundle, now=NOW)
    assert [(part.part, part.outcome) for part in previewed.reports] == [
        ("component", "SHOWN"),
        ("layout", "REFUSED"),
    ]
    proposed = await propose_page(session, admin, bundle, tools=tools(), now=NOW)
    assert outcomes(proposed.parts) == [("component", "ACCEPTED", "APPROVED"), ("layout", "REFUSED", None)]
    assert proposed.parts[1].message == (
        f"The layout of {CRAFT_SLUG} is at version {read + 2}, not {read}. Read it with get_page and build on "
        f"version {read + 2}."
    )
    assert await page_layout(session) == (read + 2, [NEW])


async def test_a_replacement_proposed_alone_keeps_the_owner_of_what_it_replaces_and_a_shared_label_stays_shared(
    session: AsyncSession,
) -> None:
    admin = await person(session, ADMIN)
    for label, replaces, owner in ((NEW, OWN, CRAFT), (SHARED, NEW, None), (RECORD, SHARED, None)):
        body = ComponentProposalBody.model_validate(
            replacement(label=label, craftSlug=None, replaces=replaces)
        )
        assert (await propose_component(session, admin, body, now=NOW)).status == "APPROVED"
        assert await owner_of(session, label) == owner


async def test_a_replacement_of_a_shared_component_in_a_page_s_bundle_takes_the_bundle_s_page(
    session: AsyncSession,
) -> None:
    own = await session.scalar(select(KnowledgePiece).where(KnowledgePiece.label == OWN))
    assert own is not None
    own.hiddenAt = NOW
    await session.flush()
    bundle = PageBundle.model_validate(
        {"subject": SUBJECT, "components": [replacing(label=PITS, craftSlug=None, replaces=FOREIGN)]}
    )
    proposed = await propose_page(session, await person(session, ADMIN), bundle, tools=tools(), now=NOW)
    assert outcomes(proposed.parts) == [("component", "ACCEPTED", "APPROVED")]
    assert await owner_of(session, PITS) == CRAFT


def proposal_row(proposal_id: uuid.UUID, label: str, replaces: str) -> ComponentProposal:
    return ComponentProposal(
        id=proposal_id,
        proposerId=ADMIN,
        label=label,
        title="Mordant record of alum on cotton",
        description="The mordant record of what alum does on the cotton, registered without its owner.",
        kind="fact_table",
        field="CHEMISTRY",
        craftId=None,
        subjects=[{"kind": "CRAFT", "key": CRAFT_SLUG}],
        replacesLabel=replaces,
        status="APPROVED",
        reviewedById=ADMIN,
        reviewedAt=NOW,
        spec=TABLE,
        units=table_units(CRAFT_CLAIM),
        claimIds=[CRAFT_CLAIM],
    )


async def superseded_by(session: AsyncSession, old: str, new: KnowledgePiece) -> None:
    piece = await session.scalar(select(KnowledgePiece).where(KnowledgePiece.label == old))
    assert piece is not None
    piece.supersededById = new.id
    await session.flush()


async def test_the_migration_gives_a_replacement_that_lost_its_owner_the_owner_of_what_it_replaced(
    session: AsyncSession,
) -> None:
    session.add_all([proposal_row(NEW_PROPOSAL, NEW, OWN), proposal_row(SHARED_PROPOSAL, SHARED, OLDER)])
    older = registered_piece(OLDER, CRAFT, CRAFT_CLAIM, "Older alum table")
    lost = registered_piece(NEW, None, CRAFT_CLAIM, "Mordant record", proposal=NEW_PROPOSAL)
    shared = registered_piece(SHARED, None, CRAFT_CLAIM, "Shared mordant record", proposal=SHARED_PROPOSAL)
    session.add_all([older, lost, shared])
    await session.flush()
    await superseded_by(session, OWN, lost)
    await superseded_by(session, OLDER, shared)
    await session.execute(text(migration("0127_bundle_order").OWNER_REPAIR))
    session.expire_all()
    assert (await owner_of(session, NEW), await owner_of(session, SHARED)) == (CRAFT, None)
    owners = dict(
        (await session.execute(select(ComponentProposal.label, ComponentProposal.craftId))).tuples().all()
    )
    assert (owners[NEW], owners[SHARED]) == (CRAFT, None)
    assert await owner_of(session, FOREIGN) is None
