import { DEFAULT_HEADERS } from "./govFetch";
import { parseSiiUtm, siiUtmPageUrl } from "./sources/siiUtm";
import { BCCH_SERIES, bcchSeriesProvenanceUrl } from "./sources/bcchSiete";

const DEFAULT_AFC_MONTHLY_TAXABLE_CAP_UF = 135.2;
const DEFAULT_PENSION_AND_HEALTH_MONTHLY_TAXABLE_CAP_UF = 90;
const DEFAULT_TMC_FALLBACK = 3.49;
// Ingreso Mínimo Mensual — managed legal constant. Reajuste despachado a ley el
// 2026-06-16, vigente retroactivo desde 2026-05-01 ($553.553). mindicador.cl no
// entrega el IMM, por lo que se mantiene aquí. Al reajustarse, actualiza valor y fecha.
// Mirror of src/domain/economic/immConstants.ts DEFAULT_IMM (separate Worker bundle). Keep in sync.
const DEFAULT_IMM = 553_553;
const DEFAULT_IMM_EFFECTIVE_DATE = "2026-05-01";

export interface MindicadorIndicator {
  valor?: number;
  fecha?: string;
}

export interface MindicadorApiResponse {
  fecha?: string;
  uf?: MindicadorIndicator;
  utm?: MindicadorIndicator;
  ipc?: MindicadorIndicator;
  tmc?: MindicadorIndicator;
  dolar?: MindicadorIndicator;
}

export interface UtmSerieEntry {
  fecha?: string;
  valor?: number;
}

export interface UtmSerieResponse {
  serie?: UtmSerieEntry[];
}

export interface PrevIndicatorEntry {
  valor: number;
  fecha: string;
}

export type SnapshotSource =
  | "mindicador.cl/api"
  | "snapshot.carry-forward";

export interface EconomicSnapshot {
  uf: number;
  utm: number;
  uta: number;
  ipc: number;
  tmc: number;
  dolar?: number;
  imm: number;
  immEffectiveDate: string;
  afcTopes: { monthlyTaxableCapUf: number };
  previsionalTopes: { pensionAndHealthMonthlyTaxableCapUf: number };
  indicatorUpdatedAt: {
    uf?: string;
    utm?: string;
    ipc?: string;
    tmc?: string;
    dolar?: string;
    uta?: string;
  };
  /** Previous-period values for delta display. Populated by mergePrev; absent on first run. */
  prev?: {
    uf?: PrevIndicatorEntry;
    utm?: PrevIndicatorEntry;
    dolar?: PrevIndicatorEntry;
  };
  lastUpdated: string;
  capturedAt: string;
  /**
   * `mindicador.cl/api` on a normal run; `snapshot.carry-forward` when the
   * aggregator was unreachable and the base payload had to be rebuilt from the
   * last committed snapshot (daily values still come from the BCCh/SII/INE
   * overrides). A later clean run flips it back.
   */
  source: SnapshotSource;
  provenance?: {
    utm: {
      /** Official provider of the published UTM. "SII" only appears in snapshots written before ADR-20261209-utm-bcch-primary. */
      primarySource: UtmPrimarySource;
      /** Credential-free URL identifying the exact series the value came from. */
      sourceUrl: string;
      /**
       * `primary`: BCCh observation of the current month.
       * `primary-stale`: BCCh observation of an EARLIER month (real date kept; never labelled current).
       * `carry-forward`: BCCh unavailable; the previous value, whose accredited provenance is BCCh,
       * is kept with its original observation date.
       */
      status: "primary" | "primary-stale" | "carry-forward";
      verifiedAt: string;
    };
    uta: {
      status: "primary" | "fallback";
      referenceYear: number;
      referenceDate: string;
    };
    /** Per-indicator traceability (ADR-20261209-utm-bcch-primary). Additive. */
    uf?: IndicatorProvenance;
    dolar?: IndicatorProvenance;
  };
}

export interface IndicatorProvenance {
  primarySource: "BCCh";
  sourceUrl: string;
  status: "primary" | "carry-forward";
}

export type UtmPrimarySource = "BCCh" | "SII";

/** Generic shape for a single-indicator authoritative override. */
export interface IndicatorOverride {
  value: number;
  /** ISO date for the observation. For IPC, this is the first day of the
   *  reference month (e.g. "2026-04-01"). For UF/USD, the calendar day. */
  dateIso: string;
}

