import { describe, expect, it } from "vitest";
import {
  HONORARIOS_YEARS,
  getHonorariosYear,
  honorariosYearAt,
} from "@/domain/taxation/honorariosYears";
import { AT2026 } from "@/domain/taxation/TaxYearParameters";

describe("boletas de honorarios por año de emisión", () => {
  it("sigue el calendario de retención publicado por el SII", () => {
    expect(
      HONORARIOS_YEARS.map(y => getHonorariosYear(y).withholdingRatePercent)
    ).toEqual([14.5, 15.25, 16, 17]);
    expect(getHonorariosYear(2025).withholdingRatePercent / 100).toBe(
      AT2026.honorariosPpmRate
    );
  });

  it("calcula el tope anual con la UF del 31 de diciembre", () => {
    // 2025: monto publicado en la Guía de Renta 2026 del SII.
    expect(Math.round(getHonorariosYear(2025).annualTaxableCap)).toBe(
      41_857_379
    );
    expect(getHonorariosYear(2026).annualTaxableCap).toBeCloseTo(45_012_780, 6);
    expect(getHonorariosYear(2026).capYear).toBe(2026);
  });

  it("declara como referencia el tope de años que aún no se conocen", () => {
    expect(getHonorariosYear(2027).capYear).toBe(2026);
    expect(getHonorariosYear(2028).capYear).toBe(2026);
  });

  it("cambia de año a la medianoche de Chile, no a la de UTC", () => {
    expect(honorariosYearAt(new Date("2027-01-01T02:59:59Z"))).toBe(2026);
    expect(honorariosYearAt(new Date("2027-01-01T03:00:00Z"))).toBe(2027);
  });

  it("fuera del calendario usa el extremo más cercano", () => {
    expect(honorariosYearAt(new Date("2024-06-01T12:00:00Z"))).toBe(2025);
    expect(honorariosYearAt(new Date("2030-06-01T12:00:00Z"))).toBe(2028);
  });
});
