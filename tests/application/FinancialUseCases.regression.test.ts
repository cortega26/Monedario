import { describe, expect, it } from "vitest";
import { calculateNetSalary } from "@/application/use-cases/CalculateNetSalary";
import { calculateApvComparison } from "@/application/use-cases/CalculateApvComparison";
import { convertUf } from "@/application/use-cases/ConvertUf";
import { convertUtm } from "@/application/use-cases/ConvertUtm";
import { estimateUnemploymentCoverage } from "@/application/use-cases/EstimateUnemploymentCoverage";
import { calculateConsumerCredit } from "@/application/use-cases/CalculateConsumerCredit";
import { simulateCreditCardCost } from "@/application/use-cases/SimulateCreditCardCost";
import { simulateCreditPrepayment } from "@/application/use-cases/SimulateCreditPrepayment";
import { simulateDebtRenegotiation } from "@/application/use-cases/SimulateDebtRenegotiation";
import {
  calculateIpcRentAdjustment,
  calculateUfRentAdjustment,
} from "@/application/use-cases/CalculateRentAdjustment";
import { simulateRetirementProjection } from "@/application/use-cases/SimulateRetirementProjection";
import { AT2026 } from "@/domain/taxation/TaxYearParameters";
import { simulateOperacionRenta } from "@/application/use-cases/SimulateOperacionRenta";

const UTM = 67294;
const UF = 39300;

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

describe("Regression - Sueldo Líquido", () => {
  it("case 1", () => {
    const result = calculateNetSalary({
      grossSalary: 900000,
      afpRatePercent: 10.77,
      healthSystem: "fonasa",
      economicParameters: { uf: UF, utm: UTM },
    });
    expect(round2(result.netSalary)).toBe(734670);
    expect(round2(result.deductions.tax)).toBe(0);
    expect(round2(result.effectiveRates.marginalTaxPercent)).toBe(0);
  });

  it("case 2", () => {
    const result = calculateNetSalary({
      grossSalary: 1500000,
      afpRatePercent: 10.77,
      healthSystem: "isapre",
      isapreAdditionalPercent: 2,
      economicParameters: { uf: UF, utm: UTM },
    });
    expect(round2(result.netSalary)).toBe(1183010.76);
    expect(round2(result.deductions.tax)).toBe(11439.24);
    expect(round2(result.deductions.total)).toBe(316989.24);
  });

  it("case 3", () => {
    const result = calculateNetSalary({
      grossSalary: 4500000,
      afpRatePercent: 10.49,
      healthSystem: "fonasa",
      economicParameters: { uf: UF, utm: UTM },
    });
    expect(round2(result.netSalary)).toBe(3636187.64);
    expect(round2(result.deductions.tax)).toBe(218191.06);
    expect(round2(result.effectiveRates.marginalTaxPercent)).toBe(13.5);
  });
});

describe("Regression - APV", () => {
  it("case 1", () => {
    const result = calculateApvComparison({
      grossSalary: 1400000,
      monthlyApvContribution: 100000,
      afpRatePercent: 10.77,
      healthSystem: "fonasa",
      economicParameters: { uf: UF, utm: UTM },
    });
    expect(round2(result.taxableBase)).toBe(1142820);
    expect(round2(result.taxWithoutApv)).toBe(9374.04);
    expect(round2(result.regimeA.monthlyBenefit)).toBe(15000);
    expect(round2(result.regimeB.monthlyBenefit)).toBe(4000);
    expect(result.recommendedStrategy).toBe("A");
  });

  it("case 2", () => {
    const result = calculateApvComparison({
      grossSalary: 2400000,
      monthlyApvContribution: 250000,
      afpRatePercent: 10.77,
      healthSystem: "isapre",
      isapreAdditionalPercent: 2,
      economicParameters: { uf: UF, utm: UTM },
    });
    expect(round2(result.taxableBase)).toBe(1911120);
    expect(round2(result.taxWithoutApv)).toBe(40106.04);
    expect(round2(result.regimeA.monthlyBenefit)).toBe(33647);
    expect(round2(result.regimeB.monthlyBenefit)).toBe(10000);
    expect(result.recommendedStrategy).toBe("MIXED");
  });

  it("case 3", () => {
    const result = calculateApvComparison({
      grossSalary: 6000000,
      monthlyApvContribution: 900000,
      afpRatePercent: 10.49,
      healthSystem: "fonasa",
      economicParameters: { uf: UF, utm: UTM },
    });
    expect(round2(result.taxableBase)).toBe(5349498.54);
    expect(round2(result.taxWithoutApv)).toBe(480729.50);
    expect(round2(result.regimeA.monthlyBenefit)).toBe(33647);
    expect(round2(result.regimeB.monthlyBenefit)).toBe(182197.26);
    expect(result.recommendedStrategy).toBe("MIXED");
  });
});

