/**
 * Pago mínimo de tarjetas de crédito (NCG 537 de la CMF, numeral 5.2, vigente
 * desde el 4 de junio de 2026): 100 % de los montos no financiables, como los
 * intereses, más al menos 5 % del resto. El emisor puede exigir más.
 */
export const MIN_CARD_PRINCIPAL_PERCENT = 5;

/** Supuesto propio: sin él, un porcentaje del saldo nunca llega a cero. */
const MIN_PRINCIPAL_CLP = 100;

export function cardMinimumPayment(input: {
  balance: number;
  interest: number;
  principalPercent: number;
}): number {
  const principal = (input.balance * input.principalPercent) / 100;
  return input.interest + Math.max(principal, MIN_PRINCIPAL_CLP);
}
