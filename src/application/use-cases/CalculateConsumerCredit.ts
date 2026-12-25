import { monthlyFromLinearAnnual } from "@/domain/credit/maxConventionalRates";
import { calculateAnnuityPayment } from "@/application/use-cases/shared/creditAmortization";

export interface ConsumerCreditInput {
  principal: number;
  termMonths: number;
  rateValue: number;
  /** La anual es lineal (mensual × 12), como la expresa la CMF en pesos. */
  rateType: "mensual" | "anual";
  monthlyInsurance?: number;
  operatingCosts?: number;
}

export interface ConsumerCreditOutput {
  monthlyRateDecimal: number;
  monthlyPaymentBase: number;
  monthlyPaymentTotal: number;
  totalPaid: number;
  /** Solo intereses puros del crédito (sin seguros ni gastos operacionales). */
  totalInterest: number;
  totalInsurance: number;
  /** Costo total sobre el capital (intereses + seguros + gastos operacionales). */
  totalCreditCost: number;
  /** Tasa mensual × 12. */
  annualRatePercent: number;
  caePercent: number;
}

function assertInput(input: ConsumerCreditInput): void {
  if (!Number.isFinite(input.principal) || input.principal <= 0) {
    throw new Error("El monto del crédito debe ser mayor que 0.");
  }
  if (!Number.isFinite(input.termMonths) || input.termMonths <= 0) {
    throw new Error("El plazo debe ser mayor que 0 meses.");
  }
  if (!Number.isFinite(input.rateValue) || input.rateValue <= 0) {
    throw new Error("La tasa de interés debe ser mayor que 0.");
  }
  if (
    input.operatingCosts !== undefined &&
    input.operatingCosts >= input.principal
  ) {
    throw new Error("Los gastos deben ser menores que el monto del crédito.");
  }
}

/**
 * CAE = i_f × 12, donde i_f es la tasa mensual que iguala el monto líquido
 * recibido con el valor presente de todos los pagos. No se capitaliza.
 */
function calculateCaePercent(
  netDisbursedPrincipal: number,
  monthlyPaymentTotal: number,
  termMonths: number
): number {
  let low = 0;
  let high = 1;
  const presentValueAt = (rate: number) =>
    (monthlyPaymentTotal * (1 - Math.pow(1 + rate, -termMonths))) / rate;

  while (presentValueAt(high) > netDisbursedPrincipal) high *= 2;
  for (let i = 0; i < 60; i += 1) {
    const middle = (low + high) / 2;
    if (presentValueAt(middle) > netDisbursedPrincipal) {
      low = middle;
    } else {
      high = middle;
    }
  }

  return high * 12 * 100;
}

export function calculateConsumerCredit(
  input: ConsumerCreditInput
): ConsumerCreditOutput {
  assertInput(input);

  const monthlyInsurance = input.monthlyInsurance ?? 0;
  const operatingCosts = input.operatingCosts ?? 0;
  const monthlyRateDecimal =
    input.rateType === "anual"
      ? monthlyFromLinearAnnual(input.rateValue) / 100
      : input.rateValue / 100;

  const monthlyPaymentBase = calculateAnnuityPayment(
    input.principal,
    monthlyRateDecimal,
    input.termMonths
  );
  const monthlyPaymentTotal = monthlyPaymentBase + monthlyInsurance;
  const totalInterest = monthlyPaymentBase * input.termMonths - input.principal;
  const totalInsurance = monthlyInsurance * input.termMonths;
  const totalPaid = monthlyPaymentTotal * input.termMonths + operatingCosts;
  const totalCreditCost = totalPaid - input.principal;
  const netDisbursedPrincipal = input.principal - operatingCosts;

  return {
    monthlyRateDecimal,
    monthlyPaymentBase,
    monthlyPaymentTotal,
    totalPaid,
    totalInterest,
    totalInsurance,
    totalCreditCost,
    annualRatePercent: monthlyRateDecimal * 12 * 100,
    caePercent: calculateCaePercent(
      netDisbursedPrincipal,
      monthlyPaymentTotal,
      input.termMonths
    ),
  };
}
