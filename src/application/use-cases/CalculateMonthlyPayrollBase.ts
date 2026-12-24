import type { EconomicParameters } from "@/domain/economic/EconomicParameters";
import {
  resolveAfcRates,
  resolvePayrollRate,
  type PayrollContractType,
} from "@/domain/payroll/PayrollRules";

export type { PayrollContractType };

export interface MonthlyPayrollBaseInput {
  grossSalary: number;
  taxableSalary?: number;
  afpRatePercent: number;
  healthSystem: "fonasa" | "isapre";
  isapreAdditionalPercent?: number;
  contractType?: PayrollContractType;
  /** Más de once años en el mismo empleo (Ley 19.728 art. 9). */
  overElevenYears?: boolean;
  apvRegimeB?: number;
  economicParameters: Pick<
    EconomicParameters,
    "uf" | "afcTopes" | "previsionalTopes"
  >;
}

export interface MonthlyPayrollBaseOutput {
  grossSalary: number;
  taxableSalary: number;
  nonTaxableIncome: number;
  incomeTaxBase: number;
  contractType: PayrollContractType;
  cappedBases: {
    pensionAndHealth: number;
    unemploymentInsurance: number;
  };
  deductions: {
    afp: number;
    health: number;
    unemploymentInsurance: number;
    apvRegimenB: number;
  };
  /** Parte de cada aporte que rebaja la renta tributable. */
  taxDeductible: {
    health: number;
    healthCap: number;
    apvRegimenB: number;
    apvRegimenBCap: number;
  };
  employerContributions: {
    unemploymentInsurance: number;
    pension: number;
    unemploymentInsurancePercent: number;
    pensionPercent: number;
  };
  effectiveRates: {
    afpPercent: number;
    healthPercent: number;
    unemploymentInsurancePercent: number;
  };
  assumptions: {
    usedGrossAsTaxableSalary: boolean;
    pensionAndHealthMonthlyTaxableCapUf: number;
    unemploymentMonthlyTaxableCapUf: number;
  };
}

const DEFAULT_PENSION_AND_HEALTH_MONTHLY_TAXABLE_CAP_UF = 90;
const DEFAULT_UNEMPLOYMENT_MONTHLY_TAXABLE_CAP_UF = 135.2;
// LIR art. 42 bis N°1: tope mensual de la rebaja del APV por planilla.
export const REGIME_B_MONTHLY_PAYROLL_CAP_UF = 50;

function assertInput(input: MonthlyPayrollBaseInput): void {
  if (!Number.isFinite(input.grossSalary) || input.grossSalary <= 0) {
    throw new Error("grossSalary must be a finite number greater than 0.");
  }
  if (
    input.taxableSalary !== undefined &&
    (!Number.isFinite(input.taxableSalary) || input.taxableSalary <= 0)
  ) {
    throw new Error("taxableSalary must be a finite number greater than 0.");
  }
  if (
    input.taxableSalary !== undefined &&
    input.taxableSalary > input.grossSalary
  ) {
    throw new Error("taxableSalary cannot be greater than grossSalary.");
  }
  if (!Number.isFinite(input.afpRatePercent) || input.afpRatePercent <= 0) {
    throw new Error("afpRatePercent must be a finite number greater than 0.");
  }
  if (
    !Number.isFinite(input.economicParameters.uf) ||
    input.economicParameters.uf <= 0
  ) {
    throw new Error(
      "economicParameters.uf must be a finite number greater than 0."
    );
  }
  if (
    input.isapreAdditionalPercent !== undefined &&
    (!Number.isFinite(input.isapreAdditionalPercent) ||
      input.isapreAdditionalPercent < 0)
  ) {
    throw new Error("isapreAdditionalPercent must be >= 0 when provided.");
  }
  if (
    input.apvRegimeB !== undefined &&
    (!Number.isFinite(input.apvRegimeB) || input.apvRegimeB < 0)
  ) {
    throw new Error("apvRegimeB must be >= 0 when provided.");
  }
}

