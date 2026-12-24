import { describe, expect, it } from "vitest";
import { calculateIndependentContributions } from "@/domain/taxation/independentContributions";
import { AT2026 } from "@/domain/taxation/TaxYearParameters";

// Caso práctico de la Guía Práctica de Declaración de Renta 2026 del SII
// (págs. 63-65): honorarios $5.000.000, retención $725.000, comisión AFP 2%.
const siiCase = {
  grossFees: 5_000_000,
  withheld: 725_000,
  afpRatePercent: 12,
  taxYear: AT2026,
};
const paidById = (result: ReturnType<typeof calculateIndependentContributions>) =>
  Object.fromEntries(result.items.map(i => [i.id, Math.round(i.paid)]));

describe("cotizaciones de trabajadores a honorarios (AT2026)", () => {
  it("reproduce el caso SII con cobertura parcial: devuelve $19.800", () => {
    const result = calculateIndependentContributions({
      ...siiCase,
      coverage: "parcial",
    });
    expect(paidById(result)).toEqual({
      sis: 60_000,
      atep: 36_000,
      sanna: 1_200,
      health: 224_000,
      pension: 384_000,
    });
    expect(result.remainingWithholding).toBeCloseTo(19_800, 6);
    expect(result.uncovered).toBeCloseTo(0, 6);
  });

  it("reproduce el caso SII con cobertura total: no queda devolución", () => {
    const result = calculateIndependentContributions({
      ...siiCase,
      coverage: "total",
    });
    expect(paidById(result)).toEqual({
      sis: 60_000,
      atep: 36_000,
      sanna: 1_200,
      health: 280_000,
      pension: 347_800,
    });
    expect(result.remainingWithholding).toBe(0);
    expect(result.uncovered).toBeCloseTo(132_200, 6);
  });

  it("no obliga a cotizar bajo $2.645.000 y sí desde ese monto", () => {
    const run = (grossFees: number) =>
      calculateIndependentContributions({
        ...siiCase,
        grossFees,
        coverage: "total",
      });
    expect(run(2_644_999).obligated).toBe(false);
    expect(run(2_644_999).remainingWithholding).toBe(725_000);
    expect(run(2_645_000).obligated).toBe(true);
  });

  it("limita la base al máximo anual publicado por el SII ($41.857.379)", () => {
    const result = calculateIndependentContributions({
      ...siiCase,
      grossFees: 90_000_000,
      withheld: 13_050_000,
      coverage: "total",
    });
    expect(Math.round(result.taxableBase)).toBe(41_857_379);
    expect(result.remainingWithholding).toBeGreaterThan(0);
  });

  it("descuenta del tope lo ya cotizado como dependiente", () => {
    const run = (dependentTaxableIncome: number) =>
      calculateIndependentContributions({
        ...siiCase,
        coverage: "total",
        dependentTaxableIncome,
      });
    expect(Math.round(run(40_857_379).taxableBase)).toBe(1_000_000);
    expect(run(41_857_379).obligated).toBe(false);
    expect(run(60_000_000).remainingWithholding).toBe(725_000);
  });

  it("respeta la exención declarada", () => {
    const result = calculateIndependentContributions({
      ...siiCase,
      coverage: "exento",
    });
    expect(result.totalDue).toBe(0);
    expect(result.remainingWithholding).toBe(725_000);
  });
});