/** @deprecated Use IndicatorOverride. Retained for backwards-compatible callers. */
export type IpcOverride = IndicatorOverride;

export interface BuildSnapshotDeps {
  fetchApi: () => Promise<MindicadorApiResponse>;
  fetchDecemberUtm: (year: number) => Promise<number | null>;
  now: () => Date;
  /** Optional authoritative IPC source (INE). Overrides mindicador.cl when present. */
  fetchIpcOverride?: () => Promise<IndicatorOverride | null>;
  /** Authoritative UF source (BCCh F073.UFF.PRE.Z.D). */
  fetchUfOverride?: () => Promise<(IndicatorOverride & { sourceUrl?: string }) | null>;
  /** Authoritative USD observado source (BCCh F073.TCO.PRE.Z.D). */
  fetchUsdOverride?: () => Promise<(IndicatorOverride & { sourceUrl?: string }) | null>;
  /** Authoritative UTM source (BCCh F073.UTR.PRE.Z.M). */
  fetchUtmOverride?: () => Promise<
    (IndicatorOverride & { sourceUrl?: string; primarySource?: UtmPrimarySource }) | null
  >;
  /**
   * The snapshot currently published. When the BCCh is unavailable the previous value is
   * carried forward ONLY if its recorded provenance is accredited (BCCh). Otherwise (SII,
   * aggregator, no provenance or no previous value) publication is refused
   * (`UnaccreditedPublicationError`) instead of republishing a provider whose
   * redistribution terms are not accredited. See ADR-20261209-utm-bcch-primary.
   */
  previousSnapshot?: Partial<EconomicSnapshot> | null;
}

// Fecha real observada del upstream; undefined si falta o es inválida.
// A diferencia del viejo toIsoDate (eliminado: ya no hay fallback por
// indicador), NUNCA fabrica "hoy": un indicador sin fecha debe hacer fallar
// los gates de frescura, no pasar con una fecha inventada.
function toRealIsoDate(value: string | undefined): string | undefined {
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}/.test(value)) {
    return value.slice(0, 10);
  }
  return undefined;
}

function getLatestIsoDate(values: Array<string | undefined>, fallback: string): string {
  const candidates = values
    .filter((v): v is string => typeof v === "string" && v.length >= 10)
    .map(v => v.slice(0, 10))
    .sort();
  return candidates.at(-1) ?? fallback;
}

function assertFinitePositive(value: number, label: string): void {
  if (!Number.isFinite(value) || value <= 0) {
    throw new Error(`${label} must be a finite number greater than 0.`);
  }
}

// UTA for a calendar year is defined using the December UTM of the previous year.
// Returns the year that should hold the reference December.
export function getUtaReferenceYear(now: Date): number {
  return now.getUTCFullYear() - 1;
}

/** Thrown when an indicator can only be published from a provider without accredited redistribution. */
export class UnaccreditedPublicationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "UnaccreditedPublicationError";
  }
}

interface ResolvedIndicator {
  value: number;
  dateIso: string | undefined;
  status: "primary" | "carry-forward";
  sourceUrl: string;
  primarySource: UtmPrimarySource;
}

/**
 * Official override first; otherwise carry forward the previous value only when its
 * recorded provenance is the BCCh. `optional` indicators (dólar) that were never
 * published are simply omitted. Anything else is refused.
 */
async function resolveAccredited(
  label: string,
  fetchOverride:
    | (() => Promise<
        (IndicatorOverride & { sourceUrl?: string; primarySource?: UtmPrimarySource }) | null
      >)
    | undefined,
  previous: {
    value?: number;
    dateIso?: string;
    provenance?: { primarySource?: string; sourceUrl?: string };
  },
  defaultSourceUrl: string,
  optional = false
): Promise<ResolvedIndicator | null> {
  if (fetchOverride) {
    try {
      const override = await fetchOverride();
      if (override) {
        return {
          value: override.value,
          dateIso: override.dateIso,
          status: "primary",
          sourceUrl: override.sourceUrl ?? defaultSourceUrl,
          primarySource: override.primarySource ?? "BCCh",
        };
      }
    } catch {
      // Provider failed; handled below. The caller logs the cause.
    }
  }
  const hasPrevious = typeof previous.value === "number" && previous.value > 0;
  if (hasPrevious && previous.provenance?.primarySource === "BCCh") {
    return {
      value: previous.value as number,
      dateIso: previous.dateIso,
      status: "carry-forward",
      sourceUrl: previous.provenance.sourceUrl ?? defaultSourceUrl,
      primarySource: "BCCh",
    };
  }
  if (optional && !hasPrevious) return null;
  throw new UnaccreditedPublicationError(
    `${label}: the BCCh value is unavailable and there is no previously published value with accredited (BCCh) provenance` +
      (hasPrevious
        ? ` (previous provenance: ${previous.provenance?.primarySource ?? "none recorded"}); refusing to republish it.`
        : "; refusing to publish.")
  );
}

