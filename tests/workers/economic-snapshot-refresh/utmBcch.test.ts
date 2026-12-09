import { beforeEach, describe, expect, it, vi } from "vitest";

const govFetchMock = vi.fn();
vi.mock("../../../workers/economic-snapshot-refresh/src/govFetch", () => ({
  govFetch: (...args: unknown[]) => govFetchMock(...args),
  readLatin1: async (response: Response) => response.text(),
  DEFAULT_HEADERS: {},
}));

import {
  BCCH_SERIES,
  BCCH_UTM_LOOKBACK_DAYS,
  bcchSeriesProvenanceUrl,
  fetchBcchLatest,
  fetchBcchMonthValue,
} from "../../../workers/economic-snapshot-refresh/src/sources/bcchSiete";
import {
  buildSnapshot,
  type MindicadorApiResponse,
} from "../../../workers/economic-snapshot-refresh/src/buildSnapshot";

// ADR-20261210: la UTM sale del BCCh (F073.UTR.PRE.Z.M). Sin proveedor oficial no
// se republica un valor del agregador ni del SII: se arrastra el último publicado.

const CREDS = { user: "u-secret", password: "p-secret" };
const now = new Date("2026-12-09T12:00:00.000Z");
const api: MindicadorApiResponse = {
  fecha: "2026-12-09T03:00:00.000Z",
  uf: { valor: 41501.94, fecha: "2026-12-09T03:00:00.000Z" },
  // Valor distinto a propósito: si aparece en la UTM publicada, se republicó el agregador.
  utm: { valor: 11111, fecha: "2026-12-01T03:00:00.000Z" },
  ipc: { valor: 0.6, fecha: "2026-11-01T03:00:00.000Z" },
  tmc: { valor: 3.49 },
  dolar: { valor: 1028.39, fecha: "2026-12-09T03:00:00.000Z" },
};
const base = {
  fetchApi: async () => api,
  fetchDecemberUtm: async () => 69542,
  now: () => now,
};

function bcchBody(obs: [string, string][]) {
  return JSON.stringify({
    Codigo: 0,
    Descripcion: "Success",
    Series: {
      seriesId: BCCH_SERIES.UTM,
      Obs: obs.map(([d, v]) => ({ indexDateString: d, value: v, statusCode: "OK" })),
    },
  });
}

beforeEach(() => govFetchMock.mockReset());

describe("serie UTM del BCCh", () => {
  it("usa la serie mensual oficial y una URL de procedencia sin credenciales", () => {
    expect(BCCH_SERIES.UTM).toBe("F073.UTR.PRE.Z.M");
    const url = bcchSeriesProvenanceUrl(BCCH_SERIES.UTM);
    expect(url).toContain("F073.UTR.PRE.Z.M");
    expect(url).not.toMatch(/user=|pass=/);
  });

  it("la ventana de consulta cubre un mes completo y devuelve la observación del 1 del mes", async () => {
    expect(BCCH_UTM_LOOKBACK_DAYS).toBeGreaterThanOrEqual(31);
    govFetchMock.mockResolvedValue(new Response(bcchBody([["01-12-2026", "72802"]])));
    const reading = await fetchBcchLatest(CREDS, BCCH_SERIES.UTM, {
      lookbackDays: BCCH_UTM_LOOKBACK_DAYS,
    });
    expect(reading).toEqual({ value: 72802, dateIso: "2026-12-01" });
    const requested = String(govFetchMock.mock.calls[0]![0]);
    expect(requested).toContain("timeseries=F073.UTR.PRE.Z.M");
  });

  it("obtiene la UTM de diciembre de un año dado y rechaza respuestas sin ese mes", async () => {
    govFetchMock.mockResolvedValueOnce(new Response(bcchBody([["01-12-2025", "69542"]])));
    expect(await fetchBcchMonthValue(CREDS, BCCH_SERIES.UTM, 2025, 12)).toEqual({
      value: 69542,
      dateIso: "2025-12-01",
    });
    govFetchMock.mockResolvedValueOnce(new Response(bcchBody([["01-11-2025", "69542"]])));
    expect(await fetchBcchMonthValue(CREDS, BCCH_SERIES.UTM, 2025, 12)).toBeNull();
    govFetchMock.mockResolvedValueOnce(new Response("not json"));
    expect(await fetchBcchMonthValue(CREDS, BCCH_SERIES.UTM, 2025, 12)).toBeNull();
  });
});

describe("buildSnapshot: proveedor y trazabilidad de la UTM", () => {
  const bcchOverride = async () => ({
    value: 72802,
    dateIso: "2026-12-01",
    sourceUrl: bcchSeriesProvenanceUrl(BCCH_SERIES.UTM),
    primarySource: "BCCh" as const,
  });

  it("registra BCCh como proveedor primario con serie trazable y sin credenciales", async () => {
    const snap = await buildSnapshot({ ...base, fetchUtmOverride: bcchOverride });
    expect(snap.utm).toBe(72802);
    expect(snap.indicatorUpdatedAt.utm).toBe("2026-12-01");
    expect(snap.provenance?.utm.primarySource).toBe("BCCh");
    expect(snap.provenance?.utm.status).toBe("primary");
    expect(snap.provenance?.utm.sourceUrl).toContain("F073.UTR.PRE.Z.M");
    expect(JSON.stringify(snap)).not.toMatch(/u-secret|p-secret|pass=/);
  });

  it("si el BCCh falla arrastra el último valor publicado y NO republica el agregador", async () => {
    for (const fetchUtmOverride of [async () => null, async () => { throw new Error("boom"); }]) {
      const snap = await buildSnapshot({
        ...base,
        fetchUtmOverride,
        previousUtm: {
          value: 72440,
          dateIso: "2026-11-01",
          sourceUrl: bcchSeriesProvenanceUrl(BCCH_SERIES.UTM),
          primarySource: "BCCh",
        },
      });
      expect(snap.utm).toBe(72440);
      expect(snap.utm).not.toBe(11111);
      expect(snap.indicatorUpdatedAt.utm).toBe("2026-11-01"); // la antigüedad real sigue visible
      expect(snap.provenance?.utm.status).toBe("carry-forward");
      expect(snap.provenance?.utm.primarySource).toBe("BCCh");
    }
  });

  it("sin valor previo ni BCCh conserva el respaldo heredado, marcado como fallback", async () => {
    const snap = await buildSnapshot({ ...base, fetchUtmOverride: async () => null });
    expect(snap.utm).toBe(11111);
    expect(snap.provenance?.utm.status).toBe("fallback");
  });

  it("un valor previo inválido no se arrastra", async () => {
    const snap = await buildSnapshot({
      ...base,
      fetchUtmOverride: async () => null,
      previousUtm: { value: 0 },
    });
    expect(snap.provenance?.utm.status).toBe("fallback");
  });
});
