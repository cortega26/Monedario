/**
 * Cliente del historial UF. Un endpoint con ejecución por petición devuelve
 * una fila por fecha. Un build estático devuelve el mapa prerenderizado.
 */

import {
  isHistoricalUfValue,
  lookupHistoricalUf,
  UF_HISTORY_LOOKBACK_DAYS,
  type HistoricalUfInput,
} from "./LookupHistoricalUf";

export { UF_HISTORY_LOOKBACK_DAYS };

export interface UfHistoryRow {
  fecha: string;
  valor: number;
  first: string;
  last: string;
}

/** Fetch mínimo inyectable (permite stub en tests). */
export type UfHistoryFetch = (url: string) => Promise<{
  status: number;
  json: () => Promise<unknown>;
}>;

export type UfRemoteResult =
  | {
      found: true;
      date: string;
      resolvedDate: string;
      value: number;
      isExactMatch: boolean;
    }
  | {
      found: false;
      reason: "before_range" | "after_range" | "no_data" | "network_error";
    };

export function buildUfDateUrl(endpoint: string, isoDate: string): string {
  return `${endpoint}?date=${isoDate}`;
}

function previousIsoDate(isoDate: string): string {
  const d = new Date(`${isoDate}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}

function isUfHistoryRow(value: unknown): value is UfHistoryRow {
  if (typeof value !== "object" || value === null) return false;
  const row = value as Record<string, unknown>;
  return typeof row["fecha"] === "string" && isHistoricalUfValue(row["valor"]);
}

function readStaticLookup(
  value: unknown
): Omit<HistoricalUfInput, "date"> | undefined {
  if (typeof value !== "object" || value === null) return undefined;
  const { lookup, first, last } = value as Record<string, unknown>;
  if (
    typeof first !== "string" ||
    typeof last !== "string" ||
    typeof lookup !== "object" ||
    lookup === null ||
    Array.isArray(lookup)
  ) {
    return undefined;
  }
  return {
    lookup: lookup as Record<string, unknown>,
    firstAvailableDate: first,
    lastAvailableDate: last,
  };
}

async function resolveHistoryResponse(
  response: Awaited<ReturnType<UfHistoryFetch>>,
  date: string,
  candidate: string,
  lookbackDays: number
): Promise<UfRemoteResult> {
  let body: unknown;
  try {
    body = await response.json();
  } catch {
    return { found: false, reason: "no_data" };
  }
  if (isUfHistoryRow(body) && body.fecha === candidate) {
    return {
      found: true,
      date,
      resolvedDate: candidate,
      value: body.valor,
      isExactMatch: candidate === date,
    };
  }
  const staticLookup = readStaticLookup(body);
  if (!staticLookup) return { found: false, reason: "no_data" };

  const result = lookupHistoricalUf({ ...staticLookup, date }, lookbackDays);
  return result.found ? result : { found: false, reason: "no_data" };
}

/**
 * Resuelve el valor UF para `date` consultando el endpoint por rango.
 * Intento exacto + hasta 7 días hacia atrás (máximo 8 requests).
 */
export async function fetchHistoricalUf(
  fetchFn: UfHistoryFetch,
  endpoint: string,
  date: string,
  first: string,
  last: string,
  lookbackDays: number = UF_HISTORY_LOOKBACK_DAYS
): Promise<UfRemoteResult> {
  if (date < first) return { found: false, reason: "before_range" };
  if (date > last) return { found: false, reason: "after_range" };

  let candidate = date;
  for (let step = 0; step <= lookbackDays; step++) {
    if (candidate < first) break;
    let response: Awaited<ReturnType<UfHistoryFetch>>;
    try {
      response = await fetchFn(buildUfDateUrl(endpoint, candidate));
    } catch {
      return { found: false, reason: "network_error" };
    }
    if (response.status === 200) {
      return resolveHistoryResponse(response, date, candidate, lookbackDays);
    }
    if (response.status === 404) {
      candidate = previousIsoDate(candidate);
      continue;
    }
    return { found: false, reason: "no_data" };
  }
  return { found: false, reason: "no_data" };
}
