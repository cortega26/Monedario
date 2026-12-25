/**
 * Avisa cuando los datos del formulario ya no son los del resultado a la vista.
 *
 * Cada calculadora llama a `rememberResultInputs` al mostrar un resultado y a
 * `forgetResultInputs` al retirarlo; `markResultState` ya hace ambas cosas.
 */

export const STALE_RESULT_MESSAGE =
  "Cambiaste los datos. Este resultado es de los anteriores: vuelve a calcular.";

/** Mayor que la espera de las calculadoras que se actualizan solas (600 ms). */
const CHECK_DELAY_MS = 700;

/** Acciones que compartirían el resultado anterior con los datos nuevos. */
const ACTION_SELECTORS =
  "#result-actions, #calculator-result-next-actions, #share-calculator-result";

let container: HTMLElement | null = null;
let calculatedWith: string | null = null;
let hiddenActions: HTMLElement[] = [];
let timer: ReturnType<typeof setTimeout> | undefined;
let listening = false;

/** Todos los campos en orden: algunos no tienen id, como las filas de deudas. */
function readInputs(): string {
  const fields = document.querySelectorAll<
    HTMLInputElement | HTMLSelectElement
  >("#calculator-form-card :is(input, select)");
  return JSON.stringify(
    [...fields]
      // Los campos auxiliares no entran en el cálculo.
      .filter(field => !field.closest("[data-result-ignore]"))
      .map(field =>
        field instanceof HTMLInputElement &&
        (field.type === "radio" || field.type === "checkbox")
          ? field.checked
          : field.value
      )
  );
}

function removeNotice(): void {
  document.querySelector("[data-result-stale]")?.remove();
}

function showNotice(): void {
  if (!container || document.querySelector("[data-result-stale]")) return;
  const notice = document.createElement("p");
  notice.dataset.resultStale = "true";
  notice.setAttribute("role", "status");
  notice.className =
    "mb-4 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-left text-sm font-medium text-foreground";
  notice.textContent = STALE_RESULT_MESSAGE;
  container.prepend(notice);
  hiddenActions = [
    ...document.querySelectorAll<HTMLElement>(ACTION_SELECTORS),
  ].filter(action => !action.classList.contains("hidden"));
  hiddenActions.forEach(action => action.classList.add("hidden"));
}

function check(): void {
  if (calculatedWith === null) return;
  if (readInputs() !== calculatedWith) {
    showNotice();
    return;
  }
  // La persona volvió a los datos con los que se calculó.
  removeNotice();
  hiddenActions.forEach(action => action.classList.remove("hidden"));
  hiddenActions = [];
}

function scheduleCheck(): void {
  if (calculatedWith === null) return;
  clearTimeout(timer);
  timer = setTimeout(check, CHECK_DELAY_MS);
}

function listen(): void {
  if (listening) return;
  listening = true;
  const form = document.getElementById("calculator-form-card");
  // El clic cubre los botones que rellenan un campo sin emitir `input`.
  for (const type of ["input", "change", "click"]) {
    form?.addEventListener(type, scheduleCheck);
  }
}

export function rememberResultInputs(resultContainer: HTMLElement): void {
  container = resultContainer;
  calculatedWith = readInputs();
  hiddenActions = [];
  removeNotice();
  listen();
}

export function forgetResultInputs(): void {
  calculatedWith = null;
  hiddenActions = [];
  removeNotice();
}
