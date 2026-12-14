/**
 * Saved calculator scenarios — lets a user name and store the inputs + result
 * summary of a calculation, reload it later, and compare several side by side.
 *
 * Stored in localStorage, scoped per calculator. No personal data leaves the
 * browser; this is the same privacy posture as the rest of the calculators.
 */

export const STORAGE_KEY = "monedario_scenarios";
const MAX_PER_CALCULATOR = 6;

export interface ScenarioSummaryRow {
  label: string;
  value: string;
}

export interface CalculatorScenario {
  id: string;
  name: string;
  ts: number;
  inputs: Record<string, string>;
  summary: ScenarioSummaryRow[];
}

type ScenarioStore = Record<string, unknown[]>;

function hasIdentity(
  value: unknown
): value is Pick<CalculatorScenario, "id" | "name" | "ts"> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const entry = value as Record<string, unknown>;
  if (typeof entry.id !== "string" || typeof entry.name !== "string") {
    return false;
  }
  if (typeof entry.ts !== "number" || !Number.isFinite(entry.ts)) return false;
  return true;
}
function isScenarioShape(value: unknown): value is CalculatorScenario {
  if (!hasIdentity(value)) return false;
  const entry = value as Record<string, unknown>;
  if (!isStringMap(entry.inputs)) return false;
  if (!Array.isArray(entry.summary)) return false;
  return entry.summary.every(
    row =>
      !!row &&
      typeof row === "object" &&
      typeof (row as Record<string, unknown>).label === "string" &&
      typeof (row as Record<string, unknown>).value === "string"
  );
}

function readStore() {
  const raw = localStorage.getItem(STORAGE_KEY);
  const store: ScenarioStore = raw === null ? {} : JSON.parse(raw);
  if (
    !store ||
    typeof store !== "object" ||
    Array.isArray(store) ||
    !Object.values(store).every(Array.isArray)
  )
    throw new Error("invalid store");
  return { raw, store };
}

function persist(raw: string | null, store: ScenarioStore) {
  const next = JSON.stringify(store);
  if (localStorage.getItem(STORAGE_KEY) !== raw) throw new Error("stale store");
  localStorage.setItem(STORAGE_KEY, next);
  if (localStorage.getItem(STORAGE_KEY) !== next)
    throw new Error("unconfirmed write");
}

function matchesId(row: unknown, id: string) {
  return !!row && typeof row === "object" && "id" in row && row.id === id;
}

function newId(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function readScenarios(calculatorId: string, project = false) {
  const { raw, store } = readStore();
  const rows = store[calculatorId] ?? [];
  const items = project
    ? rows.filter(hasIdentity).map(({ id, name, ts, ...data }) => {
        const inputs = (data as Record<string, unknown>).inputs;
        return {
          id,
          name,
          ts,
          inputs: isStringMap(inputs) ? inputs : {},
          summary: [],
        };
      })
    : rows.filter(isScenarioShape);
  return { raw, items, full: rows.length >= MAX_PER_CALCULATOR };
}

// Compatibility views only. Mutations always require a successful strict read.
export function listScenarios(calculatorId: string): CalculatorScenario[] {
  try {
    return readScenarios(calculatorId).items;
  } catch {
    return [];
  }
}
export function scenarioCandidates(calculatorId: string): CalculatorScenario[] {
  return readScenarios(calculatorId, true).items;
}
function isStringMap(value: unknown): value is Record<string, string> {
  return (
    !!value &&
    typeof value === "object" &&
    !Array.isArray(value) &&
    Object.values(value).every(v => typeof v === "string")
  );
}

/**
 * Persists a new scenario. The oldest is dropped once the per-calculator cap
 * is reached. Returns the stored scenario (with its generated id).
 */
export function saveScenario(
  calculatorId: string,
  scenario: {
    name: string;
    inputs: Record<string, string>;
    summary: ScenarioSummaryRow[];
  },
  expected?: string | null
): CalculatorScenario {
  const { raw, store } = readStore();
  if (expected !== undefined && expected !== raw)
    throw new Error("stale selection");
  const existing = store[calculatorId] ?? [];
  if (existing.length > MAX_PER_CALCULATOR) throw new Error("oversized store");
  const id = newId();
  if (!id.trim() || existing.some(row => matchesId(row, id)))
    throw new Error("duplicate id");
  const entry: CalculatorScenario = {
    id,
    name: scenario.name.trim() || "Escenario sin nombre",
    ts: Date.now(),
    inputs: scenario.inputs,
    summary: scenario.summary,
  };

  store[calculatorId] = [entry, ...existing].slice(0, MAX_PER_CALCULATOR);
  persist(raw, store);
  return entry;
}

export function deleteScenario(
  calculatorId: string,
  id: string,
  expected?: string | null
): void {
  const { raw, store } = readStore();
  if (expected !== undefined && expected !== raw)
    throw new Error("stale selection");
  const rows = store[calculatorId] ?? [];
  const found = rows.filter(row => matchesId(row, id));
  if (!id.trim() || found.length !== 1 || !hasIdentity(found[0]))
    throw new Error("ambiguous identity");
  store[calculatorId] = rows.filter(row => row !== found[0]);
  persist(raw, store);
}

export function scenariosAtCapacity(calculatorId: string): boolean {
  return readScenarios(calculatorId).full;
}
export { MAX_PER_CALCULATOR };
