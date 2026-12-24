import type { TaxYearParameters } from "@/domain/taxation/TaxYearParameters";
import {
  calculateMonthlyPayrollBase,
  type MonthlyPayrollBaseInput,
} from "./CalculateMonthlyPayrollBase";

/**
 * Estima la renta neta anual por sueldos (12 meses iguales) desde el bruto,
 * con la UF y los topes imponibles del año comercial. Los topes vigentes hoy
 * no sirven: corresponden a otro año.
 */
export function estimateAnnualNetEmploymentIncome(
  input: Pick<
    MonthlyPayrollBaseInput,
    "grossSalary" | "afpRatePercent" | "healthSystem" | "contractType"
  > & { taxYear: TaxYearParameters }
): number {
  const { taxYear, ...payroll } = input;
  const { incomeTaxBase } = calculateMonthlyPayrollBase({
    ...payroll,
    economicParameters: {
      uf: taxYear.ufDecember,
      previsionalTopes: {
        pensionAndHealthMonthlyTaxableCapUf:
          taxYear.pensionAndHealthMonthlyTaxableCapUf,
      },
      afcTopes: {
        monthlyTaxableCapUf: taxYear.unemploymentMonthlyTaxableCapUf,
      },
    },
  });
  return Math.round(incomeTaxBase * 12);
}
