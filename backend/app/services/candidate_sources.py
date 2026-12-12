from __future__ import annotations

import uuid
from collections.abc import AsyncIterator
from contextlib import asynccontextmanager
from dataclasses import dataclass

import httpx
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import get_settings
from app.core.db import session_scope
from app.core.errors import ExternalFailure
from app.models import Source
from app.research.archive_copies import archive_identifier, is_archive_copy
from app.research.candidate_gates import CitedSource
from app.research.evidence import SourceDocument, canonical_url
from app.research.fetcher import FetchedPage, Fetcher, FetchRefused, FetchRequest
from app.research.knowledge_writes import FactProposal, ProposedSource
from app.research.retrieval import RESTRICTED_SENSITIVITY
from app.research.source_titles import first_heading, junk_title, usable_title
from app.sources.adapter import build_document
from app.sources.fetcher_client import FetcherClient
from app.sources.web.page import page_item, stated_front

from .scholarly_keys import scholarly_keys
from .supplied_sources_gate import supplied_read
from .web_fetches import web_fetch_recorder
from .work_grades import (
    CitedWork,
    DoiRegistries,
    archive_described,
    cited_doi,
    doi_registries,
    keyed_by,
    matched_work,
    registry_work,
    with_match,
    with_work,
)

__all__ = [
    "PROPOSAL_ADAPTER",
    "ReadSource",
    "proposal_fetcher",
    "proposal_registries",
    "read_source",
    "read_sources",
    "read_title",
    "stored_source",
    "unrecorded_fetcher",
]

PROPOSAL_ADAPTER = "proposal"
FULL_TEXT = "FULL_TEXT"
NO_TEXT = "the page has no readable text"


@dataclass(frozen=True)
class ReadSource:
    proposed: ProposedSource
    cited: CitedSource
    document: SourceDocument | None
    stored: Source | None
    supplied: bool = False


@dataclass(frozen=True)
class _Fetched:
    page: FetchedPage | None
    unread: str | None


@asynccontextmanager
async def proposal_fetcher() -> AsyncIterator[Fetcher]:
    async with httpx.AsyncClient() as client:
        yield FetcherClient(get_settings().fetcher_url, client, record=web_fetch_recorder(session_scope))


@asynccontextmanager
async def unrecorded_fetcher() -> AsyncIterator[Fetcher]:
    async with httpx.AsyncClient() as client:
        yield FetcherClient(get_settings().fetcher_url, client)


@asynccontextmanager
async def proposal_registries(session: AsyncSession) -> AsyncIterator[DoiRegistries]:
    async with doi_registries(await scholarly_keys(session)) as registries:
        yield registries


async def read_sources(
    session: AsyncSession,
    fetcher: Fetcher,
    proposal: FactProposal,
    *,
    registries: DoiRegistries,
    proposer_id: uuid.UUID | None = None,
) -> tuple[ReadSource, ...]:
    return tuple(
        [
            await read_source(session, fetcher, proposed, registries=registries, proposer_id=proposer_id)
            for proposed in proposal.sources
        ]
    )


async def stored_source(session: AsyncSession, url: str, doi: str | None = None) -> Source | None:
    by_doi = await _stored_by_doi(session, doi) if doi is not None else None
    if by_doi is not None:
        return by_doi
    urls = sorted({url, canonical_url(url)})
    return await session.scalar(
        select(Source).where(Source.url.in_(urls)).order_by(Source.createdAt, Source.id).limit(1)
    )