describe("Regression - Conversor UF", () => {
  it("case 1", () => {
    const result = convertUf({ amount: 10, ufValue: UF, direction: "uf_to_clp" });
    expect(round2(result.ufAmount)).toBe(10);
    expect(round2(result.clpAmount)).toBe(393000);
  });

  it("case 2", () => {
    const result = convertUf({
      amount: 1000000,
      ufValue: UF,
      direction: "clp_to_uf",
    });
    expect(round2(result.ufAmount)).toBe(25.45);
    expect(round2(result.clpAmount)).toBe(1000000);
  });

  it("case 3", () => {
    const result = convertUf({
      amount: 2500.5,
      ufValue: 40123.45,
      direction: "uf_to_clp",
    });
    expect(round2(result.ufAmount)).toBe(2500.5);
    expect(round2(result.clpAmount)).toBe(100328686.73);
  });
});

describe("Regression - Conversor UTM", () => {
  it("case 1 — UTM a CLP", () => {
    const result = convertUtm({ amount: 5, utmValue: UTM, direction: "utm_to_clp" });
    expect(round2(result.utmAmount)).toBe(5);
    expect(round2(result.clpAmount)).toBe(336470);
  });

  it("case 2 — CLP a UTM", () => {
    const result = convertUtm({
      amount: 1000000,
      utmValue: UTM,
      direction: "clp_to_utm",
    });
    expect(round2(result.utmAmount)).toBe(14.86);
    expect(round2(result.clpAmount)).toBe(1000000);
  });

  it("case 3 — monto no redondo", () => {
    const result = convertUtm({
      amount: 13.5,
      utmValue: 68250.75,
      direction: "utm_to_clp",
    });
    expect(round2(result.utmAmount)).toBe(13.5);
    expect(round2(result.clpAmount)).toBe(921385.13);
  });

  it("case 4 — entrada inválida lanza error", () => {
    expect(() =>
      convertUtm({ amount: 0, utmValue: UTM, direction: "utm_to_clp" })
    ).toThrow("amount must be a finite number greater than 0.");
  });
});

describe("Regression - Seguro de Cesantía", () => {
  it("case 1", () => {
    const result = estimateUnemploymentCoverage({
      grossSalary: 1200000,
      contractType: "indefinido",
      terminationCause: "necesidad",
      monthsContributed: 24,
      lastThreeContinuousContributions: true,
      economicParameters: { uf: UF, afcTopes: { monthlyTaxableCapUf: 131.9 } },
    });
    expect(round2(result.taxableSalaryClp)).toBe(1200000);
    expect(round2(result.estimatedCicBalance)).toBe(633600);
    expect(round2(result.totalCoverage)).toBe(633600);
    expect(result.monthsCovered).toBe(1);
    expect(result.eligibleForSolidarityFund).toBe(true);
    expect(result.solidarityFundStatus).toBe("minimum-criteria-met");
  });

  it("case 2", () => {
    const result = estimateUnemploymentCoverage({
      grossSalary: 800000,
      contractType: "plazo-fijo",
      terminationCause: "vencimiento",
      monthsContributed: 4,
      currentCicBalance: 500000,
      economicParameters: { uf: UF, afcTopes: { monthlyTaxableCapUf: 131.9 } },
    });
    expect(round2(result.taxableSalaryClp)).toBe(800000);
    expect(round2(result.estimatedCicBalance)).toBe(500000);
    expect(round2(result.totalCoverage)).toBe(500000);
    expect(result.monthsCovered).toBe(1);
    expect(result.eligibleForSolidarityFund).toBe(false);
    expect(result.minimumContributionsRequired).toBe(5);
  });

  it("case 3", () => {
    const result = estimateUnemploymentCoverage({
      grossSalary: 3000000,
      contractType: "indefinido",
      terminationCause: "renuncia",
      monthsContributed: 8,
      economicParameters: { uf: UF, afcTopes: { monthlyTaxableCapUf: 131.9 } },
    });
    expect(round2(result.taxableSalaryClp)).toBe(3000000);
    expect(round2(result.estimatedCicBalance)).toBe(528000);
    expect(round2(result.totalCoverage)).toBe(528000);
    expect(result.monthsCovered).toBe(1);
    expect(result.eligibleForSolidarityFund).toBe(false);
    expect(result.solidarityFundStatus).toBe("ineligible-cause");
  });
});

