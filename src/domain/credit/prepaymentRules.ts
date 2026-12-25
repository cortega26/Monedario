/**
 * Límites legales del prepago (Ley 18.010 art. 10, versión 2021-12-24).
 *
 * Para consumidores rigen con independencia del monto (Ley 19.496 art. 3). En
 * los demás casos, hasta 5.000 UF de capital; sobre ese monto, el prepago se
 * conviene libremente con el acreedor.
 */
export const PREPAYMENT_RULES = {
  maxCommissionMonthsNonIndexed: 1,
  maxCommissionMonthsIndexed: 1.5,
  /** Bajo esta parte del saldo, el acreedor debe aceptar el abono. */
  consentThresholdShare: 0.1,
} as const;

/** Comisión máxima: meses de interés sobre el capital que se prepaga. */
export function maxPrepaymentCommission(input: {
  prepaidPrincipal: number;
  monthlyRateDecimal: number;
  isIndexed: boolean;
}): number {
  const months = input.isIndexed
    ? PREPAYMENT_RULES.maxCommissionMonthsIndexed
    : PREPAYMENT_RULES.maxCommissionMonthsNonIndexed;
  return input.prepaidPrincipal * input.monthlyRateDecimal * months;
}

export function requiresCreditorConsent(
  prepaidPrincipal: number,
  balance: number
): boolean {
  return prepaidPrincipal < balance * PREPAYMENT_RULES.consentThresholdShare;
}
