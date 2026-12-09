export interface EconomicPrevEntry {
  valor: number;
  fecha: string;
}

export type EconomicIndicatorKey =
  "uf" | "utm" | "uta" | "ipc" | "tmc" | "dolar";

export interface EconomicIndicatorUpdatedAt {
  uf?: string;
  utm?: string;
  uta?: string;
  ipc?: string;
  tmc?: string;
  dolar?: string;
}

export interface EconomicParameters {
  uf: number;
  utm: number;
  uta?: number;
  ipc: number;
  tmc?: number;
  dolar?: number;
  imm?: number;
  /**
   * Legal effective date of the IMM value (Ley vigente), in ISO format.
   * IMM is a managed legal constant, NOT a daily-refreshed indicator, so its
   * provenance date is the law's effective date — never the snapshot capture
   * date. Kept separate from `indicatorUpdatedAt` for that reason.
   */
  immEffectiveDate?: string;
  afcTopes?: Record<string, number>;
  previsionalTopes?: Record<string, number>;
  indicatorUpdatedAt?: EconomicIndicatorUpdatedAt;
  /** Previous-period values for delta display. Present only when the snapshot has been refreshed at least once. */
  prev?: {
    uf?: EconomicPrevEntry;
    utm?: EconomicPrevEntry;
    dolar?: EconomicPrevEntry;
  };
  /**
   * Effective provider of published values, as recorded by the refresh Worker
   * (ADR-20261209-utm-bcch-primary). Used to attribute a value to the provider
   * it actually came from: during the transition the snapshot may still hold a
   * UTM obtained from the SII, which must not be attributed to the BCCh.
   */
  provenance?: { utm?: { primarySource: "BCCh" | "SII" } };
  lastUpdated: string;
  source: "live" | "snapshot" | "fallback";
}

const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export class EconomicParameterInvariantError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "EconomicParameterInvariantError";
  }
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function isIsoDate(value: string): boolean {
  if (!ISO_DATE_PATTERN.test(value)) return false;
  const asDate = new Date(`${value}T00:00:00.000Z`);
  return (
    !Number.isNaN(asDate.getTime()) &&
    asDate.toISOString().slice(0, 10) === value
  );
}

export function resolveEconomicIndicatorDate(
  parameters: EconomicParameters,
  indicator: EconomicIndicatorKey
): string {
  const indicatorDate = parameters.indicatorUpdatedAt?.[indicator];
  return indicatorDate && isIsoDate(indicatorDate)
    ? indicatorDate
    : parameters.lastUpdated;
}

export function assertEconomicParameters(
  parameters: EconomicParameters
): EconomicParameters {
  if (!isFiniteNumber(parameters.uf) || parameters.uf <= 0) {
    throw new EconomicParameterInvariantError("UF must be greater than 0.");
  }

  if (!isFiniteNumber(parameters.utm) || parameters.utm <= 0) {
    throw new EconomicParameterInvariantError("UTM must be greater than 0.");
  }

  if (!isFiniteNumber(parameters.ipc)) {
    throw new EconomicParameterInvariantError("IPC must be a finite number.");
  }

  if (parameters.tmc !== undefined) {
    if (!isFiniteNumber(parameters.tmc) || parameters.tmc <= 0) {
      throw new EconomicParameterInvariantError(
        "TMC must be a finite number greater than 0 when provided."
      );
    }
  }

  if (parameters.dolar !== undefined) {
    if (!isFiniteNumber(parameters.dolar) || parameters.dolar <= 0) {
      throw new EconomicParameterInvariantError(
        "Dolar must be a finite number greater than 0 when provided."
      );
    }
  }

  if (parameters.imm !== undefined) {
    if (!isFiniteNumber(parameters.imm) || parameters.imm <= 0) {
      throw new EconomicParameterInvariantError(
        "IMM must be a finite number greater than 0 when provided."
      );
    }
  }

  if (!isIsoDate(parameters.lastUpdated)) {
    throw new EconomicParameterInvariantError(
      "lastUpdated must be an ISO date in YYYY-MM-DD format."
    );
  }

  if (parameters.indicatorUpdatedAt) {
    for (const [key, value] of Object.entries(parameters.indicatorUpdatedAt)) {
      if (value !== undefined && !isIsoDate(value)) {
        throw new EconomicParameterInvariantError(
          `indicatorUpdatedAt.${key} must be an ISO date in YYYY-MM-DD format when provided.`
        );
      }
    }
  }

  if (
    parameters.source !== "live" &&
    parameters.source !== "snapshot" &&
    parameters.source !== "fallback"
  ) {
    throw new EconomicParameterInvariantError(
      "source must be explicitly set to 'live', 'snapshot', or 'fallback'."
    );
  }

  if (parameters.afcTopes) {
    for (const [key, value] of Object.entries(parameters.afcTopes)) {
      if (!isFiniteNumber(value) || value <= 0) {
        throw new EconomicParameterInvariantError(
          `afcTopes.${key} must be a finite number greater than 0.`
        );
      }
    }
  }

  if (parameters.previsionalTopes) {
    for (const [key, value] of Object.entries(parameters.previsionalTopes)) {
      if (!isFiniteNumber(value) || value <= 0) {
        throw new EconomicParameterInvariantError(
          `previsionalTopes.${key} must be a finite number greater than 0.`
        );
      }
    }
  }

  return parameters;
}
