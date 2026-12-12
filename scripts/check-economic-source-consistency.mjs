// check:economic-source-consistency
//
// Guardrail for TD-0087. The 2026-05-16 ADR records the original Worker source
// map; ADR-20261209-utm-bcch-primary supersedes its UTM publication path. The
// current economic snapshot is authoritative for effective provider, while an
// editorial volatile snapshot may preserve its source at the date it was read.
// The SII remains the legal publisher/issuer of the monthly UTM value, but the
// current redistributed value comes from BCCh under the terms in
// docs/governance/DATA_SOURCE_LICENSES.md.
//
// It cross-checks six layers:
//   1. Registry — current canonical provider for editorial datasets
//   2. Editorial snapshot — current labels or explicitly dated historical origin
//   3. Economic snapshot — effective provider and BCCh series for public values
//   4. Worker — BCCh UF, USD, UTM, and December UTM wiring for UTA
//   5. Editorial refresh — source observation dates are not snapshot timestamps
//   6. ADR/license map — current publication constraints encoded below
//
// Exit 0 on success, exit 1 on any inconsistency.

import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(
  process.env.ECONOMIC_SOURCE_ROOT || path.resolve(__dirname, "..")
);

const REGISTRY_PATH = path.join(
  REPO_ROOT,
  "src/config/editorial-volatile-data-registry.json"
);
const SNAPSHOT_PATH = path.join(
  REPO_ROOT,
  "src/infrastructure/editorial/editorial-volatile-data.snapshot.json"
);
const ECONOMIC_SNAPSHOT_PATH = path.join(
  REPO_ROOT,
  "src/infrastructure/economic/economic-parameters.snapshot.json"
);
const WORKER_INDEX_PATH = path.join(
  REPO_ROOT,
  "workers/economic-snapshot-refresh/src/index.ts"
);
const WORKER_BCCH_PATH = path.join(
  REPO_ROOT,
  "workers/economic-snapshot-refresh/src/sources/bcchSiete.ts"
);
const EDITORIAL_REFRESH_PATH = path.join(
  REPO_ROOT,
  "scripts/refresh-editorial-volatile-data.mjs"
);

const MINDICADOR_LABEL = "mindicador.cl";

const HISTORICAL_SII_UTM_SOURCE = {
  label: "Servicio de Impuestos Internos (SII)",
  url: "https://www.sii.cl/valores_y_fechas/utm/utm2026.htm",
  before: "2026-12-09",
};

// Current registry provider per editorial dataset. The SII label is accepted
// only as the origin of an editorial snapshot observed before the BCCh provider
// transition; it does not describe the current effective provider for UTM/UTA.
// mindicadorFallback follows current redistribution policy, not the legacy
// 2026-05 Worker implementation.
const EXPECTED = {
  "economic.uf.value": {
    canonicalProvider: "Banco Central de Chile",
    mindicadorFallback: false,
  },
  "economic.utm.value": {
    canonicalProvider: "Banco Central de Chile",
    canonicalUrlIncludes: "F073.UTR.PRE.Z.M",
    mindicadorFallback: false,
    historicalSource: HISTORICAL_SII_UTM_SOURCE,
  },
  "economic.uta.value": {
    canonicalProvider: "Banco Central de Chile",
    canonicalUrlIncludes: "F073.UTR.PRE.Z.M",
    mindicadorFallback: false,
    historicalSource: HISTORICAL_SII_UTM_SOURCE,
  },
  "economic.ipc.monthly_variation": {
    canonicalProvider: "Instituto Nacional de Estadísticas (INE)",
    mindicadorFallback: true,
  },
  "economic.afc.monthly_taxable_cap_uf": {
    canonicalProvider: "Superintendencia de Pensiones",
    mindicadorFallback: false,
  },
  "pensions.previsional.monthly_taxable_cap_uf": {
    canonicalProvider: "Superintendencia de Pensiones",
    mindicadorFallback: false,
  },
};

const CURRENT_BCCH_PROVENANCE = {
  uf: "F073.UFF.PRE.Z.D",
  dolar: "F073.TCO.PRE.Z.D",
  utm: "F073.UTR.PRE.Z.M",
};

