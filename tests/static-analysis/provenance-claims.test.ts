import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// Prevención de la corrección `procedencia-indicadores-uf-utm-ipc`: las páginas
// no deben presentar a mindicador.cl (agregador de respaldo) como la fuente
// principal de la UF, la UTM o el dólar, que el Worker lee del BCCh y del SII.

const read = (p: string) => readFileSync(p, "utf8").replace(/\s+/g, " ");

describe("procedencia de indicadores en páginas y componentes", () => {
  it("UF hoy cita al BCCh (UF, dólar y UTM), sin pasar por mindicador.cl", () => {
    const page = read("src/pages/uf-hoy.astro");
    expect(page).toContain("Fuente: Banco Central de Chile (UF y dólar observado) y");
    expect(page).toContain("utmSourceLabel(parameters.provenance?.utm?.primarySource)");
    expect(page).not.toContain("vía mindicador.cl");
  });

  it("el conversor UF cita al Banco Central como fuente", () => {
    const page = read("src/pages/calculadoras/conversor-uf.astro");
    expect(page).toContain("Fuente: Banco Central de Chile.");
    expect(page).not.toContain("Fuente: Banco Central / mindicador.cl");
  });

  it("el indicador de UTM atribuye al BCCh y el comentario del componente no nombra mindicador", () => {
    expect(read("src/components/IndicadoresHoy.astro")).toContain("utmSourceLabel(indicadores.utmProvider)");
    expect(read("src/components/IndicadoresHoy.astro")).not.toContain("Fuente: mindicador.cl");
    expect(read("src/components/IndicadorEconomico.astro")).not.toContain("obtenido desde mindicador.cl");
  });

  it("el actualizador por inflación describe la serie histórica y su extensión oficial", () => {
    const page = read("src/pages/calculadoras/actualizador-inflacion.astro");
    expect(page).toContain("G073.IPC.VAR.2023.M");
    expect(page).not.toContain("publicada por el INE a través de mindicador.cl.");
  });

  it("la corrección está registrada", () => {
    const reg = JSON.parse(readFileSync("src/data/correcciones.json", "utf8")) as {
      corrections: { id: string }[];
    };
    expect(reg.corrections.map(c => c.id)).toContain("procedencia-indicadores-uf-utm-ipc");
  });
});

import { utmSourceLabel } from "@/utils/indicadores";

describe("utmSourceLabel: la UTM se atribuye a su procedencia efectiva", () => {
  it("BCCh → Banco Central; SII → SII (transición); sin registro → genérico", () => {
    expect(utmSourceLabel("BCCh")).toBe("Banco Central de Chile");
    expect(utmSourceLabel("SII")).toBe("SII");
    expect(utmSourceLabel(undefined)).toBe("Fuente oficial");
  });
});
