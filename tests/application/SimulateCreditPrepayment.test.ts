import { describe, expect, it } from "vitest";
import { simulateCreditPrepayment } from "@/application/use-cases/SimulateCreditPrepayment";
import { creditPrepaymentWorkedExample } from "@/application/use-cases/SimulateCreditPrepayment.methodology";

describe("simulateCreditPrepayment", () => {
  const partialPrepayment = {
    currentBalance: 100_000,
    monthlyPayment: 60_000,
    monthlyRatePercent: 1,
    remainingMonths: 2,
    prepaymentCost: 2_000,
    effect: "reducir-plazo",
    alternativeAnnualReturnPercent: 0,
  } as const;

  it.each([100_000, 100_001])(
    "rejects a principal payment of %s even with a separate commission",
    prepaymentAmount => {
      expect(() =>
        simulateCreditPrepayment({ ...partialPrepayment, prepaymentAmount })
      ).toThrow(/liquidación total/i);
    }
  );

  it("keeps the commission separate when one peso of principal remains", () => {
    const result = simulateCreditPrepayment({
      ...partialPrepayment,
      prepaymentAmount: 99_999,
    });

    expect(result.balanceAfterPrepayment).toBe(1);
    expect(result.withPrepayment.months).toBe(1);
    expect(result.withPrepayment.totalInterest).toBeCloseTo(0.01);
    // Before prepayment: first month's $1,000 interest plus $410 on $41,000.
    expect(result.netSavingsAfterPrepaymentCost).toBeCloseTo(-590.01);
  });

  it("discounts the prepayment cost from the net benefit comparison", () => {
    const result = simulateCreditPrepayment({
      currentBalance: 10000000,
      monthlyPayment: 240000,
      monthlyRatePercent: 0.9,
      remainingMonths: 72,
      prepaymentAmount: 1000000,
      prepaymentCost: 150000,
      effect: "reducir-plazo",
      alternativeAnnualReturnPercent: 5,
    });

    expect(result.prepaymentCost).toBe(150000);
    expect(result.netSavingsAfterPrepaymentCost).toBeCloseTo(
      result.interestSavings - 150000,
      6
    );
  });

  it("fails when the reported installment does not amortize the credit", () => {
    expect(() =>
      simulateCreditPrepayment({
        currentBalance: 10000000,
        monthlyPayment: 50000,
        monthlyRatePercent: 0.9,
        remainingMonths: 72,
        prepaymentAmount: 1000000,
        prepaymentCost: 0,
        effect: "reducir-plazo",
        alternativeAnnualReturnPercent: 5,
      })
    ).toThrow(/no alcanza a amortizar/i);
  });

  it("rejects invalid alternative investment returns instead of producing NaN outputs", () => {
    expect(() =>
      simulateCreditPrepayment({
        currentBalance: 10000000,
        monthlyPayment: 240000,
        monthlyRatePercent: 0.9,
        remainingMonths: 72,
        prepaymentAmount: 1000000,
        prepaymentCost: 0,
        effect: "reducir-plazo",
        alternativeAnnualReturnPercent: Number.NaN,
      })
    ).toThrow(/alternativeAnnualReturnPercent/i);
  });

  it("rejects invalid monthly credit rates instead of producing unstable comparisons", () => {
    expect(() =>
      simulateCreditPrepayment({
        currentBalance: 10000000,
        monthlyPayment: 240000,
        monthlyRatePercent: Number.NaN,
        remainingMonths: 72,
        prepaymentAmount: 1000000,
        prepaymentCost: 0,
        effect: "reducir-plazo",
        alternativeAnnualReturnPercent: 5,
      })
    ).toThrow(/monthlyRatePercent/i);
  });

  it("rejects absurd remainingMonths instead of looping near-forever", () => {
    const base = {
      currentBalance: 10000000,
      monthlyPayment: 240000,
      monthlyRatePercent: 0.9,
      prepaymentAmount: 1000000,
      prepaymentCost: 0,
      effect: "reducir-plazo" as const,
      alternativeAnnualReturnPercent: 5,
    };
    expect(() =>
      simulateCreditPrepayment({ ...base, remainingMonths: 1e12 })
    ).toThrow(/remainingMonths/);
    expect(() =>
      simulateCreditPrepayment({ ...base, remainingMonths: 601 })
    ).toThrow(/remainingMonths/);
    expect(() =>
      simulateCreditPrepayment({ ...base, remainingMonths: 600 })
    ).not.toThrow();
  });

  it("fails early when the with-prepayment payment cannot amortize", () => {
    expect(() =>
      simulateCreditPrepayment({
        currentBalance: 10000000,
        monthlyPayment: 2e20,
        monthlyRatePercent: 1e15,
        remainingMonths: 72,
        prepaymentAmount: 1000000,
        prepaymentCost: 0,
        effect: "reducir-cuota",
        alternativeAnnualReturnPercent: 5,
      })
    ).toThrow(/no alcanza a amortizar/);
  });

  describe("ejemplo de metodología — anti-drift", () => {
    it("el ahorro y los meses reales coinciden con el ejemplo publicado", () => {
      // Si la fórmula cambia y el ejemplo mostrado al usuario queda
      // desactualizado, este test falla.
      const result = simulateCreditPrepayment(
        creditPrepaymentWorkedExample.input
      );
      const expected = creditPrepaymentWorkedExample.expected;
      expect(result.interestSavings).toBeCloseTo(expected.interestSavings, 6);
      expect(result.netSavingsAfterPrepaymentCost).toBeCloseTo(
        expected.netSavingsAfterPrepaymentCost,
        6
      );
      expect(result.monthsSaved).toBe(expected.monthsSaved);
      // La UI redondea a pesos enteros; comparamos lo que ve el usuario.
      expect(Math.round(result.interestSavings)).toBe(
        expected.interestSavingsRounded
      );
    });
  });
});
