# `economic-snapshot-refresh` Cloudflare Worker

Refreshes `src/infrastructure/economic/economic-parameters.snapshot.json` on a daily cron. Replaces the scheduled GitHub Actions job that was failing when the free-tier Actions quota was exhausted. See `docs/adr/ADR-20260516-economic-snapshot-cloudflare-worker.md` for the architectural rationale.

## What it does

1. **Three daily cron triggers** at `10:15`, `14:15`, and `18:15` UTC — self-healing. Each run is idempotent (payload-diff ignoring only the observation instants — root `capturedAt` and `provenance.utm.verifiedAt`), so a successful early run makes the later ones no-ops. If 10:15 fails, 14:15 retries; if both fail, 18:15 is the last chance before tomorrow. No manual intervention needed for transient failures.
2. **Publishes UF, dólar and UTM only from the BCCh** (`F073.UFF.PRE.Z.D`, `F073.TCO.PRE.Z.D`, `F073.UTR.PRE.Z.M`) and IPC from INE. If the BCCh is unavailable the Worker carries forward the previous value **only when its recorded provenance is BCCh** (original observation date kept); otherwise the run is **refused** (`UnaccreditedPublicationError`, no commit). mindicador.cl and SII are never republished for these three (ADR-20261209-utm-bcch-primary). IPC still falls back to mindicador.cl.
3. Builds a snapshot with the same shape produced by `scripts/refresh-economic-snapshot.mjs`.
4. Compares with the current file on `main`, ignoring only the observation instants (`capturedAt` and `provenance.utm.verifiedAt`, which change on every run). Indicator vigencia dates, values, provenance status/source, and any other data field still trigger a commit. On a no-op the file keeps its last-write time even though the Worker re-verified the data.
5. If different, commits the new content to `main` via the GitHub Contents API as `monedario-snapshot-bot`. Cloudflare Pages auto-deploys on push.
6. If identical, exits silently (no empty commits).
7. **Carry-forward when the aggregator is down.** If `mindicador.cl` cannot be
   reached, the base payload is rebuilt from the last committed snapshot
   (`payloadFromSnapshot`) instead of aborting the run. The authoritative
   overrides (BCCh UF/USD, SII UTM, INE IPC) still apply, so the daily values
   keep updating during a mindicador outage. The commit records
   `source: "snapshot.carry-forward"`; the next clean run flips it back to
   `mindicador.cl/api`. See the 2026-11-18 amendment of
   `ADR-20260516-economic-snapshot-cloudflare-worker`.

## Data sources

| Indicator | Primary source | Fallback |
|---|---|---|
| UF | **Banco Central (SiETE REST)** — series `F073.UFF.PRE.Z.D` | last BCCh-sourced value (carry-forward) or run refused |
| USD observado | **Banco Central (SiETE REST)** — series `F073.TCO.PRE.Z.D` | last BCCh-sourced value (carry-forward) or run refused; omitted if never published |
| IPC | **INE** (canonical, `www.ine.gob.cl`) | `mindicador.cl/api` (may be stale; not exposed by the public API) |
| UTM | **BCCh** (`F073.UTR.PRE.Z.M`) | last BCCh-sourced value (carry-forward) or run refused |
| UTA | BCCh December UTM × 12 | UTA already published for that year, else current UTM × 12 |
| TMC | `mindicador.cl/api` | hardcoded 3.49 |

**Fallback contract (ADR-20261209-utm-bcch-primary):** UF, dólar and UTM are published only from the BCCh. On a BCCh failure the Worker logs `<indicator>.override.failed` and carries forward the previous value **only if `provenance.<indicator>.primarySource` is `BCCh`** (original observation date kept). If no such value exists (state before the change: UTM recorded as SII, no provenance for UF/dólar; missing credentials; no previous value) the run is **refused with no commit** and the published snapshot stays untouched. A BCCh UTM observation from an earlier month is recorded as `primary-stale`, never as the current month. IPC and TMC keep mindicador.cl as fallback.

