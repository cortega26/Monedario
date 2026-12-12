# Plan: close Link Headers and reconcile the pending PR queue

Status: in progress — #866 production checks pass; #836 awaits human editorial
approval.
Owner: repository owner
Started: 2026-12-11

## Task brief

- Objective: close #866, reconcile #836/#840/#842, preserve the suspended #857
  evidence, and determine whether existing PR automation needs a bounded fix.
- In scope: the existing homepage Link rule, published discovery resources,
  #836 data refresh and provenance gate, #840/#842 dependency updates, #857
  archive record, and existing refresh/dependency automation. A separate
  user authorization on 2026-12-12 expanded #836 to a focused refresh of
  `sueldo-imponible-chile.md`, its correction entries and editorial evidence.
- Out of scope: issue #860; new Agent Readiness capabilities; restoring or
  restarting #857; unrelated editorial/body changes; global Cloudflare rules
  or cache settings.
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
  `pnpm run build` passed: 334 pages, 26 post-build checks, 9,788 links, zero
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

## Current closure and evidence packet (2026-12-11)

### #866 production verification after the owner purge

- The owner reported canonical GET and HEAD 200 after purging Cloudflare cache:
  HEAD was MISS; GET was HIT with Age 0. Independent checks without query
  parameters then returned GET 200 with the expected Link header, HIT Age 170,
  and HEAD 200 with the same Link header, HIT Age 253. Both retained
  Cache-Control: public, max-age=300 and CSP, HSTS, X-Content-Type-Options,
  X-Frame-Options, Referrer-Policy and Permissions-Policy. The root HTML retains
  canonical https://monedario.cl/ and has no noindex directive.
- The refreshed Agent Readiness scan at 2026-12-11 23:23:12 America/Santiago
  scored 50/100, Level 2 Bot-Aware. API Catalog passed. Link Headers passed:
  GET / returned 200, the scanner parsed exactly one Link, and found the
  api-catalog relation.
- #866's production acceptance criteria are complete. The previous failure was
  an edge object missing Link; after purge, both methods and the scanner see it.

### Cache incident and selective invalidation assessment

- The repo has no deployment-triggered cache-purge step in .github, package.json
  or scripts. The current deployment is managed by Cloudflare Pages Git
  integration, not an active repo-managed deploy workflow. The existing
  CSP/JSD runbook records that its local token lacked Zone Cache Purge permission
  in August 2026; that historical token state was not revalidated.
