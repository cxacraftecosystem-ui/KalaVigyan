from __future__ import annotations

from collections.abc import Mapping
from dataclasses import dataclass, field

from app.research.page_proposals import SHOWN, WITHDRAWAL, PageLayoutPart, PartReport

from .component_layout_swaps import all_swapped

__all__ = ["REPLACED_STATUS", "BundleOrder", "replaced_withdrawal"]

REPLACED_STATUS = "REPLACED"
REPLACED = (
    "{label} was replaced in this bundle by {by}: it is off every page that placed it, {by} stands in its "
    "place, and {label} is kept in the record."
)
SHOWN_REPLACED = (
    "{label} is replaced in this bundle by {by}, so the preview draws {by} in its place; propose_page takes "
    "{label} off every page and keeps it in the record."
)


@dataclass
class BundleOrder:
    replaced: dict[str, str] = field(default_factory=dict)
    start: int | None = None
    swapped: int | None = None

    def laid(self, part: PageLayoutPart) -> PageLayoutPart:
        rebased = self.start is not None and part.base_version == self.start
        base = self.swapped if rebased and self.swapped is not None else part.base_version
        entries = all_swapped(part.entries, self.replaced)
        return part.model_copy(update={"entries": entries, "base_version": base})


def replaced_withdrawal(
    replaced: Mapping[str, str], index: int, label: str, *, outcome: str
) -> PartReport | None:
    by = replaced.get(label)
    if by is None:
        return None
    words = SHOWN_REPLACED if outcome == SHOWN else REPLACED
    return PartReport(
        part=WITHDRAWAL,
        index=index,
        outcome=outcome,
        status=REPLACED_STATUS,
        message=words.format(label=label, by=by),
    )