describe("Regression - Crédito de Consumo", () => {
  it("case 1", () => {
    const result = calculateConsumerCredit({
      principal: 5000000,
      termMonths: 36,
      rateValue: 3.49,
      rateType: "mensual",
      monthlyInsurance: 5500,
      operatingCosts: 120000,
    });
    expect(round2(result.monthlyPaymentTotal)).toBe(251566.68);
    expect(round2(result.totalPaid)).toBe(9176400.56);
    expect(round2(result.totalInterest)).toBe(3858400.56);
    expect(round2(result.totalInsurance)).toBe(198000);
    expect(round2(result.totalCreditCost)).toBe(4176400.56);
    expect(round2(result.caePercent)).toBe(45.8);
  });

  it("case 2", () => {
    const result = calculateConsumerCredit({
      principal: 12000000,
      termMonths: 60,
      rateValue: 51.5,
      rateType: "anual",
      monthlyInsurance: 8000,
      operatingCosts: 220000,
    });
    expect(round2(result.monthlyPaymentTotal)).toBe(567999.89);
    expect(round2(result.totalPaid)).toBe(34299993.51);
    expect(round2(result.totalInterest)).toBe(21599993.51);
    expect(round2(result.totalInsurance)).toBe(480000);
    expect(round2(result.totalCreditCost)).toBe(22299993.51);
    expect(round2(result.caePercent)).toBe(53.67);
  });

  it("case 3", () => {
    const result = calculateConsumerCredit({
      principal: 2500000,
      termMonths: 18,
      rateValue: 2.2,
      rateType: "mensual",
    });
    expect(round2(result.monthlyPaymentTotal)).toBe(169701.87);
    expect(round2(result.totalPaid)).toBe(3054633.74);
    expect(round2(result.totalInterest)).toBe(554633.74);
    expect(round2(result.caePercent)).toBe(26.4);
  });
});

describe("Regression - Tarjeta de Crédito", () => {
  it("case 1", () => {
    const result = simulateCreditCardCost({
      debt: 1500000,
      monthlyRatePercent: 3.5,
      minimumPaymentPercent: 5,
    });
    expect(result.baseline.months).toBe(150);
    expect(round2(result.baseline.totalPaid)).toBe(2549335);
    expect(round2(result.baseline.totalInterest)).toBe(1049335);
    expect(result.doubledPayment.months).toBe(55);
    expect(round2(result.doubledPayment.totalPaid)).toBe(1888685.04);
  });

  it("case 2", () => {
    const result = simulateCreditCardCost({
      debt: 2800000,
      monthlyRatePercent: 2.9,
      minimumPaymentPercent: 5,
      fixedMonthlyPayment: 180000,
    });
    expect(result.baseline.months).toBe(21);
    expect(round2(result.baseline.totalPaid)).toBe(3777036.44);
    expect(round2(result.baseline.totalInterest)).toBe(977036.44);
    expect(result.doubledPayment.months).toBe(9);
    expect(round2(result.doubledPayment.totalPaid)).toBe(3219155.16);
  });

  it("case 3", () => {
    const result = simulateCreditCardCost({
      debt: 650000,
      monthlyRatePercent: 4.2,
      minimumPaymentPercent: 8,
      maxMonths: 240,
    });
    expect(result.baseline.months).toBe(88);
    expect(round2(result.baseline.totalPaid)).toBe(990948.64);
    expect(round2(result.baseline.totalInterest)).toBe(340948.64);
    expect(result.doubledPayment.months).toBe(34);
    expect(round2(result.doubledPayment.totalPaid)).toBe(785051.69);
  });
});

