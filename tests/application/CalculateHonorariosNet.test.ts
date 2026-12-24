import { describe, expect, it } from "vitest";
import { calculateHonorariosNet } from "@/application/use-cases/CalculateHonorariosNet";
import { honorariosWorkedExample } from "@/application/use-cases/CalculateHonorariosNet.methodology";

describe("calculateHonorariosNet", () => {
  it("calculates monthly net and annual coverage base using the 2026 retention", () => {
    const result = calculateHonorariosNet({
      grossFee: 500000,
      issuedMonthsPerYear: 10,
      issueYear: 2026,
    });

    expect(result.withholdingRatePercent).toBe(15.25);
    expect(result.withholdingAmount).toBe(76250);
    expect(result.netFeeReceived).toBe(423750);
    expect(result.annualGrossFees).toBe(5000000);
    expect(result.annualCoverageBase).toBe(4000000);
    expect(result.monthlyCoverageBaseEquivalent).toBeCloseTo(333333.3333, 3);
    // Se declaran en abril de 2027 y cubren desde el 1 de julio siguiente.
    expect(result.annualCoverageWindow.startsOn).toBe("2027-07-01");
    expect(result.annualCoverageWindow.endsOn).toBe("2028-06-30");
    expect(result.isCoverageBaseCapped).toBe(false);
  });

  it("limita la base anual a 12 topes imponibles (DL 3.500 art. 90)", () => {
    const result = calculateHonorariosNet({
      grossFee: 8_000_000,
      issueYear: 2026,
    });
    expect(result.annualGrossFees).toBe(96_000_000);
    expect(result.annualCoverageBase).toBeCloseTo(45_012_780, 6);
    expect(result.monthlyCoverageBaseEquivalent).toBeCloseTo(3_751_065, 6);
    expect(result.isCoverageBaseCapped).toBe(true);
  });

  it("aplica 16% a las boletas de 2027 y avisa que su tope es referencial", () => {
    const result = calculateHonorariosNet({
      grossFee: 1_000_000,
      issueYear: 2027,
    });
    expect(result.withholdingAmount).toBe(160_000);
    expect(result.annualTaxableCapYear).toBe(2026);
    expect(result.assumptions.join(" ")).toContain(
      "El tope de 2027 aún no se conoce"
    );
  });

  it("allows an explicit annual gross amount when monthly issuance is irregular", () => {
    const result = calculateHonorariosNet({
      grossFee: 250000,
      annualGrossFees: 3600000,
      issueYear: 2027,
    });

    expect(result.withholdingAmount).toBe(40000);
    expect(result.netFeeReceived).toBe(210000);
    expect(result.annualGrossFees).toBe(3600000);
    expect(result.annualWithholdingAmount).toBe(576000);
    expect(result.annualCoverageBase).toBe(2880000);
  });
});

describe("calculateHonorariosNet — ejemplo de metodología (anti-drift)", () => {
  it("la retención y el líquido reales coinciden con el ejemplo publicado", () => {
    const result = calculateHonorariosNet(honorariosWorkedExample.input);
    expect(result.withholdingAmount).toBe(
      honorariosWorkedExample.expected.withholdingAmount
    );
    expect(result.netFeeReceived).toBe(
      honorariosWorkedExample.expected.netFeeReceived
    );
  });
});

describe("calculateHonorariosNet — entradas inválidas", () => {
  it.each([
    [{ issueYear: 2024 }, "No hay datos de retención"],
    [{ grossFee: 0 }, "El monto bruto"],
    [{ withholdingRatePercent: 0 }, "La retención debe ser"],
    [{ issuedMonthsPerYear: 13 }, "Los meses con boletas"],
    [{ annualGrossFees: -1 }, "El total bruto anual"],
  ])("explica en español el error de %o", (override, message) => {
    expect(() =>
      calculateHonorariosNet({ grossFee: 500_000, issueYear: 2026, ...override })
    ).toThrow(message);
  });
});
