from app.models import ComponentProposal
from app.models.open_work import A_VERSION, FIRST_VERSION, VERSION_WAITING

from .migration_scripts import migration

STEP = migration("0127_bundle_order")


def unique_predicates() -> dict[str, str]:
    return {
        str(index.name): str(index.dialect_options["postgresql"]["where"])
        for index in ComponentProposal.__table__.indexes
        if index.unique
    }


def test_the_bundle_order_migration_follows_the_long_sessions() -> None:
    assert (STEP.revision, STEP.down_revision) == ("0127_bundle_order", "0126_long_sessions")


def test_the_migration_writes_the_rules_the_model_maps() -> None:
    assert (STEP.A_VERSION, STEP.FIRST_VERSION, STEP.VERSION_WAITING) == (
        A_VERSION,
        FIRST_VERSION,
        VERSION_WAITING,
    )
    predicates = unique_predicates()
    assert predicates[STEP.LIVE_KEY] == f"{STEP.LIVE} AND {FIRST_VERSION}"
    assert predicates[STEP.WAITING_KEY] == VERSION_WAITING
    assert ComponentProposal.__table__.c["versionOf"].nullable is True
    assert {key.column.table.name for key in ComponentProposal.__table__.c["versionOf"].foreign_keys} == {
        STEP.PIECES
    }


def test_the_owner_repair_reads_only_replacements_labelled_under_the_owner_s_page() -> None:
    repair = " ".join(STEP.OWNER_REPAIR.split())
    assert 'old."supersededById" = replacement.id' in repair
    assert "replacement.label LIKE lower(owner.slug) || '/%'" in repair
    assert 'replacement."craftId" IS NULL' in repair
