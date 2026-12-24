import {
  calculateAnnuityPayment,
  simulateCreditRepayment,
  type CreditRepaymentSimulation,
} from "@/application/use-cases/shared/creditAmortization";

export interface CreditSimulationOutput {
  months: number;
  totalPaid: number;
  totalInterest: number;
}

export interface CreditPrepaymentInput {
  currentBalance: number;
  monthlyPayment: number;
  monthlyRatePercent: number;
  remainingMonths: number;
  prepaymentAmount: number;
  prepaymentCost: number;
  effect: "reducir-plazo" | "reducir-cuota";
  alternativeAnnualReturnPercent: number;
}

export interface CreditPrepaymentOutput {
  withoutPrepayment: CreditSimulationOutput;
  withPrepayment: CreditSimulationOutput;
  balanceAfterPrepayment: number;
  prepaymentCost: number;
  interestSavings: number;
  netSavingsAfterPrepaymentCost: number;
  monthsSaved: number;
  newMonthlyPaymentIfReducePayment: number | null;
  annualCreditRatePercent: number;
  /** Mes en que se comparan ambas alternativas: el fin del crédito original. */
  comparisonMonths: number;
  /** Capital al prepagar e invertir lo que se deja de pagar cada mes. */
  futurePrepaymentValue: number;
  /** Capital al invertir el abono y la comisión, y seguir con el crédito. */
  futureInvestmentValue: number;
  mathematicallyBetterToPrepay: boolean;
}

function toOutput(
  simulation: CreditRepaymentSimulation
): CreditSimulationOutput {
  const { months, totalPaid, totalInterest } = simulation;
  return { months, totalPaid, totalInterest };
}

function assertInput(input: CreditPrepaymentInput): void {
  if (!Number.isFinite(input.currentBalance) || input.currentBalance <= 0) {
    throw new Error("El saldo pendiente debe ser mayor que 0.");
  }
  if (!Number.isFinite(input.monthlyPayment) || input.monthlyPayment <= 0) {
    throw new Error("La cuota mensual debe ser mayor que 0.");
  }
  if (!Number.isFinite(input.prepaymentAmount) || input.prepaymentAmount <= 0) {
    throw new Error("El abono debe ser mayor que 0.");
  }
  if (!Number.isFinite(input.prepaymentCost) || input.prepaymentCost < 0) {
    throw new Error("La comisión o costo de prepago no puede ser negativa.");
  }
  if (
    !Number.isFinite(input.remainingMonths) ||
    input.remainingMonths <= 0 ||
    input.remainingMonths > 600
  ) {
    throw new Error("Los meses restantes deben estar entre 1 y 600.");
  }
  if (
    !Number.isFinite(input.monthlyRatePercent) ||
    input.monthlyRatePercent <= 0 ||
    input.monthlyRatePercent > 100
  ) {
    throw new Error(
      "La tasa de interés mensual debe ser mayor que 0 y de hasta 100%."
    );
  }
  if (
    !Number.isFinite(input.alternativeAnnualReturnPercent) ||
    input.alternativeAnnualReturnPercent < 0
  ) {
    throw new Error("La rentabilidad alternativa no puede ser negativa.");
  }
}

/** Valor futuro de los pagos que se evitan al prepagar, invertidos mes a mes. */
function futureValueOfAvoidedPayments(
  without: number[],
  withPrepayment: number[],
  monthlyReturn: number
): number {
  return without.reduce(
    (value, payment, index) =>
      value * (1 + monthlyReturn) + payment - (withPrepayment[index] ?? 0),
    0
  );
}

export function simulateCreditPrepayment(
  input: CreditPrepaymentInput
): CreditPrepaymentOutput {
  assertInput(input);

  const monthlyRateDecimal = input.monthlyRatePercent / 100;
  const initialMonthlyInterest = input.currentBalance * monthlyRateDecimal;
  if (input.prepaymentAmount >= input.currentBalance) {
    throw new Error(
      "El abono al capital debe ser menor que el saldo pendiente. Para pagar todo el saldo, solicita una liquidación total a tu entidad."
    );
  }
  if (input.monthlyPayment <= initialMonthlyInterest) {
    throw new Error(
      "La cuota informada no alcanza a amortizar el crédito: ni siquiera cubre el interés mensual estimado. Revisa saldo, cuota o tasa."
    );
  }
  const maxMonths = input.remainingMonths + 12;

  const withoutPrepayment = simulateCreditRepayment({
    principal: input.currentBalance,
    monthlyRateDecimal,
    paymentStrategy: () => input.monthlyPayment,
    maxMonths,
    contractMonths: input.remainingMonths,
    trackedMonths: maxMonths,
  });
  if (withoutPrepayment.months >= maxMonths) {
    throw new Error(
      "Los datos no son consistentes: con esa cuota y plazo el crédito no se amortiza razonablemente. Revisa saldo, cuota, tasa o meses restantes."
    );
  }

  const balanceAfterPrepayment = input.currentBalance - input.prepaymentAmount;

  const newMonthlyPaymentIfReducePayment =
    input.effect === "reducir-cuota" && balanceAfterPrepayment > 0
      ? calculateAnnuityPayment(
          balanceAfterPrepayment,
          monthlyRateDecimal,
          // Plazo que resulta de la cuota informada: usar otro alargaría el
          // crédito y el prepago parecería aumentar los intereses.
          withoutPrepayment.months
        )
      : null;

  const paymentForSimulation =
    input.effect === "reducir-plazo"
      ? input.monthlyPayment
      : (newMonthlyPaymentIfReducePayment ?? 0);

  const withPrepayment = simulateCreditRepayment({
    principal: balanceAfterPrepayment,
    monthlyRateDecimal,
    paymentStrategy: () => paymentForSimulation,
    maxMonths,
    contractMonths: withoutPrepayment.months,
    trackedMonths: maxMonths,
  });
  const interestSavings =
    withoutPrepayment.totalInterest - withPrepayment.totalInterest;
  const netSavingsAfterPrepaymentCost = interestSavings - input.prepaymentCost;
  const monthsSaved = withoutPrepayment.months - withPrepayment.months;
  const investmentMonthlyReturn =
    Math.pow(1 + input.alternativeAnnualReturnPercent / 100, 1 / 12) - 1;
  // Ambas alternativas parten con el mismo dinero (abono más comisión) y gastan
  // lo mismo cada mes. Comparar solo intereses con ganancia favorece invertir:
  // omite lo que rinden las cuotas que se dejan de pagar.
  const comparisonMonths = withoutPrepayment.months;
  const futureInvestmentValue =
    (input.prepaymentAmount + input.prepaymentCost) *
    Math.pow(1 + investmentMonthlyReturn, comparisonMonths);
  const futurePrepaymentValue = futureValueOfAvoidedPayments(
    withoutPrepayment.firstMonthlyPayments,
    withPrepayment.firstMonthlyPayments,
    investmentMonthlyReturn
  );

  return {
    withoutPrepayment: toOutput(withoutPrepayment),
    withPrepayment: toOutput(withPrepayment),
    balanceAfterPrepayment,
    prepaymentCost: input.prepaymentCost,
    interestSavings,
    netSavingsAfterPrepaymentCost,
    monthsSaved,
    newMonthlyPaymentIfReducePayment,
    annualCreditRatePercent: (Math.pow(1 + monthlyRateDecimal, 12) - 1) * 100,
    comparisonMonths,
    futurePrepaymentValue,
    futureInvestmentValue,
    mathematicallyBetterToPrepay: futurePrepaymentValue > futureInvestmentValue,
  };
}
