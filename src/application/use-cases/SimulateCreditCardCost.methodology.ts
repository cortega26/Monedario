import type { WorkedExample } from "@/domain/methodology/workedExample";
import type { CreditCardCostInput } from "./SimulateCreditCardCost";

/**
 * Ejemplo resuelto de la calculadora de costo de tarjeta de crédito, atado a
 * `simulateCreditCardCost`. El test verifica que los meses y el interés
 * documentados sigan coincidiendo con la función real (anti-drift). Los montos
 * mostrados se redondean a pesos enteros.
 */
export const creditCardCostWorkedExample: {
  input: CreditCardCostInput;
  expected: {
    baselineMonths: number;
    baselineTotalInterest: number;
    baselineTotalInterestRounded: number;
    doubledMonths: number;
  };
  example: WorkedExample;
} = {
  input: {
    debt: 1_000_000,
    monthlyRatePercent: 2.5,
    minimumPaymentPercent: 5,
  },
  expected: {
    baselineMonths: 142,
    baselineTotalInterest: 499_525,
    baselineTotalInterestRounded: 499_525,
    doubledMonths: 56,
  },
  example: {
    scenario:
      "Una deuda de tarjeta de $1.000.000 con una tasa de 2,5% mensual, pagando solo el mínimo: los intereses del mes más el 5% del saldo.",
    steps: [
      {
        label: "El primer pago mínimo suma los intereses y el 5% del saldo.",
        expression: "$1.000.000 × 2,5% + $1.000.000 × 5%",
        result: "$75.000",
      },
      {
        label:
          "Como el mínimo baja con el saldo, la deuda tarda en extinguirse.",
        result: "142 meses (casi 12 años)",
      },
      {
        label:
          "El interés acumulado en ese tiempo equivale a la mitad de la deuda.",
        result: "$499.525",
      },
    ],
    conclusion:
      "Pagando solo el mínimo, tardas 142 meses y pagas $499.525 en intereses. Si cada mes pagas el doble del mínimo, el plazo baja a 56 meses. Pagar más que el mínimo es lo que reduce el costo.",
  },
};
