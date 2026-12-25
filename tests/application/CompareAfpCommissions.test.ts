import { describe, expect, it } from "vitest";
import { compareAfpCommissions } from "@/application/use-cases/CompareAfpCommissions";
import { AFP_COMMISSIONS_PERCENT } from "@/config/afpCommissions";
import { afpWorkedExample } from "@/application/use-cases/CompareAfpCommissions.methodology";

// 90 UF de $41.622,24.
const CAP = 3_746_001.6;

describe("compareAfpCommissions", () => {
  it("sorts AFPs by commission and computes max savings from taxable salary", () => {
    const result = compareAfpCommissions(1_200_000, AFP_COMMISSIONS_PERCENT, CAP);

    expect(result.rows[0]).toMatchObject({
      name: "Uno",
      commission: 0.46,
      isCheapest: true,
    });
    expect(result.rows.at(-1)).toMatchObject({
      name: "ProVida",
      commission: 1.45,
      isCheapest: false,
    });
    expect(result.maxExtraMonthlyCost).toBeCloseTo(11_880, 6);
    expect(result.maxExtraAnnualCost).toBeCloseTo(142_560, 6);
  });

  it("AFP-01: cobra la comisión solo hasta el tope imponible", () => {
    const result = compareAfpCommissions(
      5_000_000,
      AFP_COMMISSIONS_PERCENT,
      CAP
    );
    expect(result.commissionBase).toBe(CAP);
    expect(Math.round(result.maxExtraMonthlyCost)).toBe(37_085);
    expect(Math.round(result.maxExtraAnnualCost)).toBe(445_025);
    const provida = result.rows.find(row => row.name === "ProVida")!;
    expect(Math.round(provida.monthlyCommissionCost)).toBe(54_317);
  });

  it("rechaza un tope inválido", () => {
    for (const cap of [0, Number.NaN]) {
      expect(() =>
        compareAfpCommissions(1_000_000, AFP_COMMISSIONS_PERCENT, cap)
      ).toThrow("monthlyTaxableCap");
    }
  });

  it("returns zero peso costs when taxable salary is omitted", () => {
    const result = compareAfpCommissions(0, AFP_COMMISSIONS_PERCENT, CAP);

    expect(result.maxExtraMonthlyCost).toBe(0);
    expect(result.rows.every(row => row.monthlyCommissionCost === 0)).toBe(
      true
    );
  });

  it("rejects invalid salary or empty commission data", () => {
    expect(() =>
      compareAfpCommissions(Number.NaN, AFP_COMMISSIONS_PERCENT, CAP)
    ).toThrow("taxableSalary");
    expect(() => compareAfpCommissions(1_000_000, [], CAP)).toThrow("commissions");
  });
});

describe("compareAfpCommissions — ejemplo de metodología (anti-drift)", () => {
  it("el ahorro real coincide con el ejemplo publicado", () => {
    const result = compareAfpCommissions(
      afpWorkedExample.input.taxableSalary,
      afpWorkedExample.input.commissions,
      CAP
    );
    // La UI redondea a pesos enteros con Math.round; comparamos el valor que
    // ve el usuario, no el flotante crudo.
    expect(Math.round(result.maxExtraMonthlyCost)).toBe(
      afpWorkedExample.expected.maxExtraMonthlyCost
    );
    expect(Math.round(result.maxExtraAnnualCost)).toBe(
      afpWorkedExample.expected.maxExtraAnnualCost
    );
  });
});
