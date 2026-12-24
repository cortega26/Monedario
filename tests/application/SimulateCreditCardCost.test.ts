import { describe, expect, it } from "vitest";
import { simulateCreditCardCost } from "@/application/use-cases/SimulateCreditCardCost";
import { creditCardCostWorkedExample } from "@/application/use-cases/SimulateCreditCardCost.methodology";

describe("simulateCreditCardCost", () => {
  it("minimum payment scenario: debt grows slowly and takes many months to clear", () => {
    // Typical revolving credit card: 500,000 CLP, 3% monthly, 5% + interest
    const result = simulateCreditCardCost({
      debt: 500_000,
      monthlyRatePercent: 3,
      minimumPaymentPercent: 5,
    });

    expect(result.usesFixedPayment).toBe(false);
    // With min payment only, takes many months (>> 12)
    expect(result.baseline.months).toBeGreaterThan(24);
    // Total paid > debt (interest accrues)
    expect(result.baseline.totalPaid).toBeGreaterThan(500_000);
    expect(result.baseline.totalInterest).toBeGreaterThan(0);
    // First monthly payments array should be populated
    expect(result.baseline.firstMonthlyPayments.length).toBeGreaterThan(0);
  });

  it("doubled payment scenario pays off debt faster with less total interest", () => {
    const result = simulateCreditCardCost({
      debt: 500_000,
      monthlyRatePercent: 3,
      minimumPaymentPercent: 5,
    });

    // Doubled payment clears debt in fewer months
    expect(result.doubledPayment.months).toBeLessThan(result.baseline.months);
    // Less total interest paid
    expect(result.doubledPayment.totalInterest).toBeLessThan(result.baseline.totalInterest);
    // Both still > 0 (not free)
    expect(result.doubledPayment.totalPaid).toBeGreaterThan(500_000);
  });

  it("fixed monthly payment scenario flags usesFixedPayment = true", () => {
    // Fixed payment of 50,000/month on 300,000 debt at 2% monthly
    const result = simulateCreditCardCost({
      debt: 300_000,
      monthlyRatePercent: 2,
      minimumPaymentPercent: 5,
      fixedMonthlyPayment: 50_000,
    });

    expect(result.usesFixedPayment).toBe(true);
    // With fixed payment > interest, debt clears in finite time
    expect(result.baseline.months).toBeGreaterThan(0);
    expect(result.baseline.months).toBeLessThan(600);
    // Total paid at least > debt (interest accrues even for a few months)
    expect(result.baseline.totalPaid).toBeGreaterThan(300_000);
  });

  it("zero interest rate: total paid equals debt (only principal)", () => {
    // Edge case: rate = 0% (deferred credit)
    const result = simulateCreditCardCost({
      debt: 200_000,
      monthlyRatePercent: 0,
      minimumPaymentPercent: 10,
    });

    expect(result.baseline.totalInterest).toBeCloseTo(0, 5);
    expect(result.baseline.totalPaid).toBeCloseTo(200_000, 0);
  });

  it("throws on non-positive debt", () => {
    expect(() =>
      simulateCreditCardCost({
        debt: 0,
        monthlyRatePercent: 2,
        minimumPaymentPercent: 3,
      })
    ).toThrow("La deuda");
  });

  it.each([0, 3, 4.99, 101, Number.NaN])(
    "rechaza un mínimo de %s %% del saldo (piso de 5 %% de la NCG 537)",
    minimumPaymentPercent => {
      expect(() =>
        simulateCreditCardCost({
          debt: 100_000,
          monthlyRatePercent: 2,
          minimumPaymentPercent,
        })
      ).toThrow("entre 5% y 100% del saldo");
    }
  );

  describe("pago mínimo de la NCG 537 (TAR-01)", () => {
    const audited = {
      debt: 500_000,
      monthlyRatePercent: 3.49,
      minimumPaymentPercent: 5,
    };

    it("suma los intereses del mes y el 5 % del saldo", () => {
      const result = simulateCreditCardCost(audited);
      expect(result.firstMinimumPayment).toBeCloseTo(42_450, 6);
      expect(
        result.baseline.firstMonthlyPayments.slice(0, 3).map(Math.round)
      ).toEqual([42_450, 40_328, 38_311]);
      expect(result.baseline.months).toBe(128);
      expect(Math.round(result.baseline.totalPaid)).toBe(848_337);
    });

    it("el doble del mínimo también incluye el doble de los intereses", () => {
      const { doubledPayment } = simulateCreditCardCost(audited);
      expect(doubledPayment.firstMonthlyPayments[0]).toBeCloseTo(84_900, 6);
      expect(doubledPayment.months).toBe(47);
    });
  });

  describe("pago fijo que no cubre los intereses (TAR-02)", () => {
    const run = (fixedMonthlyPayment: number) =>
      simulateCreditCardCost({
        debt: 500_000,
        monthlyRatePercent: 3.49,
        minimumPaymentPercent: 5,
        fixedMonthlyPayment,
      });

    it.each([10_000, 17_450])("rechaza $%s en vez de cambiarlo", payment => {
      expect(() => run(payment)).toThrow(/tu deuda no baja.*\$17\.450/);
    });

    it("usa exactamente el pago ingresado cuando cubre los intereses", () => {
      const { baseline } = run(20_000);
      expect(baseline.firstMonthlyPayments).toEqual(Array(6).fill(20_000));
    });

    it("avisa si el pago fijo es menor que el mínimo del primer mes", () => {
      expect(run(42_449).isFixedPaymentBelowMinimum).toBe(true);
      expect(run(42_450).isFixedPaymentBelowMinimum).toBe(false);
    });

    it("no informa un plazo si a los 50 años queda deuda", () => {
      expect(() =>
        simulateCreditCardCost({
          debt: 500_000,
          monthlyRatePercent: 0,
          minimumPaymentPercent: 5,
          fixedMonthlyPayment: 100,
        })
      ).toThrow("más de 50 años");
    });
  });

  describe("ejemplo de metodología — anti-drift", () => {
    it("los meses y el interés reales coinciden con el ejemplo publicado", () => {
      // Si la fórmula cambia y el ejemplo mostrado al usuario queda
      // desactualizado, este test falla.
      const result = simulateCreditCardCost(creditCardCostWorkedExample.input);
      const expected = creditCardCostWorkedExample.expected;
      expect(result.baseline.months).toBe(expected.baselineMonths);
      expect(result.baseline.totalInterest).toBeCloseTo(
        expected.baselineTotalInterest,
        4
      );
      // La UI redondea a pesos enteros; comparamos lo que ve el usuario.
      expect(Math.round(result.baseline.totalInterest)).toBe(
        expected.baselineTotalInterestRounded
      );
      expect(result.doubledPayment.months).toBe(expected.doubledMonths);
    });
  });
});