**Why per-source:** mindicador.cl is a redistributor. Its IPC pipeline stalled in Dec 2025 (real incident, see ADR). To insulate ourselves, each indicator now has an authoritative primary source (BCCh for monetary indicators and UTM, INE for inflation) with mindicador.cl as a fallback. Future work: CMF for TMC.

If INE changes its HTML structure, the parser in `src/sources/ineIpc.ts` will start returning `null` and you'll see `ipc.override.empty` log entries. Update the regex anchored on the IPC `<h1>` and the `.cifraV3` / `.periodoCifraV3` classes — see the fixture in `tests/workers/economic-snapshot-refresh/ineIpc.test.ts` for the expected shape.

If the BCCh UTM series returns nothing, the logs show `utm.override.empty` and the committed snapshot records `provenance.utm.status = "carry-forward"` with the previous observation date (the freshness gate then shows the real age). `src/sources/siiUtm.ts` is only used by the legacy December-UTM chain for the UTA.

## First-time setup

### 1. Install dependencies in the repo root

```bash
pnpm add -D wrangler @cloudflare/workers-types
```

### 2. Create the GitHub PAT

1. https://github.com/settings/personal-access-tokens/new
2. **Fine-grained token**, expiration **1 year** (max), Repository access = **Only select repositories** → `cortega26/Monedario`.
3. Repository permissions:
   - **Contents: Read and write** (the only permission needed)
   - Metadata: Read-only (automatically granted)
4. Save the token value — you will not see it again.

### 3. Authenticate wrangler with Cloudflare

```bash
pnpm exec wrangler login
```

Use the same Cloudflare account that hosts the Pages project.

### 4. Set the GitHub token as a Worker secret

```bash
pnpm exec wrangler secret put GITHUB_TOKEN --config workers/economic-snapshot-refresh/wrangler.toml
# paste the PAT when prompted
```

### 4b. (Recommended) Set Banco Central credentials

Register a free account at https://si3.bcentral.cl/Siete/ES/Siete/Usuario/Crear, then:

```bash
pnpm exec wrangler secret put BCCH_USER --config workers/economic-snapshot-refresh/wrangler.toml
# paste the BCCh account email when prompted

pnpm exec wrangler secret put BCCH_PASSWORD --config workers/economic-snapshot-refresh/wrangler.toml
# paste the BCCh password when prompted
```

If these are absent the Worker still runs; it logs `bcch.disabled` and uses mindicador.cl for UF/USD (which may lag).

**Rotation:** rotate this password every 12 months. Same procedure — re-run `wrangler secret put BCCH_PASSWORD` with the new value.

### 5. Deploy

```bash
pnpm run worker:economic-snapshot:deploy
```

Wrangler prints the assigned `*.workers.dev` URL. The cron trigger registers automatically on deploy.

### 6. Verify the first run manually

In the Cloudflare dashboard → **Workers & Pages** → `monedario-economic-snapshot-refresh` → **Triggers** → **Cron Triggers** → **Run now**.

Alternatively, trigger via HTTP (gated by the dedicated `TRIGGER_SECRET` for safety; never the PAT):

```bash
# Read the secret from a protected source (e.g. a secrets manager or a shell
# variable set outside the command line). Command-line headers can still enter
# process/history on some systems — prefer the dashboard "Run now" trigger.
curl -H "Authorization: Bearer $TRIGGER_SECRET" "https://monedario-economic-snapshot-refresh.<your-subdomain>.workers.dev/__refresh"
```

Expected outcomes:

- **First production run after deploy:** if the in-repo snapshot is stale, you'll see a commit from `monedario-snapshot-bot` on `main`. Cloudflare Pages picks it up and redeploys within a few minutes.
- **Same-day repeat run:** `refresh.noop` log entry, no commit.

## Local development

```bash
pnpm run worker:economic-snapshot:dev
```

Wrangler boots a local Worker with the cron emulator. Trigger the scheduled handler:

```bash
curl "http://localhost:8787/__scheduled?cron=*+*+*+*+*"
```

For `--test-scheduled` to actually commit, you need a valid `GITHUB_TOKEN` in `.dev.vars` (do **not** commit this file):

