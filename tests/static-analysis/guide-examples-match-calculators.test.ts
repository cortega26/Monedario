import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { calculateConsumerCredit } from "@/application/use-cases/CalculateConsumerCredit";
import { estimateFiniquito } from "@/application/use-cases/EstimateFiniquito";
import { simulateCreditCardCost } from "@/application/use-cases/SimulateCreditCardCost";
import { AT2026 } from "@/domain/taxation/TaxYearParameters";
import { formatCLP } from "@/utils/formatCLP";

/** Los ejemplos de las guías deben dar lo mismo que las calculadoras. */
const guide = (slug: string) =>
  readFileSync(`src/data/blog/${slug}.md`, "utf8").replace(/[ \t]+/g, " ");

const percent = (value: number) => `${value.toFixed(1).replace(".", ",")}%`;

describe("ejemplos de las guías", () => {
  it("la CAE coincide con la calculadora de crédito de consumo", () => {
    const cae = (
      principal: number,
      termMonths: number,
      rateValue: number,
      monthlyInsurance = 0,
      operatingCosts = 0
    ) =>
      percent(
        calculateConsumerCredit({
          principal,
          termMonths,
          rateValue,
          rateType: "mensual",
          monthlyInsurance,
          operatingCosts,
        }).caePercent
      );
    const text = guide("cae-costo-real-credito-chile");

    expect(text).toContain(
      `| **CAE anual** | **${cae(2_000_000, 24, 1.5)}** | **${cae(2_000_000, 24, 1.5, 3_500, 80_000)}** |`
    );
    expect(text).toContain(
      `| CAE | ${cae(3_000_000, 36, 1.8)} | ${cae(3_000_000, 36, 1.5, 9_500, 65_000)} |`
    );
  });

  it.each([
    ["Solo el mínimo (intereses + 5%)", undefined, "128 meses (10 años y 8 meses)"],
    ["Siempre $40.000", 40_000, "16 meses"],
    ["Siempre $50.000", 50_000, "13 meses"],
  ])("la tarjeta coincide con la calculadora: %s", (label, fixed, term) => {
    const result = simulateCreditCardCost({
      debt: 500_000,
      monthlyRatePercent: 3,
      minimumPaymentPercent: 5,
      fixedMonthlyPayment: fixed,
    });
    const { months, totalInterest } = result.baseline;

    expect(term.startsWith(`${months} meses`)).toBe(true);
    expect(guide("tarjeta-credito-costo-real-chile")).toContain(
      `| ${label} | ${formatCLP(fixed ?? result.firstMinimumPayment)} | ${term} | ${formatCLP(totalInterest)} |`
    );
  });

  it("las vacaciones coinciden con la calculadora de finiquito", () => {
    const result = estimateFiniquito({
      monthlySalary: 900_000,
      yearsWorked: 3,
      monthsSinceLastVacationCycle: 8,
      terminationDate: "2026-11-30",
      terminationCause: "necesidad",
      noticeGiven: false,
    });

    expect(guide("finiquito-e-indemnizaciones-en-chile")).toContain(
      `${result.vacationCalendarDays} × $30.000 = **${formatCLP(result.proportionalVacationAmount)}**`
    );
  });

  it("el umbral de honorarios es el del año tributario 2026", () => {
    const text = guide("boleta-honorarios-2026-retencion-cobertura");
    const threshold = formatCLP(
      AT2026.independentContributions.minAnnualGrossFees
    );

    expect(text.split(threshold).length - 1).toBeGreaterThanOrEqual(3);
    expect(text).not.toContain("2.767.765");
  });
});
