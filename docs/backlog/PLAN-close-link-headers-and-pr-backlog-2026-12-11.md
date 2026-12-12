# Plan: close Link Headers and reconcile the pending PR queue

Status: in progress — production Link Header on the custom domain remains blocked
Owner: repository owner
Started: 2026-12-11

## Task brief

- Objective: close #866, reconcile #836/#840/#842, preserve the suspended #857
  evidence, and determine whether existing PR automation needs a bounded fix.
- In scope: the existing homepage Link rule, published discovery resources,
  #836 data refresh and provenance gate, #840/#842 dependency updates, #857
  archive record, and existing refresh/dependency automation.
- Out of scope: issue #860; new Agent Readiness capabilities; restoring or
  restarting #857; editorial article-body changes; global Cloudflare rules or
  cache settings.
- Invariants: preserve public URLs and existing security/indexing/cache rules;
  distinguish SII as issuer from BCCh as effective redistributor; preserve
  historical SII attribution only with its actual observation date; never
  invent observation dates or alter economic values without primary-source
  support.
- Required gates: repository `pnpm run check:ci`, targeted source-consistency
  and generator tests, production build/Pages deployment evidence for merges,
  canonical GET/HEAD and linked-resource checks, and Agent Readiness results.

## Decisions

- #866, #840 and #842 are already squash-merged; do not repeat their merges.
- #836 must not merge with the old snapshot or SII-as-current-UTM/UTA
  attribution. Its automated article-date changes require human editorial
  review under the existing refresh workflow; regenerate its artifacts from
  current main, then keep it in draft until that review is complete.
- #857 is closed without merge. Preserve branch
  `fix/risk-tiers-licencia-medica` at
  `c3f5c947e85da1e43912ba14001b7fbb959df80f` and its evidence. #867 records
  future entry conditions; it does not authorize restarting the work.
- Pages serves the Link rule on `monedario.pages.dev`, but the custom domain
  continues to serve a cached response without it. Diagnose the cache first;
  do not alter zone rules as part of this plan.

## Verification table

| Area | Command / request | Expected evidence |
|---|---|---|
| Provenance guard | `pnpm run check:economic-source-consistency` | Current registry and snapshots align with the ADR and data license policy. |
| Regression tests | `pnpm exec vitest run tests/scripts/check-economic-source-consistency.test.ts tests/scripts/refresh-editorial-volatile-data.test.ts` | Historical SII dates are bounded; BCCh is current UTM/UTA provider; source dates are preserved. |
| Mandatory repository gates | `pnpm run check:ci` | All blocking local CI gates pass. |
| Production root | GET and HEAD `https://monedario.cl/` and `https://monedario.pages.dev/` | One correct Link on both methods and hosts; security, cache and indexability retained. |
| Discovery resources | GET/HEAD catalog, OpenAPI, docs and indicators | 200 responses, correct content types, canonical links, and valid catalog relations. |
| Agent Readiness | Cloudflare Agent Readiness scan on the canonical homepage | Record score, level, API Catalog and Link Headers results. |

## Progress log

- 2026-12-11: Revalidated main at `d19a34285c9f0f4c5057e635dba3f1fa1018d31b`.
- #866 merged as `75cfa3ecb096b1a931a98ba77f05be12c048c2bf`; CI #1879,
  Python CI #471, Docs CI #136, Security Scans #1366 passed on its head.
- #842 merged as `cd4ce57f76bb15e39bbb67e1b360668984c91a03`; #840 merged as
  `d19a34285c9f0f4c5057e635dba3f1fa1018d31b` after the required checks.
- #857 closed without merge; #867 contains the preservation record and
  conditions. The branch and evidence remain intact.
- #836 was initially revalidated at `071744ba590a80e0253ae2598c13225c40a3f2e1`;
  that snapshot incorrectly labels UTM/UTA as SII and assigns snapshot/build
  dates as observation dates. It is now being refreshed against the latest main.
