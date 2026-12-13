import { describe, expect, it } from "vitest";
import { calculateTermDeposit, depositUnits, formatDepositCLP } from "@/application/use-cases/CalculateTermDeposit";
import { termDepositWorkedExample } from "@/application/use-cases/CalculateTermDeposit.methodology";

describe("calculateTermDeposit", () => {
  it("calcula interés y monto final sin retención del banco", () => {
    // Persona natural residente: el banco no retiene; los intereses tributan
    // en el IGC anual (SII, FAQ 001.140.2738).
    const result = calculateTermDeposit({
      amount: 5_000_000,
      termDays: 180,
      annualRatePercent: 5,
    });

    expect(result.grossInterest).toBeCloseTo(123_287.67, 2);
    expect(result.finalAmount).toBeCloseTo(5_123_287.67, 2);
    expect(result.annualRatePercent).toBe(5);
    expect((1 + result.effectiveAnnualRatePercent / 100) ** (180 / 365)).toBeCloseTo(result.finalAmount / result.amount, 14);
  });

  it("reproduce la tasa anual exacta en un plazo de 365 días", () => {
    const result = calculateTermDeposit({
      amount: 2_000_000,
      termDays: 365,
      annualRatePercent: 4.5,
    });

    expect(result.grossInterest).toBe(90_000);
    expect(result.finalAmount).toBe(2_090_000);
    expect(result.effectiveAnnualRatePercent).toBe(4.5);
  });

  it("rejects invalid input values", () => {
    expect(() =>
      calculateTermDeposit({
        amount: 0,
        termDays: 30,
        annualRatePercent: 5,
      })
    ).toThrow("amount");
    expect(() =>
      calculateTermDeposit({
        amount: 1_000_000,
        termDays: 0,
        annualRatePercent: 5,
      })
    ).toThrow("termDays");
    expect(() =>
      calculateTermDeposit({
        amount: 1_000_000,
        termDays: 30,
        annualRatePercent: 0,
      })
    ).toThrow("annualRatePercent");
  });

  describe("ejemplo de metodología — anti-drift", () => {
    it("el interés real coincide con el ejemplo publicado", () => {
      // Si la fórmula cambia y el ejemplo mostrado al usuario queda
      // desactualizado, este test falla.
      const result = calculateTermDeposit(termDepositWorkedExample.input);
      const expected = termDepositWorkedExample.expected;
      expect(result.grossInterest).toBeCloseTo(expected.grossInterest, 6);
      expect(result.finalAmount).toBeCloseTo(expected.finalAmount, 6);
      // La UI redondea a pesos enteros; comparamos lo que ve el usuario.
      expect(Math.round(result.grossInterest)).toBe(
        expected.grossInterestRounded
      );
      expect(Math.round(result.finalAmount)).toBe(expected.finalAmountRounded);
    });
  });
});

describe("DAP en pesos con base 365", () => {
  it.each([
    [1000000,180,8,39452,1039452],
    [5000000,90,6,73973,5073973],
    [36500,1,0.5,1,36501],
    [100000,365,2,2000,102000],
    [100000,1095,50,150000,250000],
  ])("capital %i, días %i, porcentaje %f",(amount,termDays,annualRatePercent,interest,total)=>{
    const result=calculateTermDeposit({amount,termDays,annualRatePercent});
    expect(Math.round(result.grossInterest)).toBe(interest);
    expect(Math.round(result.finalAmount)).toBe(total);
  });
});



it.each([
 [638750,180,1.13,"$3.560","$642.310"],
 [2555000,393,44.05,"$1.211.816","$3.766.816"],
 [1825000,1,0.21,"$11","$1.825.011"],
 [Number.MAX_SAFE_INTEGER,1095,50,"$13.510.798.882.111.487","$22.517.998.136.852.478"]
] as const)("redondea al final %i a %i días",(amount,termDays,annualRatePercent,interest,total)=>{
 const input={amount,termDays,annualRatePercent}
 const result=calculateTermDeposit(input)
 const exact=depositUnits(input)
 if(amount<Number.MAX_SAFE_INTEGER) expect(result.grossInterest%1).toBe(0.5)
 expect(formatDepositCLP(exact.interest)).toBe(interest)
 expect(formatDepositCLP(exact.total)).toBe(total)
})
it("distingue TEA equivalente de tasa simple",()=>{
 const r=calculateTermDeposit({amount:1000000,termDays:180,annualRatePercent:8})
 expect(r.annualRatePercent).toBe(8)
 expect(r.effectiveAnnualRatePercent).toBeCloseTo(8.162250469500262,12)
})