export function calculateMonthlyPayrollBase(
  input: MonthlyPayrollBaseInput
): MonthlyPayrollBaseOutput {
  assertInput(input);

  const taxableSalary = input.taxableSalary ?? input.grossSalary;
  const contractType = input.contractType ?? "indefinido";
  const afpPercent = input.afpRatePercent / 100;
  const isapreAdditionalPercent =
    input.healthSystem === "isapre" ? (input.isapreAdditionalPercent ?? 0) : 0;
  const legalHealthPercent = resolvePayrollRate("health.legal", contractType);
  const healthPercent = legalHealthPercent + isapreAdditionalPercent / 100;
  // Las tasas y sus condiciones viven en PayrollRules, no acá.
  const afcRates = resolveAfcRates(contractType, input.overElevenYears);
  const unemploymentInsurancePercent = afcRates.worker;
  const employerPensionPercent = resolvePayrollRate(
    "pension.employer",
    contractType
  );
  const pensionAndHealthMonthlyTaxableCapUf =
    input.economicParameters.previsionalTopes
      ?.pensionAndHealthMonthlyTaxableCapUf ??
    DEFAULT_PENSION_AND_HEALTH_MONTHLY_TAXABLE_CAP_UF;
  const unemploymentMonthlyTaxableCapUf =
    input.economicParameters.afcTopes?.monthlyTaxableCapUf ??
    DEFAULT_UNEMPLOYMENT_MONTHLY_TAXABLE_CAP_UF;

  const pensionAndHealthCap =
    pensionAndHealthMonthlyTaxableCapUf * input.economicParameters.uf;
  const pensionAndHealthBase = Math.min(taxableSalary, pensionAndHealthCap);
  const unemploymentBase = Math.min(
    taxableSalary,
    unemploymentMonthlyTaxableCapUf * input.economicParameters.uf
  );

  const afp = pensionAndHealthBase * afpPercent;
  const health = pensionAndHealthBase * healthPercent;
  const unemploymentInsurance = unemploymentBase * unemploymentInsurancePercent;
  const apvRegimenB = input.apvRegimeB ?? 0;
  // SII, Oficio 2406 de 2016: el 7% y la cotización adicional rebajan la renta
  // tributable solo hasta el 7% del tope imponible.
  const healthCap = pensionAndHealthCap * legalHealthPercent;
  const deductibleHealth = Math.min(health, healthCap);
  const apvRegimenBCap =
    REGIME_B_MONTHLY_PAYROLL_CAP_UF * input.economicParameters.uf;
  const deductibleApvRegimenB = Math.min(apvRegimenB, apvRegimenBCap);
  const incomeTaxBase = Math.max(
    0,
    taxableSalary -
      afp -
      deductibleHealth -
      unemploymentInsurance -
      deductibleApvRegimenB
  );

  return {
    grossSalary: input.grossSalary,
    taxableSalary,
    nonTaxableIncome: Math.max(0, input.grossSalary - taxableSalary),
    incomeTaxBase,
    contractType,
    cappedBases: {
      pensionAndHealth: pensionAndHealthBase,
      unemploymentInsurance: unemploymentBase,
    },
    deductions: {
      afp,
      health,
      unemploymentInsurance,
      apvRegimenB,
    },
    taxDeductible: {
      health: deductibleHealth,
      healthCap,
      apvRegimenB: deductibleApvRegimenB,
      apvRegimenBCap,
    },
    employerContributions: {
      unemploymentInsurance: unemploymentBase * afcRates.employer,
      pension: pensionAndHealthBase * employerPensionPercent,
      unemploymentInsurancePercent: afcRates.employer * 100,
      pensionPercent: employerPensionPercent * 100,
    },
    effectiveRates: {
      afpPercent: afpPercent * 100,
      healthPercent: healthPercent * 100,
      unemploymentInsurancePercent: unemploymentInsurancePercent * 100,
    },
    assumptions: {
      usedGrossAsTaxableSalary: input.taxableSalary === undefined,
      pensionAndHealthMonthlyTaxableCapUf,
      unemploymentMonthlyTaxableCapUf,
    },
  };
}
