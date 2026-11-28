from collections.abc import Sequence

import sqlalchemy as sa
from alembic import op

revision: str = "0127_bundle_order"
down_revision: str | Sequence[str] | None = "0126_long_sessions"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None

PROPOSALS = "ComponentProposal"
PIECES = "KnowledgePiece"
LIVE_KEY = "ComponentProposal_label_live_key"
WAITING_KEY = "ComponentProposal_label_version_waiting_key"
LIVE = "\"status\" IN ('PENDING', 'APPROVED')"
NEW_COMPONENT = "\"extension\" IS DISTINCT FROM 'SUBJECT_LINK'"
FIRST_VERSION = f'{NEW_COMPONENT} AND "versionOf" IS NULL'
A_VERSION = '"versionOf" IS NULL OR ("spec" IS NOT NULL AND "extension" IS NULL AND "replacesLabel" IS NULL)'
VERSION_WAITING = '"status" = \'PENDING\' AND "versionOf" IS NOT NULL'
OWNER_REPAIR = """
WITH kept AS (
    SELECT replacement.id AS piece, old."craftId" AS craft
    FROM "KnowledgePiece" AS replacement
    JOIN "KnowledgePiece" AS old ON old."supersededById" = replacement.id
    JOIN "Craft" AS owner ON owner.id = old."craftId"
    WHERE replacement."craftId" IS NULL
      AND replacement.label IS NOT NULL
      AND replacement.label LIKE lower(owner.slug) || '/%'
),
pieces AS (
    UPDATE "KnowledgePiece" AS piece
    SET "craftId" = kept.craft, "updatedAt" = now()
    FROM kept
    WHERE piece.id = kept.piece
    RETURNING piece.id, piece."craftId", piece.payload
)
UPDATE "ComponentProposal" AS proposal
SET "craftId" = pieces."craftId", "updatedAt" = now()
FROM pieces
WHERE proposal.id::text = pieces.payload ->> 'proposalId'
  AND proposal."craftId" IS NULL
"""


def upgrade() -> None:
    op.add_column("ComponentProposal", sa.Column("versionOf", sa.UUID(), nullable=True))
    op.create_foreign_key(
        op.f(f"{PROPOSALS}_versionOf_fkey"), PROPOSALS, PIECES, ["versionOf"], ["id"], ondelete="CASCADE"
    )
    op.create_index(op.f(f"{PROPOSALS}_versionOf_idx"), PROPOSALS, ["versionOf"])
    op.create_check_constraint(op.f(f"{PROPOSALS}_version_check"), PROPOSALS, A_VERSION)
    op.drop_index(LIVE_KEY, table_name=PROPOSALS)
    op.create_index(
        LIVE_KEY, PROPOSALS, ["label"], unique=True, postgresql_where=sa.text(f"{LIVE} AND {FIRST_VERSION}")
    )
    op.create_index(WAITING_KEY, PROPOSALS, ["label"], unique=True, postgresql_where=sa.text(VERSION_WAITING))
    op.execute(OWNER_REPAIR)


def downgrade() -> None:
    op.drop_index(WAITING_KEY, table_name=PROPOSALS)
    op.drop_index(LIVE_KEY, table_name=PROPOSALS)
    op.create_index(
        LIVE_KEY, PROPOSALS, ["label"], unique=True, postgresql_where=sa.text(f"{LIVE} AND {NEW_COMPONENT}")
    )
    op.drop_constraint(op.f(f"{PROPOSALS}_version_check"), PROPOSALS, type_="check")
    op.drop_index(op.f(f"{PROPOSALS}_versionOf_idx"), table_name=PROPOSALS)
    op.drop_constraint(op.f(f"{PROPOSALS}_versionOf_fkey"), PROPOSALS, type_="foreignkey")
    op.drop_column("ComponentProposal", "versionOf")
