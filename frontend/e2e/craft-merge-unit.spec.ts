import { readFileSync } from "node:fs";
import { join } from "node:path";

import { expect, test } from "@playwright/test";

type ChangedFile = { filename: string; status: string; previous_filename?: string };
type Check = { name: string; status: string; conclusion: string | null };
type Pull = { number: number; state: string; draft: boolean; changed_files: number; base: { ref: string }; head: { ref: string; sha: string; repo: { full_name: string } | null } };
type MergeFacts = { repository: string; pull: Pull; files: ChangedFile[]; checks: Check[]; statuses: { context: string; state: string }[]; review: string | null };
type Decision = { merge: boolean; slug: string | null; reasons: string[] };
type CraftMerge = { REQUIRED_CHECKS: string[]; mergeDecision: (facts: MergeFacts) => Decision; craftFolders: (slug: string) => string[] };

const REPO = join(__dirname, "..", "..");
const SCRIPT = join(REPO, ".github", "scripts", "craft_merge.mjs");
const WORKFLOWS = join(REPO, ".github", "workflows");
const REPOSITORY = "craftecosystem-ui/KalaVigyan";
const SLUG = "Sanganeri-Hand-Block-Printing";
const PAGE = "frontend/public/monographs/sanganeri-hand-block-printing";
const MEMORY = `.claude/craft-memory/crafts/${SLUG}`;
const PASSED_REVIEW = "# Review\n\nEvery chapter passes beside Kutch Ajrakh.\n\n**Verdict:** PASS\nPage: 0123456789abcdef\n";

async function craftMerge(): Promise<CraftMerge> {
  return (await import(SCRIPT)) as CraftMerge;
}

function readyFacts(merge: CraftMerge, files: ChangedFile[] = [{ filename: `${PAGE}/index.html`, status: "added" }, { filename: `${MEMORY}/review.md`, status: "added" }]): MergeFacts {
  return {
    repository: REPOSITORY,
    pull: { number: 300, state: "open", draft: false, changed_files: files.length, base: { ref: "main" }, head: { ref: `craft/${SLUG}`, sha: "abc123", repo: { full_name: REPOSITORY } } },
    files,
    checks: [...merge.REQUIRED_CHECKS.map((name) => ({ name, status: "completed", conclusion: "success" })), { name: "Kutch Ajrakh against the gates", status: "completed", conclusion: "skipped" }],
    statuses: [],
    review: PASSED_REVIEW
  };
}

test("a craft pull request inside its two folders, green and reviewed PASS, merges by itself", async () => {
  const merge = await craftMerge();
  expect(merge.craftFolders(SLUG)).toEqual([`${PAGE}/`, `${MEMORY}/`]);
  const files = [`${PAGE}/index.html`, `${PAGE}/chapters/01-cloth.html`, `${PAGE}/img/block.jpg`, `${MEMORY}/state.md`, `${MEMORY}/review.md`].map((filename) => ({ filename, status: "added" }));
  expect(merge.mergeDecision(readyFacts(merge, files))).toEqual({ merge: true, slug: SLUG, reasons: [] });
});

test("a craft pull request touching anything outside its own two folders never merges by itself", async () => {
  const merge = await craftMerge();
  const outside: ChangedFile[] = [
    { filename: "frontend/next.config.ts", status: "modified" },
    { filename: ".claude/craft-memory/lessons.md", status: "modified" },
    { filename: ".claude/craft-memory/crafts/Bagru-Hand-Block-Printing/state.md", status: "added" },
    { filename: `${PAGE}-revival/index.html`, status: "added" },
    { filename: "frontend/public/monographs/kutch-ajrakh/index.html", status: "modified" },
    { filename: ".github/workflows/craft-merge.yml", status: "modified" },
    { filename: `${PAGE}/kit.js`, status: "renamed", previous_filename: "frontend/public/monographs/kit/monograph.js" }
  ];
  for (const stray of outside) {
    const decision = merge.mergeDecision(readyFacts(merge, [{ filename: `${PAGE}/index.html`, status: "added" }, stray]));
    expect(decision.merge, stray.filename).toBe(false);
    expect(decision.reasons.join(" "), stray.filename).toContain("outside");
  }
});

