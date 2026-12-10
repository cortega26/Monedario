import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// Guarda de regresión de la corrección `licencia-medica-base-neta-y-plazos`
// (auditoría licencia-medica-20261209, D1-D14). Fija los hechos corregidos en el
// artículo, el wizard y el ejemplo numérico, para que no reaparezcan las
// afirmaciones erróneas (base imponible, 6 días hábiles, umbral de 15 días, etc.).

const article = readFileSync(
  "src/data/blog/licencia-medica-desde-que-dia-pagan.md",
  "utf8"
).replace(/\s+/g, " ");
const wizard = readFileSync("src/config/decisionWizards.ts", "utf8").replace(
  /\s+/g,
  " "
);

describe("licencia médica: hechos corregidos por la auditoría 2026-12-09", () => {
  it("el ejemplo numérico usa la base neta y es aritméticamente consistente", () => {
    const keep = (gross: number) => Math.round(gross * (1 - 0.1746)); // 10,46 + 7 % (el seguro de cesantía no se resta de la base)
    const nets = [800_000, 850_000, 900_000].map(keep);
    expect(nets).toEqual([660_320, 701_590, 742_860]);
    const avg = nets.reduce((a, b) => a + b, 0) / 3;
    expect(avg).toBe(701_590);
    expect(Math.round(avg / 30)).toBe(23_386);
    for (const text of ["$660.320", "$701.590", "$742.860", "$23.386"]) {
      expect(article).toContain(text);
    }
    expect(article).not.toContain("$28.333");
    expect(article).not.toContain("$23.216");
    expect(article).not.toMatch(/\(AFP, salud y seguro de cesantía\)/);
  });

  it("la base es la remuneración neta de los 3 meses calendario anteriores, no la imponible", () => {
    expect(article).toContain("remuneración **neta**");
    expect(article).toContain("tres meses calendario anteriores");
    expect(article).not.toMatch(/promedio de remuneraciones imponibles/i);
    expect(wizard).not.toMatch(/promedio imponible|remuneraciones imponibles de los últimos/i);
    expect(wizard).toContain("remuneración neta");
  });

  it("licencias continuadas exigen continuidad inmediata y mismo diagnóstico (sin umbral de 15 días)", () => {
    expect(article).toContain("inmediatamente a continuación");
    expect(article).not.toMatch(/interrupción mayor a 15 días/);
    expect(wizard).not.toMatch(/sin intervalo, las jornadas se suman/);
  });

  it("plazos: 7 días hábiles COMPIN, 3 Isapre; reclamo 5 (Fonasa) y 15 (Isapre) ante la COMPIN", () => {
    expect(article).toContain("**7 días hábiles**");
    expect(article).toContain("**3 días hábiles**");
    expect(article).not.toContain("**6 días hábiles**");
    expect(article).toContain("**5 días hábiles**");
    expect(article).toContain("**15 días hábiles**");
    expect(wizard).not.toMatch(/15 días hábiles para apelar/);
    expect(wizard).toContain("5 días hábiles");
  });

  it("C16/C17/C21: sin afirmaciones sin fuente sobre reducción de días ni plazo de 30 días corridos", () => {
    expect(article).not.toContain("no la solicitada");
    expect(wizard).not.toContain("30 días corridos");
  });

  it("no atribuye un tope a SUSESO ni afirma que el empleador no puede 'descontar' días; sin erratas", () => {
    expect(article).not.toMatch(/tope mensual establecido por SUSESO/);
    expect(article).not.toMatch(/Existe un tope/);
    expect(article).not.toContain("apelaes");
    expect(article).toContain("¿Mi empleador me paga los días de licencia?");
    expect(article).toContain("mientras no se revierta la resolución");
    expect(article).not.toContain("no se paga subsidio por esos días mientras no se apele");
  });

  it("no hay enlaces conocidos como rotos en el wizard", () => {
    expect(wizard).not.toContain("fichas/12528-licencia-medica");
    expect(wizard).not.toContain("601/w3-channel.html");
    expect(wizard).toContain("chileatiende.gob.cl/fichas/53052");
    expect(wizard).toContain("chileatiende.gob.cl/fichas/682");
  });

  it("T1-T6 de la tercera auditoría: prescripción por licencia, sin reclamo SUSESO como alternativa a la reposición", () => {
    expect(article).not.toContain("desde el término de la última");
    expect(article).toContain("por separado para cada una");
    expect(article).not.toMatch(/\(5 días hábiles\) o reclamo ante la SUSESO/);
    expect(article).toContain("casa particular");
    expect(article).not.toContain("Son trámites distintos que se pueden activar al mismo tiempo");
    expect(article).not.toContain('Confundir "observación"');
    // Q1-Q5 (cuarta auditoría)
    expect(article).not.toContain("o desde su autorización si esta llegó después");
    expect(article).toContain("contados desde el término de cada licencia");
    expect(article).toContain("11 años en ese empleo");
    expect(article).toContain("incluidos los días sin subsidio");
    expect(article).not.toMatch(/ambas (se consideran|cuentan como) una sola/);
    expect(wizard).not.toMatch(/ambas se consideran una sola/);
    // Compendio SUSESO (Libro II, Título IV, 4): agotamiento de la COMPIN, 6 meses, excepciones.
    expect(article).toContain("Dos plazos de 6 meses que no debes confundir");
    expect(article).toContain("Solo cuando la COMPIN se pronuncie sobre tu reposición");
    expect(article).toContain("gestiones útiles");
    expect(article).toContain("caso fortuito o fuerza mayor");
    expect(article).toContain("la COMPIN se demora más allá de su plazo");
    expect(article).not.toContain("apela ante la SUSESO**, con antecedentes nuevos");
    expect(wizard).toContain("dentro de 6 meses desde el término de la licencia");
    const hub = readFileSync("src/pages/guias/empleo-ingresos/index.astro", "utf8").replace(/\s+/g, " ");
    expect(hub).not.toContain("regla exacta");
  });

  it("la corrección está registrada", () => {
    const registry = JSON.parse(readFileSync("src/data/correcciones.json", "utf8")) as {
      corrections: { id: string }[];
    };
    expect(registry.corrections.map(c => c.id)).toContain(
      "licencia-medica-base-neta-y-plazos"
    );
  });
});
