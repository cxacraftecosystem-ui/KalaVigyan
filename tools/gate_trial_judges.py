from __future__ import annotations

import argparse
import sys
from pathlib import Path

from gate_trial.judges import BACKENDS, CLAUDE_CODE, answer_pending, answerer, pending_requests

DESCRIPTION = (
    "Answer the judge requests a gate trial left pending (backend/app/scripts/gate_trial.py --pending), "
    "one request at a time, and append each answer to the replies file the next trial run reads "
    "(--replies). Claude Code answers with only the gate's own system prompt, no tools and the request's "
    "schema; Gemini and OpenAI are asked through their APIs with GEMINI_API_KEY or OPENAI_API_KEY. "
    "A request already answered is skipped, and one that fails is named and left pending."
)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="gate_trial_judges", description=DESCRIPTION)
    parser.add_argument("pending", type=Path, help="the JSON Lines file of requests the trial left pending")
    parser.add_argument("replies", type=Path, help="the JSON Lines file of answers to append to")
    parser.add_argument("--with", dest="backend", choices=BACKENDS, default=CLAUDE_CODE)
    parser.add_argument("--model", default="claude-opus-5-5", help="the model the backend runs")
    parser.add_argument("--parallel", type=int, default=3, help="how many requests to answer at once")
    args = parser.parse_args(argv)
    label = f"{args.model} via {'Claude Code' if args.backend == CLAUDE_CODE else args.backend}"
    problems = answer_pending(
        pending_requests(args.pending),
        answerer(args.backend, args.model),
        args.replies,
        label=label,
        parallel=args.parallel,
    )
    for problem in problems:
        print(problem, file=sys.stderr)
    return 1 if problems else 0


if __name__ == "__main__":
    raise SystemExit(main())
