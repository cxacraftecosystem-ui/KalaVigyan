from __future__ import annotations

import json
from collections.abc import Mapping
from pathlib import Path
from typing import Any

import pytest

from gate_trial.judges import (
    CLAUDE_CODE,
    GEMINI,
    OPENAI,
    JudgeFailed,
    answer_pending,
    answerer,
    claude_code_reply,
    claude_executable,
    gemini_body,
    openai_body,
    replied_keys,
)

SCHEMA = {"type": "object", "properties": {"same": {"type": "boolean"}}, "required": ["same"]}
REQUEST = {"key": "k1", "system": "You compare facts.", "user": "Are they the same?", "schema": SCHEMA}
SUCCESS = {"type": "result", "subtype": "success", "is_error": False, "structured_output": {"same": True}}


def test_claude_code_is_asked_with_only_the_gate_s_prompt_no_tools_and_the_request_s_schema() -> None:
    seen: list[tuple[list[str], str, str]] = []

    def run(argv: list[str], stdin: str) -> str:
        system = Path(argv[argv.index("--system-prompt-file") + 1]).read_text(encoding="utf-8")
        seen.append((argv, stdin, system))
        return json.dumps(SUCCESS)

    assert answerer(CLAUDE_CODE, "claude-opus-5-5", run=run)(REQUEST) == '{"same": true}'
    argv, stdin, system = seen[0]
    assert (stdin, system) == ("Are they the same?", "You compare facts.")
    assert argv[argv.index("--model") + 1] == "claude-opus-5-5"
    assert json.loads(argv[argv.index("--json-schema") + 1]) == SCHEMA
    assert argv[argv.index("--tools") + 1] == ""
    assert {"--safe-mode", "--strict-mcp-config", "--no-session-persistence", "-p"} <= set(argv)


def test_a_claude_code_reply_without_structured_output_or_with_an_error_is_no_answer() -> None:
    with pytest.raises(JudgeFailed):
        claude_code_reply(json.dumps({**SUCCESS, "structured_output": None}))
    with pytest.raises(JudgeFailed):
        claude_code_reply(json.dumps({**SUCCESS, "is_error": True, "subtype": "error_max_turns"}))


def test_gemini_and_openai_are_asked_the_same_request_through_their_apis(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    posted: list[tuple[str, Mapping[str, str], Mapping[str, Any]]] = []
    replies = {
        "gemini": {"candidates": [{"content": {"parts": [{"text": '{"same": false}'}]}}]},
        "openai": {"choices": [{"message": {"content": '{"same": true}'}}]},
    }

    def post(url: str, headers: Mapping[str, str], body: Mapping[str, Any]) -> Mapping[str, Any]:
        posted.append((url, headers, body))
        return replies["gemini" if "googleapis" in url else "openai"]

    monkeypatch.setenv("GEMINI_API_KEY", "g-key")
    monkeypatch.setenv("OPENAI_API_KEY", "o-key")
    assert answerer(GEMINI, "gemini-4-argon", post=post)(REQUEST) == '{"same": false}'
    assert answerer(OPENAI, "gpt-6.1-terra", post=post)(REQUEST) == '{"same": true}'
    assert posted[0][0].endswith("/models/gemini-4-argon:generateContent")
    assert posted[0][1] == {"x-goog-api-key": "g-key"}
    assert posted[0][2] == gemini_body(REQUEST)
    assert posted[1][1] == {"Authorization": "Bearer o-key"}
    assert posted[1][2] == openai_body("gpt-6.1-terra", REQUEST)
    assert gemini_body(REQUEST)["generationConfig"]["responseJsonSchema"] == SCHEMA
    assert openai_body("gpt-6.1-terra", REQUEST)["response_format"]["json_schema"]["schema"] == SCHEMA


def test_an_unknown_backend_or_a_missing_key_is_refused(monkeypatch: pytest.MonkeyPatch) -> None:
    with pytest.raises(ValueError, match="unknown judge backend"):
        answerer("mistral", "any")
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)
    with pytest.raises(JudgeFailed, match="OPENAI_API_KEY is not set"):
        answerer(OPENAI, "gpt-6.1-terra")(REQUEST)


def test_answered_requests_are_skipped_answers_appended_and_failures_left_pending(tmp_path: Path) -> None:
    replies = tmp_path / "replies.jsonl"
    replies.write_text(json.dumps({"key": "k0", "text": "{}", "model": "earlier"}) + "\n", encoding="utf-8")
    asked: list[str] = []

    def answer(request: Mapping[str, Any]) -> str:
        asked.append(request["key"])
        return {"k1": '{"same": true}', "k2": "not json"}[request["key"]]

    requests = [{**REQUEST, "key": key} for key in ("k0", "k1", "k2")]
    problems = answer_pending(requests, answer, replies, label="claude-opus-5-5 via Claude Code")
    assert asked == ["k1", "k2"]
    assert [problem.split(":")[0] for problem in problems] == ["k2"]
    assert replied_keys(replies) == {"k0", "k1"}
    written = json.loads(replies.read_text(encoding="utf-8").splitlines()[1])
    assert written == {"key": "k1", "text": '{"same": true}', "model": "claude-opus-5-5 via Claude Code"}


def test_the_npm_shim_runs_the_claude_executable_beside_it_and_a_chosen_one_wins(tmp_path: Path) -> None:
    shim = tmp_path / "claude.CMD"
    native = tmp_path / "node_modules" / "@anthropic-ai" / "claude-code" / "bin" / "claude.exe"
    native.parent.mkdir(parents=True)
    native.write_bytes(b"")
    assert claude_executable(str(shim)) == str(native)
    assert claude_executable("/usr/local/bin/claude") == "/usr/local/bin/claude"
    assert claude_executable(str(shim), "/opt/claude") == "/opt/claude"
    with pytest.raises(JudgeFailed, match="CLAUDE_BIN"):
        claude_executable(None)