describe("Regression - Prepago de Crédito", () => {
  it("case 1", () => {
    const result = simulateCreditPrepayment({
      currentBalance: 20000000,
      monthlyPayment: 420000,
      monthlyRatePercent: 0.95,
      remainingMonths: 180,
      prepaymentAmount: 2000000,
      prepaymentCost: 0,
      effect: "reducir-plazo",
      alternativeAnnualReturnPercent: 6,
    });
    expect(round2(result.interestSavings)).toBe(1525805.22);
    expect(result.monthsSaved).toBe(8);
    expect(round2(result.futureInvestmentValue)).toBe(2728943.92);
    expect(round2(result.futurePrepaymentValue)).toBe(3595357.88);
    expect(result.mathematicallyBetterToPrepay).toBe(true);
  });

  it("case 2", () => {
    const result = simulateCreditPrepayment({
      currentBalance: 15000000,
      monthlyPayment: 320000,
      monthlyRatePercent: 1.1,
      remainingMonths: 120,
      prepaymentAmount: 1500000,
      prepaymentCost: 0,
      effect: "reducir-cuota",
      alternativeAnnualReturnPercent: 4,
    });
    // La cuota informada paga el crédito en 67 meses, no en 120: el prepago
    // no debe alargarlo ni aumentar los intereses.
    expect(round2(result.interestSavings)).toBe(552769.96);
    expect(result.monthsSaved).toBe(0);
    expect(round2(result.newMonthlyPaymentIfReducePayment ?? 0)).toBe(285839.11);
    expect(round2(result.futureInvestmentValue)).toBe(1867213.89);
    expect(round2(result.futurePrepaymentValue)).toBe(2318531.27);
    expect(result.mathematicallyBetterToPrepay).toBe(true);
  });

  it("case 3", () => {
    const result = simulateCreditPrepayment({
      currentBalance: 5000000,
      monthlyPayment: 180000,
      monthlyRatePercent: 0.8,
      remainingMonths: 48,
      prepaymentAmount: 500000,
      prepaymentCost: 0,
      effect: "reducir-plazo",
      alternativeAnnualReturnPercent: 8,
    });
    expect(round2(result.interestSavings)).toBe(136551.75);
    expect(result.monthsSaved).toBe(3);
    expect(round2(result.futureInvestmentValue)).toBe(613903.37);
    expect(round2(result.futurePrepaymentValue)).toBe(643515.02);
    expect(result.mathematicallyBetterToPrepay).toBe(true);
  });
});

describe("Regression - Renegociación", () => {
  it("case 1", () => {
    const result = simulateDebtRenegotiation({
      debts: [
        { amount: 1800000, overdueDays: 120, creditor: "Banco A" },
        { amount: 2200000, overdueDays: 150, creditor: "Retail B" },
      ],
      monthlyIncome: 1200000,
      termMonths: 48,
      monthlyRatePercent: 1.2,
      ufValue: UF,
      hasFirstCategoryActivityLast24Months: false,
      hasNotifiedExecutiveProceeding: false,
      hasRequiredDocuments: true,
    });
    expect(result.meetsBasicEligibility).toBe(true);
    expect(result.canSubmitApplication).toBe(true);
    expect(round2(result.qualifiedDebtUf)).toBe(101.78);
    expect(round2(result.monthlyPayment)).toBe(110110.21);
    expect(round2(result.incomeBurdenPercent)).toBe(9.18);
    expect(round2(result.totalPaid)).toBe(5285289.97);
  });

  it("case 2", () => {
    const result = simulateDebtRenegotiation({
      debts: [
        { amount: 500000, overdueDays: 120, creditor: "Banco A" },
        { amount: 900000, overdueDays: 60, creditor: "Retail B" },
        { amount: 700000, overdueDays: 180, creditor: "Caja C" },
      ],
      monthlyIncome: 900000,
      termMonths: 36,
      monthlyRatePercent: 1.4,
      ufValue: UF,
      hasFirstCategoryActivityLast24Months: false,
      hasNotifiedExecutiveProceeding: false,
      hasRequiredDocuments: true,
    });
    expect(result.meetsBasicEligibility).toBe(false);
    expect(result.canSubmitApplication).toBe(false);
    expect(round2(result.qualifiedDebtUf)).toBe(30.53);
    expect(round2(result.monthlyPayment)).toBe(74661.87);
    expect(round2(result.incomeBurdenPercent)).toBe(8.3);
    expect(round2(result.totalPaid)).toBe(2687827.23);
  });

  it("case 3", () => {
    const result = simulateDebtRenegotiation({
      debts: [
        { amount: 4000000, overdueDays: 300, creditor: "Banco A" },
        { amount: 3500000, overdueDays: 360, creditor: "Retail B" },
        { amount: 2200000, overdueDays: 210, creditor: "Caja C" },
      ],
      monthlyIncome: 2500000,
      termMonths: 60,
      monthlyRatePercent: 0.95,
      ufValue: UF,
      hasFirstCategoryActivityLast24Months: false,
      hasNotifiedExecutiveProceeding: false,
      hasRequiredDocuments: true,
    });
    expect(result.meetsBasicEligibility).toBe(true);
    expect(result.canSubmitApplication).toBe(true);
    expect(round2(result.qualifiedDebtUf)).toBe(246.82);
    expect(round2(result.monthlyPayment)).toBe(212841.65);
    expect(round2(result.incomeBurdenPercent)).toBe(8.51);
    expect(round2(result.totalPaid)).toBe(12770498.83);
  });
});

