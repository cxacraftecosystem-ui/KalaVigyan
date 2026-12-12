from __future__ import annotations

import json
import os
import shutil
import subprocess
import tempfile
import urllib.request
from collections.abc import Callable, Iterable, Mapping
from concurrent.futures import ThreadPoolExecutor
from dataclasses import dataclass
from pathlib import Path
from typing import Any

__all__ = [
    "BACKENDS",
    "CLAUDE_CODE",
    "GEMINI",
    "OPENAI",
    "Answerer",
    "JudgeFailed",
    "Request",
    "answer_pending",
    "answerer",
    "claude_code_argv",
    "claude_code_reply",
    "claude_executable",
    "gemini_body",
    "gemini_reply",
    "openai_body",
    "openai_reply",
    "pending_requests",
    "replied_keys",
]

CLAUDE_CODE, GEMINI, OPENAI = "claude-code", "gemini", "openai"
BACKENDS = (CLAUDE_CODE, GEMINI, OPENAI)
CLAUDE_TIMEOUT_SECONDS = 600
HTTP_TIMEOUT_SECONDS = 300
GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
OPENAI_URL = "https://api.openai.com/v1/chat/completions"
GEMINI_KEY, OPENAI_KEY = "GEMINI_API_KEY", "OPENAI_API_KEY"
CLAUDE_BIN = "CLAUDE_BIN"
NPM_SHIMS = (".cmd", ".bat")
NPM_CLAUDE_EXE = Path("node_modules") / "@anthropic-ai" / "claude-code" / "bin" / "claude.exe"

Request = Mapping[str, Any]
Answerer = Callable[[Request], str]
Post = Callable[[str, Mapping[str, str], Mapping[str, Any]], Mapping[str, Any]]
Runner = Callable[[list[str], str], str]


class JudgeFailed(RuntimeError):
    pass


@dataclass(frozen=True)
class Answered:
    key: str
    text: str | None
    problem: str | None = None


def claude_code_argv(model: str, system_file: Path, schema: Mapping[str, Any]) -> list[str]:
    return [
        "claude",
        "-p",
        "--model",
        model,
        "--system-prompt-file",
        str(system_file),
        "--json-schema",
        json.dumps(schema),
        "--output-format",
        "json",
        "--tools",
        "",
        "--safe-mode",
        "--strict-mcp-config",
        "--no-session-persistence",
    ]


def claude_code_reply(output: str) -> str:
    result = json.loads(output)
    if result.get("is_error") or result.get("subtype") != "success":
        raise JudgeFailed(f"Claude Code answered {result.get('subtype')}: {str(result.get('result'))[:300]}")
    found = result.get("structured_output")
    if not isinstance(found, dict):
        raise JudgeFailed("Claude Code gave no structured output")
    return json.dumps(found)


def gemini_body(request: Request) -> dict[str, Any]:
    return {
        "systemInstruction": {"parts": [{"text": request["system"]}]},
        "contents": [{"role": "user", "parts": [{"text": request["user"]}]}],
        "generationConfig": {"responseMimeType": "application/json", "responseJsonSchema": request["schema"]},
    }


def gemini_reply(body: Mapping[str, Any]) -> str:
    try:
        return str(body["candidates"][0]["content"]["parts"][0]["text"])
    except (KeyError, IndexError, TypeError) as missing:
        raise JudgeFailed(f"Gemini gave no text ({missing})") from None


def openai_body(model: str, request: Request) -> dict[str, Any]:
    return {
        "model": model,
        "messages": [
            {"role": "system", "content": request["system"]},
            {"role": "user", "content": request["user"]},
        ],
        "response_format": {
            "type": "json_schema",
            "json_schema": {"name": "judgement", "schema": request["schema"], "strict": False},
        },
    }


def openai_reply(body: Mapping[str, Any]) -> str:
    try:
        return str(body["choices"][0]["message"]["content"])
    except (KeyError, IndexError, TypeError) as missing:
        raise JudgeFailed(f"OpenAI gave no text ({missing})") from None


