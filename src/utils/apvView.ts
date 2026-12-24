import type { ApvComparisonOutput } from "@/application/use-cases/CalculateApvComparison";

/**
 * Qué estrategia se puede mostrar. El reparto mixto del motor no controla el
 * límite conjunto A y B (art. 20 L del D.L. 3.500): si lo supera, no se ofrece.
 */
export function visibleApvStrategy(result: ApvComparisonOutput) {
  const { mixedStrategy, regimeA, regimeB } = result;
  const mixedExceedsJointCap =
    mixedStrategy.annualContributionToRegimeA +
      mixedStrategy.annualContributionToRegimeB >
    regimeB.annualContributionCap;
  const strategy =
    mixedExceedsJointCap && result.recommendedStrategy === "MIXED"
      ? regimeA.annualBonus > regimeB.annualBenefit
        ? "A"
        : "B"
      : result.recommendedStrategy;
  return { strategy, mixedExceedsJointCap } as const;
}
