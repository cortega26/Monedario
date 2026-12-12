import { spawnSync } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";

const scriptPath = path.resolve("scripts/check-economic-source-consistency.mjs");
const roots: string[] = [];

function writeJson(root: string, relativePath: string, value: unknown) {
  const target = path.join(root, relativePath);
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(target, JSON.stringify(value));
}

function createRoot({
  currentUtmProvider = "BCCh",
  editorialUtmObservedAt = "2026-11-22",
  editorialUtaProvider = "Banco Central de Chile",
  editorialUtaSourceLabel = "Banco Central de Chile",
  editorialUtaObservedAt = "2026-12-11",
  utaWorkerSource = "fetchBcchMonthValue(bcchCredentials, BCCH_SERIES.UTM, year, 12)",
  economicObservationResolver = "resolveLastObservedAt",
  afpObservationResolver = "resolveLastObservedAt",
}: {
  currentUtmProvider?: string;
  editorialUtmObservedAt?: string;
  editorialUtaProvider?: string;
  editorialUtaSourceLabel?: string;
  editorialUtaObservedAt?: string;
  utaWorkerSource?: string;
  economicObservationResolver?: string;
  afpObservationResolver?: string;
} = {}) {
  const root = mkdtempSync(path.join(os.tmpdir(), "economic-source-"));
  roots.push(root);

  const bcchUrl =
    "https://si3.bcentral.cl/SieteRestWS/SieteRestWS.ashx?function=GetSeries&timeseries=";
  const siiUrl = "https://www.sii.cl/valores_y_fechas/utm/utm2026.htm";
  const registry = {
    datasets: {
      "economic.uf.value": {
        canonicalSource: {
          label: "Banco Central de Chile",
          url: `${bcchUrl}F073.UFF.PRE.Z.D`,
        },
        fallbackSources: [],
      },
      "economic.utm.value": {
        canonicalSource: {
          label: "Banco Central de Chile",
          url: `${bcchUrl}F073.UTR.PRE.Z.M`,
        },
        fallbackSources: [],
      },
      "economic.uta.value": {
        canonicalSource: {
          label: editorialUtaProvider,
          url: `${bcchUrl}F073.UTR.PRE.Z.M`,
        },
        fallbackSources: [],
      },
      "economic.ipc.monthly_variation": {
        canonicalSource: {
          label: "Instituto Nacional de Estadísticas (INE)",
          url: "https://www.ine.gob.cl/",
        },
        fallbackSources: [{ label: "mindicador.cl", url: "https://mindicador.cl/api" }],
      },
      "economic.afc.monthly_taxable_cap_uf": {
        canonicalSource: {
          label: "Superintendencia de Pensiones",
          url: "https://www.spensiones.cl/",
        },
        fallbackSources: [],
      },
      "pensions.previsional.monthly_taxable_cap_uf": {
        canonicalSource: {
          label: "Superintendencia de Pensiones",
          url: "https://www.spensiones.cl/",
        },
        fallbackSources: [],
      },
    },
  };

  const historicalUtm = {
    label: "Valor UTM",
    value: 72440,
    unit: "clp",
    lastObservedAt: editorialUtmObservedAt,
    reviewTriggerDate: "2026-11-01",
    sourceUrl: siiUrl,
    sourceLabel: "Servicio de Impuestos Internos (SII)",
  };
  const datasets = Object.fromEntries(
    Object.entries(registry.datasets).map(([id, meta]) => [
      id,
      {
        label: id,
        value: 1,
        unit: "clp",
        lastObservedAt: "2026-12-11",
        reviewTriggerDate: "2026-12-11",
        sourceUrl: meta.canonicalSource.url,
        sourceLabel: meta.canonicalSource.label,
      },
    ])
  );
  datasets["economic.utm.value"] = historicalUtm;
  datasets["economic.uta.value"] = {
    ...datasets["economic.uta.value"],
    lastObservedAt: editorialUtaObservedAt,
    sourceUrl:
      editorialUtaSourceLabel === "Servicio de Impuestos Internos (SII)"
        ? siiUrl
        : `${bcchUrl}F073.UTR.PRE.Z.M`,
    sourceLabel: editorialUtaSourceLabel,
  };

  writeJson(root, "src/config/editorial-volatile-data-registry.json", registry);
  writeJson(root, "src/infrastructure/editorial/editorial-volatile-data.snapshot.json", {
    datasets,
  });
  writeJson(root, "src/infrastructure/economic/economic-parameters.snapshot.json", {
    provenance: {
      uf: {
        primarySource: "BCCh",
        sourceUrl: `${bcchUrl}F073.UFF.PRE.Z.D`,
        status: "primary",
      },
      dolar: {
        primarySource: "BCCh",
        sourceUrl: `${bcchUrl}F073.TCO.PRE.Z.D`,
        status: "primary",
      },
      utm: {
        primarySource: currentUtmProvider,
        sourceUrl: `${bcchUrl}F073.UTR.PRE.Z.M`,
        status: "primary",
      },
    },
  });

  const workerIndex = path.join(
    root,
    "workers/economic-snapshot-refresh/src/index.ts"
  );
  const workerSource = path.join(
    root,
    "workers/economic-snapshot-refresh/src/sources/bcchSiete.ts"
  );
  mkdirSync(path.dirname(workerIndex), { recursive: true });
  mkdirSync(path.dirname(workerSource), { recursive: true });
  writeFileSync(
    workerIndex,
    `fetchUfOverride fetchUsdOverride fetchUtmOverride fetchIpcOverride createIneIpcFetcher ${utaWorkerSource}`
  );
  writeFileSync(
    workerSource,
    "BCCH_SERIES F073.UFF.PRE.Z.D F073.TCO.PRE.Z.D F073.UTR.PRE.Z.M"
  );
  const editorialRefresh = path.join(
    root,
    "scripts/refresh-editorial-volatile-data.mjs"
  );
  mkdirSync(path.dirname(editorialRefresh), { recursive: true });
  writeFileSync(
    editorialRefresh,
    `function buildEconomicDatasets() { lastObservedAt: ${economicObservationResolver}(); }\nfunction extractAfpUnoDataset() { lastObservedAt: ${afpObservationResolver}(); }\nasync function fetchAfpDatasetsWithFallback() {}`
  );
  return root;
}

