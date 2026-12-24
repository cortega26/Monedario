import type { EconomicParameters } from "@/domain/economic/EconomicParameters";
import { calculateSecondCategoryTax } from "@/domain/taxation/TaxEngine";
import {
  calculateMonthlyPayrollBase,
  type MonthlyPayrollBaseOutput,
  type PayrollContractType,
} from "@/application/use-cases/CalculateMonthlyPayrollBase";

export interface NetSalaryInput {
  grossSalary: number;
  taxableSalary?: number;
  afpRatePercent: number;
  healthSystem: "fonasa" | "isapre";
  isapreAdditionalPercent?: number;
  contractType?: PayrollContractType;
  overElevenYears?: boolean;
  apvRegimeB?: number;
  economicParameters: Pick<
    EconomicParameters,
    "uf" | "utm" | "afcTopes" | "previsionalTopes"
  >;
}

export interface NetSalaryOutput {
  grossSalary: number;
  taxableSalary: number;
  nonTaxableIncome: number;
  taxableBase: number;
  netSalary: number;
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
    tax: number;
    total: number;
  };
  taxDeductible: MonthlyPayrollBaseOutput["taxDeductible"];
  employerContributions: MonthlyPayrollBaseOutput["employerContributions"];
  effectiveRates: {
    afpPercent: number;
    healthPercent: number;
    unemploymentInsurancePercent: number;
    marginalTaxPercent: number;
    totalDeductionPercent: number;
  };
}

function assertInput(input: NetSalaryInput): void {
  if (!Number.isFinite(input.grossSalary) || input.grossSalary <= 0) {
    throw new Error("grossSalary must be a finite number greater than 0.");
  }
  if (!Number.isFinite(input.afpRatePercent) || input.afpRatePercent <= 0) {
    throw new Error("afpRatePercent must be a finite number greater than 0.");
  }
  if (
    !Number.isFinite(input.economicParameters.utm) ||
    input.economicParameters.utm <= 0
  ) {
    throw new Error(
      "economicParameters.utm must be a finite number greater than 0."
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
  if (
    !Number.isFinite(input.economicParameters.uf) ||
    input.economicParameters.uf <= 0
  ) {
    throw new Error(
      "economicParameters.uf must be a finite number greater than 0."
    );
  }
}

/** Datos del cálculo inverso: sin haberes no imponibles ni APV. */
export type GrossFromNetInput = Omit<
  NetSalaryInput,
  "grossSalary" | "taxableSalary" | "apvRegimeB"
> & { targetNetSalary: number };

/**
 * Estimates the gross salary needed to obtain the desired net salary.
 * Uses binary search because gross→net is strictly monotone increasing.
 * Assumes taxableSalary == grossSalary (no non-taxable allowances).
 */
export function estimateGrossFromNet(
  input: GrossFromNetInput
): NetSalaryOutput {
  if (!Number.isFinite(input.targetNetSalary) || input.targetNetSalary <= 0) {
    throw new Error("targetNetSalary must be a finite number greater than 0.");
  }

  const { targetNetSalary, ...salary } = input;
  // Upper bound: at worst ~55% deductions, so gross < net * 3 is safe.
  let lo = targetNetSalary;
  let hi = targetNetSalary * 3;

  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    const net = calculateNetSalary({ ...salary, grossSalary: mid }).netSalary;
    if (net < targetNetSalary) {
      lo = mid;
    } else {
      hi = mid;
    }
  }

  return calculateNetSalary({ ...salary, grossSalary: (lo + hi) / 2 });
}

export function calculateNetSalary(input: NetSalaryInput): NetSalaryOutput {
  assertInput(input);

  const payroll = calculateMonthlyPayrollBase({
    grossSalary: input.grossSalary,
    taxableSalary: input.taxableSalary,
    afpRatePercent: input.afpRatePercent,
    healthSystem: input.healthSystem,
    isapreAdditionalPercent: input.isapreAdditionalPercent,
    contractType: input.contractType,
    overElevenYears: input.overElevenYears,
    apvRegimeB: input.apvRegimeB,
    economicParameters: input.economicParameters,
  });
  const taxableBase = payroll.incomeTaxBase;
  const taxResult = calculateSecondCategoryTax({
    taxableIncome: taxableBase,
    utm: input.economicParameters.utm,
  });
  const totalDeductions =
    payroll.deductions.afp +
    payroll.deductions.health +
    payroll.deductions.unemploymentInsurance +
    payroll.deductions.apvRegimenB +
    taxResult.taxAmount;
  const netSalary = input.grossSalary - totalDeductions;

  return {
    grossSalary: input.grossSalary,
    taxableSalary: payroll.taxableSalary,
    nonTaxableIncome: payroll.nonTaxableIncome,
    taxableBase,
    netSalary,
    contractType: payroll.contractType,
    cappedBases: payroll.cappedBases,
    deductions: {
      afp: payroll.deductions.afp,
      health: payroll.deductions.health,
      unemploymentInsurance: payroll.deductions.unemploymentInsurance,
      apvRegimenB: payroll.deductions.apvRegimenB,
      tax: taxResult.taxAmount,
      total: totalDeductions,
    },
    taxDeductible: payroll.taxDeductible,
    employerContributions: payroll.employerContributions,
    effectiveRates: {
      afpPercent: payroll.effectiveRates.afpPercent,
      healthPercent: payroll.effectiveRates.healthPercent,
      unemploymentInsurancePercent:
        payroll.effectiveRates.unemploymentInsurancePercent,
      marginalTaxPercent: taxResult.marginalRate * 100,
      totalDeductionPercent: (totalDeductions / input.grossSalary) * 100,
    },
  };
}
