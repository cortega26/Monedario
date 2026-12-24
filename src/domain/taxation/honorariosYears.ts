import { annualTaxableCap } from "./independentContributions";
import { AT2026 } from "./TaxYearParameters";

/**
 * Boletas de honorarios por año comercial (año de emisión).
 *
 * - Retención: calendario de la Ley 21.133 publicado por el SII
 *   (https://www.sii.cl/destacados/boletas_honorarios/aumento_gradual.html).
 * - Tope anual (DL 3.500 art. 90): 12 × tope mensual × UF del 31 de diciembre.
 *   2026: 90 UF (Res. Ex. 237 de la Superintendencia de Pensiones) y UF del
 *   31-12-2026 $41.678,50.
 *
 * Al agregar el tope de un año nuevo, usar la UF de su 31 de diciembre.
 */
export const HONORARIOS_YEARS = [2025, 2026, 2027, 2028] as const;

export type HonorariosYear = (typeof HONORARIOS_YEARS)[number];

const WITHHOLDING_RATE_PERCENT: Record<HonorariosYear, number> = {
  2025: 14.5,
  2026: 15.25,
  2027: 16,
  2028: 17,
};

const LATEST_CAP_YEAR = 2026;
const LATEST_CAP = annualTaxableCap({
  pensionAndHealthMonthlyTaxableCapUf: 90,
  ufDecember: 41_678.5,
});

export interface HonorariosYearParameters {
  withholdingRatePercent: number;
  annualTaxableCap: number;
  /** Año del tope usado; menor que el consultado si aún no se conoce el suyo. */
  capYear: number;
  /** La cotización se paga en abril siguiente y cubre desde ese 1 de julio. */
  coverageWindow: { startsOn: string; endsOn: string };
}

export function isHonorariosYear(year: number): year is HonorariosYear {
  return (HONORARIOS_YEARS as readonly number[]).includes(year);
}

export function getHonorariosYear(
  year: HonorariosYear
): HonorariosYearParameters {
  const isPastCap = year === AT2026.commercialYear;
  return {
    withholdingRatePercent: WITHHOLDING_RATE_PERCENT[year],
    annualTaxableCap: isPastCap ? annualTaxableCap(AT2026) : LATEST_CAP,
    capYear: isPastCap ? year : LATEST_CAP_YEAR,
    coverageWindow: {
      startsOn: `${year + 1}-07-01`,
      endsOn: `${year + 2}-06-30`,
    },
  };
}

/** Año de emisión que corresponde a una fecha, según el calendario de Chile. */
export function honorariosYearAt(date: Date): HonorariosYear {
  const year = Number(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Santiago",
      year: "numeric",
    }).format(date)
  );
  const first = HONORARIOS_YEARS[0];
  const last = HONORARIOS_YEARS[HONORARIOS_YEARS.length - 1];
  if (isHonorariosYear(year)) return year;
  return year < first ? first : last;
}