function runChecker(root: string) {
  const result = spawnSync(process.execPath, [scriptPath], {
    encoding: "utf8",
    env: { ...process.env, ECONOMIC_SOURCE_ROOT: root },
  });
  return {
    status: result.status,
    error: result.error?.message,
    output: `${result.stdout}${result.stderr}`,
  };
}

afterEach(() => {
  for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true });
});

describe("check-economic-source-consistency", () => {
  it("accepts current BCCh provenance while retaining the pre-transition SII record", () => {
    const result = runChecker(createRoot());
    expect(result.status).toBe(0);
  });

  it("rejects a current UTM value attributed to the former SII provider", () => {
    const result = runChecker(createRoot({ currentUtmProvider: "SII" }));
    expect(result.status).toBe(1);
  });

  it("rejects a post-transition editorial snapshot that still says SII", () => {
    const result = runChecker(
      createRoot({ editorialUtmObservedAt: "2026-12-11" })
    );
    expect(result.status).toBe(1);
  });

  it("rejects SII as the current UTA provider in the registry", () => {
    const result = runChecker(
      createRoot({ editorialUtaProvider: "Servicio de Impuestos Internos (SII)" })
    );
    expect(result.error).toBeUndefined();
    expect(result.status).toBe(1);
  });

  it("accepts explicitly dated historical SII UTA provenance before the transition", () => {
    const result = runChecker(
      createRoot({
        editorialUtaSourceLabel: "Servicio de Impuestos Internos (SII)",
        editorialUtaObservedAt: "2026-11-22",
      })
    );
    expect(result.status).toBe(0);
  });

  it("rejects historical SII UTA provenance observed after the transition", () => {
    const result = runChecker(
      createRoot({
        editorialUtaSourceLabel: "Servicio de Impuestos Internos (SII)",
        editorialUtaObservedAt: "2026-12-11",
      })
    );
    expect(result.status).toBe(1);
  });

  it("requires the Worker to derive UTA from BCCh December UTM", () => {
    const result = runChecker(createRoot({ utaWorkerSource: "" }));
    expect(result.error).toBeUndefined();
    expect(result.status).toBe(1);
  });

  it("rejects economic refresh logic that labels capture time as source observation", () => {
    const result = runChecker(
      createRoot({ economicObservationResolver: "observedAt" })
    );
    expect(result.error).toBeUndefined();
    expect(result.status).toBe(1);
  });

  it("rejects AFP refresh logic that labels capture time as source observation", () => {
    const result = runChecker(
      createRoot({ afpObservationResolver: "observedAt" })
    );
    expect(result.error).toBeUndefined();
    expect(result.status).toBe(1);
  });
});
