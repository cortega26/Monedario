/**
 * Saved calculator scenarios — lets a user name and store the inputs + result
 * summary of a calculation, reload it later, and compare several side by side.
 *
 * Stored in localStorage, scoped per calculator. No personal data leaves the
 * browser; this is the same privacy posture as the rest of the calculators.
 */

const STORAGE_KEY = "monedario_scenarios";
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

function loadStore(): ScenarioStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as ScenarioStore | null;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    const clean: ScenarioStore = Object.create(null);
    for (const [key, value] of Object.entries(parsed)) {
      if (!Array.isArray(value)) continue;
      if (value.length > 0) clean[key] = value;
    }
    return clean;
  } catch {
    return {};
  }
}

function saveStore(store: ScenarioStore): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage errors (private mode, quota exceeded).
  }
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

/** Scenarios for a calculator, newest first. */
export function listScenarios(calculatorId: string): CalculatorScenario[] {
  return (loadStore()[calculatorId] ?? []).filter(isScenarioShape);
}

/** Read-only view for calculators that derive summaries from original inputs. */
export function scenarioCandidates(calculatorId: string): CalculatorScenario[] {
  return (loadStore()[calculatorId] ?? [])
    .filter(hasIdentity)
    .map(({ id, name, ts, ...data }) => {
      const inputs = (data as Record<string, unknown>).inputs;
      return {
        id,
        name,
        ts,
        inputs: isStringMap(inputs) ? inputs : {},
        summary: [],
      };
    });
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
  }
): CalculatorScenario {
  const store = loadStore();
  const entry: CalculatorScenario = {
    id: newId(),
    name: scenario.name.trim() || "Escenario sin nombre",
    ts: Date.now(),
    inputs: scenario.inputs,
    summary: scenario.summary,
  };
  const existing = store[calculatorId] ?? [];
  store[calculatorId] = [entry, ...existing].slice(0, MAX_PER_CALCULATOR);
  saveStore(store);
  return entry;
}

export function deleteScenario(calculatorId: string, id: string): void {
  const store = loadStore();
  const existing = store[calculatorId];
  if (!existing) return;
  store[calculatorId] = existing.filter(s => !hasIdentity(s) || s.id !== id);
  saveStore(store);
}

/** True once the per-calculator cap is reached. */
export function scenariosAtCapacity(calculatorId: string): boolean {
  return (loadStore()[calculatorId]?.length ?? 0) >= MAX_PER_CALCULATOR;
}

export { MAX_PER_CALCULATOR };