def answerer(backend: str, model: str, *, run: Runner | None = None, post: Post | None = None) -> Answerer:
    if backend == CLAUDE_CODE:
        return _claude_code(model, run or _run)
    if backend == GEMINI:
        return lambda request: gemini_reply(
            (post or _post)(
                GEMINI_URL.format(model=model), {"x-goog-api-key": _key(GEMINI_KEY)}, gemini_body(request)
            )
        )
    if backend == OPENAI:
        return lambda request: openai_reply(
            (post or _post)(
                OPENAI_URL, {"Authorization": f"Bearer {_key(OPENAI_KEY)}"}, openai_body(model, request)
            )
        )
    raise ValueError(f"unknown judge backend {backend!r}; use one of {', '.join(BACKENDS)}")


def pending_requests(path: Path) -> list[Request]:
    return [json.loads(line) for line in path.read_text(encoding="utf-8").splitlines() if line.strip()]


def replied_keys(path: Path) -> set[str]:
    if not path.exists():
        return set()
    return {json.loads(line)["key"] for line in path.read_text(encoding="utf-8").splitlines() if line.strip()}


def answer_pending(
    requests: Iterable[Request], answer: Answerer, replies: Path, *, label: str, parallel: int = 1
) -> list[str]:
    asked = [request for request in requests if request["key"] not in replied_keys(replies)]
    problems: list[str] = []
    with ThreadPoolExecutor(max_workers=max(1, parallel)) as pool, replies.open("a", encoding="utf-8") as out:
        for done in pool.map(lambda request: _answered(request, answer), asked):
            if done.text is None:
                problems.append(f"{done.key}: {done.problem}")
                continue
            out.write(json.dumps({"key": done.key, "text": done.text, "model": label}) + "\n")
            out.flush()
    return problems


def _answered(request: Request, answer: Answerer) -> Answered:
    try:
        text = answer(request)
        if not isinstance(json.loads(text), dict):
            raise JudgeFailed("the reply is not a JSON object")
    except (JudgeFailed, ValueError, OSError, subprocess.SubprocessError) as failed:
        return Answered(request["key"], None, str(failed) or type(failed).__name__)
    return Answered(request["key"], text)


def _claude_code(model: str, run: Runner) -> Answerer:
    def answer(request: Request) -> str:
        with tempfile.TemporaryDirectory() as folder:
            system = Path(folder) / "system.txt"
            system.write_text(request["system"], encoding="utf-8")
            return claude_code_reply(run(claude_code_argv(model, system, request["schema"]), request["user"]))

    return answer


def claude_executable(found: str | None, chosen: str | None = None) -> str:
    if chosen:
        return chosen
    if found is None:
        raise JudgeFailed("claude is not on the PATH; set CLAUDE_BIN to its executable")
    if Path(found).suffix.lower() in NPM_SHIMS:
        native = Path(found).parent / NPM_CLAUDE_EXE
        if native.exists():
            return str(native)
    return found


def _run(argv: list[str], stdin: str) -> str:
    executable = claude_executable(shutil.which(argv[0]), os.environ.get(CLAUDE_BIN))
    done = subprocess.run(
        [executable, *argv[1:]],
        input=stdin,
        capture_output=True,
        text=True,
        encoding="utf-8",
        timeout=CLAUDE_TIMEOUT_SECONDS,
        check=False,
    )
    if done.returncode != 0 and not done.stdout.strip():
        raise JudgeFailed(f"claude exited {done.returncode}: {done.stderr[:300]}")
    return done.stdout


def _post(url: str, headers: Mapping[str, str], body: Mapping[str, Any]) -> Mapping[str, Any]:
    sent = urllib.request.Request(
        url, data=json.dumps(body).encode("utf-8"), headers={"Content-Type": "application/json", **headers}
    )
    with urllib.request.urlopen(sent, timeout=HTTP_TIMEOUT_SECONDS) as reply:
        return json.loads(reply.read().decode("utf-8"))


def _key(name: str) -> str:
    found = os.environ.get(name)
    if not found:
        raise JudgeFailed(f"{name} is not set")
    return found
