import { describe, expect, it } from "vitest";
import { estimateAnnualNetEmploymentIncome } from "@/application/use-cases/EstimateAnnualNetEmploymentIncome";
import { AT2026 } from "@/domain/taxation/TaxYearParameters";

const base = {
  afpRatePercent: 11.27,
  healthSystem: "fonasa" as const,
  contractType: "indefinido" as const,
  taxYear: AT2026,
};

describe("renta neta anual estimada desde el sueldo bruto", () => {
  it("usa los topes de 2025 (87,8 y 131,9 UF), no los vigentes", () => {
    const pensionCap = 87.8 * 39_727.96;
    const expected = 12 * (5_000_000 - pensionCap * 0.1827 - 5_000_000 * 0.006);
    const result = estimateAnnualNetEmploymentIncome({
      ...base,
      grossSalary: 5_000_000,
    });
    expect(result).toBe(Math.round(expected));
    // Con los topes de 2026 (90 y 135,2 UF) daba $51.801.038.
    expect(result).toBe(51_992_657);
  });

  it("aplica el tope de cesantía de 2025 en sueldos altos", () => {
    const result = estimateAnnualNetEmploymentIncome({
      ...base,
      grossSalary: 8_000_000,
    });
    const uf = 39_727.96;
    expect(result).toBe(
      Math.round(12 * (8_000_000 - 87.8 * uf * 0.1827 - 131.9 * uf * 0.006))
    );
  });

  it("bajo los topes descuenta 18,87%", () => {
    expect(
      estimateAnnualNetEmploymentIncome({ ...base, grossSalary: 1_000_000 })
    ).toBe(9_735_600);
  });
});
