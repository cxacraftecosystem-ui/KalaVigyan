# 0282. KalaVigyan moves to craftecosystem-ui, and the deploy roles trust its new subject

The repository moved from the GitHub organisation `cxacraftecosystem-ui` to `craftecosystem-ui` on
12 December 2026, with the other nine repositories of the Centre. GitHub Actions now signs its OIDC
tokens with the subject `repo:craftecosystem-ui@368204334/KalaVigyan@1459150589:ref:refs/heads/main`,
the same repository id under the new owner's id. The two roles that trust it, `kalavigyan-deploy`
and `kalavigyan-river-load`, now trust exactly that subject and no other, and every live reference
to the repository names the new organisation.

Date: 2026-12-12. Status: accepted (the owner moved the repositories, and approved updating the two
roles' trust to the new subject the same day). It changes the trust commit `b059a841` set up (the
deploy role trusting the organisation's immutable subject for `main`) and the repository named
across the workflows.

| For | Read |
|---|---|
| The deploy role and its trust | `infra/terraform/iam.tf`, `infra/terraform/variables.tf` |
| Every decision, by group | [README.md](README.md) |

## Context

- **The old subject no longer exists.** The deploy roles' trust named
  `repo:cxacraftecosystem-ui@293924172/KalaVigyan@1459150589:ref:refs/heads/main`. After the move
  no token carries it, so Deploy backend and the Geo ETL's upload could not assume their roles.
- **Some code names the repository and does not follow redirects.** The API's web-build gate calls
  GitHub's API for `cxacraftecosystem-ui/KalaVigyan` with redirects off, and several workflows run
  their jobs only when `github.repository` is the old name, so they would have skipped silently.

## Decision

1. **The two roles trust the new subject only** (`aws iam update-assume-role-policy`, the trust
   policy otherwise unchanged), and `github_repo` and `github_oidc_subject_repo` in
   `infra/terraform/variables.tf` now default to `craftecosystem-ui/KalaVigyan` and
   `craftecosystem-ui@368204334/KalaVigyan@1459150589`, so a later `terraform apply` changes nothing.
2. **Every live reference moves:**
   - the workflows' repository guards and `-R` arguments;
   - the web-build gate's repository;
   - the open-data code URL and its golden file;
   - the e2e and tool tests;
   - the README, RUNBOOK, ARCHITECTURE, skills and setup notes.

   Records of what was done (decision 0027, PROGRESS, earlier craft briefs) keep the name they were
   written under.

## Consequences

- A workflow from the old organisation can no longer assume either role.
- The Vercel project builds from the repository through Vercel's GitHub app, which has to be
  installed on `craftecosystem-ui` for a build of a new commit to clone it.
- Clones and remotes that name the old organisation keep working through GitHub's redirect, and
  should be pointed at `craftecosystem-ui/KalaVigyan`.

## How this is kept true

`backend/tests/upkeep/test_site_build_gate.py` (the gate's GitHub paths),
`backend/tests/open_data/` (the code URL), `frontend/e2e/craft-merge-unit.spec.ts` and
`tools/tests/test_acceptance_workflow.py` (the workflow guard) name the new organisation. The release
after this record shows whether both roles are assumed.
