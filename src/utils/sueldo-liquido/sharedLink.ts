/** «Copiar enlace con mis datos»: qué se guarda en la URL y cómo se lee. */
import { PAYROLL_CONTRACT_TYPES } from "@/domain/payroll/PayrollRules";
import {
  fieldValue,
  parseFieldValue,
  type FieldFormat,
} from "@/utils/calculatorFieldValue";

type Mode = "bruto-a-liquido" | "liquido-a-bruto";

const ISAPRE_FIELD = "isapre-adicional";
const ELEVEN_YEARS_FIELD = "afc-once-anos";
const JORNADA_FIELD = "jornada-fraccion";

/** Montos que solo cuentan en «bruto a líquido»: parámetro e id del campo. */
const GROSS_MODE_AMOUNTS = {
  imponible: "sueldo-imponible",
  gratificacion: "gratificacion",
  "horas-extra": "horas-extra",
  colacion: "colacion",
  movilizacion: "movilizacion",
  "otros-descuentos": "otros-descuentos",
  apv: "apv-regimen-b",
} as const;

function input(id: string): HTMLInputElement | null {
  return document.getElementById(id) as HTMLInputElement | null;
}

function select(id: string): HTMLSelectElement | null {
  return document.getElementById(id) as HTMLSelectElement | null;
}

function checkedValue(name: string): string {
  return (
    document.querySelector<HTMLInputElement>(`input[name="${name}"]:checked`)
      ?.value ?? ""
  );
}

function checkRadio(name: string, value: string): void {
  const radio = document.querySelector<HTMLInputElement>(
    `input[name="${name}"][value="${value}"]`
  );
  if (!radio) return;
  radio.checked = true;
  radio.dispatchEvent(new Event("change", { bubbles: true }));
}

function writeAmount(
  id: string,
  raw: string | null,
  format: FieldFormat = "pesos"
): boolean {
  const field = input(id);
  const amount = raw ? parseFieldValue(raw, format) : undefined;
  if (!field || amount === undefined || amount < 0) return false;
  field.value = String(amount);
  return true;
}

export function isSharedLink(params: URLSearchParams): boolean {
  return Boolean(params.get("bruto") || params.get("liquido"));
}

export function buildSharedParams(mode: Mode): URLSearchParams {
  const params = new URLSearchParams();
  const isInverse = mode === "liquido-a-bruto";
  params.set(isInverse ? "liquido" : "bruto", fieldValue("sueldo"));

  const afp = select("afp-tasa")?.value;
  if (afp) params.set("afp", afp);

  const salud = checkedValue("salud");
  params.set("salud", salud);
  if (salud === "isapre") {
    params.set("adicional", fieldValue(ISAPRE_FIELD) || "0");
  }

  const contrato = checkedValue("tipo-contrato");
  params.set("contrato", contrato);
  if (contrato === "indefinido" && input(ELEVEN_YEARS_FIELD)?.checked) {
    params.set("once-anos", "1");
  }

  if (isInverse) return params;
  for (const [param, id] of Object.entries(GROSS_MODE_AMOUNTS)) {
    const value = fieldValue(id);
    if (Number(value) > 0) params.set(param, value);
  }
  const jornada = select(JORNADA_FIELD)?.value;
  if (jornada && jornada !== "100") params.set("jornada", jornada);
  return params;
}

/** Llena el formulario. Los valores desconocidos se ignoran. */
export function fillFromSharedLink(
  params: URLSearchParams,
  onModeChange: () => void
): void {
  const bruto = params.get("bruto");
  const liquido = params.get("liquido");
  if (bruto || liquido) {
    const mode: Mode = liquido ? "liquido-a-bruto" : "bruto-a-liquido";
    const radio = document.querySelector<HTMLInputElement>(
      `input[name="modo-calculo"][value="${mode}"]`
    );
    if (radio) {
      radio.checked = true;
      onModeChange();
    }
    writeAmount("sueldo", bruto || liquido);
  }

  // Acepta también los enlaces antiguos, con solo la primera palabra.
  const afp = params.get("afp")?.toLowerCase();
  const afpOption = Array.from(select("afp-tasa")?.options ?? []).find(
    option => afp && option.value.toLowerCase().startsWith(afp)
  );
  if (afpOption) afpOption.selected = true;

  const contrato = params.get("contrato");
  if (PAYROLL_CONTRACT_TYPES.some(type => type === contrato)) {
    checkRadio("tipo-contrato", contrato!);
  }
  const elevenYears = input(ELEVEN_YEARS_FIELD);
  if (elevenYears && params.get("once-anos") === "1") {
    elevenYears.checked = true;
  }

  const salud = params.get("salud");
  if (salud === "fonasa" || salud === "isapre") checkRadio("salud", salud);
  writeAmount(ISAPRE_FIELD, params.get("adicional"), "decimal");

  if (liquido) return;
  let usesAdvanced = false;
  for (const [param, id] of Object.entries(GROSS_MODE_AMOUNTS)) {
    const written = writeAmount(id, params.get(param));
    if (written && param !== "imponible") usesAdvanced = true;
  }
  const jornada = params.get("jornada");
  const jornadaOption = Array.from(select(JORNADA_FIELD)?.options ?? []).find(
    option => option.value === jornada
  );
  if (jornadaOption) {
    jornadaOption.selected = true;
    usesAdvanced = true;
  }
  // El panel queda abierto para que se vean los datos que cambian el resultado.
  const toggle = document.getElementById("advanced-toggle");
  if (usesAdvanced && toggle?.getAttribute("aria-expanded") === "false") {
    toggle.click();
  }
}
