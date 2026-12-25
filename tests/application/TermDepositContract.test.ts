import { describe, expect, it } from "vitest";
import {
  calculateTermDeposit,
  parseDepositField,
  depositUnits,
  visiblePesos,
} from "@/application/use-cases/CalculateTermDeposit";

it("rechaza pérdida de escala, coerciones y desbordes", () => {
  for (const v of [
    "",
    " ",
    "-1",
    "1e0",
    "NaN",
    "Infinity",
    "1 2",
    "1.",
    "1,2.3",
    "1095.00000000000001",
    "9007199254740990.6",
    "9007199254740992",
    "49.999999999999999",
  ]) {
    for (const field of ["amount", "termDays", "annualRatePercent"] as const)
      expect(parseDepositField(field, v)).toBeNull();
  }
  expect(parseDepositField("annualRatePercent", " +,01000 ")).toBe(0.01);
  expect(parseDepositField("amount", "0001.00")).toBe(1);
  for (const change of [
    { amount: Number.MAX_VALUE },
    { amount: 1.5 },
    { amount: 2 ** 53 },
    { termDays: 1096 },
    { termDays: 1.1 },
    { annualRatePercent: 50.01 },
    { annualRatePercent: 0.009 },
    { annualRatePercent: Infinity },
    { annualRatePercent: 1.001 },
  ]) {
    const x = { amount: 1, termDays: 1, annualRatePercent: 1, ...change };
    expect(() => calculateTermDeposit(x)).toThrow();
    expect(() => depositUnits(x)).toThrow();
  }
});
it("contrasta unidades, pesos, límites y equivalencia con semilla 889", () => {
  let seed = 889;
  const next = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0);
  for (let j = 0; j < 5000; j++) {
    const amount = j % 2 ? Number.MAX_SAFE_INTEGER - next() : next() + 1,
      termDays = 1 + (next() % 1095),
      bp = j + 1;
    const rate = Math.floor(bp / 100) + "," + String(bp % 100).padStart(2, "0");
    expect(parseDepositField("annualRatePercent", rate + "00")).toBe(bp / 100);
    expect(
      parseDepositField("annualRatePercent", rate + "0000000000000000001")
    ).toBeNull();
    expect(
      parseDepositField("termDays", termDays + ".00000000000000001")
    ).toBeNull();
    const x = { amount, termDays, annualRatePercent: bp / 100 },
      y = calculateTermDeposit(x),
      u = depositUnits(x);
    expect(Object.values(y).every(n => Number.isFinite(n) && n > 0)).toBe(true);
    const n = BigInt(amount) * BigInt(bp * termDays);
    expect(u.interest).toBe(n);
    expect(u.total - u.interest).toBe(BigInt(amount) * 3650000n);
    expect(visiblePesos(u.total)).toBe(
      BigInt(amount) + n / 3650000n + BigInt(n % 3650000n >= 1825000n)
    );
    expect(
      (1 + y.effectiveAnnualRatePercent / 100) ** (termDays / 365)
    ).toBeCloseTo(1 + (bp * termDays) / 3650000, 13);
  }
});

it("rechaza precisión no representable antes de redondear", () => {
  expect(parseDepositField("amount", "9007199254740990.6")).toBeNull();
  expect(
    parseDepositField("annualRatePercent", "49.999999999999999")
  ).toBeNull();
});

describe("monto con separador de miles", () => {
  it.each(["1,000", "0.500", "5.00.000", "5.000.00", "5.000.000,5"])("rechaza %s", raw => {
    expect(parseDepositField("amount", raw)).toBeNull();
  });

  it.each([
    ["500000", 500000],
    ["500000,00", 500000],
    ["1.000", 1000],
    ["500.000", 500000],
    ["5.000.000", 5000000],
    ["$5.000.000", 5000000],
    ["5.000.000,00", 5000000],
    ["5,000,000", 5000000],
    ["9.007.199.254.740.991", Number.MAX_SAFE_INTEGER],
  ])("acepta %s", (raw, expected) => {
    expect(parseDepositField("amount", raw)).toBe(expected);
  });

  it("lee los días con separador de miles y no confunde la tasa", () => {
    expect(parseDepositField("termDays", "1.095")).toBe(1095);
    expect(parseDepositField("termDays", "1.000")).toBe(1000);
    expect(parseDepositField("termDays", "1.096")).toBeNull();
    expect(parseDepositField("termDays", "1,000")).toBeNull();
    expect(parseDepositField("annualRatePercent", "1.000")).toBe(1);
  });
});
