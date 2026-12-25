/**
 * Cotización de cargo del empleador, Ley 21.735: artículo 1 y artículo cuarto
 * transitorio. Porcentajes de la remuneración imponible; cada tramo parte el
 * 1 de agosto.
 *
 * La ley prevé alzas más lentas desde 2029 si se recauda menos de lo esperado
 * y un decreto de Hacienda así lo declara. Si se dicta, hay que actualizar esta
 * tabla.
 */
export const EMPLOYER_CONTRIBUTION_SOURCE = {
  url: "https://www.spensiones.cl/portal/institucional/594/w3-propertyvalue-10906.html",
  lastVerified: "2026-12-24",
} as const;

export interface EmployerContributionStep {
  year: number;
  /** Lo que entra a la cuenta de capitalización individual en la AFP. */
  individualAccountPercent: number;
  /** Total, con rentabilidad protegida y seguro social. */
  totalPercent: number;
}

// Desde 2045 la cuenta individual sube 0,15 puntos al año, hasta 6% en 2054; el
// total no cambia, porque baja la cotización con rentabilidad protegida.
const GRADUAL_INCREASE_FROM_2045 = Array.from({ length: 10 }, (_, index) => ({
  year: 2045 + index,
  individualAccountPercent: (450 + 15 * (index + 1)) / 100,
  totalPercent: 8.5,
}));

export const EMPLOYER_CONTRIBUTION_SCHEDULE: readonly EmployerContributionStep[] =
  [
    // El 1% de 2025 no incluía el seguro de invalidez (SIS), que iba aparte.
    { year: 2025, individualAccountPercent: 0.1, totalPercent: 1 },
    { year: 2026, individualAccountPercent: 0.1, totalPercent: 3.5 },
    { year: 2027, individualAccountPercent: 0.25, totalPercent: 4.25 },
    { year: 2028, individualAccountPercent: 1, totalPercent: 5 },
    { year: 2029, individualAccountPercent: 1.7, totalPercent: 5.7 },
    { year: 2030, individualAccountPercent: 2.4, totalPercent: 6.4 },
    { year: 2031, individualAccountPercent: 3.1, totalPercent: 7.1 },
    { year: 2032, individualAccountPercent: 3.8, totalPercent: 7.8 },
    { year: 2033, individualAccountPercent: 4.5, totalPercent: 8.5 },
    ...GRADUAL_INCREASE_FROM_2045,
  ];

export const contributionStepStart = (year: number) => `${year}-08-01`;

/** Porcentaje que entra a la cuenta individual en una fecha `YYYY-MM-DD`. */
export function individualAccountPercentOn(isoDate: string): number {
  if (Number.isNaN(Date.parse(isoDate))) {
    throw new Error(`Fecha inválida: "${isoDate}".`);
  }
  return (
    EMPLOYER_CONTRIBUTION_SCHEDULE.findLast(
      step => isoDate >= contributionStepStart(step.year)
    )?.individualAccountPercent ?? 0
  );
}
