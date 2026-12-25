import { describe, expect, it } from "vitest";
import {
  EMPLOYER_CONTRIBUTION_SCHEDULE,
  individualAccountPercentOn,
} from "@/domain/pensions/employerContributionSchedule";
import lawPage from "@/data/laws/proyecto-reforma-previsional-2025.md?raw";

describe("cotización del empleador a la cuenta individual (Ley 21.735)", () => {
  it.each([
    ["2025-07-31", 0],
    ["2025-08-01", 0.1],
    ["2026-07-31", 0.1],
    ["2026-08-01", 0.1],
    ["2027-07-31", 0.1],
    ["2027-08-01", 0.25],
    ["2028-08-01", 1],
    ["2029-08-01", 1.7],
    ["2030-08-01", 2.4],
    ["2031-08-01", 3.1],
    ["2032-08-01", 3.8],
    ["2033-08-01", 4.5],
    ["2045-07-31", 4.5],
    ["2045-08-01", 4.65],
    ["2046-08-01", 4.8],
    ["2054-07-31", 5.85],
    ["2054-08-01", 6],
    ["2070-01-01", 6],
  ])("%s: %s %%", (date, expected) => {
    expect(individualAccountPercentOn(date)).toBe(expected);
  });

  it("rechaza una fecha inválida en vez de asumir 0", () => {
    expect(() => individualAccountPercentOn("no-es-fecha")).toThrow("inválida");
  });

  it("la ficha de la ley muestra el mismo calendario", () => {
    for (const step of EMPLOYER_CONTRIBUTION_SCHEDULE) {
      if (step.year >= 2045) continue;
      const percent = step.individualAccountPercent.toLocaleString("es-CL", {
        minimumFractionDigits: 1,
      });
      const row = lawPage
        .split("\n")
        .find(line => line.startsWith(`| ${step.year}-08-01 a`));
      expect(row, `sin fila para ${step.year}`).toContain(`${percent}%`);
    }
  });
});
