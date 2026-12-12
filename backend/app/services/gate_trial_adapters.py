from __future__ import annotations

import hashlib
import json
from collections.abc import Mapping
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any

from app.core.errors import AppError
from app.research.fetcher import FetchedPage, Fetcher, FetchRefused, FetchRequest
from app.research.structured import StructuredReply

__all__ = ["CachedFetcher", "JudgeDeferred", "JudgeReply", "ReplayJudge", "request_key"]

REFUSED_SUFFIX = ".refused.json"
PAGE_SUFFIX = ".page.json"


class JudgeDeferred(AppError):
    def __init__(self, key: str) -> None:
        super().__init__(f"the judge has not answered request {key} yet")
        self.key = key


@dataclass(frozen=True)
class JudgeReply:
    text: str
    model: str


def request_key(system: str, user: str, schema: Mapping[str, Any]) -> str:
    asked = json.dumps([system, user, dict(schema)], sort_keys=True, ensure_ascii=False)
    return hashlib.sha256(asked.encode("utf-8")).hexdigest()


@dataclass
class ReplayJudge:
    replies: Mapping[str, JudgeReply]
    pending: dict[str, dict[str, Any]] = field(default_factory=dict)

    async def __call__(self, *, system: str, user: str, schema: Mapping[str, Any]) -> StructuredReply:
        key = request_key(system, user, schema)
        found = self.replies.get(key)
        if found is None:
            self.pending[key] = {"key": key, "system": system, "user": user, "schema": dict(schema)}
            raise JudgeDeferred(key)
        return StructuredReply(text=found.text, degraded=False, model=found.model)


class CachedFetcher:
    def __init__(self, fetcher: Fetcher, folder: Path) -> None:
        self._fetcher = fetcher
        self._folder = folder

    async def fetch(self, request: FetchRequest) -> FetchedPage:
        digest = hashlib.sha256(str(request.url).encode("utf-8")).hexdigest()
        refused, page = self._folder / f"{digest}{REFUSED_SUFFIX}", self._folder / f"{digest}{PAGE_SUFFIX}"
        if refused.exists():
            kept = json.loads(refused.read_text(encoding="utf-8"))
            raise FetchRefused(kept["url"], kept["reason"], kept["detail"])
        if page.exists():
            return FetchedPage.model_validate_json(page.read_text(encoding="utf-8"))
        try:
            fetched = await self._fetcher.fetch(request)
        except FetchRefused as refusal:
            kept = {"url": refusal.url, "reason": refusal.reason, "detail": refusal.detail}
            refused.write_text(json.dumps(kept), encoding="utf-8")
            raise
        page.write_text(fetched.model_dump_json(), encoding="utf-8")
        return fetched