- Local provenance fix aligns UTM/UTA with BCCh, removes the SII/mindicador
  publication fallback, preserves source observation dates, and adds
  regression coverage. Focused tests now pass 13/13. The full `check:ci`
  outcome on the regenerated-data branch follows below.
- Regeneration from current main plus the provenance fix produced UTM 72,802
  with source date 2026-12-01; UTA 834,504 with source date 2025-12-01; IPC
  0.6% with source date 2026-11-01; UF 41,517.96 observed 2026-12-11. IMM
  remains 553,553 with its previous `lastObservedAt` of 2026-11-22; the legal
  effective date 2026-05-01 is not treated as a source observation. The AFP
  fetch failed in the restricted environment and the generator retained its
  previous values/dates. Two `updatedDate` fields were recomputed by the
  existing policy generator and remain blocked on human editorial review.
- Current production GET/HEAD for the catalog, OpenAPI, docs and indicators all
  return 200 with expected types; the catalog is RFC 9727 linkset JSON with one
  API linkset and noindex, while the OpenAPI is JSON and noindex. Indicators
  generated at `2026-12-12T00:28:39.030Z` show UF `$41.517,96`, UTM `$72.802`
  and dollar `$1.029,09`.
- Canonical root GET/HEAD both return 200 but omit Link. Fresh GET showed
  `CF-Cache-Status: HIT`, `Age: 820`, `Cache-Control: public, max-age=300`;
  HEAD showed `Age: 825`. The Agent Readiness scan at 10:03:09 p.m. Chile time
  saw `Age: 1198` and also failed Link Headers. `cfOrigin;dur=0` plus the
  `HIT` indicates a cached custom-domain response served without origin
  revalidation. `monedario.pages.dev` GET/HEAD each return one correct Link.
  The specific Cloudflare cache rule is not visible through the available
  read-only evidence; no purge or rule change was made.
- Latest Cloudflare Agent Readiness: 42/100, Level 2 Bot-Aware. API Catalog
  passes (1 API, correct content type); Link Headers fails on canonical `GET /`.
- Full `check:ci` on the regenerated data branch ran 2,339 tests successfully
  and passed risk tiers (posts=54, calculators=22, waivers=0, warnings=0), but
  correctly stopped at `check:editorial-timeliness`: the sueldo-imponible
  article still records `reviewDate=2026-11-20` and `expectedValue=72440` while
  the verified December UTM is 72,802. This requires review of the article's
  derived editorial state; no article body or review sign-off was changed.
- The AFP source fetch was unavailable from the restricted environment. The
  refresh retained the previous AFP values and observation dates; the updated
  generator now preserves those dates rather than relabeling the capture date.
- Automation review: Dependabot intentionally disables automatic rebases to
  avoid rerunning full CI (~80 minutes per PR), while safe patch auto-merge is
  gated on metadata and excludes workflow self-updates. The weekly editorial
  refresh uses one fixed branch with concurrency protection, and its workflow
  explicitly leaves PRs for manual review while it updates `src/data/blog`.
  With #840/#842 merged and #836 blocked for that declared review, no workflow,
  permission or policy change is justified.
- The source evidence distinguishes legal issuer, effective provider and
  historic value: the BCCh's December 11 indicators show UF 41,517.96, UTM
  72,802 and observed dollar 1,029.09; SII identifies the 2026 UTA value
  834,504 as December 2025 UTM × 12; INE publishes November IPC 0.6%; DT lists
  IMM 553,553 effective May 1. These support values/source dates but do not
  constitute a new observation date for the unchanged IMM or AFP snapshots.
