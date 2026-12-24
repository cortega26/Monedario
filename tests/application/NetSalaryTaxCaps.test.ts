import { describe, expect, it } from "vitest";
import { calculateApvComparison } from "@/application/use-cases/CalculateApvComparison";
import { calculateNetSalary } from "@/application/use-cases/CalculateNetSalary";

// Valores esperados calculados aparte con la tabla del art. 43 de la LIR.
const base = {
  afpRatePercent: 11.27,
  healthSystem: "fonasa",
  contractType: "indefinido",
  economicParameters: {
    uf: 41_622.24,
    utm: 72_802,
    afcTopes: { monthlyTaxableCapUf: 135.2 },
    previsionalTopes: { pensionAndHealthMonthlyTaxableCapUf: 90 },
  },
} as const;

describe("topes de lo que rebaja impuesto", () => {
  it.each([2, 5])(
    "SUE-01: con %s%% adicional rebaja salud solo hasta 6,3 UF",
    isapreAdditionalPercent => {
      const result = calculateNetSalary({
        ...base,
        grossSalary: 5_000_000,
        healthSystem: "isapre",
        isapreAdditionalPercent,
      });
      expect(Math.round(result.deductions.tax)).toBe(251_676);
      expect(result.taxDeductible.health).toBeCloseTo(6.3 * 41_622.24, 6);
      // El descuento del sueldo sigue siendo el plan completo.
      expect(result.deductions.health).toBeCloseTo(
        90 * 41_622.24 * (0.07 + isapreAdditionalPercent / 100),
        6
      );
    }
  );

  it("SUE-01: bajo el tope rebaja el plan completo", () => {
    const result = calculateNetSalary({
      ...base,
      grossSalary: 2_000_000,
      healthSystem: "isapre",
      isapreAdditionalPercent: 3,
    });
    expect(result.taxDeductible.health).toBe(result.deductions.health);
  });

  it("SUE-01: la calculadora de APV parte de la misma base", () => {
    const result = calculateApvComparison({
      ...base,
      grossSalary: 5_000_000,
      healthSystem: "isapre",
      isapreAdditionalPercent: 5,
      monthlyApvContribution: 100_000,
    });
    expect(Math.round(result.taxWithoutApv)).toBe(251_676);
  });

  it("SUE-02: el APV rebaja hasta 50 UF y se descuenta completo", () => {
    const result = calculateNetSalary({
      ...base,
      grossSalary: 12_000_000,
      apvRegimeB: 2_500_000,
    });
    expect(Math.round(result.deductions.tax)).toBe(1_522_513);
    expect(Math.round(result.netSalary)).toBe(7_259_329);
    expect(result.deductions.apvRegimenB).toBe(2_500_000);
    expect(result.taxDeductible.apvRegimenB).toBeCloseTo(2_081_112, 6);
  });
});

describe("seguro de cesantía y costo del empleador", () => {
  const salary = { ...base, grossSalary: 1_200_000 };

  it("SUE-08: sin descuento de cesantía sobre once años", () => {
    const result = calculateNetSalary({ ...salary, overElevenYears: true });
    expect(result.deductions.unemploymentInsurance).toBe(0);
    expect(Math.round(result.netSalary)).toBe(980_760);
    expect(result.employerContributions.unemploymentInsurance).toBeCloseTo(9_600);
  });

  it("SUE-08: los once años no cambian un plazo fijo", () => {
    const result = calculateNetSalary({
      ...salary,
      contractType: "plazo-fijo",
      overElevenYears: true,
    });
    expect(result.employerContributions.unemploymentInsurance).toBeCloseTo(36_000);
  });

  it("SUE-05: el aporte previsional del empleador usa el tope de 90 UF", () => {
    const result = calculateNetSalary({ ...base, grossSalary: 9_000_000 });
    const { pension, pensionPercent } = result.employerContributions;
    expect(pension).toBeCloseTo((90 * 41_622.24 * pensionPercent) / 100, 6);
  });
});
