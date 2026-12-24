/**
 * Parámetros fiscales congelados por año tributario.
 *
 * Un cálculo tributario no puede depender de indicadores "vigentes": la tabla
 * del IGC de un año tributario usa la UTA de cierre del año comercial
 * correspondiente. Este módulo fija esos valores por período y es la única
 * fuente que deben consultar las calculadoras tributarias históricas
 * (auditoría de correctitud 2026-09-28, F01/F02; el registry effective-dated
 * completo llega con ADR en el plan 115, paso 3).
 */
export interface TaxYearParameters {
  /** Año tributario (AT). */
  taxYear: number;
  /** Año comercial de los ingresos. */
  commercialYear: number;
  /** Año de presentación de la declaración. */
  filingYear: number;
  /** UTA de cierre del año comercial (diciembre), unidad de la tabla IGC. */
  uta: number;
  /** UF de diciembre del año comercial, para topes expresados en UF. */
  ufDecember: number;
  /** Tasa de retención/PPM de boletas emitidas en el año comercial. */
  honorariosPpmRate: number;
  /** Tope imponible mensual de pensión y salud del año comercial, en UF. */
  pensionAndHealthMonthlyTaxableCapUf: number;
  /** Tope imponible mensual del seguro de cesantía, en UF. */
  unemploymentMonthlyTaxableCapUf: number;
  /** Cotizaciones obligatorias de honorarios que se pagan en la declaración. */
  independentContributions: {
    /** Parte del honorario bruto que es imponible (DL 3.500 art. 90). */
    taxableShare: number;
    /** Honorario bruto anual desde el que es obligatorio cotizar. */
    minAnnualGrossFees: number;
    /** Factor de salud y pensión si se opta por cobertura parcial. */
    partialCoverageShare: number;
    sisRate: number;
    atepRate: number;
    sannaRate: number;
    healthRate: number;
  };
  /** Fuente y alcance de los valores congelados. */
  source: string;
}

/**
 * AT2026 — ingresos del año comercial 2025.
 *
 * - Tabla IGC AT2026: factor 4% y rebaja $450.632,16 para el segundo tramo
 *   (0,54 UTA × $834.504).
 * - UTA diciembre 2025: $834.504 (SII).
 * - UF diciembre 2025: $39.727,96 (UF del 31-12-2025, Banco Central de Chile;
 *   art. 42 bis LIR valora los topes en UF "al 31 de diciembre").
 * - Retención de boletas de honorarios emitidas en 2025: 14,5% (Ley 21.133,
 *   gradual).
 * - Tope imponible 2025: 87,8 UF mensuales, $41.857.379 al año.
 * - Tope del seguro de cesantía: 131,9 UF desde febrero de 2025 (Res. 253 de la
 *   Superintendencia de Pensiones); en enero fue 131,8 UF.
 * - Cotizaciones de honorarios: umbral, cobertura parcial de 80% y tasas de
 *   la Guía Práctica de Declaración de Renta 2026 del SII, págs. 58-65
 *   (https://www.sii.cl/servicios_online/renta/guia_practica_renta_2026.pdf).
 */
export const AT2026: TaxYearParameters = {
  taxYear: 2026,
  commercialYear: 2025,
  filingYear: 2026,
  uta: 834_504,
  ufDecember: 39_727.96,
  honorariosPpmRate: 0.145,
  pensionAndHealthMonthlyTaxableCapUf: 87.8,
  unemploymentMonthlyTaxableCapUf: 131.9,
  independentContributions: {
    taxableShare: 0.8,
    minAnnualGrossFees: 2_645_000,
    partialCoverageShare: 0.8,
    sisRate: 0.015,
    atepRate: 0.009,
    sannaRate: 0.0003,
    healthRate: 0.07,
  },
  source:
    "SII — tabla IGC AT2026 (rebaja $450.632,16) y UTA dic-2025 $834.504; BCCh — UF 31-12-2025 $39.727,96 (art. 42 bis); Ley 21.133 — retención honorarios 14,5% para boletas 2025; SII — Guía Práctica de Renta 2026, cotizaciones de honorarios y tope de 87,8 UF.",
};

/** Rebaja del segundo tramo del IGC publicada por el SII para el AT dado. */
export function igcSecondBracketDeduction(taxYear: TaxYearParameters): number {
  return 0.54 * taxYear.uta;
}
