/**
 * Tasa máxima convencional (TMC) para operaciones en pesos no reajustables de
 * 90 días o más, según el monto.
 *
 * La CMF publica un certificado cada mes y rige hasta el siguiente. Se copia a
 * mano: al actualizarlo, cambiar los cuatro tramos, la fecha y el enlace.
 * Las tasas en pesos se expresan en forma lineal anual, así que la mensual es
 * la anual dividida por 12.
 */
export const TMC_CERTIFICATE = {
  number: "12/2026",
  effectiveFrom: "2026-12-15",
  url: "https://www.diariooficial.interior.gob.cl/publicaciones/2026/12/15/44624/01/2918444.pdf",
  tiers: [
    { maxUf: 50, annualPercent: 41.02 },
    { maxUf: 200, annualPercent: 34.02 },
    { maxUf: 5_000, annualPercent: 30.03 },
    { maxUf: Number.POSITIVE_INFINITY, annualPercent: 10.05 },
  ],
} as const;

/** Plazo mínimo, en meses, de los tramos anteriores (90 días). */
export const TMC_MIN_TERM_MONTHS = 3;

export function monthlyFromLinearAnnual(annualPercent: number): number {
  return annualPercent / 12;
}

export function tmcAnnualPercentFor(amountUf: number): number {
  const tier =
    TMC_CERTIFICATE.tiers.find(({ maxUf }) => amountUf <= maxUf) ??
    TMC_CERTIFICATE.tiers[TMC_CERTIFICATE.tiers.length - 1]!;
  return tier.annualPercent;
}

/** Compara con dos decimales, como se informan las tasas mensuales. */
export function exceedsTmc(monthlyPercent: number, amountUf: number): boolean {
  const limit = monthlyFromLinearAnnual(tmcAnnualPercentFor(amountUf));
  return Math.round(monthlyPercent * 100) > Math.round(limit * 100);
}

const percent = (value: number) =>
  `${value.toLocaleString("es-CL", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}%`;

const [small, medium, large] = TMC_CERTIFICATE.tiers;

/** Textos para las páginas, para no repetir cifras que cambian cada mes. */
export const TMC_TEXT = {
  effectiveFrom: TMC_CERTIFICATE.effectiveFrom.split("-").reverse().join("-"),
  small: `${percent(small.annualPercent)} anual (${percent(monthlyFromLinearAnnual(small.annualPercent))} mensual)`,
  medium: `${percent(medium.annualPercent)} anual (${percent(monthlyFromLinearAnnual(medium.annualPercent))} mensual)`,
  large: `${percent(large.annualPercent)} anual (${percent(monthlyFromLinearAnnual(large.annualPercent))} mensual)`,
} as const;
