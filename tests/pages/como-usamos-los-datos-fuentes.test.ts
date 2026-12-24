import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { BCCH_SERIES } from "../../workers/economic-snapshot-refresh/src/sources/bcchSiete";

// Prevención de la corrección `como-usamos-los-datos-fuentes-de-indicadores`:
// la página debe seguir describiendo las fuentes y respaldos que el Worker
// realmente usa. Si cambia el código del Worker, este test obliga a revisar la
// página (y, si el cambio es material, a registrar una corrección).

const ROOT = process.cwd();
const read = (rel: string) => readFileSync(path.join(ROOT, rel), "utf8");

const page = read("src/pages/como-usamos-los-datos.astro");
const workerIndex = read("workers/economic-snapshot-refresh/src/index.ts");
const workerBuild = read(
  "workers/economic-snapshot-refresh/src/buildSnapshot.ts"
);
const workerIne = read(
  "workers/economic-snapshot-refresh/src/sources/ineIpc.ts"
);
const wrangler = read("workers/economic-snapshot-refresh/wrangler.toml");
const normalized = page.replace(/\s+/g, " ");

describe("página «Cómo usamos los datos» vs. Worker de actualización", () => {
  it("el Worker cablea BCCh (UF, dólar, UTM) e INE (IPC) como fuentes primarias y no lee el SII", () => {
    expect(workerIndex).toContain('makeBcchOverride("uf", BCCH_SERIES.UF)');
    expect(workerIndex).toContain(
      'makeBcchOverride("usd", BCCH_SERIES.USD_OBSERVED)'
    );
    expect(workerIndex).toContain("BCCH_SERIES.UTM");
    expect(workerIndex).toContain("previousUtm");
    expect(workerIndex).toContain("fetchIpcOverride");
    expect(workerIndex).not.toContain("createSiiUtmFetcher");
    expect(workerBuild).toContain("fetchUfOverride");
    expect(workerBuild).toContain("fetchUsdOverride");
    expect(workerBuild).toContain("carry-forward");
    expect(workerBuild).toContain("UnaccreditedPublicationError");
  });

  it("la página cita las series del BCCh (UF, dólar, UTM) y no presenta al SII como fuente", () => {
    expect(page).toContain(BCCH_SERIES.UF);
    expect(page).toContain(BCCH_SERIES.USD_OBSERVED);
    expect(page).toContain(BCCH_SERIES.UTM);
    expect(page).not.toContain("sii.cl/valores_y_fechas/utm/");
    expect(normalized).toContain("no tomamos ni republicamos datos de su sitio");
    const ineHost = new URL(
      /INE_IPC_URL =\s*"([^"]+)"/.exec(workerIne)![1]!
    ).hostname;
    expect(ineHost).toBe("www.ine.gob.cl");
    expect(page).toContain("INE");
  });

  it("no vuelve a afirmar que mindicador.cl es el camino principal", () => {
    expect(normalized).not.toContain("a través de mindicador.cl");
    expect(normalized).not.toContain("agregador público de indicadores del BCCh y el SII");
    expect(normalized).not.toContain("el Worker no actualiza el snapshot");
    expect(normalized).toContain("Solo el IPC tiene un respaldo");
    expect(normalized).toContain("nombra el proveedor efectivo registrado");
  });

  it("la TMC que se muestra viene del certificado de la CMF, no del snapshot", () => {
    for (const file of [
      "src/pages/guias/deuda-credito/index.astro",
      "src/pages/guias/uf-costo-de-vida/indicadores-economicos.astro",
      "src/pages/calculadoras/credito-consumo.astro",
      "src/pages/calculadoras/tarjeta-credito.astro",
      "src/pages/calculadoras/prepago-credito.astro",
    ]) {
      const source = read(file);
      expect(source, file).toContain("domain/credit/maxConventionalRates");
      expect(source, file).not.toContain("parameters.tmc");
      expect(source, file).not.toMatch(/3[.,]49|51[.,]5/);
    }
    expect(normalized).toContain("certificado que la CMF publica cada mes");
  });

  it("la frecuencia declarada coincide con los cron del Worker", () => {
    const crons = /crons = \[([^\]]+)\]/.exec(wrangler)![1]!.split(",");
    expect(crons).toHaveLength(3);
    expect(normalized).toContain("tres veces al día");
  });

  it("describe las condiciones de uso y la atribución de cada fuente efectiva", () => {
    expect(page).toContain('id="fuentes-condiciones"');
    for (const needle of [
      "si3.bcentral.cl/estadisticas/Principal1/Web_Services/terminos_condiciones.html",
      "www.sii.cl/sobre_el_sii/terminos_sitio_web.html",
      "www.ine.gob.cl/terminos-de-uso-y-licencia-de-datos-abiertos",
      "creativecommons.org/licenses/by-sa/4.0",
      "Fuente: Banco Central de Chile (propiedad del Banco)",
      "es el único responsable de esa presentación",
      "no afirmamos ninguna licencia sobre sus datos",
    ]) {
      expect(normalized, needle).toContain(needle);
    }
  });

  it("la corrección registrada apunta a esta página", () => {
    const registry = JSON.parse(read("src/data/correcciones.json")) as {
      corrections: { id: string; pages: { href: string }[] }[];
    };
    const entry = registry.corrections.find(
      c => c.id === "como-usamos-los-datos-fuentes-de-indicadores"
    );
    expect(entry?.pages.map(p => p.href)).toEqual(["/como-usamos-los-datos/"]);
  });
});