describe("Regression - Reajuste de Arriendo", () => {
  it("case 1 (UF)", () => {
    const result = calculateUfRentAdjustment({
      rentUf: 12,
      previousUfValue: 38500,
      currentUfValue: 39300,
    });
    expect(round2(result.previousRentClp)).toBe(462000);
    expect(round2(result.currentRentClp)).toBe(471600);
    expect(round2(result.differenceClp)).toBe(9600);
    expect(round2(result.ufVariationPercent)).toBe(2.08);
  });

  it("case 2 (UF)", () => {
    const result = calculateUfRentAdjustment({
      rentUf: 25,
      previousUfValue: 37000,
      currentUfValue: 40100,
    });
    expect(round2(result.previousRentClp)).toBe(925000);
    expect(round2(result.currentRentClp)).toBe(1002500);
    expect(round2(result.differenceClp)).toBe(77500);
    expect(round2(result.ufVariationPercent)).toBe(8.38);
  });

  it("case 3 (IPC)", () => {
    const result = calculateIpcRentAdjustment({
      currentRentClp: 550000,
      ipcVariationPercent: 4.2,
    });
    expect(round2(result.adjustedRentClp)).toBe(573100);
    expect(round2(result.differenceClp)).toBe(23100);
    expect(round2(result.appliedFactor)).toBe(1.04);
  });
});

describe("Regression - Simulador de Jubilación", () => {
  it("case 1", () => {
    const result = simulateRetirementProjection({
      currentAge: 30,
      retirementAge: 65,
      grossSalary: 1500000,
      currentBalance: 12000000,
      annualReturnPercent: 5,
      lifeExpectancyAge: 90,
      currentDate: "2026-03-01",
      contributionDensityPercent: 90,
      economicParameters: {
        uf: UF,
        previsionalTopes: { pensionAndHealthMonthlyTaxableCapUf: 90 },
      },
    });
    expect(round2(result.selectedScenario.projectedBalance)).toBe(270402790.29);
    expect(round2(result.selectedScenario.estimatedMonthlyPension)).toBe(
      901342.63
    );
    expect(round2(result.selectedScenario.salaryReplacementPercent)).toBe(
      60.09
    );
    expect(round2(result.selectedScenario.apvExtraProjectionAt100kMonthly)).toBe(
      99784933.32
    );
    expect(result.monthsWithContributions).toBe(378);
  });

  it("case 2", () => {
    const result = simulateRetirementProjection({
      currentAge: 40,
      retirementAge: 65,
      grossSalary: 2200000,
      currentBalance: 45000000,
      annualReturnPercent: 4,
      lifeExpectancyAge: 92,
      currentDate: "2026-03-01",
      contributionDensityPercent: 90,
      economicParameters: {
        uf: UF,
        previsionalTopes: { pensionAndHealthMonthlyTaxableCapUf: 90 },
      },
    });
    expect(round2(result.selectedScenario.projectedBalance)).toBe(
      254822062.24
    );
    expect(round2(result.selectedScenario.estimatedMonthlyPension)).toBe(
      786487.85
    );
    expect(round2(result.selectedScenario.salaryReplacementPercent)).toBe(
      35.75
    );
    expect(round2(result.selectedScenario.apvExtraProjectionAt100kMonthly)).toBe(
      45804863.38
    );
    expect(result.monthsWithContributions).toBe(270);
  });

  it("case 3", () => {
    const result = simulateRetirementProjection({
      currentAge: 28,
      retirementAge: 60,
      grossSalary: 950000,
      currentBalance: 2500000,
      annualReturnPercent: 6.5,
      lifeExpectancyAge: 87,
      currentDate: "2026-03-01",
      contributionDensityPercent: 90,
      economicParameters: {
        uf: UF,
        previsionalTopes: { pensionAndHealthMonthlyTaxableCapUf: 90 },
      },
    });
    expect(round2(result.selectedScenario.projectedBalance)).toBe(
      160154307.83
    );
    expect(round2(result.selectedScenario.estimatedMonthlyPension)).toBe(
      494303.42
    );
    expect(round2(result.selectedScenario.salaryReplacementPercent)).toBe(
      52.03
    );
    expect(round2(result.selectedScenario.apvExtraProjectionAt100kMonthly)).toBe(
      111352620.3
    );
    expect(result.monthsWithContributions).toBe(346);
  });
});

