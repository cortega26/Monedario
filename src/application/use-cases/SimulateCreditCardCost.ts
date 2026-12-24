import {
  simulateCreditRepayment,
  type RepaymentStepContext,
} from "@/application/use-cases/shared/creditAmortization";
import {
  MIN_CARD_PRINCIPAL_PERCENT,
  cardMinimumPayment,
} from "@/domain/credit/cardMinimumPayment";
import { formatCLP } from "@/utils/formatCLP";

export interface CreditCardCostInput {
  debt: number;
  monthlyRatePercent: number;
  /** Parte del saldo que exige el pago mínimo, además de los intereses. */
  minimumPaymentPercent: number;
  fixedMonthlyPayment?: number;
  maxMonths?: number;
}

export interface CreditCardScenarioOutput {
  months: number;
  totalPaid: number;
  totalInterest: number;
  firstMonthlyPayments: number[];
}

export interface CreditCardCostOutput {
  usesFixedPayment: boolean;
  /** Pago mínimo del primer mes. */
  firstMinimumPayment: number;
  /** El pago fijo no alcanza el mínimo del primer mes: habría mora. */
  isFixedPaymentBelowMinimum: boolean;
  baseline: CreditCardScenarioOutput;
  doubledPayment: CreditCardScenarioOutput;
}

function assertInput(input: CreditCardCostInput): void {
  if (!Number.isFinite(input.debt) || input.debt <= 0) {
    throw new Error("La deuda debe ser mayor que 0.");
  }
  if (
    !Number.isFinite(input.monthlyRatePercent) ||
    input.monthlyRatePercent < 0
  ) {
    throw new Error("Ingresa una tasa de interés mensual de 0% o más.");
  }
  if (
    !Number.isFinite(input.minimumPaymentPercent) ||
    input.minimumPaymentPercent < MIN_CARD_PRINCIPAL_PERCENT ||
    input.minimumPaymentPercent > 100
  ) {
    throw new Error(
      `El pago mínimo debe incluir entre ${MIN_CARD_PRINCIPAL_PERCENT}% y 100% del saldo, además de los intereses. El ${MIN_CARD_PRINCIPAL_PERCENT}% es el piso que fija la CMF.`
    );
  }
}

export function simulateCreditCardCost(
  input: CreditCardCostInput
): CreditCardCostOutput {
  assertInput(input);

  const monthlyRateDecimal = input.monthlyRatePercent / 100;
  const fixedPayment = input.fixedMonthlyPayment ?? 0;
  const usesFixedPayment = fixedPayment > 0;
  const maxMonths = input.maxMonths ?? 600;
  const firstInterest = input.debt * monthlyRateDecimal;

  if (usesFixedPayment && fixedPayment <= firstInterest) {
    throw new Error(
      `Con ${formatCLP(fixedPayment)} al mes tu deuda no baja: solo los intereses del primer mes son ${formatCLP(firstInterest)}. Ingresa un pago mayor.`
    );
  }

  const minimumPayment = ({
    balance,
    interest,
  }: Pick<RepaymentStepContext, "balance" | "interest">) =>
    cardMinimumPayment({
      balance,
      interest,
      principalPercent: input.minimumPaymentPercent,
    });

  const simulate = (multiplier: number): CreditCardScenarioOutput => {
    const scenario = simulateCreditRepayment({
      principal: input.debt,
      monthlyRateDecimal,
      paymentStrategy: context =>
        multiplier *
        (usesFixedPayment ? fixedPayment : minimumPayment(context)),
      maxMonths,
      trackedMonths: 6,
    });
    if (!scenario.isPaidOff) {
      throw new Error(
        `Con ese pago tardarías más de ${Math.floor(maxMonths / 12)} años en saldar la deuda. Ingresa un pago mayor.`
      );
    }
    const { months, totalPaid, totalInterest, firstMonthlyPayments } = scenario;
    return { months, totalPaid, totalInterest, firstMonthlyPayments };
  };

  const firstMinimumPayment = Math.min(
    minimumPayment({ balance: input.debt, interest: firstInterest }),
    input.debt + firstInterest
  );

  return {
    usesFixedPayment,
    firstMinimumPayment,
    isFixedPaymentBelowMinimum:
      usesFixedPayment && fixedPayment < firstMinimumPayment,
    baseline: simulate(1),
    doubledPayment: simulate(2),
  };
}