/** Calendar month (YYYY-MM) in Chile for `date`. */
function santiagoMonth(date: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Santiago",
    year: "numeric",
    month: "2-digit",
  })
    .format(date)
    .slice(0, 7);
}

export async function buildSnapshot(deps: BuildSnapshotDeps): Promise<EconomicSnapshot> {
  const now = deps.now();
  const todayIso = now.toISOString().slice(0, 10);

  const payload = await deps.fetchApi();

  const prev = deps.previousSnapshot ?? {};
  const prevProv = prev.provenance;

  const ufResolved = await resolveAccredited(
    "UF",
    deps.fetchUfOverride,
    {
      value: prev.uf,
      dateIso: prev.indicatorUpdatedAt?.uf,
      provenance: prevProv?.uf,
    },
    bcchSeriesProvenanceUrl(BCCH_SERIES.UF)
  );
  const uf = ufResolved!.value;
  const ufOverrideDate = ufResolved!.dateIso;

  const utmResolved = await resolveAccredited(
    "UTM",
    deps.fetchUtmOverride,
    {
      value: prev.utm,
      dateIso: prev.indicatorUpdatedAt?.utm,
      provenance: prevProv?.utm,
    },
    bcchSeriesProvenanceUrl(BCCH_SERIES.UTM)
  );
  const utm = utmResolved!.value;
  const utmOverrideDate = utmResolved!.dateIso;
  // A BCCh answer for an earlier month is a real observation with its real date, but it
  // is NOT the current month's UTM: never classify it as such.
  const utmObservationIsCurrent =
    utmResolved!.status === "primary" &&
    typeof utmOverrideDate === "string" &&
    utmOverrideDate.slice(0, 7) >= santiagoMonth(now);
  const utmProvenanceStatus: "primary" | "primary-stale" | "carry-forward" =
    utmResolved!.status === "carry-forward"
      ? "carry-forward"
      : utmObservationIsCurrent
        ? "primary"
        : "primary-stale";
  const utmSourceUrl = utmResolved!.sourceUrl;
  const utmPrimarySource = utmResolved!.primarySource;

  const utaRefYear = getUtaReferenceYear(now);
  let decUtm = await deps.fetchDecemberUtm(utaRefYear);
  if (decUtm === null) {
    // BCCh unavailable: keep the UTA already published for this reference year.
    const prevUta = prev.provenance?.uta;
    if (
      prevUta?.status === "primary" &&
      prevUta.referenceYear === utaRefYear &&
      typeof prev.uta === "number" &&
      prev.uta > 0
    ) {
      decUtm = prev.uta / 12;
    }
  }
  const uta = decUtm !== null ? decUtm * 12 : utm * 12;
  if (decUtm === null) {
    // Fallback no silencioso: la UTA anualizada con UTM corriente es aproximada
    // y solo debe ocurrir cuando mindicador Y SII fallan.
    console.warn(
      `[economic-snapshot] UTA fallback: UTM de diciembre ${utaRefYear} no disponible; UTA anualizada = UTM corriente × 12`
    );
  }
  // Stable-only UTA provenance (plan 091 idempotency ignores ONLY observation
  // instants): the December reference on primary, the actually-annualized UTM
  // date on fallback. NEVER a per-run instant like verifiedAt here.
  const utaProvenanceStatus: "primary" | "fallback" =
    decUtm !== null ? "primary" : "fallback";
  const utaReferenceDate =
    decUtm !== null
      ? `${utaRefYear}-12-01`
      : (toRealIsoDate(utmOverrideDate) ?? `${utaRefYear}-12-01`);

  const ipcRaw = payload?.ipc?.valor;
  let ipc = typeof ipcRaw === "number" ? ipcRaw : NaN;
  let ipcOverrideDate: string | undefined;
  if (deps.fetchIpcOverride) {
    try {
      const override = await deps.fetchIpcOverride();
      if (override) {
        ipc = override.value;
        ipcOverrideDate = override.dateIso;
      }
    } catch {
      // Override failed; keep mindicador.cl IPC. Caller is responsible for logging.
    }
  }

  const tmcRaw = payload?.tmc?.valor;
  const tmc = tmcRaw !== undefined ? Number(tmcRaw) : DEFAULT_TMC_FALLBACK;
  const dolarResolved = await resolveAccredited(
    "Dolar",
    deps.fetchUsdOverride,
    {
      value: prev.dolar,
      dateIso: prev.indicatorUpdatedAt?.dolar,
      provenance: prevProv?.dolar,
    },
    bcchSeriesProvenanceUrl(BCCH_SERIES.USD_OBSERVED),
    true
  );
  const dolar: number | undefined = dolarResolved?.value;
  const usdOverrideDate = dolarResolved?.dateIso;

  const rawDates = {
    uf: ufOverrideDate,
    utm: utmOverrideDate,
    uta: decUtm !== null ? `${utaRefYear}-12-01` : utmOverrideDate,
    ipc: ipcOverrideDate ?? payload?.ipc?.fecha,
    tmc: payload?.tmc?.fecha,
    dolar: usdOverrideDate,
  };

  const lastUpdated = getLatestIsoDate(
    [
      payload?.fecha,
      rawDates.uf,
      rawDates.utm,
      rawDates.uta,
      rawDates.ipc,
      rawDates.tmc,
      rawDates.dolar,
    ],
    todayIso
  );

  assertFinitePositive(uf, "UF");
  assertFinitePositive(utm, "UTM");
  if (!Number.isFinite(ipc)) {
    throw new Error("IPC must be a finite number.");
  }
  assertFinitePositive(tmc, "TMC");
  if (dolar !== undefined) {
    assertFinitePositive(dolar, "Dolar");
  }
  assertFinitePositive(uta, "UTA");

  const indicatorUpdatedAt: EconomicSnapshot["indicatorUpdatedAt"] = {};
  for (const [key, value] of Object.entries(rawDates) as Array<
    [keyof typeof rawDates, string | undefined]
  >) {
    const date = toRealIsoDate(value);
    if (date) indicatorUpdatedAt[key] = date;
  }

  const snapshot: EconomicSnapshot = {
    uf,
    utm,
    uta,
    ipc,
    tmc,
    ...(dolar !== undefined ? { dolar } : {}),
    imm: DEFAULT_IMM,
    immEffectiveDate: DEFAULT_IMM_EFFECTIVE_DATE,
    afcTopes: {
      monthlyTaxableCapUf: DEFAULT_AFC_MONTHLY_TAXABLE_CAP_UF,
    },
    previsionalTopes: {
      pensionAndHealthMonthlyTaxableCapUf:
        DEFAULT_PENSION_AND_HEALTH_MONTHLY_TAXABLE_CAP_UF,
    },
    indicatorUpdatedAt,
    lastUpdated,
    capturedAt: now.toISOString(),
    source: "mindicador.cl/api",
    provenance: {
      utm: {
        primarySource: utmPrimarySource,
        sourceUrl: utmSourceUrl,
        status: utmProvenanceStatus,
        verifiedAt: now.toISOString(),
      },
      uta: {
        status: utaProvenanceStatus,
        referenceYear: utaRefYear,
        referenceDate: utaReferenceDate,
      },
      uf: {
        primarySource: "BCCh",
        sourceUrl: ufResolved!.sourceUrl,
        status: ufResolved!.status,
      },
      ...(dolarResolved
        ? {
            dolar: {
              primarySource: "BCCh" as const,
              sourceUrl: dolarResolved.sourceUrl,
              status: dolarResolved.status,
            },
          }
        : {}),
    },
  };

  return snapshot;
}

