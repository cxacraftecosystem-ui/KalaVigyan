from __future__ import annotations

import uuid
from collections.abc import Mapping, Sequence
from dataclasses import dataclass, field
from types import MappingProxyType
from typing import Any

from app.models.enums import DISCIPLINES
from app.research.monograph_page import CitedSource
from app.research.page_layout import PageLayout

from .component_layout_swaps import all_swapped
from .knowledge_view import ClaimView
from .monograph_generated_parts import RegisteredComponent, StoredSection
from .monograph_generated_pictures import PlateSource

__all__ = ["NO_ADDITIONS", "PageAdditions"]

FIELD_ORDER = MappingProxyType({name: n for n, name in enumerate(DISCIPLINES)})
NEW_SECTION_VERSION = 0


@dataclass(frozen=True)
class PageAdditions:
    sentences: Mapping[str, tuple[Mapping[str, Any], ...]] = field(default_factory=dict)
    written: Mapping[str, tuple[Mapping[str, Any], ...]] = field(default_factory=dict)
    claims: Mapping[uuid.UUID, ClaimView] = field(default_factory=dict)
    sources: Mapping[str, CitedSource] = field(default_factory=dict)
    delivered: tuple[RegisteredComponent, ...] = ()
    layout: PageLayout | None = None
    given: tuple[PlateSource, ...] = ()
    withdrawn: frozenset[str] = frozenset()
    replaced: Mapping[str, str] = field(default_factory=dict)

    def laid(self, published: PageLayout | None) -> PageLayout | None:
        layout = self.layout if self.layout is not None else published
        if layout is None or not self.replaced:
            return layout
        return layout.model_copy(update={"entries": all_swapped(layout.entries, self.replaced)})

    def pictures(self, found: Sequence[PlateSource]) -> tuple[PlateSource, ...]:
        held = {picture.key for picture in found}
        return (*found, *(picture for picture in self.given if picture.key not in held))

    def sections(self, stored: Sequence[StoredSection]) -> list[StoredSection]:
        by_field = {section.field: section for section in stored}
        for name in dict.fromkeys([*self.written, *self.sentences]):
            held = by_field.get(name)
            version = held.version if held is not None else NEW_SECTION_VERSION
            kept = self.written.get(name, held.sentences if held is not None else ())
            by_field[name] = StoredSection(name, version, (*kept, *self.sentences.get(name, ())))
        return sorted(by_field.values(), key=lambda section: FIELD_ORDER.get(section.field, len(FIELD_ORDER)))

    def components(self, found: Sequence[RegisteredComponent]) -> tuple[RegisteredComponent, ...]:
        removed = {component.label for component in self.delivered} | self.withdrawn | set(self.replaced)
        kept = [component for component in found if component.label not in removed]
        drawn = [*kept, *(component for component in self.delivered if component.label not in self.withdrawn)]
        return tuple(sorted(drawn, key=lambda component: component.label))


NO_ADDITIONS = PageAdditions()
