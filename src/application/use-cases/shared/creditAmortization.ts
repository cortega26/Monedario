export interface RepaymentStepContext {
  balance: number;
  interest: number;
  month: number;
}

export interface CreditRepaymentSimulation {
  months: number;
  totalPaid: number;
  totalInterest: number;
  firstMonthlyPayments: number[];
}

export interface SimulateCreditRepaymentInput {
  principal: number;
  monthlyRateDecimal: number;
  maxMonths: number;
  paymentStrategy: (context: RepaymentStepContext) => number;
  paymentFloor?: (context: RepaymentStepContext) => number;
  payoffThreshold?: number;
  trackedMonths?: number;
  /**
   * Plazo pactado. Si al llegar a él queda menos de media cuota, la última
   * cuota la absorbe: es el efecto de haber redondeado la cuota o la tasa.
   */
  contractMonths?: number;
}

export function calculateAnnuityPayment(
  principal: number,
  monthlyRateDecimal: number,
  termMonths: number
): number {
  if (monthlyRateDecimal === 0) return principal / termMonths;
  const factor = Math.pow(1 + monthlyRateDecimal, termMonths);
  return (principal * monthlyRateDecimal * factor) / (factor - 1);
}

export function simulateCreditRepayment(
  input: SimulateCreditRepaymentInput
): CreditRepaymentSimulation {
  // Use 0.01 as a generous epsilon for financial calculations, preventing early exit on large residues
  const payoffThreshold = input.payoffThreshold ?? 0.01;
  const trackedMonths = input.trackedMonths ?? 0;
  let balance = input.principal;
  let totalPaid = 0;
  let months = 0;
  const firstMonthlyPayments: number[] = [];

  while (balance > payoffThreshold && months < input.maxMonths) {
    const interest = balance * input.monthlyRateDecimal;
    const context = { balance, interest, month: months + 1 };
    const plannedPayment = input.paymentStrategy(context);
    const minimumPayment = input.paymentFloor ? input.paymentFloor(context) : 0;
    const amountDue = balance + interest;
    const regularPayment = Math.min(
      Math.max(plannedPayment, minimumPayment),
      amountDue
    );
    const isRoundingResidue =
      context.month === input.contractMonths &&
      amountDue - regularPayment < regularPayment / 2;
    const payment = isRoundingResidue ? amountDue : regularPayment;

    balance = balance + interest - payment;
    totalPaid += payment;
    months += 1;

    if (months <= trackedMonths) {
      firstMonthlyPayments.push(payment);
    }
  }

  return {
    months,
    totalPaid,
    totalInterest: totalPaid - input.principal,
    firstMonthlyPayments,
  };
}