```ini
# workers/economic-snapshot-refresh/.dev.vars
GITHUB_TOKEN = "ghp_yourtoken"
```

## Observability

- **Logs:** Cloudflare dashboard → Worker → **Logs** (live tail). Structured JSON: `event` = `refresh.committed | refresh.noop | refresh.failed`.
- **Tail from terminal:** `pnpm run worker:economic-snapshot:tail`.
- **Failure visibility:** failures throw inside `ctx.waitUntil`, which surfaces them in the dashboard. No email/Discord alerting in V1 — review logs weekly or after a snapshot looks stale on the site.

## PAT rotation

Recommended cadence: **every 11 months** (1 month buffer before the 1-year hard expiry).

1. Generate a new PAT with the same scope (see step 2 above).
2. `pnpm exec wrangler secret put GITHUB_TOKEN --config workers/economic-snapshot-refresh/wrangler.toml` — paste the new token.
3. If the PAT was ever used in a `?secret=` URL (or log exposure cannot be ruled out), rotate `TRIGGER_SECRET` (`wrangler secret put TRIGGER_SECRET` — a dedicated secret, never the PAT) and re-verify a header smoke.
4. Trigger a manual run from the dashboard to verify it works.
5. Revoke the old PAT in GitHub settings.
4. Revoke the old PAT in GitHub settings.

Add a calendar reminder for this date.

## Manual fallback (when the Worker is down)

The original GitHub Actions workflow `.github/workflows/refresh-economic-snapshot.yml` is now `workflow_dispatch` only. To force a refresh from CI:

```bash
gh workflow run refresh-economic-snapshot.yml
```

This still consumes GitHub Actions minutes, so reserve it for incidents.

If you also need the script to run locally:

```bash
pnpm run economic:snapshot:refresh
git add src/infrastructure/economic/economic-parameters.snapshot.json
git commit -m "chore(editorial): refresh economic snapshot (manual)"
git push
```

## Full rollback

1. Disable the cron trigger: Cloudflare dashboard → Worker → **Triggers** → remove the cron, or `pnpm exec wrangler delete --config workers/economic-snapshot-refresh/wrangler.toml`.
2. Restore the `schedule:` block in `.github/workflows/refresh-economic-snapshot.yml` (commented in place for easy revert).
3. Revoke the PAT in GitHub if the migration is being cancelled definitively.

## File map

| File | Purpose |
|---|---|
| `src/buildSnapshot.ts` | Pure builder. Takes injected fetchers, returns the typed snapshot. Supports per-indicator overrides for UF/USD/IPC. No CF-specific imports. |
| `src/govFetch.ts` | Shared HTTP helper with browser-like headers + Latin-1 decoder. Used by all government source fetchers (L1 anti-403 defense). |
| `src/githubClient.ts` | Minimal GitHub Contents API client (GET sha + PUT new content). |
| `src/sources/bcchSiete.ts` | Banco Central SiETE REST client — UF and USD observado, auth via Worker secrets. |
| `src/sources/ineIpc.ts` | INE IPC page scraper (regex-based, anchored on IPC `<h1>`). |
| `src/index.ts` | Worker entry — `scheduled` handler + `fetch` handler for manual trigger. Wires all sources with per-indicator fallback logging. |
| `wrangler.toml` | Worker config, 3 cron triggers, non-secret env vars. |
| `tsconfig.json` | Worker-scoped TS config with `@cloudflare/workers-types`. |
| `../../tests/workers/economic-snapshot-refresh/*.test.ts` | Unit tests (33 cases as of 2026-05-16). Run via `pnpm exec vitest run tests/workers/`. |

## Why not also port `editorial:volatile-data:refresh`?

Out of scope for V1. The editorial volatile data refresh scrapes HTML pages on spensiones.cl (~297 lines, fragile to upstream layout changes). Porting it to the Workers runtime is significantly higher risk and effort than this Worker, with no benefit to the visible problem (the public indicators page). The editorial refresh remains in `.github/workflows/refresh-economic-snapshot.yml` as `workflow_dispatch` only.
