import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  MAX_PER_CALCULATOR,
  deleteScenario,
  listScenarios,
  scenarioCandidates,
  saveScenario,
  scenariosAtCapacity,
} from "@/utils/calculatorScenarios";

class MemoryStorage {
  private store = new Map<string, string>();
  getItem(key: string): string | null {
    return this.store.get(key) ?? null;
  }
  setItem(key: string, value: string): void {
    this.store.set(key, value);
  }
  removeItem(key: string): void {
    this.store.delete(key);
  }
  clear(): void {
    this.store.clear();
  }
}

function installLocalStorage(): void {
  Object.defineProperty(globalThis, "localStorage", {
    value: new MemoryStorage(),
    writable: true,
    configurable: true,
  });
}

const CALC = "/calculadoras/sueldo-liquido/";

function sampleScenario(name: string) {
  return {
    name,
    inputs: { sueldo: "1500000" },
    summary: [{ label: "Líquido", value: "$1.200.000" }],
  };
}

describe("calculatorScenarios", () => {
  beforeEach(() => {
    installLocalStorage();
  });

  it("returns an empty list for an unknown calculator", () => {
    expect(listScenarios(CALC)).toEqual([]);
  });

  it("saves a scenario and lists it newest-first", () => {
    saveScenario(CALC, sampleScenario("Primero"));
    saveScenario(CALC, sampleScenario("Segundo"));
    const list = listScenarios(CALC);
    expect(list.map(s => s.name)).toEqual(["Segundo", "Primero"]);
    expect(list[0].id).toBeTruthy();
    expect(list[0].inputs.sueldo).toBe("1500000");
  });

  it("isolates scenarios per calculator", () => {
    saveScenario(CALC, sampleScenario("A"));
    expect(listScenarios("/calculadoras/credito-consumo/")).toEqual([]);
  });

  it("drops the oldest entry once the per-calculator cap is reached", () => {
    for (let i = 1; i <= MAX_PER_CALCULATOR + 2; i += 1) {
      saveScenario(CALC, sampleScenario(`E${i}`));
    }
    const list = listScenarios(CALC);
    expect(list).toHaveLength(MAX_PER_CALCULATOR);
    // Newest kept, two oldest dropped.
    expect(list[0].name).toBe(`E${MAX_PER_CALCULATOR + 2}`);
    expect(list.some(s => s.name === "E1")).toBe(false);
    expect(list.some(s => s.name === "E2")).toBe(false);
  });

  it("reports capacity correctly", () => {
    expect(scenariosAtCapacity(CALC)).toBe(false);
    for (let i = 0; i < MAX_PER_CALCULATOR; i += 1) {
      saveScenario(CALC, sampleScenario(`E${i}`));
    }
    expect(scenariosAtCapacity(CALC)).toBe(true);
  });

  it("deletes a scenario by id", () => {
    const kept = saveScenario(CALC, sampleScenario("Kept"));
    const removed = saveScenario(CALC, sampleScenario("Removed"));
    deleteScenario(CALC, removed.id);
    const list = listScenarios(CALC);
    expect(list).toHaveLength(1);
    expect(list[0].id).toBe(kept.id);
  });

  it("falls back to a default name when none is given", () => {
    const saved = saveScenario(CALC, {
      name: "   ",
      inputs: {},
      summary: [],
    });
    expect(saved.name).toBe("Escenario sin nombre");
  });

  it("falls back to empty defaults on corrupted stores without throwing", () => {
    // Mirrors the module's STORAGE_KEY ("monedario_scenarios", not exported).
    const key = "monedario_scenarios";
    const raws = [
      '{"a": 1}',
      "[]",
      "not-json{",
      JSON.stringify({ [CALC]: "not-an-array" }),
      JSON.stringify({ [CALC]: [{ id: 1, name: 2 }] }),
      JSON.stringify({
        [CALC]: [{ id: "x", name: "X", ts: 1, inputs: {}, summary: "nope" }],
      }),
    ];
    for (const raw of raws) {
      localStorage.setItem(key, raw);
      expect(() => listScenarios(CALC)).not.toThrow();
      expect(listScenarios(CALC)).toEqual([]);
    }
  });

  it("drops mistyped entries but keeps well-shaped ones", () => {
    const key = "monedario_scenarios";
    const good = {
      id: "good",
      name: "Good",
      ts: 1,
      inputs: { sueldo: "1500000" },
      summary: [{ label: "Líquido", value: "$1.200.000" }],
    };
    localStorage.setItem(
      key,
      JSON.stringify({ [CALC]: [good, { id: 42 }, "nope", null] })
    );
    expect(listScenarios(CALC)).toEqual([good]);
  });
  it("projects incompatible inputs without rewriting the historical record", () => {
    const key = "monedario_scenarios";
    const row = {
      name: "old",
      id: "x",
      ts: 1,
      inputs: { "tasa-tir": 42 },
      summary: [{ label: "old", value: "$1" }],
    };
    localStorage.setItem(key, JSON.stringify({ [CALC]: [row] }));
    expect(listScenarios(CALC)).toEqual([]);
    expect(scenarioCandidates(CALC)).toEqual([
      { ...row, inputs: {}, summary: [] },
    ]);
    saveScenario(CALC, { name: "new", inputs: {}, summary: [] });
    expect(JSON.parse(localStorage.getItem(key)!)[CALC][1]).toEqual(row);
  });
});

