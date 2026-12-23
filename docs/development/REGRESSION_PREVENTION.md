# Regression Prevention Framework

Rules and CI gates that prevent regressions across contracts, invariants, routes, and performance.
Referenced from `AGENTS.md` (Agent Execution Rules). Constitutional precedence applies — see `docs/AI_ENGINEERING_CONSTITUTION.md`.

## Definition: what qualifies as regression
A regression is any change that degrades previously valid behavior in contracts, invariants, boundaries, routes, build integrity, editorial outputs, or measured performance guardrails.

## Rule 5.1 - CI gate set is mandatory
- Rationale: Constitutional gates must be executable, not advisory.
- Enforcement: All commands below must pass for merge:
  - `pnpm run lint`
  - `pnpm run check:boundaries`
  - `pnpm run format:check`
  - `pnpm run test`
  - `pnpm run check:frontmatter`
  - `pnpm run check:routes`
  - `pnpm run astro check`
  - `pnpm run build`
- Compliant behavior: PR includes successful run evidence (CI or local command log).
- Violation: Merging after skipping `check:routes` on routing-related change.

## Rule 5.2 - Coverage thresholds (numeric + change-impact)
- Rationale: A global numeric threshold can be met while a changed layer goes untested; both checks are needed.
- Enforcement (numeric): `pnpm run test:coverage` enforces the thresholds in `vitest.config.ts` (`coverage.thresholds`) in CI and in `check:ci` (`ADR-20260906-ci-coverage-enforcement.md`).
- Enforcement (change-impact) for touched runtime layers:
  - If `src/domain/**` changes, at least one file in `tests/domain/**` must be added or modified in same PR. Threshold: 100% of domain-changing PRs.
  - If `src/application/**` changes, at least one file in `tests/application/**` must be added or modified in same PR. Threshold: 100%.
  - If `src/infrastructure/**` changes, at least one file in `tests/infrastructure/**` must be added or modified in same PR. Threshold: 100%.
- Compliant behavior: Update `tests/domain/TaxEngine.test.ts` when changing `src/domain/taxation/TaxEngine.ts`.
- Violation: Changing calculator use-case formulas with no test updates.

## Rule 5.3 - Static analysis enforcement
- Rationale: Boundary/type drift appears before runtime failures.
- Enforcement: `eslint`, `astro check`, and `check-domain-boundaries` must pass with no waivers in the same change.
- Compliant behavior: Fix forbidden import in domain before merge.
- Violation: Suppressing lint/type errors to merge quickly.

## Rule 5.4 - Performance guardrails for hot paths
- Rationale: Home and article entry paths are user-critical and historically performance-sensitive.
- Enforcement: For changes touching `src/layouts/**`, `src/pages/index.astro`, `src/pages/posts/**`, `src/styles/global.css`, or `public/fonts/**`, attach Lighthouse evidence and meet all thresholds:
  - Mobile Performance >= 99
  - LCP <= 1.7s
  - Speed Index <= 3.0s
  - CLS = 0
  - TBT = 0ms
- Estado real (plan 078): el run **desktop** (lighthouserc.cjs) es el gate
  scheduled con asserts en error; el run **mobile** (lighthouserc.mobile.cjs,
  CPU-4x) corre en el mismo scheduled como **telemetría warn-only**
  (`perf:ci:mobile`, `continue-on-error`) — no bloquea. Los umbrales objetivo
  declarados arriba siguen siendo la meta; el mobile se convertirá en gate de
  PR solo tras una base estable de mediciones scheduled.
- Compliant behavior: Provide JSON report in `artifacts/` meeting thresholds.
- Violation: Merging font/layout change without performance evidence.

## Rule 5.5 - Pre-change test baseline verification
- Rationale: Pre-existing failures must be distinguished from regressions introduced by the current change. Conflating them wastes investigation time and risks silently shipping pre-existing debt.
- Enforcement: Before editing any runtime file, run `pnpm run test` on the unmodified branch and record which tests fail. Any failure present in that baseline is pre-existing and must be logged in `docs/TECH_DEBT_BACKLOG.md` with severity; it does NOT block the current PR unless its fix falls within declared scope.
- Compliant behavior: "Baseline run shows 2 pre-existing failures in `FinancialUseCases.regression.test.ts`; logged as TD-0030; out of scope for this PR."
- Violation: Treating a pre-existing failure as a regression introduced by the current PR, or silently ignoring it without a backlog entry.

## Rule 5.6 - Data-pipeline incidents require a detector and a handler-level regression test
- Rationale: The 2026-11-18 economic snapshot incident repeated a "fixed" failure because the previous fix added a detector for a different failure mode (site deploy) and the Worker code had never been redeployed. A fix that does not name the failure mode and add a detector for it can silently regress.
- Enforcement: Every data-pipeline incident fix must include:
  1. a row in the failure-mode matrix of `docs/operations/runbooks/economic-data-freshness.md`;
  2. a detector with an explicit threshold and owning workflow;
  3. a regression test that fails without the fix, exercising the real handler/script (not a reimplementation of its logic);
  4. for Cloudflare Worker changes, a deploy step and the `worker-deploy-drift` check.
- Compliant behavior: "Added aggregator-outage test (fails with `TimeoutError` without the fallback), tightened `capturedAt` to 2 days, added the 36 h heartbeat and the deploy-drift workflow."
- Violation: Closing a data-freshness incident with only a manual backfill or a looser threshold.

## Assumptions (explicit)

- A1 (resolved): the numeric coverage gate was added by `docs/adr/ADR-20260906-ci-coverage-enforcement.md`; the change-impact rule in 5.2 remains as a complement.
