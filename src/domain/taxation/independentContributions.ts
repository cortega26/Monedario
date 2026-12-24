import type { TaxYearParameters } from "./TaxYearParameters";

/**
 * Cotizaciones previsionales de trabajadores a honorarios (DL 3.500 arts. 90,
 * 92, 92 F y 92 G; Ley 21.133 arts. 2° y 3° transitorios).
 *
 * Se pagan una vez al año en la Operación Renta, con cargo a la retención de
 * las boletas y antes que cualquier otro cobro. Solo el remanente de la
 * retención sirve de crédito contra el impuesto o se devuelve.
 */
export const HONORARIOS_COVERAGES = ["total", "parcial", "exento"] as const;

export type HonorariosCoverage = (typeof HONORARIOS_COVERAGES)[number];

export type ContributionId = "sis" | "atep" | "sanna" | "health" | "pension";

export interface IndependentContributionsInput {
  grossFees: number;
  /** Retenciones y PPM de honorarios disponibles para pagar cotizaciones. */
  withheld: number;
  coverage: HonorariosCoverage;
  /** 10% de ahorro más la comisión de la AFP, en puntos porcentuales. */
  afpRatePercent: number;
  /** Imponible anual ya cotizado como dependiente; consume el tope anual. */
  dependentTaxableIncome?: number;
  taxYear: TaxYearParameters;
}

export interface IndependentContributionsOutput {
  obligated: boolean;
  taxableBase: number;
  /** En el orden legal de imputación (DL 3.500 art. 92 G). */
  items: { id: ContributionId; due: number; paid: number }[];
  totalDue: number;
  /** Parte de la retención que se destina a cotizaciones. */
  paidFromWithholding: number;
  /** Retención que queda para el impuesto o la devolución. */
  remainingWithholding: number;
  /** Cotizaciones que la retención no alcanza a cubrir. */
  uncovered: number;
}

/** Máximo imponible anual (DL 3.500 art. 90): 12 topes a la UF de diciembre. */
export function annualTaxableCap(
  year: Pick<
    TaxYearParameters,
    "pensionAndHealthMonthlyTaxableCapUf" | "ufDecember"
  >
): number {
  return 12 * year.pensionAndHealthMonthlyTaxableCapUf * year.ufDecember;
}

export function calculateIndependentContributions(
  input: IndependentContributionsInput
): IndependentContributionsOutput {
  const { grossFees, coverage, afpRatePercent, taxYear } = input;
  if (!Number.isFinite(grossFees) || grossFees < 0) {
    throw new Error("grossFees debe ser un número mayor o igual a 0.");
  }
  if (!Number.isFinite(input.withheld) || input.withheld < 0) {
    throw new Error("withheld debe ser un número mayor o igual a 0.");
  }
  if (!Number.isFinite(afpRatePercent) || afpRatePercent <= 0) {
    throw new Error("afpRatePercent debe ser un número mayor que 0.");
  }

  const rules = taxYear.independentContributions;
  const remainingCap = Math.max(
    0,
    annualTaxableCap(taxYear) - Math.max(0, input.dependentTaxableIncome ?? 0)
  );
  const obligated =
    coverage !== "exento" &&
    grossFees >= rules.minAnnualGrossFees &&
    remainingCap > 0;
  const taxableBase = obligated
    ? Math.min(grossFees * rules.taxableShare, remainingCap)
    : 0;
  // La cobertura parcial reduce solo salud y pensión, no los seguros.
  const reducedBase =
    taxableBase * (coverage === "parcial" ? rules.partialCoverageShare : 1);

  const due: [ContributionId, number][] = [
    ["sis", taxableBase * rules.sisRate],
    ["atep", taxableBase * rules.atepRate],
    ["sanna", taxableBase * rules.sannaRate],
    ["health", reducedBase * rules.healthRate],
    ["pension", reducedBase * (afpRatePercent / 100)],
  ];

  let available = input.withheld;
  const items = due.map(([id, amount]) => {
    const paid = Math.min(amount, available);
    available -= paid;
    return { id, due: amount, paid };
  });
  const totalDue = due.reduce((sum, [, amount]) => sum + amount, 0);
  const paidFromWithholding = input.withheld - available;

  return {
    obligated,
    taxableBase,
    items,
    totalDue,
    paidFromWithholding,
    remainingWithholding: available,
    uncovered: totalDue - paidFromWithholding,
  };
}
