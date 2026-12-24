/**
 * Recalculo en vivo y presets de calculadoras (UX v2).
 *
 * - `bindLiveRecalc` recalcula con debounce cuando cambian los campos del
 *   formulario. El recalculo en vivo es silencioso: si los datos aún no son
 *   válidos no muestra errores (eso queda para el clic explícito).
 * - `bindCalculatorPresets` aplica valores predefinidos a los campos del
 *   formulario y dispara el cálculo inmediato.
 * - `createCompletionGuard` evita inflar `calculator_complete` con cada
 *   recalculo en vivo: las acciones explícitas (botón, preset) siempre cuentan,
 *   el recalculo en vivo solo cuenta si aún no hubo una completitud en la vista.
 */

export type CalculatorTrigger = "manual" | "preset" | "live";

export interface CalculateOptions {
  silent: boolean;
  trigger: CalculatorTrigger;
}

export type PresetValues = Record<string, string>;

const FIELD_SELECTOR = "input, select, textarea";

export function bindLiveRecalc(
  root: HTMLElement,
  run: (options: CalculateOptions) => void,
  delayMs = 500
): () => void {
  let timer: ReturnType<typeof setTimeout> | undefined;

  const schedule = (event: Event) => {
    const target = event.target as Element | null;
    if (!target?.closest(FIELD_SELECTOR)) return;
    if (target.closest("[data-live-ignore]")) return;
    clearTimeout(timer);
    timer = setTimeout(() => run({ silent: true, trigger: "live" }), delayMs);
  };

  root.addEventListener("input", schedule);
  root.addEventListener("change", schedule);

  return () => {
    clearTimeout(timer);
    root.removeEventListener("input", schedule);
    root.removeEventListener("change", schedule);
  };
}

/**
 * Aplica valores a campos por id. Las claves `@nombre` seleccionan el radio
 * del grupo `name="nombre"` cuyo `value` coincide. Devuelve las claves que no
 * encontraron campo (útil para detectar presets desalineados con el markup).
 */
export function applyPresetValues(
  root: ParentNode,
  values: PresetValues
): string[] {
  const missing: string[] = [];

  for (const [key, value] of Object.entries(values)) {
    if (key.startsWith("@")) {
      const radio = root.querySelector<HTMLInputElement>(
        `input[type="radio"][name="${key.slice(1)}"][value="${value}"]`
      );
      if (radio) radio.checked = true;
      else missing.push(key);
      continue;
    }

    const field = root.querySelector<HTMLInputElement | HTMLSelectElement>(
      `#${CSS.escape(key)}`
    );
    if (field && "value" in field) field.value = value;
    else missing.push(key);
  }

  return missing;
}

export function parsePresetValues(raw: string | undefined): PresetValues {
  if (!raw) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    return Object.fromEntries(
      Object.entries(parsed as Record<string, unknown>).map(([k, v]) => [
        k,
        String(v),
      ])
    );
  } catch {
    return {};
  }
}

export function bindCalculatorPresets(
  presetRoot: ParentNode,
  formRoot: ParentNode,
  onApplied: (values: PresetValues) => void
): () => void {
  const buttons = Array.from(
    presetRoot.querySelectorAll<HTMLButtonElement>("[data-calculator-preset]")
  );

  const handlers = buttons.map(button => {
    const handler = () => {
      const values = parsePresetValues(button.dataset.calculatorPreset);
      applyPresetValues(formRoot, values);
      for (const other of buttons) {
        other.setAttribute("aria-pressed", String(other === button));
      }
      onApplied(values);
    };
    button.addEventListener("click", handler);
    return () => button.removeEventListener("click", handler);
  });

  return () => handlers.forEach(dispose => dispose());
}

export function createCompletionGuard(): (
  trigger: CalculatorTrigger
) => boolean {
  let tracked = false;
  return trigger => {
    if (trigger === "live" && tracked) return false;
    tracked = true;
    return true;
  };
}