- Code-only local verification (with the baseline snapshot, before updating
  #836): `pnpm run check:ci` passes with 2,340 tests and 1 skipped; risk tiers
  report posts=54, calculators=22, waivers=0, warnings=0. The build passes
  26 post-build checks; `check:urls:ci` scans 9,788 links with zero internal
  breaks; RSS has 53 items, no removals and one approved addition; URL freeze,
  TOC, editorial guard and economic snapshot freshness pass. Only existing
  warn-only editorial descriptions/cluster links and two small-details notices
  remain.


- 2026-12-12: PR #868 merged by squash as
  `f04c9aa6eba3a0883306115d3c61bcb06c871ffc`. CI #1883, Python CI #473,
  Docs CI #140, Security Scans #1370, the blocking external URL gate, and
  accessibility, privacy, and resilience checks all passed. The separate
  external URL audit was skipped as non-blocking. This is now the main used for
  the #836 refresh.
- Reconciled the #836 branch with current main and ran the existing volatile
  snapshot refresh plus review-policy computation. The regenerated snapshot is
  dated 2026-12-11 and preserves source dates: UF 41,517.96 observed 2026-12-11;
  UTM 72,802 from BCCh series `F073.UTR.PRE.Z.M`, observed 2026-12-01; UTA
  834,504 from the December 2025 BCCh UTM observation, observed 2025-12-01; IPC
  0.6% from INE, observed 2026-11-01. IMM 553,553, both contribution caps,
  AFP values, and their prior observation dates were preserved. The AFP fetch
  was unavailable; the generator retained the prior AFP snapshot.
- The data portion of #836 retains only the two generated `updatedDate` changes
  from its December 6 refresh, plus the regenerated snapshot; the task log in
  this plan also records the reconciliation. Those article values are rendered
  from the live UTM snapshot. No article body, `validAsOf`, expected
  value, review date, or human sign-off was changed. The sueldo-imponible
  article remains stale: its review date is 2026-11-20 and its expected UTM is
  72,440, while the verified snapshot is 72,802.
- On the regenerated #836 branch, `check:ci` ran 2,340 tests successfully with
  one skipped and `check:risk-tiers` passed (54 posts, 22 calculators, zero
  waivers or warnings). It then failed only at `check:editorial-timeliness` on
  the two sueldo-imponible findings above. The PR must remain unmerged and in
  draft pending human editorial review. No new editorial audit was started.
- Remaining controls on the regenerated branch passed: route snapshot and
  comparison (54 routes, no changes), no-post-id URLs, Astro check (689 files,
  zero diagnostics), all three Worker typechecks, edge guard, source consistency,
  catalog drift, article registration, official-host registry, homepage
  freshness, and small-details (two pre-existing warnings, zero errors).
  `pnpm run build` passed: 334 pages, 26 post-build checks, 10,702 links, zero
  internal or external failures; Pagefind indexed 53 pages.
- Production recheck (2026-12-12 01:19–01:21 UTC, canonical URLs, no query
  parameters): root GET and HEAD both return 200 but still omit `Link`; Cloudflare
  returns `HIT`, `Age` about 2,050 seconds, and `Cache-Control: public,
  max-age=300`. Security headers remain present. The catalog, OpenAPI, docs, and
  indicators all return 200 for GET and HEAD with their expected content types;
  the catalog retains RFC 9727 profile and `noindex`, and OpenAPI remains
  `noindex`. The most recent Agent Readiness scan (2026-12-11 22:03 Chile)
  reported 42/100, Level 2 Bot-Aware; API Catalog passed and Link Headers
  failed. No new scanner run was made during this HTTP recheck; the observed
  missing canonical Link still matches that failure condition. The exact cache
  rule remains unknown, so no Cloudflare cache rule was changed.

## Change control

- Risk: medium. The code change affects the date/provenance metadata generated
  for editorial volatile datasets, not the economic acquisition path.
- Regression controls: test current versus historical providers, worker UTA
  source wiring, source-supplied observation dates, unchanged values without a
  source date, and fail-closed behavior for changed values without one.
- Rollback: revert the bounded provenance/generator PR. Do not revert a valid
  economic source snapshot without comparing it to the then-current Worker
  snapshot and official source observations.
- No new workflows, dependencies, public URLs, endpoints, or permissions.
