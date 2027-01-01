# AGENTS.md

This repository owns Townlight's GitHub organization profile, shared update keeper, and concise routing documents. The public website lives in `townlight/townlight.github.io`; product truth lives in `townlight/townlight` and the product repositories.

## Hard Boundaries

- Keep product claims, versions, release links, and status statements aligned with `townlight/townlight` (`config/suite-state.json`, `docs/current-versions.md`, and the current release evidence).
- Do not deploy a Pages site from this repository. The site is served from `townlight/townlight.github.io` at `https://townlight.org/`.
- Do not edit `LICENSE`, `LICENSE-CODE`, or `LICENSE-DOCS`. Licensing findings are report-only.
- The shared `update-keeper` workflow is called by Townlight repositories that opt in via `townlight/.github/.github/workflows/update-keeper.yml@main`; keep the workflow-call contract and inputs backward compatible.
- Pin GitHub Actions in workflows to full commit SHAs.

## Verification

- Run `node --test update-keeper/keeper.test.mjs` after changing `update-keeper/` or `.github/workflows/update-keeper*.yml`.
- Run `git diff --check` and review `git status` before committing.
- Confirm every changed version, release link, and status claim against the umbrella repository before opening a PR.

## CHECK TESTS TWICE RULE (Scott, Dec 10 2026) - every project, every agent, every time

Check every test twice before you run it, dispatch it, or build on it. Every time. No exceptions.
- Check 1: re-read the test against the code it tests. At each step: what process is running, what state exists, what happened just before (stops, restarts, in-memory vs saved state, timing, machine load).
- Check 2: confirm it another way before spending CI time, a long run, or money: a local run, a fixture test, or a written step-by-step trace.
- Only then run it. In your report, say what each check covered.
- Why: bad tests cost Scott time, usage, effort and money (Dec 10 2026: two rounds of hour-long CI exit runs failed only because of test mistakes a careful trace would have caught).
- Put this rule in every brief, handoff and prompt that you give to another agent.