- Cloudflare documents that a proxied custom domain can have zone Cache Rules
  or Page Rules separate from Pages' built-in cache, and those rules can serve
  stale responses after a deployment. Its guidance is to inspect rules for the
  custom hostname and, when appropriate, narrow/remove the offending rule and
  purge affected URLs. The exact matching rule for this incident remains
  unknown. Sources:
  [Pages caching](https://developers.cloudflare.com/pages/configuration/serving-pages/),
  [Pages custom-domain debugging](https://developers.cloudflare.com/pages/configuration/debugging-pages/).
- A bounded future option exists but was not implemented: after a successful
  production Pages deploy, use Cloudflare's single-file purge API for only
  https://monedario.cl/ (files: ["https://monedario.cl/"]). Do not purge the
  whole zone. Scope any future token to the monedario.cl zone with Cache Purge
  only; do not grant Cache Rules, Zone Settings or broader write access.
- Before automating, read-only review must confirm the actual cache key and
  matching rules. Cloudflare notes URL purge can miss custom cache-key variants
  and rules that match GET but not PURGE. A successful API HTTP 200 is not proof
  of eviction; verify the exact canonical GET and HEAD afterward, including
  Link, Cache-Control and security headers. A first MISS followed by a HIT with
  the correct Link is acceptable. Sources:
  [single-file purge](https://developers.cloudflare.com/cache/how-to/purge-cache/purge-by-single-file/),
  [purge API](https://developers.cloudflare.com/api/cache/methods/purge/),
  [Cache Purge permission](https://developers.cloudflare.com/fundamentals/api/reference/permissions/).
- No token, workflow, Cache Rule, Page Rule or infrastructure setting was
  created or changed.

### Focused editorial approval packet for #836

- At review time, PR #836 was Draft at HEAD
  6007fa8ce6fa157532ddbd3c95c8301542d5ff9a, based on main
  f04c9aa6eba3a0883306115d3c61bcb06c871ffc. Its article diff contains only
  generated updatedDate changes:
  - sueldo-imponible-chile.md: 2026-11-08T00:00:00Z to 2026-12-06T00:00:00Z.
  - utm-chile-que-es-como-funciona.md: 2026-11-10T12:00:00Z to
    2026-12-06T00:00:00Z.
  No article prose, validAsOf, expectedValue or human-review field was edited.
- The focused finding is in sueldo-imponible-chile.md:
  articleLead.validAsOf is 2026-11-20 (the timeliness checker reports it as
  reviewDate); volatileData.expectedValue is 72440 with strict synchronization
  and a monthly review policy. Its body renders UTM values through dynamic
  tokens, so expectedValue is the guard's pinned value, not the rendered source.
- The refreshed snapshot records UTM 72802, primarySource BCCh, series
  F073.UTR.PRE.Z.M, period/reference date 2026-12-01 and capture time
  2026-12-11T18:15:22.116Z. Its previous UTM is 72440 for 2026-11-01.
  Therefore 72440 is the previous month's value; the December value is 362
  pesos higher.
- Official source evidence:
  - The SII's 2026 UTM/UTA table lists November UTM 72,440 and December UTM
    72,802, with December UTA 873,624:
    [SII UTM/UTA/IPC 2026](https://www.sii.cl/valores_y_fechas/utm/utm2026.htm).
  - SII Circular 42, dated 2026-11-09, publishes the December 2026 tax tables
    and gives UTM 72,802 and UTA 873,624:
    [SII Circular 42/2026](https://www.sii.cl/normativa_legislacion/circulares/2026/circu42.pdf).
  - BCCh BDE exposes series F073.UTR.PRE.Z.M and identifies SII as the UTM
    source. This preserves the distinction: SII is the legal issuer/source;
    BCCh is the effective series provider recorded by the snapshot. The ADR
    and license register remain
    [ADR-20261209-utm-bcch-primary](../adr/ADR-20261209-utm-bcch-primary.md)
    and [DATA_SOURCE_LICENSES.md](../governance/DATA_SOURCE_LICENSES.md).
  - The snapshot's 2026-12-01 is its monthly period/reference date, not the
    capture timestamp or the SII circular's publication date.
- Re-running pnpm run check:editorial-timeliness on this PR head returned:
  published=54, stale=0, drift=1, missingValidAsOf=0, then failed exactly twice:
  (1) source period 2026-12-01 is later than reviewDate 2026-11-20; and
  (2) expectedValue 72440 differs from snapshot value 72802. The gate itself
  states stale=0 does not certify truth; the drift failure remains blocking.
- Decision prepared for the editor, not applied:
  1. Confirm whether the article should synchronize its strict UTM anchor to
     December 2026 (72802), supported by the SII value and current BCCh series.
  2. Review the article's UTM-dependent claims and examples. Set validAsOf only
     to the actual date of that human review; do not copy the snapshot period
     or capture date into it.
  3. Approve or reject the two generated updatedDate changes after reviewing
     that the dynamic value changes justify publication dates for both pages.
- No editorial field or article content was changed for this packet. Keep #836
  unmerged and Draft until the editor's decision and any required human review
  are recorded.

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


## #836 focused editorial candidate (2026-12-12)

- User-authorized scope: synchronize the article's strict UTM anchor to 72,802;
  review the IUSC example under December 2026 UTM; retain or set generated
  `updatedDate` only where a material rendered change is evidenced; audit
  UTA's tax-year consumer without changing historical parameters; correct
  material APV A/AFC claims identified by independent MathAudit; record both
  material fixes in `correcciones.json`; keep `validAsOf=2026-11-20` pending
  HumanEditor review. No edit to issue #860, #857, #867 or Cloudflare.
- PR #836 was revalidated open/Draft/mergeable at head
  `58e03b899e31210de3ad7010017e5cac99199813`, base
  `f04c9aa6eba3a0883306115d3c61bcb06c871ffc`, before candidate changes.
- December SII table: UTM $72,802 and monthly UTA $873,624. AT2026 uses UTA
  $834,504 from Dec 2025; no tax-year parameter or consumer changed.
- Updated article example: 13.5 × 72,802 = 982,827; RLI $971,520 is exempt;
  RLI $983,280 yields $18.12 before rounding in the December 2026 table. The
  second RLI crosses the exempt threshold at UTM $72,836; the previous dynamic
  formula could show a negative tax outside its bracket, so the copy now tells
  readers to compare the current monthly threshold first.
- APV A delta re-audit: PASS for the 6-UTM December 31 valuation and early
  withdrawal before pension age; it confirms capital/return tax treatment and
  TGR refund text. Full MathAudit report remains CONDITIONAL. Fresh
  ComplianceAgent session could not start: Claude Code CLI said
  `Not logged in · Please run /login`; no compliance verdict was substituted.
- Verification: `format:check` PASS; strict `check:editorial` PASS with two
  unrelated warn-only notices; `check:ci` ran 2,340 tests (1 skipped) and
  stopped only at `check:editorial-timeliness` because source date 2026-12-01 is
  later than article reviewDate 2026-11-20; build PASS (334 pages, 9,794 links,
  26 post-build checks); economic source consistency PASS (6 datasets);
  article registration PASS (54, drift 0); routes PASS (54 unchanged).
  `git diff --check` PASS. The timeliness gate remains intentionally open for
  HumanEditor; no production deploy, sign-off, ready transition, or merge.
- Change control for this editorial delta: high YMYL sensitivity because it
  changes a tax example and APV eligibility/withdrawal claims. Scope is limited
  to the article, correction registry, derived hero fingerprints, and evidence.
  Rollback is a revert of this candidate after comparing the then-current UTM
  snapshot and correction history; never restore stale examples silently.
- Candidate commit and remote PR-head verification will be recorded after the
  local change-control review. Do not merge or publish while the compliance
  audit and HumanEditor gates remain open.

## #836 final candidate and audit closure — 2026-12-12

- `e9f6e1de` was merged with `main@76d160f4` into `f330b0c4`; the only change
  entering from main was the economic snapshot (UF $41,525.97 at 2026-12-12;
  UTM $72,802 at 2026-12-01; UTA $834,504 at 2025-12-01). The article's UTM and
  UTA claims are unchanged.
- A full independent MathAudit over `f330b0c4` returned **FAIL** for two
  defects: the AFC material scope change was not registered in
  `correcciones.json`, and the IUSC table left its boundary ownership
  ambiguous. Both were fixed in `a501061e` with minimal changes: the
  `sueldo-imponible-afc-cobertura` correction entry and a «Lectura de los
  tramos» note plus the corresponding correction-entry precision. No other
  article content changed.
- Final MathAudit over `a501061e` (clean tree): **PASS**. It verified the IUSC
  brackets and factors, inclusive 13.5 UTM exemption, exact equality, ±$1
  values, UTM $72,835/$72,836 sensitivity, DL 830 art. 37 rounding, AFC/APV
  conditions, historical UTM/UTA examples, snapshots, rendered HTML, derived
  index and hero fingerprints. Historical reports: `05-math-audit-2026-12-12-initial.md`
  and `05-math-audit-2026-12-12-full-fail.md`.
- `check:ci` on `a501061e`: 229 test files, 2,340 tests passed, 1 skipped; all
  gates before timeliness passed, including 41 correction entries. The only
  failure is `check:editorial-timeliness`: UTM observation 2026-12-01 is later
  than article reviewDate 2026-11-20. Circular SII 42/2026 is dated
  2026-11-09 and already publishes the December table, so this is a
  human-review calendar gate, not a product defect; it is resolved by the
  HumanEditor sign-off and the real `validAsOf` update.
- Build: PASS, 334 pages, 9,794 links, Pagefind 53 pages, 26 post-build checks.
  `check:rss` PASS (53 items, 1 allowed addition, 0 removals); routes PASS (54
  unchanged); economic source consistency PASS (6 datasets); economic snapshot
  freshness PASS; hero/image checks PASS; `git diff --check` PASS.
- PR remains Draft. No ready transition, no merge, no Cloudflare changes, no
  intervention in #857, #860 or #867. `humanSignoff: null`.

## #836 definitive candidate and audit closure — 2026-12-12

- Final content candidate: `0858ce6f1e30e1800a2c055a761e4dfb27c8c9ea`, based on
  `main@76d160f4`. A full MathAudit PASS on `a501061e` plus proportional delta
  re-audits closed the AFC/IUSC, art. 47/art. 2 and assistance-bonus findings.
  The historical FAIL reports are preserved in the run folder.
- Final ComplianceAgent: **PASS**, 9,50/10, fresh authenticated read-only Claude
  Code Sonnet 5.5 session (`ba78e0e1-d14e-4ec4-8eaa-d5bfca7cc63e`). Zero product
  defects and zero `TODO:SOURCE`; D9 (index summary prefix) is a pre-existing
  generator issue classified `OUT-OF-SCOPE`.
- Controls on the final content: `check:ci` 229 test files, 2,340 tests passed,
  1 skipped; all gates before timeliness passed, including 45 correction
  entries. The only failure is `check:editorial-timeliness`: UTM observation
  2026-12-01 is later than `reviewDate` 2026-11-20. Circular SII 42/2026 is
  dated 2026-11-09 and already publishes the December table, so this is a
  human-only review-date gate, not a product defect.
- Build: PASS, 334 pages, 9,818 links, Pagefind 53 pages, 26 post-build checks.
  `check:rss` PASS (53 items, 1 allowed addition, 0 removals); routes PASS (54
  unchanged); economic source consistency PASS (6 datasets); economic snapshot
  freshness PASS; hero/image checks PASS; `git diff --check` PASS.
- The final packet is `07-publish-packet.md`. All publication gates remain
  unchecked; `humanSignoff: null`. PR remains Draft: no ready transition, no
  merge, no Cloudflare changes, no intervention in #857, #860 or #867.

## #836 HumanEditor approval and final gates — 2026-12-12

- HumanEditor approval recorded on 2026-12-12 (Carlos Ortega) for the
  candidate `27e9314f0fe4c2a4624ff8f69135f464374432f2`, including resolutions
  O-3 and O-7. Scope: editorial validity at 2026-12-12; it does not authorize
  Ready, merge or deploy.
- `articleLead.validAsOf` and the visible notice were updated to 2026-12-12;
  the derived index summary and hero fingerprints were regenerated. The
  approval is recorded in `metadata.yaml`, `06-compliance.md` and
  `07-publish-packet.md`; all publication gates remain unchecked.
- O-7 provenance corrected: the external verification was performed by
  **ChatGPT as an AI assistant**, not by HumanEditor. The dated LIR view
  (`idVersion=2026-11-01`) did not render; the LeyChile text without that
  parameter confirmed the art. 47 provision. The DL 3.500 art. 20 L joint
  600 UF A+B limit is also recorded.
- Final content/approval commit: `eb58b664f88a6964a9cc037293768464476ea940`.
  Full `check:ci`: PASS, 229 test files, 2,340 tests passed, 1 skipped;
  `check:editorial-timeliness` PASS (`drift=0`, `stale=0`); 45 correction
  entries. Build: PASS, 334 pages, 9,818 links, 26 post-build checks. RSS,
  routes, economic source consistency/freshness, worker checks, catalog drift,
  official-host registry, homepage freshness, small-details (warn-only),
  hero/image checks and `git diff --check`: PASS.
- PR remains Draft. No Ready, merge or deploy; no Cloudflare changes; no
  intervention in #857, #860 or #867. Publication authorization is the next
  separate human decision.