export interface FetcherOptions {
  timeoutMs?: number;
  baseUrl?: string;
}

/**
 * December UTM for the UTA reference year, with an honest fallback chain:
 * 1. mindicador.cl serie (current behavior);
 * 2. SII utm{year}.htm December row (already parsed by `parseSiiUtm`);
 * 3. null — the caller falls back to current UTM × 12 and warns loudly.
 * The SII request uses the same browser-like headers as `govFetch` (bare HTTP
 * clients get 403 from sii.cl) — with the injected `fetchImpl` for tests.
 */
export async function fetchDecemberUtmWithSiiFallback(
  fetchImpl: typeof fetch,
  baseUrl: string,
  timeoutMs: number,
  year: number,
): Promise<number | null> {
  // 1. mindicador (comportamiento actual)
  try {
    const response = await fetchImpl(`${baseUrl}/utm/${year}`, {
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (response.ok) {
      const payload = (await response.json()) as UtmSerieResponse;
      const decEntry = payload?.serie?.find(e => e.fecha?.startsWith(`${year}-12`));
      const value = decEntry?.valor;
      // Same positivity guard as parseSiiUtm: a glitched 0 would otherwise
      // produce an UTA of 0 on a YMYL page.
      if (typeof value === "number" && Number.isFinite(value) && value > 0) {
        return value;
      }
    }
  } catch {
    // cae al fallback SII
  }
  // 2. SII: la página utm{year}.htm lista los 12 meses; "Diciembre" = monthIndex 11
  try {
    const response = await fetchImpl(siiUtmPageUrl(year), {
        signal: AbortSignal.timeout(timeoutMs),
        headers: {
          ...DEFAULT_HEADERS,
          Accept: "text/html,application/xhtml+xml",
          Referer: "https://www.sii.cl/valores_y_fechas/",
        },
      },
    );
    if (response.ok) {
      const reading = parseSiiUtm(await response.text(), year, 11);
      if (reading) return reading.value;
    }
  } catch {
    // fallback final abajo
  }
  return null;
}

export function createMindicadorFetchers(options: FetcherOptions = {}): {
  fetchApi: BuildSnapshotDeps["fetchApi"];
  fetchDecemberUtm: BuildSnapshotDeps["fetchDecemberUtm"];
} {
  const timeoutMs = options.timeoutMs ?? 12_000;
  const baseUrl = options.baseUrl ?? "https://mindicador.cl/api";

  const fetchApi: BuildSnapshotDeps["fetchApi"] = async () => {
    const response = await fetch(baseUrl, { signal: AbortSignal.timeout(timeoutMs) });
    if (!response.ok) {
      throw new Error(`mindicador.cl request failed with status ${response.status}.`);
    }
    return (await response.json()) as MindicadorApiResponse;
  };

  const fetchDecemberUtm: BuildSnapshotDeps["fetchDecemberUtm"] = async year =>
    fetchDecemberUtmWithSiiFallback(fetch, baseUrl, timeoutMs, year);

  return { fetchApi, fetchDecemberUtm };
}

/**
 * Reads the previously committed snapshot JSON and carries forward prev values.
 *
 * Rules:
 * - UF / Dólar (daily): when indicatorUpdatedAt date rolls over, the old value
 *   becomes the new prev. If the date is unchanged, the existing prev is preserved.
 * - UTM (monthly): same logic but keyed on YYYY-MM, not the full date.
 *
 * This is a pure function — it never fetches anything and never throws.
 */
export function mergePrev(
  currentJson: string,
  newSnapshot: EconomicSnapshot
): EconomicSnapshot {
  let current: Partial<EconomicSnapshot>;
  try {
    current = JSON.parse(currentJson) as Partial<EconomicSnapshot>;
  } catch {
    return newSnapshot;
  }

  const carry: NonNullable<EconomicSnapshot["prev"]> = {};

  if (typeof current.uf === "number" && current.indicatorUpdatedAt?.uf) {
    if (current.indicatorUpdatedAt.uf !== newSnapshot.indicatorUpdatedAt.uf) {
      carry.uf = { valor: current.uf, fecha: current.indicatorUpdatedAt.uf };
    } else if (current.prev?.uf) {
      carry.uf = current.prev.uf;
    }
  }

  if (typeof current.utm === "number" && current.indicatorUpdatedAt?.utm) {
    const curMonth = current.indicatorUpdatedAt.utm.slice(0, 7);
    const newMonth = newSnapshot.indicatorUpdatedAt.utm?.slice(0, 7);
    if (curMonth !== newMonth) {
      carry.utm = { valor: current.utm, fecha: current.indicatorUpdatedAt.utm };
    } else if (current.prev?.utm) {
      carry.utm = current.prev.utm;
    }
  }

  if (
    newSnapshot.dolar !== undefined &&
    newSnapshot.indicatorUpdatedAt.dolar &&
    typeof current.dolar === "number" &&
    current.indicatorUpdatedAt?.dolar
  ) {
    if (current.indicatorUpdatedAt.dolar !== newSnapshot.indicatorUpdatedAt.dolar) {
      carry.dolar = { valor: current.dolar, fecha: current.indicatorUpdatedAt.dolar };
    } else if (current.prev?.dolar) {
      carry.dolar = current.prev.dolar;
    }
  }

  const hasPrev =
    carry.uf !== undefined || carry.utm !== undefined || carry.dolar !== undefined;
  return hasPrev ? { ...newSnapshot, prev: carry } : newSnapshot;
}

export function serializeSnapshot(snapshot: EconomicSnapshot): string {
  return `${JSON.stringify(snapshot, null, 2)}\n`;
}

/**
 * Rebuilds a mindicador-shaped payload from the last committed snapshot.
 *
 * Used only when the base fetch fails (aggregator outage). The authoritative
 * overrides (BCCh UF/USD, SII UTM, INE IPC) still replace the daily/monthly
 * values; the rest is carried forward instead of aborting the whole refresh.
 * Throws on an unreadable snapshot so a corrupt file is never masked.
 */
export function payloadFromSnapshot(
  currentJson: string
): MindicadorApiResponse {
  const snapshot = JSON.parse(currentJson) as Partial<EconomicSnapshot>;
  const at = snapshot.indicatorUpdatedAt ?? {};
  const indicator = (
    value: unknown,
    date: unknown
  ): MindicadorIndicator | undefined =>
    typeof value === "number"
      ? { valor: value, fecha: typeof date === "string" ? date : undefined }
      : undefined;

  return {
    uf: indicator(snapshot.uf, at.uf),
    utm: indicator(snapshot.utm, at.utm),
    ipc: indicator(snapshot.ipc, at.ipc),
    tmc: indicator(snapshot.tmc, at.tmc),
    dolar: indicator(snapshot.dolar, at.dolar),
  };
}

/**
 * Runs the base aggregator fetch; when it fails, rebuilds the payload from the
 * last committed snapshot and reports the degradation instead of aborting the
 * whole refresh. The authoritative overrides still run afterwards.
 */
export async function withMindicadorFallback(
  fetchApi: () => Promise<MindicadorApiResponse>,
  currentJson: string,
  onFallback: (error: unknown) => void
): Promise<MindicadorApiResponse> {
  try {
    return await fetchApi();
  } catch (error) {
    onFallback(error);
    return payloadFromSnapshot(currentJson);
  }
}

/**
 * Rechaza saltos implausibles respecto al snapshot anterior. Una UF/UTM/dólar
 * que cambia 10× (típico de un glitch de parseo upstream) supera estos umbrales
 * generosos; el movimiento real diario/mensual nunca lo hace. Si no hay valor
 * previo parseable (primera ejecución), no valida ese indicador.
 */
export function assertPlausibleDelta(
  previousJson: string,
  snapshot: EconomicSnapshot
): void {
  let prev: Partial<EconomicSnapshot>;
  try {
    prev = JSON.parse(previousJson) as Partial<EconomicSnapshot>;
  } catch {
    return; // no previous snapshot to compare against
  }

  const checks: Array<[string, number | undefined, number | undefined, number]> = [
    ["UF", prev.uf, snapshot.uf, 0.05],
    ["UTM", prev.utm, snapshot.utm, 0.2],
    ["Dolar", prev.dolar, snapshot.dolar, 0.15],
  ];

  for (const [label, before, after, maxRelChange] of checks) {
    if (
      typeof before !== "number" ||
      typeof after !== "number" ||
      before <= 0
    ) {
      continue;
    }
    const relChange = Math.abs(after - before) / before;
    if (relChange > maxRelChange) {
      throw new Error(
        `${label} deviation ${(relChange * 100).toFixed(1)}% exceeds ${(
          maxRelChange * 100
        ).toFixed(0)}% (prev=${before}, new=${after}); refusing to publish.`
      );
    }
  }
}
