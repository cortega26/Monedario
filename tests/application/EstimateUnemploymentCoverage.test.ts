import { describe, expect, it } from "vitest";
import { estimateUnemploymentCoverage } from "@/application/use-cases/EstimateUnemploymentCoverage";
import { unemploymentCoverageWorkedExample } from "@/application/use-cases/EstimateUnemploymentCoverage.methodology";

const UF = 39300;

describe("estimateUnemploymentCoverage", () => {
  it("marks whether CIC comes from a provided balance or a rough estimate", () => {
    const provided = estimateUnemploymentCoverage({
      grossSalary: 900000,
      contractType: "indefinido",
      terminationCause: "necesidad",
      monthsContributed: 18,
      currentCicBalance: 850000,
      economicParameters: { uf: UF, afcTopes: { monthlyTaxableCapUf: 135.2 } },
    });
    const estimated = estimateUnemploymentCoverage({
      grossSalary: 900000,
      contractType: "indefinido",
      terminationCause: "necesidad",
      monthsContributed: 18,
      economicParameters: { uf: UF, afcTopes: { monthlyTaxableCapUf: 135.2 } },
    });

    expect(provided.balanceSource).toBe("provided");
    expect(provided.estimatedCicBalance).toBe(850000);
    expect(estimated.balanceSource).toBe("estimated");
    expect(estimated.monthlyCicContribution).toBe(19800);
    expect(estimated.estimatedCicBalance).toBe(356400);
  });

  const eligibleInput = {
    grossSalary: 1_000_000,
    contractType: "indefinido",
    terminationCause: "necesidad",
    monthsContributed: 24,
    lastThreeContinuousContributions: true,
    economicParameters: { uf: UF },
  } as const;

  it("uses an explicitly exhausted CIC and preserves the FCS review", () => {
    const result = estimateUnemploymentCoverage({
      ...eligibleInput,
      currentCicBalance: 0,
    });

    expect(result.balanceSource).toBe("provided");
    expect(result.estimatedCicBalance).toBe(0);
    expect(result.payouts).toEqual([]);
    expect(result.totalCoverage).toBe(0);
    expect(result.monthsCovered).toBe(0);
    expect(result.eligibleForSolidarityFund).toBe(true);
  });

  it.each([-1, Number.NaN, Number.POSITIVE_INFINITY])(
    "rejects an invalid supplied CIC balance (%s)",
    currentCicBalance => {
      expect(() =>
        estimateUnemploymentCoverage({ ...eligibleInput, currentCicBalance })
      ).toThrow("currentCicBalance");
    }
  );

  it("keeps FCS as an eligibility review when continuity is not confirmed", () => {
    const result = estimateUnemploymentCoverage({
      grossSalary: 1100000,
      contractType: "indefinido",
      terminationCause: "necesidad",
      monthsContributed: 14,
      economicParameters: { uf: UF, afcTopes: { monthlyTaxableCapUf: 135.2 } },
    });

    expect(result.eligibleForSolidarityFund).toBe(false);
    expect(result.solidarityFundStatus).toBe("requires-continuity-check");
    expect(result.solidarityFundReference.validUntil).toBe("2027-02-28");
  });

  it("uses the updated CIC minimum contributions by contract type", () => {
    const fixedTerm = estimateUnemploymentCoverage({
      grossSalary: 700000,
      contractType: "plazo-fijo",
      terminationCause: "vencimiento",
      monthsContributed: 4,
      economicParameters: { uf: UF, afcTopes: { monthlyTaxableCapUf: 135.2 } },
    });

    expect(fixedTerm.minimumContributionsRequired).toBe(5);
    expect(fixedTerm.meetsMinimumContributions).toBe(false);
    expect(fixedTerm.monthlySolidarityContribution).toBe(1400);
  });

  describe("auditoría 2026-12-24", () => {
    const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);

    it("CES-01: paga el 30% desde el sexto giro hasta agotar el saldo", () => {
      const result = estimateUnemploymentCoverage({
        ...eligibleInput,
        currentCicBalance: 5_000_000,
      });
      // 70+60+45+40+35 = 250% y ocho giros de 30%; quedan $100.000, que
      // superan el 20% del giro anterior ($60.000) y se pagan aparte.
      expect(result.monthsCovered).toBe(14);
      expect(result.payouts.slice(5, 13)).toEqual(Array(8).fill(300_000));
      expect(result.payouts.at(-1)).toBeCloseTo(100_000, 6);
      expect(result.totalCoverage).toBeCloseTo(5_000_000, 6);
    });

    it.each([
      [2_860_000, 6, 360_000], // sobra el 20% exacto: se paga con el sexto
      [2_860_001, 7, 60_001],
      [700_000, 1, 700_000],
      [840_000, 1, 840_000],
    ])(
      "CES-01: saldo %i → %i giros y último giro de %i",
      (currentCicBalance, months, last) => {
        const result = estimateUnemploymentCoverage({
          ...eligibleInput,
          currentCicBalance,
        });
        expect(result.monthsCovered).toBe(months);
        expect(result.payouts.at(-1)).toBeCloseTo(last, 4);
        expect(sum(result.payouts)).toBeCloseTo(currentCicBalance, 4);
        expect(result.payoutRates).toHaveLength(months);
      }
    );

    it("CES-01: rechaza un saldo incoherente con el sueldo", () => {
      expect(() =>
        estimateUnemploymentCoverage({
          ...eligibleInput,
          grossSalary: 1000,
          currentCicBalance: 5_000_000,
        })
      ).toThrow(RangeError);
    });

    it.each([
      [131, 2_882_000],
      [132, 2_904_000],
      [180, 2_904_000],
    ])(
      "CES-02: con %i meses estima $%i, con tope de 11 años",
      (monthsContributed, expected) => {
        expect(
          estimateUnemploymentCoverage({ ...eligibleInput, monthsContributed })
            .estimatedCicBalance
        ).toBeCloseTo(expected, 6);
      }
    );

    it.each([
      // Cinco giros del fondo: 250% del sueldo indefinido y 195% a plazo fijo.
      ["indefinido", 2_499_999, "minimum-criteria-met"],
      ["indefinido", 2_500_000, "sufficient-individual-balance"],
      ["casa-particular", 2_500_000, "sufficient-individual-balance"],
      ["plazo-fijo", 1_949_999, "minimum-criteria-met"],
      ["plazo-fijo", 1_950_000, "sufficient-individual-balance"],
    ] as const)(
      "CES-03: %s con saldo %i → %s",
      (contractType, currentCicBalance, status) => {
        const result = estimateUnemploymentCoverage({
          ...eligibleInput,
          contractType,
          currentCicBalance,
        });
        expect(result.solidarityFundStatus).toBe(status);
        expect(result.eligibleForSolidarityFund).toBe(
          status === "minimum-criteria-met"
        );
      }
    );

    it("CES-03: aplica los valores superiores del fondo a sueldos altos", () => {
      // Suma de los valores superiores: $3.585.726.
      const statusFor = (currentCicBalance: number) =>
        estimateUnemploymentCoverage({
          ...eligibleInput,
          grossSalary: 4_000_000,
          currentCicBalance,
        }).solidarityFundStatus;
      expect(statusFor(3_585_725)).toBe("minimum-criteria-met");
      expect(statusFor(3_585_726)).toBe("sufficient-individual-balance");
    });

    it("CES-04: casa particular aporta 2,2% a la cuenta y exige 10 meses", () => {
      const result = estimateUnemploymentCoverage({
        ...eligibleInput,
        contractType: "casa-particular",
      });
      expect(result.monthlyCicContribution).toBeCloseTo(22_000, 6);
      expect(result.monthlySolidarityContribution).toBeCloseTo(8_000, 6);
      expect(result.minimumContributionsRequired).toBe(10);
    });
  });

  describe("ejemplo de metodología — anti-drift", () => {
    it("la cotización y el saldo reales coinciden con el ejemplo publicado", () => {
      // Si la fórmula cambia y el ejemplo mostrado al usuario queda
      // desactualizado, este test falla.
      const result = estimateUnemploymentCoverage(
        unemploymentCoverageWorkedExample.input
      );
      const expected = unemploymentCoverageWorkedExample.expected;
      expect(result.monthlyCicContribution).toBe(expected.monthlyCicContribution);
      expect(result.estimatedCicBalance).toBe(expected.estimatedCicBalance);
      expect(result.totalCoverage).toBe(expected.totalCoverage);
      expect(result.monthsCovered).toBe(expected.monthsCovered);
    });
  });
});
