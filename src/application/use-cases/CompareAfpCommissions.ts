import type { AfpCommission } from "@/config/afpCommissions";
import {
  PERCENT_DENOMINATOR,
  MONTHS_PER_YEAR,
} from "./shared/financialConstants";

export interface AfpCommissionComparisonRow extends AfpCommission {
  monthlyCommissionCost: number;
  extraMonthlyCostVsCheapest: number;
  isCheapest: boolean;
}

export interface AfpCommissionComparisonOutput {
  taxableSalary: number;
  /** Base de la comisión: el imponible hasta el tope legal. */
  commissionBase: number;
  cheapestCommissionPercent: number;
  mostExpensiveCommissionPercent: number;
  maxExtraMonthlyCost: number;
  maxExtraAnnualCost: number;
  rows: AfpCommissionComparisonRow[];
}

function assertCommissions(commissions: AfpCommission[]): void {
  if (commissions.length === 0) {
    throw new Error("commissions must include at least one AFP.");
  }

  commissions.forEach(({ name, commission, total }) => {
    if (!name.trim()) {
      throw new Error("commission name must not be empty.");
    }
    if (!Number.isFinite(commission) || commission < 0) {
      throw new Error(
        "commission must be a finite number greater than or equal to 0."
      );
    }
    if (!Number.isFinite(total) || total < commission) {
      throw new Error("total must be a finite number greater than commission.");
    }
  });
}

/**
 * DL 3.500, arts. 16 y 17: la comisión se cobra sobre la misma base que el 10%,
 * con el tope imponible mensual (`monthlyTaxableCap`, en pesos).
 */
export function compareAfpCommissions(
  taxableSalary: number,
  commissions: AfpCommission[],
  monthlyTaxableCap: number
): AfpCommissionComparisonOutput {
  if (!Number.isFinite(taxableSalary) || taxableSalary < 0) {
    throw new Error(
      "taxableSalary must be a finite number greater than or equal to 0."
    );
  }
  if (!Number.isFinite(monthlyTaxableCap) || monthlyTaxableCap <= 0) {
    throw new Error(
      "monthlyTaxableCap must be a finite number greater than 0."
    );
  }
  assertCommissions(commissions);
  const commissionBase = Math.min(taxableSalary, monthlyTaxableCap);

  const sortedCommissions = [...commissions].sort(
    (a, b) => a.commission - b.commission
  );
  const cheapestCommissionPercent = sortedCommissions[0].commission;
  const mostExpensiveCommissionPercent =
    sortedCommissions[sortedCommissions.length - 1].commission;

  const rows = sortedCommissions.map(afp => {
    const monthlyCommissionCost =
      (afp.commission / PERCENT_DENOMINATOR) * commissionBase;
    const extraMonthlyCostVsCheapest =
      ((afp.commission - cheapestCommissionPercent) / PERCENT_DENOMINATOR) *
      commissionBase;

    return {
      ...afp,
      monthlyCommissionCost,
      extraMonthlyCostVsCheapest,
      isCheapest: afp.commission === cheapestCommissionPercent,
    };
  });

  const maxExtraMonthlyCost =
    ((mostExpensiveCommissionPercent - cheapestCommissionPercent) /
      PERCENT_DENOMINATOR) *
    commissionBase;

  return {
    taxableSalary,
    commissionBase,
    cheapestCommissionPercent,
    mostExpensiveCommissionPercent,
    maxExtraMonthlyCost,
    maxExtraAnnualCost: maxExtraMonthlyCost * MONTHS_PER_YEAR,
    rows,
  };
}
