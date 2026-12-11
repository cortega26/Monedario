import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// Prevención de la regresión `procedencia-indicadores-uf-utm-ipc`: las páginas
// atribuyen los valores publicados a su proveedor efectivo registrado y
// conservan por separado las referencias al organismo que fija o publica el dato.

const read = (p: string) => readFileSync(p, "utf8").replace(/\s+/g, " ");

describe("procedencia de indicadores en páginas y componentes", () => {
  it("UF hoy deja la introducción neutral y atribuye UTM al proveedor registrado", () => {
    const page = read("src/pages/uf-hoy.astro");
    expect(page).toContain("Fuente: Banco Central de Chile (UF y dólar observado) y");
    expect(page).toContain("utmSourceLabel(parameters.provenance?.utm?.primarySource)");
    expect(page).not.toContain("vía mindicador.cl");

    const introduction = page.match(
      /<h1[^>]*>UF hoy en Chile<\/h1>\s*<p[^>]*>([\s\S]*?)<\/p>/
    )?.[1];
    expect(introduction).toBeDefined();
    expect(introduction).not.toMatch(/Banco Central|BCCh|SII|mindicador/i);
  });

  it("el conversor UTM atribuye al proveedor registrado y conserva al SII como emisor", () => {
    const page = read("src/pages/calculadoras/conversor-utm.astro");
    expect(page).toMatch(
      /utmSourceLabel\(\s*economicParameters\.provenance\?\.utm\?\.primarySource\s*\)/
    );
    expect(page).not.toContain("Fuente: SII ·");
    expect(page).not.toContain("mindicador.cl solo como transporte de respaldo");
    expect(page).toContain("el SII publica su valor para cada mes");
    expect(page).toContain("SII — Valores UTM vigentes");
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
    expect(reg.corrections.map(c => c.id)).toContain(
      "procedencia-utm-proveedor-efectivo"
    );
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
