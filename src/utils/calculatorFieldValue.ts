/**
 * Lectura de los campos de texto numéricos de las calculadoras.
 *
 * No se usa `type="number"`: el navegador entrega "1.500.000" como 1.500000
 * (un peso y medio) y "2,5" como 25, sin ningún aviso.
 */
import { parseCLNumber } from "@/utils/parseCLNumber";

export type FieldFormat = "pesos" | "uf" | "decimal" | "integer";

// Montos: miles con punto y decimales con coma, sin agrupar, o miles al estilo
// inglés cuando no hay ambigüedad. "500,000" y "1.500000" se rechazan.
const PESOS_GROUPED = /^[1-9]\d{0,2}(?:\.\d{3})+(?:,\d+)?$/;
const PESOS_PLAIN = /^\d+(?:[.,]\d{1,2})?$/;
const PESOS_ENGLISH = /^[1-9]\d{0,2}(?:(?:,\d{3}){2,}|(?:,\d{3})+\.\d+)$/;
// Tasas y UF: un solo separador decimal ("0.025" no son 25).
const INTEGER = /^(?:\d+|[1-9]\d{0,2}(?:\.\d{3})+)$/;
const DECIMAL = /^-?(?:\d+(?:[.,]\d*)?|[.,]\d+)$/;

/** Quita los separadores de miles de un monto; lo demás queda como estaba. */
export function ungroupPesos(raw: string): string {
  const amount = raw.trim().replace(/^\$\s*/, "");
  if (PESOS_GROUPED.test(amount)) return amount.replace(/\./g, "");
  if (PESOS_ENGLISH.test(amount)) return amount.replace(/,/g, "");
  return amount;
}

export function parseFieldValue(
  raw: string,
  format: FieldFormat
): number | undefined {
  const value = raw.trim();
  if (format === "decimal") {
    return DECIMAL.test(value) ? Number(value.replace(",", ".")) : undefined;
  }
  // Plazos y cantidades: "24.5" meses no son 24 ni 245.
  if (format === "integer") {
    return INTEGER.test(value) ? Number(value.replace(/\./g, "")) : undefined;
  }
  const amount = value.replace(/^\$\s*/, "");
  if (PESOS_GROUPED.test(amount)) return parseCLNumber(amount);
  if (PESOS_PLAIN.test(amount)) return Number(amount.replace(",", "."));
  if (PESOS_ENGLISH.test(amount)) return Number(amount.replace(/,/g, ""));
  // Las UF llevan hasta cuatro decimales: "15.4407" y "12,3456" son válidos.
  // Tres dígitos tras un punto ("12.345") siguen siendo miles, como en pesos.
  if (format === "uf" && DECIMAL.test(amount) && !amount.startsWith("-")) {
    return Number(amount.replace(",", "."));
  }
  return undefined;
}

/** Pausa antes de avisar: "1.500.0" es un paso normal al escribir "1.500.000". */
const LIVE_ERROR_DELAY_MS = 600;

/**
 * Para las calculadoras en vivo: la función devuelta se llama en cada cambio y,
 * si tras la pausa un campo no se entiende, entrega el mensaje.
 */
export function createLiveFieldCheck(
  onInvalid: (message: string) => void
): () => void {
  let timer: ReturnType<typeof setTimeout> | undefined;
  return () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      const message = invalidFieldMessage();
      if (message) onInvalid(message);
    }, LIVE_ERROR_DELAY_MS);
  };
}

function formatOf(input: HTMLInputElement): FieldFormat {
  const { format } = input.dataset;
  return format && Object.hasOwn(EXAMPLES, format)
    ? (format as FieldFormat)
    : "pesos";
}

const EXAMPLES: Record<FieldFormat, string> = {
  pesos: "1.500.000",
  uf: "1.500,25",
  decimal: "2,5",
  integer: "24",
};

/**
 * Valor del campo en formato canónico ("1500000.5"), o "" si está vacío o no
 * se entiende. Es el reemplazo de `input.value` antes de `parseFloat`.
 */
export function fieldValue(field: string | HTMLInputElement): string {
  const input =
    typeof field === "string"
      ? (document.getElementById(field) as HTMLInputElement | null)
      : field;
  if (!input) return "";
  const parsed = parseFieldValue(input.value, formatOf(input));
  return parsed === undefined ? "" : String(parsed);
}

/**
 * Mensaje para el primer campo visible con texto que no se entiende, o `null`.
 * Se llama antes de calcular para que un error de escritura no cuente como 0.
 * Los campos ocultos se omiten porque el modo actual no los usa; un panel
 * plegado cuyos valores sí se calculan se indica en `collapsedPanelId`.
 */
export function invalidFieldMessage(
  skipIds: string[] = [],
  collapsedPanelId?: string
): string | null {
  const inputs =
    document.querySelectorAll<HTMLInputElement>("input[data-format]");
  for (const input of inputs) {
    const hidden = input.closest(".hidden, [hidden]");
    if (skipIds.includes(input.id)) continue;
    if (hidden && hidden.id !== collapsedPanelId) continue;
    if (input.value.trim() === "" || fieldValue(input) !== "") continue;
    const label = (
      input.labels?.[0]?.textContent ??
      input.getAttribute("aria-label") ??
      "el campo"
    ).trim();
    const format = formatOf(input);
    const kind = format === "integer" ? "un número entero" : "solo el número";
    return `Revisa «${label}»: escribe ${kind}, por ejemplo ${EXAMPLES[format]}.`;
  }
  return null;
}