test("a pull request that is not a craft branch's never merges by itself, however green", async () => {
  const merge = await craftMerge();
  for (const ref of ["feat/craft-autopublish", "craft/", "craft/Sanganeri/extra", "crafts/Sanganeri-Hand-Block-Printing"]) {
    const facts = readyFacts(merge);
    const decision = merge.mergeDecision({ ...facts, pull: { ...facts.pull, head: { ...facts.pull.head, ref } } });
    expect(decision.merge, ref).toBe(false);
  }
});

test("a craft pull request waits while it is a draft, unreviewed, failed, pending, from a fork or aimed elsewhere", async () => {
  const merge = await craftMerge();
  const ready = readyFacts(merge);
  const unready: [string, MergeFacts][] = [
    ["draft", { ...ready, pull: { ...ready.pull, draft: true } }],
    ["closed", { ...ready, pull: { ...ready.pull, state: "closed" } }],
    ["into another branch", { ...ready, pull: { ...ready.pull, base: { ref: "release/x" } } }],
    ["from a fork", { ...ready, pull: { ...ready.pull, head: { ...ready.pull.head, repo: { full_name: "someone/KalaVigyan" } } } }],
    ["files not all listed", { ...ready, pull: { ...ready.pull, changed_files: 9 } }],
    ["no review", { ...ready, review: null }],
    ["a failed review", { ...ready, review: "Verdict: FAIL\nPage: 0123456789abcdef\n" }],
    ["a review that says both", { ...ready, review: `${PASSED_REVIEW}Verdict: FAIL\n` }],
    ["a review in other words", { ...ready, review: "The page passes.\n" }],
    ["a failed check", { ...ready, checks: ready.checks.map((check) => (check.name === "Smoke in a browser" ? { ...check, conclusion: "failure" } : check)) }],
    ["a skipped gate", { ...ready, checks: ready.checks.map((check) => (check.name === "Craft page gates" ? { ...check, conclusion: "skipped" } : check)) }],
    ["a missing gate", { ...ready, checks: ready.checks.filter((check) => check.name !== "Craft page gates") }],
    ["a running check", { ...ready, checks: [...ready.checks, { name: "Backend checks", status: "in_progress", conclusion: null }] }],
    ["a failed status", { ...ready, statuses: [{ context: "Vercel", state: "failure" }] }]
  ];
  for (const [why, facts] of unready) {
    const decision = merge.mergeDecision(facts);
    expect(decision.merge, why).toBe(false);
    expect(decision.reasons.length, why).toBeGreaterThan(0);
  }
});

test("a run cancelled by a newer run of the same check does not hold the merge, and a cancelled check with no passing run does", async () => {
  const merge = await craftMerge();
  const ready = readyFacts(merge);
  const superseded = { ...ready, checks: [...ready.checks, { name: "Craft page gates", status: "completed", conclusion: "cancelled" }, { name: "Craft page screens for its review", status: "completed", conclusion: "cancelled" }, { name: "Craft page screens for its review", status: "completed", conclusion: "success" }] };
  expect(merge.mergeDecision(superseded)).toEqual({ merge: true, slug: SLUG, reasons: [] });
  const alone = { ...ready, checks: [...ready.checks, { name: "Craft page screens for its review", status: "completed", conclusion: "cancelled" }] };
  const decision = merge.mergeDecision(alone);
  expect(decision.merge).toBe(false);
  expect(decision.reasons.join(" ")).toContain("cancelled");
  const failedThenPassed = { ...ready, checks: [...ready.checks, { name: "Smoke in a browser", status: "completed", conclusion: "failure" }] };
  expect(merge.mergeDecision(failedThenPassed).merge).toBe(false);
});

test("the merge runs from main on the API alone, and the gates run on the pull request without write access", () => {
  const merging = readFileSync(join(WORKFLOWS, "craft-merge.yml"), "utf8");
  expect(merging).toContain('workflows: [Craft page, Frontend checks, Hygiene]\n    types: [completed]\n    branches: ["craft/**"]\n');
  expect(merging).toContain("          ref: main\n");
  expect(merging).toContain("run: node .github/scripts/craft_merge_run.mjs");
  expect(merging).not.toContain("pull_request");
  const gating = readFileSync(join(WORKFLOWS, "craft-page.yml"), "utf8");
  expect(gating).toContain("permissions:\n  contents: read\n");
  expect(gating).toContain("    name: Craft page gates\n    if: startsWith(github.head_ref, 'craft/') && !github.event.pull_request.draft\n");
  expect(gating).toContain('review.mjs "${HEAD_REF#craft/}" --gates-only --verdict');
  expect(gating).not.toContain("pull_request_target");
});
