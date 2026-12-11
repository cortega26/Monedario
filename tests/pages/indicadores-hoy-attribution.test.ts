import { beforeEach, describe, expect, it, vi } from "vitest";

// Atribución de la UTM según la procedencia efectiva registrada en el snapshot:
// un valor aún obtenido del SII no se atribuye al BCCh durante la transición.

vi.mock("@/application/use-cases/GetEconomicParameters", () => ({
  getEconomicParameters: vi.fn(),
}));

import { getEconomicParameters } from "@/application/use-cases/GetEconomicParameters";
import { GET } from "@/pages/api/indicadores-hoy.json";
import { parseSnapshotEconomicParameters } from "@/infrastructure/economic/EconomicParameterProvider";

const snapshot = {
  uf: 41501.94,
  utm: 72802,
  ipc: 0.6,
  dolar: 1028.39,
  lastUpdated: "2026-12-09",
  indicatorUpdatedAt: { uf: "2026-12-09", utm: "2026-12-01", dolar: "2026-12-09" },
};

async function titles(provenance?: unknown) {
  const parameters = parseSnapshotEconomicParameters({
    ...snapshot,
    ...(provenance ? { provenance } : {}),
  } as never);
  vi.mocked(getEconomicParameters).mockResolvedValue({
    parameters,
    telemetryFlag: "economic_parameters_snapshot",
  } as never);
  const body = await (await GET({} as never)).json();
  return {
    body,
    uf: body.indicators.uf.title as string,
    utm: body.indicators.utm.title as string,
    dolar: body.indicators.dolar.title as string,
  };
}

describe("atribución de indicadores en /api/indicadores-hoy.json", () => {
  beforeEach(() => vi.mocked(getEconomicParameters).mockReset());

  it("snapshot actual (UTM registrada como SII): la UTM se atribuye al SII, no al BCCh", async () => {
    const t = await titles({ utm: { primarySource: "SII" } });
    expect(t.utm).toMatch(/^SII — /);
    expect(t.utm).not.toContain("Banco Central");
    expect(t.uf).toMatch(/^Banco Central de Chile — /);
    expect(t.dolar).toMatch(/^Banco Central de Chile — /);
  });

  it("snapshot ya procesado por el Worker nuevo (UTM del BCCh): atribuida al BCCh", async () => {
    const t = await titles({ utm: { primarySource: "BCCh" } });
    expect(t.utm).toMatch(/^Banco Central de Chile — /);
  });

  it("sin procedencia registrada no se nombra ningún organismo para la UTM", async () => {
    const t = await titles();
    expect(t.utm).toMatch(/^Fuente oficial — /);
  });

  it("el valor desconocido de procedencia se ignora (no se atribuye por defecto al BCCh)", async () => {
    const t = await titles({ utm: { primarySource: "otro" } });
    expect(t.utm).toMatch(/^Fuente oficial — /);
  });

  it("el contrato no cambia: mismas claves y tipos", async () => {
    const { body } = await titles({ utm: { primarySource: "SII" } });
    expect(Object.keys(body).sort()).toEqual(["generatedAt", "indicators", "source"]);
    expect(Object.keys(body.indicators.utm).sort()).toEqual(["delta", "label", "title", "value"]);
    expect(typeof body.indicators.utm.title).toBe("string");
  });
});