async def read_source(
    session: AsyncSession,
    fetcher: Fetcher,
    proposed: ProposedSource,
    *,
    registries: DoiRegistries,
    proposer_id: uuid.UUID | None = None,
) -> ReadSource:
    doi = await cited_doi(registries, proposed.url, proposed.doi)
    stored = await stored_source(session, proposed.url, doi)
    supplied = await supplied_read(session, proposed.url, proposer_id)
    fetched = _Fetched(page=None, unread=None) if supplied else await _fetched(fetcher, proposed.url)
    document = supplied.document if supplied else _document(proposed, fetched.page) if fetched.page else None
    if document is not None and not supplied:
        document = await _graded(document, stored, doi, registries, proposed.url)
        stored = stored or await _held_work(session, document, doi)
    unread = None if document is not None else (fetched.unread or NO_TEXT)
    cited = CitedSource(
        url=proposed.url,
        quotes=[quote.text for quote in proposed.quotes],
        text=document.text if document is not None else None,
        unread=unread,
        grade=_grade(stored, document),
        declared_licence=proposed.licence,
        stated_licence=fetched.page.metadata.licence if fetched.page is not None else None,
        restricted=stored is not None and stored.sensitivity == RESTRICTED_SENSITIVITY,
        supplied=supplied.note if supplied else None,
        published=_published(stored, document),
        untitled=document.item.title if document is not None and junk_title(document.item.title) else None,
    )
    return ReadSource(
        proposed=proposed, cited=cited, document=document, stored=stored, supplied=bool(supplied)
    )


def read_title(page: FetchedPage, proposed: str | None = None) -> str | None:
    front = stated_front(page)
    return usable_title(
        page.metadata.title, proposed, front.title if front else None, first_heading(page.text)
    )


async def _fetched(fetcher: Fetcher, url: str) -> _Fetched:
    try:
        return _Fetched(page=await fetcher.fetch(FetchRequest(url=url)), unread=None)
    except FetchRefused as refused:
        return _Fetched(page=None, unread=refused.message)
    except ExternalFailure as failure:
        if failure.retryable:
            raise
        return _Fetched(page=None, unread=str(failure))


def _document(proposed: ProposedSource, page: FetchedPage) -> SourceDocument | None:
    if not page.text.strip():
        return None
    item = page_item(PROPOSAL_ADAPTER, proposed.url, page)
    title = read_title(page, proposed.title)
    titled = item if title is None else item.model_copy(update={"title": title})
    licensed = titled if titled.licence else titled.model_copy(update={"licence": proposed.licence})
    return build_document(licensed, page.text, FULL_TEXT, truncated=page.truncated)


async def _stored_by_doi(session: AsyncSession, doi: str) -> Source | None:
    return await session.scalar(
        select(Source)
        .where(func.lower(Source.doi) == doi.lower())
        .order_by(Source.createdAt, Source.id)
        .limit(1)
    )


async def _graded(
    document: SourceDocument, stored: Source | None, doi: str | None, registries: DoiRegistries, cited: str
) -> SourceDocument:
    if doi is not None:
        return await _by_doi(document, stored, doi, registries)
    if stored is not None:
        return document
    identifier = archive_identifier(cited) or archive_identifier(document.item.url)
    if identifier is not None:
        return await archive_described(document, registries, identifier)
    if is_archive_copy(cited) or is_archive_copy(document.item.url):
        return document
    match = await matched_work(registries, _cited_work(document, cited))
    return document if match is None else with_match(document, match)


def _cited_work(document: SourceDocument, cited: str) -> CitedWork:
    item = document.item
    year = int(item.published[:4]) if item.published else None
    return CitedWork(tuple(dict.fromkeys((cited, item.url))), item.title, year)


async def _held_work(session: AsyncSession, document: SourceDocument, doi: str | None) -> Source | None:
    if doi is not None or document.item.doi is None:
        return None
    return await _stored_by_doi(session, document.item.doi)


async def _by_doi(
    document: SourceDocument, stored: Source | None, doi: str, registries: DoiRegistries
) -> SourceDocument:
    if stored is not None:
        return keyed_by(document, stored.doi) if stored.doi else document
    work = await registry_work(registries, doi)
    return document if work is None else with_work(document, work)


def _grade(stored: Source | None, document: SourceDocument | None) -> str | None:
    if stored is not None:
        return stored.reliability
    return document.item.trust if document is not None else None


def _published(stored: Source | None, document: SourceDocument | None) -> str | None:
    if document is not None and document.item.published:
        return document.item.published
    return f"{stored.year:04d}" if stored is not None and stored.year else None
