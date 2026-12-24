import {
  getHonorariosYear,
  isHonorariosYear,
} from "@/domain/taxation/honorariosYears";
import {
  PERCENT_DENOMINATOR,
  MONTHS_PER_YEAR,
} from "./shared/financialConstants";

const DEFAULT_COVERAGE_BASE_PERCENT = 80;

export interface HonorariosNetInput {
  grossFee: number;
  /** Año en que se emiten las boletas: define retención, tope y cobertura. */
  issueYear: number;
  withholdingRatePercent?: number;
  issuedMonthsPerYear?: number;
  annualGrossFees?: number;
}

export interface HonorariosNetOutput {
  grossFee: number;
  withholdingRatePercent: number;
  withholdingAmount: number;
  netFeeReceived: number;
  annualGrossFees: number;
  annualWithholdingAmount: number;
  coverageBaseRatePercent: number;
  annualCoverageBase: number;
  annualTaxableCap: number;
  /** Año del tope aplicado; el de años futuros aún no se conoce. */
  annualTaxableCapYear: number;
  isCoverageBaseCapped: boolean;
  monthlyCoverageBaseEquivalent: number;
  annualCoverageWindow: {
    startsOn: string;
    endsOn: string;
  };
  assumptions: string[];
}

function assertInput(input: HonorariosNetInput): void {
  if (!Number.isFinite(input.grossFee) || input.grossFee <= 0) {
    throw new Error("El monto bruto de la boleta debe ser mayor que 0.");
  }
  if (
    input.withholdingRatePercent !== undefined &&
    (!Number.isFinite(input.withholdingRatePercent) ||
      input.withholdingRatePercent <= 0 ||
      input.withholdingRatePercent >= 100)
  ) {
    throw new Error(
      "La retención debe ser un porcentaje mayor que 0 y menor que 100."
    );
  }
  if (
    input.issuedMonthsPerYear !== undefined &&
    (!Number.isFinite(input.issuedMonthsPerYear) ||
      input.issuedMonthsPerYear <= 0 ||
      input.issuedMonthsPerYear > 12)
  ) {
    throw new Error("Los meses con boletas deben estar entre 1 y 12.");
  }
  if (
    input.annualGrossFees !== undefined &&
    (!Number.isFinite(input.annualGrossFees) || input.annualGrossFees <= 0)
  ) {
    throw new Error("El total bruto anual debe ser mayor que 0.");
  }
}

export function calculateHonorariosNet(
  input: HonorariosNetInput
): HonorariosNetOutput {
  assertInput(input);
  if (!isHonorariosYear(input.issueYear)) {
    throw new Error("No hay datos de retención para el año de las boletas.");
  }
  const year = getHonorariosYear(input.issueYear);

  const withholdingRatePercent =
    input.withholdingRatePercent ?? year.withholdingRatePercent;
  const issuedMonthsPerYear = input.issuedMonthsPerYear ?? 12;
  const withholdingAmount =
    input.grossFee * (withholdingRatePercent / PERCENT_DENOMINATOR);
  const netFeeReceived = input.grossFee - withholdingAmount;
  const annualGrossFees =
    input.annualGrossFees ?? input.grossFee * issuedMonthsPerYear;
  const annualWithholdingAmount =
    annualGrossFees * (withholdingRatePercent / PERCENT_DENOMINATOR);
  const uncappedCoverageBase =
    annualGrossFees * (DEFAULT_COVERAGE_BASE_PERCENT / PERCENT_DENOMINATOR);
  const annualCoverageBase = Math.min(
    uncappedCoverageBase,
    year.annualTaxableCap
  );
  const monthlyCoverageBaseEquivalent = annualCoverageBase / MONTHS_PER_YEAR;

  return {
    grossFee: input.grossFee,
    withholdingRatePercent,
    withholdingAmount,
    netFeeReceived,
    annualGrossFees,
    annualWithholdingAmount,
    coverageBaseRatePercent: DEFAULT_COVERAGE_BASE_PERCENT,
    annualCoverageBase,
    annualTaxableCap: year.annualTaxableCap,
    annualTaxableCapYear: year.capYear,
    isCoverageBaseCapped: uncappedCoverageBase > year.annualTaxableCap,
    monthlyCoverageBaseEquivalent,
    annualCoverageWindow: year.coverageWindow,
    assumptions: [
      "El líquido mensual se calcula como bruto menos retención al emitir la boleta.",
      "La base de cobertura anual se estima como 80% del total bruto anual boleteado, con el tope de 12 veces el límite imponible mensual.",
      ...(year.capYear < input.issueYear
        ? [
            `El tope de ${input.issueYear} aún no se conoce: depende de la UF de su 31 de diciembre. Se usa el de ${year.capYear} como referencia.`,
          ]
        : []),
      `Las boletas de ${input.issueYear} se declaran en abril de ${input.issueYear + 1} y esa cotización cubre desde el 1 de julio siguiente.`,
      "La calculadora no determina por sí sola si quedas eximido por monto anual, causal legal específica o afiliación previsional.",
      "La regularización final ocurre en Operación Renta y puede terminar con devolución o cobro de diferencia.",
    ],
  };
}
