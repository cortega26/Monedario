import type { WorkedExample } from "@/domain/methodology/workedExample";
import { AT2026 } from "@/domain/taxation/TaxYearParameters";
import type { OperacionRentaInput } from "./SimulateOperacionRenta";

/**
 * Ejemplo resuelto del simulador de Operación Renta, atado a
 * `simulateOperacionRenta`. Es el caso práctico publicado por el SII en la Guía
 * Práctica de Declaración de Renta 2026 (págs. 63-65). El test verifica que el resultado
 * documentado siga coincidiendo con la función real (anti-drift).
 */
export const operacionRentaWorkedExample: {
  input: OperacionRentaInput;
  expected: {
    rentaNetaHonorarios: number;
    baseImponibleIGC: number;
    igcCalculado: number;
    montoDevolución: number;
  };
  example: WorkedExample;
} = {
  input: {
    sueldosRentaNeta: 0,
    sueldosBaseMode: "declarada",
    honorariosBrutos: 5_000_000,
    arriendos: 0,
    impuestoUnicoRetenido: 0,
    ppmHonorarios: 725_000,
    honorariosCoverage: "parcial",
    afpRatePercent: 12,
    apvRegimenB: 0,
    interesesHipotecarios: 0,
    taxYear: AT2026,
  },
  expected: {
    rentaNetaHonorarios: 3_500_000,
    baseImponibleIGC: 3_500_000,
    igcCalculado: 0,
    montoDevolución: 19_800,
  },
  example: {
    scenario:
      "Una persona a honorarios que emitió $5.000.000 en boletas durante 2025, con $725.000 retenidos (14,5%), AFP con comisión de 2% y cobertura parcial. Es el caso práctico de la Guía de Renta 2026 del SII.",
    steps: [
      {
        label:
          "Resta el 30% de gastos presuntos. La renta neta queda bajo el tramo exento anual (13,5 UTA), así que el impuesto es cero.",
        expression: "$5.000.000 − $1.500.000 = $3.500.000",
        result: "$0",
      },
      {
        label:
          "Calcula los seguros sobre el 80% del bruto: invalidez (1,5%), accidentes (0,9%) y SANNA (0,03%).",
        expression: "$4.000.000 × 2,43%",
        result: "$97.200",
      },
      {
        label:
          "Calcula salud (7%) y AFP (12%). Con cobertura parcial, sobre el 80% de esa base.",
        expression: "$3.200.000 × 19%",
        result: "$608.000",
      },
      {
        label: "Resta de la retención las cotizaciones y el impuesto.",
        expression: "$725.000 − $97.200 − $608.000 − $0",
        result: "$19.800",
      },
    ],
    conclusion:
      "La devolución es de $19.800, no de $725.000: la retención paga primero las cotizaciones. Con cobertura total no quedaría devolución.",
  },
};
