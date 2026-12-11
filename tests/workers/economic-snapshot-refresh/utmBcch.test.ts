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
  UnaccreditedPublicationError,
  type EconomicSnapshot,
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

const bcch = (url: string) => ({ primarySource: "BCCh" as const, sourceUrl: url, status: "primary" as const });
const accreditedPrevious = (): Partial<EconomicSnapshot> => ({
  uf: 41_000.5,
  utm: 72_440,
  dolar: 1_000.1,
  uta: 69_542 * 12,
  indicatorUpdatedAt: { uf: "2026-12-08", utm: "2026-11-01", dolar: "2026-12-08" },
  provenance: {
    uf: bcch("https://bcch.example/uf"),
    dolar: bcch("https://bcch.example/usd"),
    utm: { ...bcch("https://bcch.example/utm"), verifiedAt: "x" },
    uta: { status: "primary", referenceYear: 2025, referenceDate: "2025-12-01" },
  } as EconomicSnapshot["provenance"],
});
// Estado publicado hoy en producción: UTM del SII, UF/dólar sin procedencia registrada.
const legacyPrevious = (): Partial<EconomicSnapshot> => ({
  uf: 41_000.5,
  utm: 72_440,
  dolar: 1_000.1,
  indicatorUpdatedAt: { uf: "2026-12-08", utm: "2026-11-01", dolar: "2026-12-08" },
  provenance: {
    utm: {
      primarySource: "SII",
      sourceUrl: "https://www.sii.cl/valores_y_fechas/utm/utm2026.htm",
      status: "primary",
      verifiedAt: "x",
    },
    uta: { status: "primary", referenceYear: 2025, referenceDate: "2025-12-01" },
  } as EconomicSnapshot["provenance"],
});

const official = {
  fetchUfOverride: async () => ({ value: 41_501.94, dateIso: "2026-12-09" }),
  fetchUsdOverride: async () => ({ value: 1_028.39, dateIso: "2026-12-09" }),
};
const down = async () => null;
const bcchUtm = (dateIso: string, value = 72_802) => async () => ({
  value,
  dateIso,
  sourceUrl: bcchSeriesProvenanceUrl(BCCH_SERIES.UTM),
  primarySource: "BCCh" as const,
});

describe("buildSnapshot: UTM del BCCh, mes de la observación y trazabilidad", () => {
  it("observación del mes actual: primaria, con serie trazable y sin credenciales", async () => {
    const snap = await buildSnapshot({ ...base, ...official, fetchUtmOverride: bcchUtm("2026-12-01") });
    expect(snap.utm).toBe(72_802);
    expect(snap.indicatorUpdatedAt.utm).toBe("2026-12-01");
    expect(snap.provenance?.utm).toMatchObject({ primarySource: "BCCh", status: "primary" });
    expect(snap.provenance?.utm.sourceUrl).toContain("F073.UTR.PRE.Z.M");
    expect(JSON.stringify(snap)).not.toMatch(/u-secret|p-secret|pass=/);
  });

  it("una respuesta del mes anterior NO se clasifica como observación vigente (primary-stale, fecha real)", async () => {
    const snap = await buildSnapshot({ ...base, ...official, fetchUtmOverride: bcchUtm("2026-11-01", 72_440) });
    expect(snap.utm).toBe(72_440);
    expect(snap.indicatorUpdatedAt.utm).toBe("2026-11-01");
    expect(snap.provenance?.utm.status).toBe("primary-stale");
    expect(snap.provenance?.utm.status).not.toBe("primary");
  });

  it("el mes se mide en hora de Chile: 00:30 UTC del 1-dic aún es noviembre allí y el valor de diciembre cuenta como vigente", async () => {
    const early = new Date("2026-12-01T00:30:00.000Z");
    const snap = await buildSnapshot({ ...base, now: () => early, ...official, fetchUtmOverride: bcchUtm("2026-12-01") });
    expect(snap.provenance?.utm.status).toBe("primary");
    const stale = await buildSnapshot({ ...base, now: () => early, ...official, fetchUtmOverride: bcchUtm("2026-11-01", 72_440) });
    expect(stale.provenance?.utm.status).toBe("primary");
  });

  it("BCCh caído con valor previo de procedencia BCCh: carry-forward con fecha y traza originales, nunca el agregador", async () => {
    for (const fetchUtmOverride of [down, async () => { throw new Error("boom"); }]) {
      const snap = await buildSnapshot({ ...base, ...official, fetchUtmOverride, previousSnapshot: accreditedPrevious() });
      expect(snap.utm).toBe(72_440);
      expect(snap.utm).not.toBe(11_111);
      expect(snap.indicatorUpdatedAt.utm).toBe("2026-11-01");
      expect(snap.provenance?.utm).toMatchObject({ primarySource: "BCCh", status: "carry-forward", sourceUrl: "https://bcch.example/utm" });
    }
  });

  it("transición desde el snapshot actual (UTM del SII) con BCCh caído: se rechaza la publicación, no se republica el SII", async () => {
    await expect(
      buildSnapshot({ ...base, ...official, fetchUtmOverride: down, previousSnapshot: legacyPrevious() })
    ).rejects.toThrow(UnaccreditedPublicationError);
  });

  it("transición con BCCh disponible: el primer run reemplaza la procedencia SII por BCCh", async () => {
    const snap = await buildSnapshot({ ...base, ...official, fetchUtmOverride: bcchUtm("2026-12-01"), previousSnapshot: legacyPrevious() });
    expect(snap.provenance?.utm.primarySource).toBe("BCCh");
    expect(snap.provenance?.uf?.status).toBe("primary");
    expect(snap.provenance?.dolar?.status).toBe("primary");
  });

  it("sin credenciales (sin override) y sin valor previo: se rechaza; con valor previo acreditado: carry-forward", async () => {
    await expect(buildSnapshot({ ...base, previousSnapshot: null })).rejects.toThrow(UnaccreditedPublicationError);
    await expect(buildSnapshot({ ...base })).rejects.toThrow(UnaccreditedPublicationError);
    const snap = await buildSnapshot({ ...base, previousSnapshot: accreditedPrevious() });
    expect(snap.provenance?.utm.status).toBe("carry-forward");
    expect(snap.provenance?.uf?.status).toBe("carry-forward");
    expect(snap.provenance?.dolar?.status).toBe("carry-forward");
  });

  it("un valor previo inválido (0) no se arrastra", async () => {
    const prev = accreditedPrevious();
    prev.utm = 0;
    await expect(
      buildSnapshot({ ...base, ...official, fetchUtmOverride: down, previousSnapshot: prev })
    ).rejects.toThrow(UnaccreditedPublicationError);
  });
});

