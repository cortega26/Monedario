import type { ApvComparisonOutput } from "@/application/use-cases/CalculateApvComparison";

/**
 * Qué estrategia se puede mostrar. El reparto mixto del motor no controla el
 * límite conjunto A y B (art. 20 L del D.L. 3.500): si lo supera, no se ofrece.
 */
export function visibleApvStrategy(result: ApvComparisonOutput) {
  const { mixedStrategy, regimeB } = result;
  const mixedExceedsJointCap =
    mixedStrategy.annualContributionToRegimeA +
      mixedStrategy.annualContributionToRegimeB >
    regimeB.annualContributionCap;
  // Si el reparto sugerido no cabe en el límite, no sabemos cuál es la mejor
  // opción: una combinación dentro del límite podría superar a A y a B.
  const strategy =
    mixedExceedsJointCap && result.recommendedStrategy === "MIXED"
      ? undefined
      : result.recommendedStrategy;
  return { strategy, mixedExceedsJointCap } as const;
}
