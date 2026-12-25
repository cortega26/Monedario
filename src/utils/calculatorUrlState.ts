/**
 * Serialización cliente de entradas de calculadora en el fragmento `#m=...`.
 *
 * Privacidad (Plan 121, PRIV-001..014):
 * - Usa exclusivamente el fragmento `#` de la URL, que nunca se envía a
 *   servidores, CDN ni encabezados Referer.
 * - `buildShareableUrl` opera solo en memoria al compartir: jamás muta
 *   `window.location` durante el cálculo.
 * - Al restaurar un enlace compartido, el llamador debe limpiar el hash con
 *   `history.replaceState` para no conservar cifras financieras en el historial.
 */

export const SHARE_HASH_PREFIX = "#m=";
const MAX_HASH_LENGTH = 1500;
const BLOCKED_KEYS = new Set(["__proto__", "constructor", "prototype"]);

export type FormSnapshot = Record<string, string>;

export function readShareableFormSnapshot(
  container: ParentNode | null
): FormSnapshot {
  if (!container) return {};
  const snapshot: FormSnapshot = {};
  const fields = container.querySelectorAll<
    HTMLInputElement | HTMLSelectElement
  >("input, select");

  for (const field of fields) {
    if (field.closest("[data-live-ignore]")) continue;
    if (field instanceof HTMLInputElement && field.type === "radio") {
      if (field.checked && field.name && field.value !== "") {
        snapshot[`r:${field.name}`] = field.value;
      }
      continue;
    }
    if (field instanceof HTMLInputElement && field.type === "checkbox") {
      if (field.id && field.checked) {
        snapshot[`c:${field.id}`] = "1";
      }
      continue;
    }
    if (field.id && field.value.trim() !== "") {
      snapshot[field.id] = field.value.trim();
    }
  }

  return snapshot;
}

export function encodeFormSnapshotToHash(snapshot: FormSnapshot): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(snapshot)) {
    if (!key || BLOCKED_KEYS.has(key) || value.trim() === "") continue;
    params.set(key, value.trim());
  }
  const encoded = params.toString();
  if (!encoded) return "";
  const hash = `${SHARE_HASH_PREFIX}${encoded}`;
  return hash.length <= MAX_HASH_LENGTH ? hash : "";
}

export function decodeHashToFormSnapshot(hash: string): FormSnapshot | null {
  if (!hash || !hash.startsWith(SHARE_HASH_PREFIX)) return null;
  const raw = hash.slice(SHARE_HASH_PREFIX.length);
  if (!raw || raw.length > MAX_HASH_LENGTH) return null;

  const params = new URLSearchParams(raw);
  const snapshot: FormSnapshot = {};
  let count = 0;

  for (const [key, value] of params.entries()) {
    if (!key || BLOCKED_KEYS.has(key) || value === "") continue;
    snapshot[key] = value;
    count += 1;
  }

  return count > 0 ? snapshot : null;
}

export function buildShareableUrl(
  baseUrl: string,
  snapshot: FormSnapshot
): string {
  const cleanBase = baseUrl.split("#")[0];
  const hash = encodeFormSnapshotToHash(snapshot);
  return hash ? `${cleanBase}${hash}` : cleanBase;
}

export function applyShareableFormSnapshot(
  container: ParentNode | null,
  snapshot: FormSnapshot
): number {
  if (!container) return 0;
  let applied = 0;

  for (const [key, value] of Object.entries(snapshot)) {
    if (BLOCKED_KEYS.has(key)) continue;

    if (key.startsWith("r:")) {
      const name = key.slice(2);
      const radio = container.querySelector<HTMLInputElement>(
        `input[type="radio"][name="${CSS.escape(name)}"][value="${CSS.escape(value)}"]`
      );
      if (radio) {
        radio.checked = true;
        radio.dispatchEvent(new Event("change", { bubbles: true }));
        applied += 1;
      }
      continue;
    }

    if (key.startsWith("c:")) {
      const id = key.slice(2);
      const checkbox = container.querySelector<HTMLInputElement>(
        `#${CSS.escape(id)}`
      );
      if (checkbox && checkbox.type === "checkbox") {
        checkbox.checked = value === "1";
        checkbox.dispatchEvent(new Event("change", { bubbles: true }));
        applied += 1;
      }
      continue;
    }

    const field = container.querySelector<HTMLInputElement | HTMLSelectElement>(
      `#${CSS.escape(key)}`
    );
    if (field && "value" in field) {
      field.value = value;
      field.dispatchEvent(new Event("input", { bubbles: true }));
      field.dispatchEvent(new Event("change", { bubbles: true }));
      applied += 1;
    }
  }

  return applied;
}

export function buildFormattedShareSummary(
  summaryText: string,
  shareUrl: string
): string {
  const cleanSummary = summaryText.trim();
  if (!cleanSummary) return shareUrl;
  return `${cleanSummary}\nCalculado en Monedario:\n${shareUrl}`;
}
