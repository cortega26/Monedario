import {
  PERCENT_DENOMINATOR,
  DAYS_PER_YEAR,
} from "./shared/financialConstants";

/**
 * Interés de un depósito a plazo a interés simple proporcional al plazo.
 *
 * Los intereses de un DAP de una persona natural residente NO están sujetos a
 * retención del banco: tributan en el Impuesto Global Complementario anual
 * (SII, FAQ 001.140.2738, actualizada 2026-03-31). La retención del 4% del
 * art. 59 inciso 2° N°1 letras a) y g) LIR es Impuesto Adicional para personas sin domicilio ni
 * residencia en Chile y no aplica a este caso.
 */
export interface TermDepositInput {
  amount: number;
  termDays: number;
  annualRatePercent: number;
}

export interface TermDepositOutput {
  amount: number;
  termDays: number;
  annualRatePercent: number;
  grossInterest: number;
  finalAmount: number;
  /** TEA compuesta equivalente. Para la anualización lineal use annualRatePercent. */
  effectiveAnnualRatePercent: number;
}

function assertInput(input: TermDepositInput): void {
  if (!Number.isFinite(input.amount) || input.amount <= 0) {
    throw new Error("amount must be a finite number greater than 0.");
  }
  if (
    !Number.isFinite(input.termDays) ||
    !Number.isInteger(input.termDays) ||
    input.termDays <= 0
  ) {
    throw new Error("termDays must be a positive integer.");
  }
  if (
    !Number.isFinite(input.annualRatePercent) ||
    input.annualRatePercent <= 0
  ) {
    throw new Error(
      "annualRatePercent must be a finite number greater than 0."
    );
  }
}

// Pesos enteros, tasa en puntos básicos y días sobre 365.
const scale = BigInt(DAYS_PER_YEAR * PERCENT_DENOMINATOR ** 2);

function exactAmounts(input: TermDepositInput) {
  const bp = Math.round(input.annualRatePercent * PERCENT_DENOMINATOR);
  if (
    !Number.isSafeInteger(input.amount) ||
    !Number.isSafeInteger(bp) ||
    bp / PERCENT_DENOMINATOR !== input.annualRatePercent
  )
    return null;
  const principal = BigInt(input.amount);
  const interest = principal * BigInt(bp) * BigInt(input.termDays);
  return { interest, total: principal * scale + interest };
}

export function depositUnits(input: TermDepositInput) {
  assertInput(input);
  const amounts = exactAmounts(input);
  if (!amounts)
    throw new RangeError("Expected integer pesos and basis points.");
  return amounts;
}

export function formatDepositCLP(units: bigint): string {
  const pesos = (units + scale / 2n) / scale;
  return "$" + pesos.toLocaleString("es-CL");
}

function approximatePesos(units: bigint): number {
  return Number(units / scale) + Number(units % scale) / Number(scale);
}

export function calculateTermDeposit(
  input: TermDepositInput
): TermDepositOutput {
  assertInput(input);

  const annualRateDecimal = input.annualRatePercent / PERCENT_DENOMINATOR;
  const fraction = input.termDays / DAYS_PER_YEAR;
  const periodRate = annualRateDecimal * fraction;
  const exact = exactAmounts(input);
  const grossInterest = exact
    ? approximatePesos(exact.interest)
    : input.amount * periodRate;
  const finalAmount = exact
    ? approximatePesos(exact.total)
    : input.amount + grossInterest;
  const effectiveAnnualRatePercent =
    fraction === 1
      ? input.annualRatePercent
      : Math.expm1(Math.log1p(periodRate) / fraction) * PERCENT_DENOMINATOR;

  return {
    amount: input.amount,
    termDays: input.termDays,
    annualRatePercent: input.annualRatePercent,
    grossInterest,
    finalAmount,
    effectiveAnnualRatePercent,
  };
}
