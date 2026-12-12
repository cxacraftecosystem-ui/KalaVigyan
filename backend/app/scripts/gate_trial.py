import argparse
import asyncio
import json
import uuid
from contextlib import AsyncExitStack
from dataclasses import dataclass
from datetime import UTC, datetime
from decimal import Decimal
from pathlib import Path
from typing import Any

from app.core.db import dispose_engine, session_scope
from app.core.logging import request_id_scope
from app.providers import router
from app.providers.budget import RequestBudget
from app.providers.embedding import router_embedder
from app.providers.judge_routes import thrifty_judges
from app.providers.router import Principal
from app.research.gate_thrift import GateThrift
from app.research.structured import StructuredModel
from app.services.candidate_sources import unrecorded_fetcher
from app.services.fact_proposals import ProposalAdapters
from app.services.gate_trial import TrialFact, gate_trial
from app.services.gate_trial_adapters import CachedFetcher, JudgeReply, ReplayJudge
from app.services.scholarly_keys import scholarly_keys
from app.services.work_grades import doi_registries

TRIAL_TAG = "gate-trial-"
PRODUCTION = "production"
REPLIES = "replies"

Ladder = tuple[StructuredModel, tuple[StructuredModel, ...]]


@dataclass(frozen=True)
class TrialFiles:
    facts: Path
    pages: Path
    replies: Path | None = None
    pending: Path | None = None


def trial_facts(path: Path) -> list[TrialFact]:
    lines = path.read_text(encoding="utf-8").splitlines()
    return [TrialFact.model_validate_json(line) for line in lines if line.strip()]


def stored_replies(path: Path) -> dict[str, JudgeReply]:
    if not path.exists():
        return {}
    rows = [json.loads(line) for line in path.read_text(encoding="utf-8").splitlines() if line.strip()]
    return {row["key"]: JudgeReply(text=row["text"], model=row["model"]) for row in rows}


def trial_ladder(replay: ReplayJudge | None, budget: RequestBudget) -> Ladder:
    if replay is not None:
        return replay, ()
    ladder = thrifty_judges(Principal(), request_budget_usd=budget)
    return ladder.first, ladder.escalate


async def trial_adapters(
    stack: AsyncExitStack, pages: Path, ladder: Ladder, budget: RequestBudget
) -> ProposalAdapters:
    async with session_scope() as session:
        keys = await scholarly_keys(session)
    fetcher = await stack.enter_async_context(unrecorded_fetcher())
    return ProposalAdapters(
        fetcher=CachedFetcher(fetcher, pages),
        registries=await stack.enter_async_context(doi_registries(keys)),
        embed=router_embedder(Principal(), request_budget_usd=budget),
        judge=ladder[0],
        escalate=ladder[1],
        thrift=GateThrift(),
    )


def written_pending(path: Path | None, replay: ReplayJudge | None) -> int:
    pending = list(replay.pending.values()) if replay is not None else []
    if path is not None:
        path.write_text("".join(json.dumps(row) + "\n" for row in pending), encoding="utf-8")
    return len(pending)


async def run(files: TrialFiles, *, max_usd: Decimal) -> dict[str, Any]:
    started = datetime.now(UTC)
    tag = f"{TRIAL_TAG}{uuid.uuid4().hex}"

    async def spent() -> Decimal:
        async with session_scope() as session:
            return await router.tagged_spend(session, request_id_prefix=tag, since=started)

    async def left() -> Decimal:
        return max_usd - await spent()

    replay = ReplayJudge(stored_replies(files.replies)) if files.replies is not None else None
    files.pages.mkdir(parents=True, exist_ok=True)
    try:
        async with AsyncExitStack() as stack:
            adapters = await trial_adapters(stack, files.pages, trial_ladder(replay, left), left)
            with request_id_scope(tag):
                found = await gate_trial(session_scope, trial_facts(files.facts), adapters)
        used = await spent()
    finally:
        await dispose_engine()
    return {
        "startedAt": started.isoformat(),
        "facts": len(found),
        "judge": REPLIES if replay is not None else PRODUCTION,
        "pending": written_pending(files.pending, replay),
        "spentUsd": str(used),
        "byFact": [outcome.as_dict() for outcome in found],
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="gate_trial")
    parser.add_argument("facts", type=Path, help="a JSON Lines file of trial facts, one TrialFact a line")
    parser.add_argument("--pages", type=Path, required=True, help="a folder keeping each page as first read")
    parser.add_argument(
        "--replies",
        type=Path,
        default=None,
        help="answer every judge request from this JSON Lines file of {key, text, model} instead of the "
        "production judges; a request it lacks is written to --pending and its fact waits for the next run",
    )
    parser.add_argument("--pending", type=Path, default=None, help="where to write the unanswered requests")
    parser.add_argument(
        "--max-usd", type=Decimal, required=True, help="stop asking the models once the run has spent this"
    )
    args = parser.parse_args(argv)
    if (args.replies is None) != (args.pending is None):
        parser.error("--replies and --pending go together")
    files = TrialFiles(args.facts, args.pages, args.replies, args.pending)
    print(json.dumps(asyncio.run(run(files, max_usd=args.max_usd))))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
