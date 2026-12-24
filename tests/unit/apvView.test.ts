import { describe, expect, it } from "vitest";
import type { ApvComparisonOutput } from "@/application/use-cases/CalculateApvComparison";
import { visibleApvStrategy } from "@/utils/apvView";

const result = (mixedA: number, mixedB: number, bonus: number, benefit: number) =>
  ({
    recommendedStrategy: "MIXED",
    mixedStrategy: {
      annualContributionToRegimeA: mixedA,
      annualContributionToRegimeB: mixedB,
    },
    regimeA: { annualBonus: bonus },
    regimeB: { annualBenefit: benefit, annualContributionCap: 600 },
  }) as unknown as ApvComparisonOutput;

describe("visibleApvStrategy", () => {
  it("mantiene el reparto mixto dentro del límite conjunto", () => {
    expect(visibleApvStrategy(result(100, 500, 1, 2))).toEqual({
      strategy: "MIXED",
      mixedExceedsJointCap: false,
    });
  });

  it("no recomienda ninguna opción si el reparto supera el límite", () => {
    expect(visibleApvStrategy(result(101, 500, 1, 2))).toEqual({
      strategy: undefined,
      mixedExceedsJointCap: true,
    });
  });
});
