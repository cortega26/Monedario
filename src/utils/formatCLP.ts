/** Formatea un número como pesos chilenos: "$" + valor redondeado + separadores de miles. */
export function formatCLP(n: number): string {
  return "$" + Math.round(n).toLocaleString("es-CL");
}

/** Diferencia en pesos con el signo delante: "+$6.750", "−$6.750" o "$0". */
export function formatSignedCLP(n: number): string {
  const pesos = Math.round(n);
  const sign = pesos > 0 ? "+" : pesos < 0 ? "−" : "";
  return sign + formatCLP(Math.abs(pesos));
}
