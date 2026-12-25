import type { WorkedExample } from "@/domain/methodology/workedExample";
import type { HonorariosNetInput } from "./CalculateHonorariosNet";

/**
 * Ejemplo resuelto de la calculadora de boleta de honorarios, atado a
 * `calculateHonorariosNet`. El test verifica que la retención y el líquido
 * documentados sigan coincidiendo con la función real (anti-drift).
 */
export const honorariosWorkedExample: {
  input: HonorariosNetInput;
  expected: { withholdingAmount: number; netFeeReceived: number };
  example: WorkedExample;
} = {
  input: { grossFee: 500_000, issueYear: 2027 },
  expected: { withholdingAmount: 80_000, netFeeReceived: 420_000 },
  example: {
    scenario: "Emites una boleta de $500.000 en 2027, con retención del 16%.",
    steps: [
      {
        label: "Calcula la retención que adelanta el SII (16% del bruto).",
        expression: "$500.000 × 16%",
        result: "$80.000",
      },
      {
        label: "Resta la retención al monto bruto.",
        expression: "$500.000 − $80.000",
        result: "$420.000",
      },
    ],
    conclusion:
      "Recibes $420.000 líquidos hoy. Los $80.000 retenidos son un adelanto que se regulariza en tu Operación Renta.",
  },
};