// Worker wiring that must remain present so official sourcing is not silently dropped.
const WORKER_REQUIRED = {
  [WORKER_BCCH_PATH]: [
    "BCCH_SERIES",
    "F073.UFF.PRE.Z.D",
    "F073.TCO.PRE.Z.D",
    "F073.UTR.PRE.Z.M",
  ],
  [WORKER_INDEX_PATH]: [
    "fetchUfOverride",
    "fetchUsdOverride",
    "fetchUtmOverride",
    "fetchIpcOverride",
    "createIneIpcFetcher",
    "fetchBcchMonthValue(bcchCredentials, BCCH_SERIES.UTM, year, 12)",
  ],
};

function readJson(filePath) {
  return JSON.parse(readFileSync(filePath, "utf8"));
}

function isMindicador(label, url) {
  return (
    (label && label.toLowerCase().includes("mindicador")) ||
    (url && url.toLowerCase().includes("mindicador.cl"))
  );
}

function main() {
  const errors = [];
  const registry = readJson(REGISTRY_PATH);
  const snapshot = readJson(SNAPSHOT_PATH);
  const economicSnapshot = readJson(ECONOMIC_SNAPSHOT_PATH);
  const editorialRefresh = readFileSync(EDITORIAL_REFRESH_PATH, "utf8");
  const economicBuilderStart = editorialRefresh.indexOf(
    "function buildEconomicDatasets"
  );
  const economicBuilderEnd = editorialRefresh.indexOf(
    "function extractAfpUnoDataset",
    economicBuilderStart
  );
  const economicBuilder = editorialRefresh.slice(
    economicBuilderStart,
    economicBuilderEnd
  );
  const afpExtractorStart = editorialRefresh.indexOf(
    "function extractAfpUnoDataset"
  );
  const afpExtractorEnd = editorialRefresh.indexOf(
    "async function fetchAfpDatasetsWithFallback",
    afpExtractorStart
  );
  const afpExtractor = editorialRefresh.slice(
    afpExtractorStart,
    afpExtractorEnd
  );

  if (
    economicBuilderStart < 0 ||
    economicBuilderEnd < 0 ||
    !economicBuilder.includes("lastObservedAt: resolveLastObservedAt") ||
    /lastObservedAt:\s*observedAt/.test(economicBuilder) ||
    afpExtractorStart < 0 ||
    afpExtractorEnd < 0 ||
    !afpExtractor.includes("resolveLastObservedAt") ||
    /lastObservedAt:\s*observedAt/.test(afpExtractor)
  ) {
    errors.push(
      "Editorial refresh: capture dates must not be presented as economic/AFP source observation dates; use a source date or preserve the prior observation when unchanged."
    );
  }

  for (const [datasetId, expected] of Object.entries(EXPECTED)) {
    const meta = registry.datasets?.[datasetId];
    if (!meta) {
      errors.push(`Registry: dataset "${datasetId}" missing.`);
      continue;
    }
    const canonical = meta.canonicalSource;
    if (!canonical || !canonical.label || !canonical.url) {
      errors.push(
        `Registry: dataset "${datasetId}" must declare a canonicalSource with label and url.`
      );
      continue;
    }

    // 1. Registry describes the current effective provider (not the legal issuer).
    if (canonical.label !== expected.canonicalProvider) {
      errors.push(
        `Registry: "${datasetId}" canonical source is "${canonical.label}", expected current provider "${expected.canonicalProvider}".`
      );
    }
    if (
      expected.canonicalUrlIncludes &&
      !canonical.url.includes(expected.canonicalUrlIncludes)
    ) {
      errors.push(
        `Registry: "${datasetId}" source URL must identify ${expected.canonicalUrlIncludes}.`
      );
    }

    // 2. Canonical source must never be mindicador.cl.
    if (isMindicador(canonical.label, canonical.url)) {
      errors.push(
        `Registry: "${datasetId}" uses mindicador.cl as the canonical source; it must be a fallback only.`
      );
    }

    // 3. mindicador.cl present as a fallback where the Worker mirrors it.
    const fallbacks = Array.isArray(meta.fallbackSources) ? meta.fallbackSources : [];
    const hasMindicadorFallback = fallbacks.some(s => isMindicador(s.label, s.url));
    if (expected.mindicadorFallback && !hasMindicadorFallback) {
      errors.push(
        `Registry: "${datasetId}" should list ${MINDICADOR_LABEL} in fallbackSources.`
      );
    }
    if (!expected.mindicadorFallback && hasMindicadorFallback) {
      errors.push(
        `Registry: "${datasetId}" must not list ${MINDICADOR_LABEL} as a publishable fallback.`
      );
    }

    // 4. Emitted snapshot attribution matches the registry canonical source.
    const emitted = snapshot.datasets?.[datasetId];
    if (!emitted) {
      errors.push(`Snapshot: dataset "${datasetId}" missing — run editorial:volatile-data:refresh.`);
      continue;
    }
    const isHistoricalSiiSource =
      expected.historicalSource &&
      emitted.lastObservedAt < expected.historicalSource.before &&
      emitted.sourceLabel === expected.historicalSource.label &&
      emitted.sourceUrl === expected.historicalSource.url;
    if (emitted.sourceLabel !== canonical.label && !isHistoricalSiiSource) {
      errors.push(
        `Snapshot: "${datasetId}" sourceLabel is "${emitted.sourceLabel}", expected current provider "${canonical.label}" or an explicitly dated historical source.`
      );
    }
    if (emitted.sourceUrl !== canonical.url && !isHistoricalSiiSource) {
      errors.push(
        `Snapshot: "${datasetId}" sourceUrl is "${emitted.sourceUrl}", expected current provider URL "${canonical.url}" or an explicitly dated historical source.`
      );
    }
    if (isMindicador(emitted.sourceLabel, emitted.sourceUrl)) {
      errors.push(
        `Snapshot: "${datasetId}" still attributes the value to mindicador.cl.`
      );
    }
  }

  // 5. The published economic snapshot records the actual provider and series.
  for (const [indicator, series] of Object.entries(CURRENT_BCCH_PROVENANCE)) {
    const provenance = economicSnapshot.provenance?.[indicator];
    if (!provenance) {
      errors.push(`Economic snapshot: provenance for "${indicator}" is missing.`);
      continue;
    }
    if (provenance.primarySource !== "BCCh") {
      errors.push(
        `Economic snapshot: "${indicator}" effective provider is "${provenance.primarySource}", expected BCCh.`
      );
    }
    if (!provenance.sourceUrl?.includes(`timeseries=${series}`)) {
      errors.push(
        `Economic snapshot: "${indicator}" source URL must identify BCCh series ${series}.`
      );
    }
    if (!["primary", "carry-forward"].includes(provenance.status)) {
      errors.push(
        `Economic snapshot: "${indicator}" status "${provenance.status}" is not an accredited BCCh publication state.`
      );
    }
  }

  // 6. Worker still wires the official overrides.
  for (const [filePath, needles] of Object.entries(WORKER_REQUIRED)) {
    let source;
    try {
      source = readFileSync(filePath, "utf8");
    } catch {
      errors.push(`Worker: cannot read ${path.relative(REPO_ROOT, filePath)}.`);
      continue;
    }
    for (const needle of needles) {
      if (!source.includes(needle)) {
        errors.push(
          `Worker: ${path.relative(REPO_ROOT, filePath)} no longer references "${needle}"; official sourcing may be dropped.`
        );
      }
    }
  }

  if (errors.length > 0) {
    console.error(`[check-economic-source-consistency] FAIL: ${errors.length} issue(s)`);
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  console.log(
    `[check-economic-source-consistency] OK: ${Object.keys(EXPECTED).length} registry datasets aligned; UF, UTM, UTA, and dollar provenance match ADR-20261209 and DATA_SOURCE_LICENSES (historical SII UTM/UTA attribution preserved only before the provider transition).`
  );
}

main();