describe("verified persistence", () => {
  const key = "monedario_scenarios";
  beforeEach(installLocalStorage);
  it.each(["{", "null", "[]", '{"other":42}', ""])(
    "never replaces unreadable data %s",
    raw => {
      localStorage.setItem(key, raw);
      expect(() => saveScenario(CALC, sampleScenario("x"))).toThrow();
      expect(localStorage.getItem(key)).toBe(raw);
    }
  );
  it.each(["", " ", "dup"])("refuses ambiguous or blank identity %s", id => {
    const a = { ...sampleScenario("a"), ts: 1, id };
    const raw = JSON.stringify({ [CALC]: [a, a, { id, summary: null }] });
    localStorage.setItem(key, raw);
    expect(() => deleteScenario(CALC, id)).toThrow();
    expect(localStorage.getItem(key)).toBe(raw);
  });
  it("rejects stale snapshots and silent write failures", () => {
    const a = saveScenario(CALC, sampleScenario("a"));
    const old = localStorage.getItem(key);
    saveScenario(CALC, sampleScenario("b"));
    const raw = localStorage.getItem(key);
    expect(() => deleteScenario(CALC, a.id, old)).toThrow();
    localStorage.setItem = () => {};
    expect(() => deleteScenario(CALC, a.id)).toThrow();
    expect(() => saveScenario(CALC, sampleScenario("c"))).toThrow();
    expect(localStorage.getItem(key)).toBe(raw);
  });
  it("rejects a generated collision even with a damaged record", () => {
    const raw = JSON.stringify({ [CALC]: [{ id: "same" }] });
    localStorage.setItem(key, raw);
    vi.stubGlobal("crypto", { randomUUID: () => "same" });
    try {
      expect(() => saveScenario(CALC, sampleScenario("x"))).toThrow();
      expect(localStorage.getItem(key)).toBe(raw);
    } finally {
      vi.unstubAllGlobals();
    }
  });
  it.each(["QuotaExceededError", "SecurityError"])(
    "preserves six entries on %s",
    name => {
      for (let i = 0; i < 6; i++) saveScenario(CALC, sampleScenario(String(i)));
      const before = localStorage.getItem(key);
      const id = listScenarios(CALC)[0].id;
      localStorage.setItem = () => {
        throw new DOMException(name, name);
      };
      expect(() => saveScenario(CALC, sampleScenario("7"))).toThrow();
      expect(() => deleteScenario(CALC, id)).toThrow();
      expect(localStorage.getItem(key)).toBe(before);
    }
  );
  it("never writes after a failed read or concurrent change", () => {
    const write = vi.fn();
    localStorage.setItem = write;
    localStorage.getItem = () => {
      throw new Error("read");
    };
    expect(() => saveScenario(CALC, sampleScenario("x"))).toThrow();
    localStorage.getItem = vi
      .fn()
      .mockReturnValueOnce(null)
      .mockReturnValue("{}");
    expect(() => saveScenario(CALC, sampleScenario("x"))).toThrow();
    expect(write).not.toHaveBeenCalled();
    vi.stubGlobal("localStorage", undefined);
    try {
      expect(() => saveScenario(CALC, sampleScenario("x"))).toThrow();
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
