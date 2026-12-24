import { describe, expect, it } from "vitest";
import {
  TMC_TEXT,
  exceedsTmc,
  tmcAnnualPercentFor,
} from "@/domain/credit/maxConventionalRates";

// CMF, Certificado 12/2026 (Diario Oficial del 15-12-2026), numerales 2.a a 2.d.
describe("tasa máxima convencional por monto", () => {
  it.each([
    [1, 41.02],
    [50, 41.02],
    [50.01, 34.02],
    [200, 34.02],
    [200.01, 30.03],
    [5_000, 30.03],
    [5_000.01, 10.05],
  ])("%s UF: %s %% anual", (amountUf, expected) => {
    expect(tmcAnnualPercentFor(amountUf)).toBe(expected);
  });

  it("compara la tasa mensual con la anual dividida por 12", () => {
    expect(exceedsTmc(3.42, 48)).toBe(false);
    expect(exceedsTmc(3.43, 48)).toBe(true);
    // Caso auditado: $5.000.000 (120 UF) al 3,3 % mensual.
    expect(exceedsTmc(3.3, 120)).toBe(true);
    expect(exceedsTmc(2.84, 120)).toBe(false);
  });

  it("entrega los textos que muestran las páginas", () => {
    expect(TMC_TEXT.effectiveFrom).toBe("15-12-2026");
    expect(TMC_TEXT.small).toBe("41,02% anual (3,42% mensual)");
    expect(TMC_TEXT.medium).toBe("34,02% anual (2,84% mensual)");
    expect(TMC_TEXT.large).toBe("30,03% anual (2,50% mensual)");
  });
});