describe("Regression - Simulador Operación Renta", () => {
  // 2026-04-11 snapshot: UTM 69 889, UF 39 868 (different from the older
  // UTM/UF constants at the top of this file which belong to an earlier snapshot).
  const UTM_RENTA = 69889;
  const UF_RENTA = 39868;
  // UTA = UTM_RENTA × 12 = 838_668 (unidad de la tabla IGC del caso)
  const UTA_RENTA = UTM_RENTA * 12;
  // Parámetros fiscales congelados e ilustrativos del caso de regresión.
  const TAX_YEAR_REGRESSION = {
    ...AT2026,
    taxYear: 2026,
    commercialYear: 2025,
    filingYear: 2026,
    uta: UTA_RENTA,
    ufDecember: UF_RENTA,
    honorariosPpmRate: 0.145,
    source: "valores ilustrativos del caso de regresión",
  };

  it("case A — sueldo + retenciones (devolución)", () => {
    // Derived:
    //   gastosPresuntos = 0 (no honorarios)
    //   rentaNetaGlobal = 18_000_000
    //   baseImponibleIGC = 18_000_000 (no deductions)
    //   18_000_000 falls in the 4% bracket (13.5–30 UTA)
    //   d2 = 13.5 × 838_668 × 0.04 = 452_880.72
    //   igcCalculado = 18_000_000 × 0.04 − 452_880.72 = 267_119.28
    //   totalCréditos = 1_150_000
    //   saldoFinal = 267_119.28 − 1_150_000 = −882_880.72  → devolución
    const result = simulateOperacionRenta({
      sueldosRentaNeta: 18_000_000,
      sueldosBaseMode: "declarada",
      honorariosBrutos: 0,
      arriendos: 0,
      impuestoUnicoRetenido: 1_150_000,
      ppmHonorarios: 0,
      honorariosCoverage: "total",
      afpRatePercent: 11.27,
      apvRegimenB: 0,
      interesesHipotecarios: 0,
      taxYear: TAX_YEAR_REGRESSION,
    });

    expect(result.esDevolución).toBe(true);
    expect(round2(result.baseImponibleIGC)).toBe(18_000_000);
    expect(round2(result.igcCalculado)).toBe(267_119.28);
    expect(round2(result.montoDevolución)).toBe(882_880.72);
    expect(result.montoPago).toBe(0);
  });

  it("case B — ingresos mixtos con APV", () => {
    // Derived:
    //   gastosPresuntos = min(4_000_000 × 0.3, 15 × 838_668) = min(1_200_000, 12_580_020) = 1_200_000
    //   rentaNetaHonorarios = 4_000_000 − 1_200_000 = 2_800_000
    //   rentaNetaGlobal = 18_000_000 + 2_800_000 = 20_800_000
    //   apvAplicado = min(1_200_000, 600 × 39_868) = 1_200_000 (below 600-UF cap)
    //   baseImponibleIGC = 20_800_000 − 1_200_000 = 19_600_000
    //   19_600_000 falls in the 4% bracket (13.5–30 UTA)
    //   d2 = 13.5 × 838_668 × 0.04 = 452_880.72
    //   igcCalculado = 19_600_000 × 0.04 − 452_880.72 = 331_119.28
    //   cotizaciones de honorarios = 4_000_000 × 0.8 × 20.7% = 662_400, sobre
    //   los 490_000 retenidos: la retención se consume completa
    //   totalCréditos = 800_000 + 0 = 800_000
    //   saldoFinal = 331_119.28 − 800_000 = −468_880.72  → devolución
    const result = simulateOperacionRenta({
      sueldosRentaNeta: 18_000_000,
      sueldosBaseMode: "declarada",
      honorariosBrutos: 4_000_000,
      arriendos: 0,
      impuestoUnicoRetenido: 800_000,
      ppmHonorarios: 490_000,
      honorariosCoverage: "total",
      afpRatePercent: 11.27,
      apvRegimenB: 1_200_000,
      interesesHipotecarios: 0,
      taxYear: TAX_YEAR_REGRESSION,
    });

    expect(round2(result.baseImponibleIGC)).toBe(19_600_000);
    expect(round2(result.igcCalculado)).toBe(331_119.28);
    expect(round2(result.saldoFinal)).toBe(-468_880.72);
  });

});