describe("buildSnapshot: mismo criterio para UF y dólar observado", () => {
  const utmOk = { fetchUtmOverride: bcchUtm("2026-12-01") };

  it("BCCh caído: carry-forward del valor previo con su fecha y procedencia, nunca el agregador", async () => {
    const snap = await buildSnapshot({ ...base, ...utmOk, fetchUfOverride: down, fetchUsdOverride: down, previousSnapshot: accreditedPrevious() });
    expect(snap.uf).toBe(41_000.5);
    expect(snap.uf).not.toBe(api.uf!.valor);
    expect(snap.dolar).toBe(1_000.1);
    expect(snap.indicatorUpdatedAt.uf).toBe("2026-12-08");
    expect(snap.provenance?.uf).toEqual({ primarySource: "BCCh", sourceUrl: "https://bcch.example/uf", status: "carry-forward" });
  });

  it("valor previo sin procedencia registrada (estado actual) o inexistente: se rechaza", async () => {
    await expect(
      buildSnapshot({ ...base, ...utmOk, fetchUfOverride: down, fetchUsdOverride: official.fetchUsdOverride, previousSnapshot: legacyPrevious() })
    ).rejects.toThrow(/UF/);
    await expect(
      buildSnapshot({ ...base, ...utmOk, fetchUfOverride: official.fetchUfOverride, fetchUsdOverride: down, previousSnapshot: legacyPrevious() })
    ).rejects.toThrow(/Dolar/);
  });

  it("el dólar nunca publicado se omite sin error", async () => {
    const prev = accreditedPrevious();
    delete prev.dolar;
    delete prev.provenance!.dolar;
    const snap = await buildSnapshot({ ...base, ...utmOk, fetchUfOverride: official.fetchUfOverride, fetchUsdOverride: down, previousSnapshot: prev });
    expect(snap.dolar).toBeUndefined();
    expect(snap.provenance).not.toHaveProperty("dolar");
  });
});

describe("buildSnapshot: UTA", () => {
  const ok = { ...official, fetchUtmOverride: bcchUtm("2026-12-01") };
  it("sin diciembre del BCCh conserva el UTA ya publicado para ese año de referencia", async () => {
    const snap = await buildSnapshot({ ...base, ...ok, fetchDecemberUtm: async () => null, previousSnapshot: accreditedPrevious() });
    expect(snap.uta).toBe(69_542 * 12);
    expect(snap.provenance?.uta.status).toBe("primary");
  });
  it("si el UTA previo es de otro año se aproxima con la UTM vigente y se marca fallback", async () => {
    const prev = accreditedPrevious();
    prev.provenance!.uta.referenceYear = 2024;
    const snap = await buildSnapshot({ ...base, ...ok, fetchDecemberUtm: async () => null, previousSnapshot: prev });
    expect(snap.uta).toBe(72_802 * 12);
    expect(snap.provenance?.uta.status).toBe("fallback");
  });
});
