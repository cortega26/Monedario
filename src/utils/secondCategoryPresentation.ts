/** El período de la tabla sigue a la UTM, incluso al reconstruir un mes anterior. */
export function secondCategoryPeriod(utmDate: string) {
  const date = new Date(`${utmDate}T00:00:00Z`);
  const year = date.getUTCFullYear();
  const month = date.toLocaleDateString("es-CL", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  const base = "https://www.sii.cl/valores_y_fechas";
  return {
    year,
    month,
    taxUrl: `${base}/impuesto_2da_categoria/impuesto${year}.htm`,
    utmUrl: `${base}/utm/utm${year}.htm`,
  };
}

// No usar el redondeo del impuesto final para los límites y rebajas del SII.
const tableAmount = new Intl.NumberFormat("es-CL", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatTaxTableAmount(amount: number): string {
  return "$" + tableAmount.format(amount);
}
