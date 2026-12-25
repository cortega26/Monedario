import {
  PERCENT_DENOMINATOR,
  DAYS_PER_YEAR,
} from "./shared/financialConstants";
import { ungroupPesos } from "@/utils/calculatorFieldValue";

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

const limits = {
  amount: Number.MAX_SAFE_INTEGER,
  termDays: 1095,
  annualRatePercent: 5000,
};

export function parseDepositField(
  field: keyof TermDepositInput,
  raw: string
): number | null {
  const isRate = field === "annualRatePercent";
  const text = isRate ? raw.trim() : ungroupPesos(raw);
  if (!/^\+?(?:[0-9]+(?:[.,][0-9]+)?|[.,][0-9]+)$/.test(text)) return null;
  const [whole, fraction = ""] = text.replace(/^\+/, "").split(/[.,]/);
  const places = isRate ? 2 : 0;
  if (/[1-9]/.test(fraction.slice(places))) return null;
  // "1,000" o "0.500" no dejan claro si son miles o decimales: se rechazan.
  if (!isRate && fraction.length > 2) return null;
  const digits = (
    whole + fraction.slice(0, places).padEnd(places, "0")
  ).replace(/^0+/, "");
  if (!digits || digits.length > 16) return null;
  const units = Number(digits);
  return units <= limits[field] ? units / 10 ** places : null;
}

function assertInput(input: TermDepositInput): void {
  if (!Number.isSafeInteger(input.amount) || input.amount < 1)
    throw new RangeError("amount");
  if (
    !Number.isInteger(input.termDays) ||
    input.termDays < 1 ||
    input.termDays > limits.termDays
  )
    throw new RangeError("termDays");
  const r = input.annualRatePercent;
  if (
    !Number.isFinite(r) ||
    r < 0.01 ||
    r > limits.annualRatePercent / 100 ||
    Math.round(r * 100) / 100 !== r
  )
    throw new RangeError("annualRatePercent");
}

// Pesos enteros, tasa en puntos básicos y días sobre 365.
const scale = BigInt(DAYS_PER_YEAR * PERCENT_DENOMINATOR ** 2);

function exactAmounts(input: TermDepositInput) {
  const bp = Math.round(input.annualRatePercent * PERCENT_DENOMINATOR);
  const principal = BigInt(input.amount);
  const interest = principal * BigInt(bp) * BigInt(input.termDays);
  return { interest, total: principal * scale + interest };
}

export function depositUnits(input: TermDepositInput) {
  assertInput(input);
  return exactAmounts(input);
}

export function visiblePesos(units: bigint): bigint {
  return (units + scale / 2n) / scale;
}

export function formatDepositCLP(units: bigint): string {
  const pesos = visiblePesos(units);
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
  const grossInterest = approximatePesos(exact.interest);
  const finalAmount = approximatePesos(exact.total);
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
