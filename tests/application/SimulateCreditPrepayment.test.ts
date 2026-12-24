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
    ).toThrow(/rentabilidad alternativa/i);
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
    ).toThrow(/tasa de interés mensual/i);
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
    ).toThrow(/meses restantes/);
    expect(() =>
      simulateCreditPrepayment({ ...base, remainingMonths: 601 })
    ).toThrow(/meses restantes/);
    expect(() =>
      simulateCreditPrepayment({ ...base, remainingMonths: 600 })
    ).not.toThrow();
  });

  it("rejects an absurd monthly rate", () => {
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
    ).toThrow(/tasa de interés mensual/i);
  });

  describe("prepagar o invertir (PRE-01)", () => {
    const annuity = (principal: number, rate: number, months: number) =>
      (principal * rate) / (1 - Math.pow(1 + rate, -months));
    const audited = {
      currentBalance: 10_000_000,
      monthlyPayment: annuity(10_000_000, 0.01, 36),
      monthlyRatePercent: 1,
      remainingMonths: 36,
      prepaymentAmount: 1_000_000,
      prepaymentCost: 0,
      effect: "reducir-cuota",
      alternativeAnnualReturnPercent: 10,
    } as const;

    it("recomienda prepagar un crédito al 12,68 % frente a una inversión al 10 %", () => {
      const result = simulateCreditPrepayment(audited);
      expect(Math.round(result.futureInvestmentValue)).toBe(1_331_000);
      // Fórmula cerrada: anualidad de la baja de cuota, invertida al 10 %.
      const r = Math.pow(1.1, 1 / 12) - 1;
      const saved = annuity(1_000_000, 0.01, 36);
      expect(result.futurePrepaymentValue).toBeCloseTo(
        (saved * (Math.pow(1 + r, 36) - 1)) / r,
        2
      );
      expect(result.mathematicallyBetterToPrepay).toBe(true);
    });

    it("sin comisión, la recomendación depende solo de qué tasa es mayor", () => {
      for (const effect of ["reducir-cuota", "reducir-plazo"] as const) {
        for (const monthlyRatePercent of [0.3, 0.6, 0.9, 1.5, 3]) {
          for (const remainingMonths of [6, 36, 120, 240]) {
            for (const share of [0.05, 0.2, 0.7]) {
              for (const alternative of [3, 5, 7, 10]) {
                const rate = monthlyRatePercent / 100;
                const result = simulateCreditPrepayment({
                  ...audited,
                  monthlyPayment: annuity(10_000_000, rate, remainingMonths),
                  monthlyRatePercent,
                  remainingMonths,
                  prepaymentAmount: 10_000_000 * share,
                  effect,
                  alternativeAnnualReturnPercent: alternative,
                });
                expect(
                  result.mathematicallyBetterToPrepay,
                  `${effect} ${monthlyRatePercent}% ${remainingMonths}m ${share} vs ${alternative}%`
                ).toBe(result.annualCreditRatePercent > alternative);
              }
            }
          }
        }
      }
    });

    it("una comisión alta puede dar vuelta la recomendación", () => {
      // La ventaja sin comisión es de unos $47.700 al mes 36.
      const run = (prepaymentCost: number) =>
        simulateCreditPrepayment({ ...audited, prepaymentCost })
          .mathematicallyBetterToPrepay;
      expect(run(30_000)).toBe(true);
      expect(run(40_000)).toBe(false);
    });
  });

  describe("cuota redondeada (PRE-03)", () => {
    const base = {
      currentBalance: 10_000_000,
      monthlyRatePercent: 1,
      remainingMonths: 36,
      prepaymentAmount: 1_000_000,
      prepaymentCost: 0,
      effect: "reducir-plazo",
      alternativeAnnualReturnPercent: 5,
    } as const;

    it.each([332_143, 332_144, 332_000])(
      "con cuota de %s el crédito termina en los 36 meses pactados",
      monthlyPayment => {
        const { withoutPrepayment } = simulateCreditPrepayment({
          ...base,
          monthlyPayment,
        });
        expect(withoutPrepayment.months).toBe(36);
        expect(withoutPrepayment.totalPaid).toBeCloseTo(11_957_151, -4);
      }
    );

    it("no oculta una diferencia real entre la cuota y el plazo", () => {
      const { withoutPrepayment } = simulateCreditPrepayment({
        ...base,
        monthlyPayment: 310_000,
      });
      expect(withoutPrepayment.months).toBe(40);
    });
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
