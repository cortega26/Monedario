import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { LICENCIA_MEDICA_WIZARD_CONFIG } from "@/config/decisionWizards";

// Guarda de regresión de `licencia-medica-base-neta-y-plazos` (auditorías
// licencia-medica-20261209, informe 11 LM-07). Verifica cada afirmación de la matriz
// canónica (docs/editorial/audits/licencia-medica-20261209/12-canonical-claims-matrix.md)
// POR SECCIÓN del artículo y POR RESULTADO del asistente, no por presencia de cadenas en
// archivos completos. Las mutaciones del final reproducen regresiones reales (las seis de la
// auditoría de Codex y otras) y exigen que la guarda las detecte.

type Wizard = typeof LICENCIA_MEDICA_WIZARD_CONFIG;
interface Ctx {
  article: string;
  wizard: Wizard;
  registry: string; // entrada `licencia-medica-base-neta-y-plazos` (wrong+fixed+sources+prevention)
  hub: string;
  wizardPage: string;
}

const read = (p: string) => readFileSync(p, "utf8");

function loadCtx(): Ctx {
  const reg = JSON.parse(read("src/data/correcciones.json")) as {
    corrections: Record<string, unknown>[];
  };
  const entry = reg.corrections.find(c => c.id === "licencia-medica-base-neta-y-plazos");
  if (!entry) throw new Error("registro sin la corrección licencia-medica-base-neta-y-plazos");
  return {
    article: read("src/data/blog/licencia-medica-desde-que-dia-pagan.md"),
    wizard: structuredClone(LICENCIA_MEDICA_WIZARD_CONFIG),
    registry: JSON.stringify(entry),
    hub: read("src/pages/guias/empleo-ingresos/index.astro"),
    wizardPage: read("src/pages/guias/empleo-ingresos/licencia-medica-wizard.astro"),
  };
}

// ── Parsers por sección / resultado ───────────────────────────────────────────
function sections(article: string): Record<string, string> {
  const body = article.split(/\n---\n/).slice(1).join("\n---\n");
  const out: Record<string, string> = {};
  for (const block of body.split(/\n## /)) {
    const nl = block.indexOf("\n");
    if (nl > 0) out[block.slice(0, nl).replace(/^## /, "").trim()] = block.slice(nl + 1);
  }
  return out;
}
const sec = (ctx: Ctx, heading: string): string => {
  const s = sections(ctx.article)[heading];
  if (s === undefined) throw new Error(`falta la sección «${heading}»`);
  return s;
};
const line = (text: string, startsWith: string): string => {
  const found = text.split("\n").find(l => l.trimStart().startsWith(startsWith));
  if (!found) throw new Error(`falta la línea «${startsWith}»`);
  return found;
};
interface Result { titulo: string; descripcion: string; pasos: string[]; nota?: string }
function results(w: Wizard): Record<string, Result> {
  const out: Record<string, Result> = {};
  for (const step of Object.values(w.steps)) {
    for (const o of step.opciones) {
      const r = (o as { resultado?: Result & { resultKey: string } }).resultado;
      if (r) out[r.resultKey] = r;
    }
  }
  return out;
}
const res = (ctx: Ctx, key: string): Result => {
  const r = results(ctx.wizard)[key];
  if (!r) throw new Error(`falta el resultado del asistente «${key}»`);
  return r;
};
const inOrder = (text: string, ...parts: (string | RegExp)[]): boolean => {
  let from = 0;
  for (const p of parts) {
    const rest = text.slice(from);
    const m = typeof p === "string" ? (rest.indexOf(p) >= 0 ? { index: rest.indexOf(p), len: p.length } : null) : (() => { const x = p.exec(rest); return x ? { index: x.index, len: x[0].length } : null; })();
    if (!m) return false;
    from += m.index + m.len;
  }
  return true;
};

const S = {
  plazos: "Plazos que debes conocer",
  pasos: "Qué hacer si no te pagan o te rechazan",
  errores: "Errores comunes",
  formula: "Cuánto es el subsidio: cómo se calcula",
  continuadas: "Regla especial: licencias continuadas",
};

// ── Reglas (cada una devuelve el id de la regla violada, o nada) ──────────────────────
type Rule = (ctx: Ctx) => string[];
const bad = (ok: boolean, id: string, detail: string): string[] => (ok ? [] : [`${id}: ${detail}`]);

const RULES: Record<string, Rule> = {
  // LM-01 · CC-06: la vía Isapre conserva sus etapas (reclamo 15 → reposición misma COMPIN 5)
  ISAPRE_SEQ: ctx => {
    const plazos = sec(ctx, S.plazos);
    const apelar = res(ctx, "licencia-apelar");
    const dia4 = res(ctx, "licencia-corta-privado-dia-4");
    const reg = ctx.registry;
    return [
      ...bad(inOrder(line(plazos, "- **Isapre:**"), "15 días hábiles", "reposición ante la misma COMPIN", "5 días hábiles"), "ISAPRE_SEQ", "artículo, sección de plazos"),
      ...bad(inOrder(line(sec(ctx, S.pasos), "3."), "Isapre", "15 días hábiles", "reposición ante la misma COMPIN", "5 días hábiles"), "ISAPRE_SEQ", "artículo, paso 3"),
      ...bad(inOrder(apelar.descripcion, "En Isapre", "15 días hábiles", "reposición ante la misma COMPIN", "5 días hábiles"), "ISAPRE_SEQ", "asistente licencia-apelar, descripción"),
      ...bad(inOrder(apelar.pasos[2] ?? "", "Isapre", "15 días hábiles", "reposición ante la misma COMPIN", "5 días hábiles"), "ISAPRE_SEQ", "asistente licencia-apelar, paso 3"),
      ...bad(inOrder(dia4.pasos[2] ?? "", "en Isapre", "15 días hábiles", "reposición ante la misma COMPIN", "5 días hábiles"), "ISAPRE_SEQ", "asistente licencia-corta-privado-dia-4, paso 3"),
      ...bad(inOrder(reg, "primero reclamo ante la COMPIN (15 días hábiles", "reposición ante la misma COMPIN (5 días hábiles)"), "ISAPRE_SEQ", "registro de correcciones"),
      ...bad(!/saltarse la reposici|reclama directamente ante la SUSESO/i.test(plazos + ctx.article + JSON.stringify(ctx.wizard) + reg), "ISAPRE_SEQ", "texto que permite saltar la reposición"),
    ];
  },
  // LM-01 · CC-08: la SUSESO solo tras agotar la COMPIN; no es alternativa a la reposición
  SUSESO_GATE: ctx => {
    const plazos = sec(ctx, S.plazos);
    const apelar = res(ctx, "licencia-apelar");
    return [
      ...bad(/agotaron las instancias ante la COMPIN/.test(line(plazos, "- **Reclamación general ante la SUSESO:**")) && /resueltas todas/.test(line(plazos, "- **Reclamación general ante la SUSESO:**")), "SUSESO_GATE", "artículo, viñeta de la reclamación general"),
      ...bad(/haya resuelto todas las reposiciones/.test(line(sec(ctx, S.pasos), "4.")) && /Sin ese pronunciamiento de la COMPIN, la SUSESO no la admite/.test(line(sec(ctx, S.pasos), "4.")), "SUSESO_GATE", "artículo, paso 4"),
      ...bad(/haya resuelto todas las reposiciones/.test(apelar.descripcion) && /haya resuelto todas las reposiciones/.test(apelar.pasos[3] ?? ""), "SUSESO_GATE", "asistente licencia-apelar"),
      ...bad(!/reposición[^.\n]*\)\s*o reclamo ante la SUSESO/.test(ctx.article), "SUSESO_GATE", "la SUSESO presentada como alternativa a la reposición"),
    ];
  },
  // LM-03 · CC-11: eventos de inicio distintos; el reclamo SUSESO cuenta desde el término de la licencia
  DIES_A_QUO: ctx => {
    const plazos = sec(ctx, S.plazos);
    const apelar = res(ctx, "licencia-apelar");
    const reclamo = line(plazos, "- **Reclamación general ante la SUSESO:**");
    const paso4 = line(sec(ctx, S.pasos), "4.");
    const err = sec(ctx, S.errores);
    const confundir = line(err, "- **Confundir desde cuándo corre cada plazo");
    const sixMonths = [reclamo, paso4, apelar.descripcion, apelar.pasos[4] ?? ""].map(t => t.split(/(?<=\.)\s+/).filter(x => /6 meses/.test(x)));
    return [
      ...bad(/desde el término de cada licencia/.test(reclamo), "DIES_A_QUO", "viñeta de la reclamación general"),
      ...bad(/6 meses desde el término de la licencia/.test(paso4), "DIES_A_QUO", "paso 4"),
      ...bad(/desde el término de la licencia/.test(apelar.descripcion) && /desde el término de la licencia/.test(apelar.pasos[4] ?? ""), "DIES_A_QUO", "asistente"),
      ...bad(sixMonths.flat().every(x => !/notific/.test(x.replace("ni desde la notificación", ""))), "DIES_A_QUO", "plazo de 6 meses contado desde una notificación"),
      ...bad(/recibiste su pronunciamiento/.test(confundir) && /notificación de la resolución que impugnas/.test(confundir) && /término de cada licencia/.test(confundir), "DIES_A_QUO", "«Errores comunes» no distingue las tres fechas"),
    ];
  },
  // LM-02 · CC-09/CC-10: excepciones del reclamo y efecto distinto de la gestión útil en el cobro
  EXCEPCIONES: ctx => {
    const plazos = sec(ctx, S.plazos);
    const cobro = line(plazos, "- **Excepciones del cobro:**");
    const reclamo = line(plazos, "- **Excepciones del reclamo ante la SUSESO:**");
    const apelar = res(ctx, "licencia-apelar");
    return [
      ...bad(/\binterrumpe\b/.test(cobro) && !/nunca interrumpe/.test(cobro) && /caso fortuito o la fuerza mayor acreditados impiden aplicarla/.test(cobro), "EXCEPCIONES", "cobro: efecto de la gestión útil"),
      ...bad(/gestiones útiles que suspenden el plazo/.test(reclamo) && /caso fortuito o fuerza mayor/.test(reclamo) && /atraso de la COMPIN/.test(reclamo) && /pensión de invalidez/.test(reclamo) && /licencias anteriores a la pensión/.test(reclamo), "EXCEPCIONES", "reclamo: excepciones del Compendio"),
      ...bad(/gestiones útiles, caso fortuito o fuerza mayor/.test(apelar.pasos[4] ?? "") && /atraso de la COMPIN/.test(apelar.pasos[4] ?? "") && /pensión de invalidez/.test(apelar.pasos[4] ?? ""), "EXCEPCIONES", "asistente licencia-apelar, paso 5"),
      ...bad(/excepciones/.test(line(sec(ctx, S.pasos), "4.")), "EXCEPCIONES", "el paso 4 no remite a las excepciones"),
      ...bad(/gestiones útiles/.test(ctx.registry) && /pensión de invalidez/.test(ctx.registry), "EXCEPCIONES", "registro de correcciones"),
    ];
  },
  // Cobro (CC-10): ancla propia, distinta del reclamo
  COBRO_ANCLA: ctx => {
    const plazos = sec(ctx, S.plazos);
    const cobro = line(plazos, "- **Cobro del subsidio (prescripción):**");
    const reclamo = line(plazos, "- **Reclamación general ante la SUSESO:**");
    return [
      ...bad(/desde el término de la respectiva licencia/.test(cobro) && /por separado para cada una/.test(cobro) && /desde su autorización, si esta fue posterior/.test(cobro), "COBRO_ANCLA", "viñeta del cobro"),
      ...bad(/\(no desde su autorización ni desde la notificación\)/.test(reclamo), "COBRO_ANCLA", "el reclamo SUSESO no excluye la autorización"),
    ];
  },
  // CC-12: devolución de licencias
  DEVOLUCION: ctx => {
    const b = line(sec(ctx, S.errores), "- **Confundir una licencia devuelta");
    return bad(/segundo día hábil siguiente/.test(b) && /arts\. 13, 19 y 24/.test(b) && !/décimo/.test(b), "DEVOLUCION", "plazo de devolución");
  },
  // LM-05 · CC-04: AFC
  AFC: ctx => {
    const f = sec(ctx, S.formula);
    return bad(
      /todo el período de incapacidad/.test(f) && /siempre que se pague al menos un día de subsidio/.test(f) && /no hay descuento/.test(f) && /casa particular/.test(f) && /11 años en ese empleo/.test(f) && /unos \$180 por cada día de reposo/.test(f),
      "AFC", "condiciones del descuento de cesantía"
    );
  },
  // LM-04 · CC-02: mismo cuadro clínico
  CUADRO_CLINICO: ctx => {
    const cont = sec(ctx, S.continuadas);
    const w = res(ctx, "licencia-continuacion-posible-dia-1");
    const q = JSON.stringify(ctx.wizard.steps["continuacion-corta"]);
    return [
      ...bad(/mismo cuadro clínico/.test(cont) && /Un diagnóstico distinto puede corresponder al mismo cuadro clínico/.test(cont) && /cuadros clínicos distintos/.test(cont), "CUADRO_CLINICO", "artículo"),
      ...bad(/mismo cuadro clínico/.test(ctx.article.split(/\n---\n/)[0] ?? ""), "CUADRO_CLINICO", "articleLead"),
      ...bad(/mismo cuadro clínico/.test(w.descripcion) && /mismo cuadro clínico/.test(w.pasos[0] ?? "") && /mismo cuadro clínico/.test(q), "CUADRO_CLINICO", "asistente"),
      ...bad(/mismo cuadro clínico/.test(ctx.registry), "CUADRO_CLINICO", "registro"),
      ...bad(!/se tratan como licencias separadas|solo se unen/.test(ctx.article + ctx.registry), "CUADRO_CLINICO", "regla categórica por diagnóstico"),
    ];
  },
  // LM-06 · CC-03: tres meses más próximos
  FORMULA: ctx => {
    const f = sec(ctx, S.formula);
    const d4 = res(ctx, "licencia-corta-privado-dia-4").descripcion;
    const d1 = res(ctx, "licencia-larga-privado-dia-1").descripcion;
    return [
      ...bad(/tres meses calendario más próximos/.test(f) && /hasta 6 meses hacia atrás/.test(f) && !/calendario anteriores/.test(f), "FORMULA", "artículo"),
      ...bad([d4, d1].every(d => /más próximos/.test(d) && /el seguro de cesantía no se resta de la base/.test(d) && !/calendario anteriores/.test(d)), "FORMULA", "asistente"),
      ...bad(/más próximos/.test(ctx.registry), "FORMULA", "registro"),
    ];
  },
  // Ejemplo (CC-13): aritmética y cifra publicada
  EJEMPLO: ctx => {
    const keep = (g: number) => Math.round(g * (1 - 0.1746));
    const nets = [800_000, 850_000, 900_000].map(keep);
    const avg = nets.reduce((a, b) => a + b, 0) / 3;
    const f = sec(ctx, S.formula);
    return bad(
      nets.join() === [660_320, 701_590, 742_860].join() && avg === 701_590 && Math.round(avg / 30) === 23_386 &&
        ["$660.320", "$701.590", "$742.860", "$23.386"].every(x => f.includes(x)) && !f.includes("$28.333") && !f.includes("$23.216"),
      "EJEMPLO", "ejemplo numérico"
    );
  },
  // Hub, enlaces y títulos del asistente
  SUPERFICIES: ctx => [
    ...bad(!/regla exacta/.test(ctx.hub), "SUPERFICIES", "hub"),
    ...bad(!/fichas\/12528-licencia-medica|601\/w3-channel\.html/.test(JSON.stringify(ctx.wizard)), "SUPERFICIES", "enlaces rotos del asistente"),
    ...bad(!/no la solicitada|30 días corridos/.test(ctx.article + JSON.stringify(ctx.wizard) + ctx.wizardPage), "SUPERFICIES", "afirmaciones retiradas (C17/C21)"),
    ...bad(/mientras no se revierta la resolución/.test(ctx.article) && !/apelaes/.test(ctx.article), "SUPERFICIES", "C16 y erratas"),
  ],
};

const violations = (ctx: Ctx): string[] => Object.values(RULES).flatMap(r => r(ctx));

// ── Mutaciones: cada una debe ser detectada por la regla indicada ───────────────────
function mutLine(article: string, startsWith: string, from: string | RegExp, to: string): string {
  let hit = 0;
  const out = article.split("\n").map(l => {
    if (l.trimStart().startsWith(startsWith)) { hit++; const n = l.replace(from, to); if (n === l) throw new Error(`la mutación no cambió «${startsWith}»`); return n; }
    return l;
  });
  if (hit !== 1) throw new Error(`línea no única «${startsWith}» (${hit})`);
  return out.join("\n");
}
function mutResult(ctx: Ctx, key: string, f: (r: Result) => void) {
  f(res(ctx, key));
}
const clone = (c: Ctx): Ctx => ({ ...c, wizard: structuredClone(c.wizard) });
const must = <T,>(v: T | undefined): T => { if (v === undefined) throw new Error("mutación sin objetivo"); return v; };

const MUTATIONS: { name: string; expect: string; apply: (c: Ctx) => void }[] = [
  // Las seis de la auditoría de Codex (informe 11, LM-07)
  { name: "1 la Isapre salta la reposición (asistente)", expect: "ISAPRE_SEQ", apply: c => mutResult(c, "licencia-apelar", r => { r.pasos[2] = must(r.pasos[2]).replace(/y, si la COMPIN mantiene[^.]*\./, "y, si la COMPIN lo rechaza, reclama directamente ante la SUSESO."); }) },
  { name: "2 el plazo SUSESO cuenta desde la notificación (paso 4)", expect: "DIES_A_QUO", apply: c => { c.article = mutLine(c.article, "4. **Cuando la COMPIN", "6 meses desde el término de la licencia", "6 meses desde que se notificó la reposición"); } },
  { name: "3 se invierte el efecto de la gestión útil (cobro)", expect: "EXCEPCIONES", apply: c => { c.article = mutLine(c.article, "- **Excepciones del cobro:**", "**interrumpe**", "**nunca interrumpe**"); } },
  { name: "4 se altera el plazo de devolución (Q3)", expect: "DEVOLUCION", apply: c => { c.article = c.article.replace("segundo día hábil siguiente", "décimo día hábil siguiente"); } },
  { name: "5 se invierte la condición del descuento de cesantía (Q4)", expect: "AFC", apply: c => { c.article = c.article.replace("siempre que se pague al menos un día de subsidio", "incluso cuando no se pague ningún día de subsidio"); } },
  { name: "6 el registro contradice la vía (permite saltar la reposición)", expect: "ISAPRE_SEQ", apply: c => { c.registry = c.registry.replace("reposición ante la misma COMPIN (5 días hábiles)", "salto de la reposición ante la COMPIN"); } },
  // Adicionales por sección y por resultado del asistente
  { name: "7 el asistente pierde la excepción de pensión de invalidez", expect: "EXCEPCIONES", apply: c => mutResult(c, "licencia-apelar", r => { r.pasos[4] = must(r.pasos[4]).replace(/, ni a licencias anteriores[^.]*\./, "."); }) },
  { name: "8 la fórmula vuelve a «anteriores» en el artículo", expect: "FORMULA", apply: c => { c.article = c.article.replace("tres meses calendario más próximos al mes en que empieza la licencia ÷ 30", "tres meses calendario anteriores al mes en que empieza la licencia ÷ 30"); } },
  { name: "9 el asistente vuelve a «mismo diagnóstico» en la continuación", expect: "CUADRO_CLINICO", apply: c => mutResult(c, "licencia-continuacion-posible-dia-1", r => { r.descripcion = r.descripcion.replace("mismo cuadro clínico", "mismo diagnóstico"); }) },
  { name: "10 el paso 4 pierde el agotamiento de la COMPIN", expect: "SUSESO_GATE", apply: c => { c.article = mutLine(c.article, "4. **Cuando la COMPIN", " Sin ese pronunciamiento de la COMPIN, la SUSESO no la admite.", ""); } },
  { name: "11 «Errores comunes» vuelve a contar desde la notificación", expect: "DIES_A_QUO", apply: c => { c.article = mutLine(c.article, "- **Confundir desde cuándo", /para la reclamación general ante la SUSESO, desde el término de cada licencia \(regla general\)/, "para la reclamación general ante la SUSESO, desde la notificación"); } },
  { name: "12 el cobro se ancla en la notificación", expect: "COBRO_ANCLA", apply: c => { c.article = mutLine(c.article, "- **Cobro del subsidio (prescripción):**", "desde el término de la respectiva licencia", "desde la notificación de la respectiva licencia"); } },
  { name: "13 el hub vuelve a prometer la «regla exacta»", expect: "SUPERFICIES", apply: c => { c.hub = c.hub.replace("revisa qué regla aplica a tu caso", "obtén la regla exacta para tu caso"); } },
];

describe("licencia médica: guarda por sección del artículo y resultado del asistente", () => {
  it("el contenido vigente cumple todas las reglas de la matriz canónica", () => {
    expect(violations(loadCtx())).toEqual([]);
  });

  it("el articleLead conserva la regla de pago y la base neta, y el artículo no usa «imponible» como base", () => {
    const lead = loadCtx().article.split(/\n---\n/)[0] ?? "";
    expect(lead).toContain("desde el cuarto día");
    expect(lead).toContain("remuneración neta");
    expect(sec(loadCtx(), S.formula)).not.toMatch(/promedio de remuneraciones imponibles/i);
  });

  it("el control sin mutación devuelve cero violaciones (el arnés no produce falsos positivos)", () => {
    const c = clone(loadCtx());
    expect(violations(c)).toEqual([]);
  });

  describe.each(MUTATIONS)("mutación $name", m => {
    it(`es detectada por la regla ${m.expect}`, () => {
      const c = clone(loadCtx());
      m.apply(c);
      const found = violations(c);
      expect(found.length).toBeGreaterThan(0);
      expect(found.some(v => v.startsWith(`${m.expect}:`))).toBe(true);
    });
  });

  it("registro de correcciones: corrección presente y prevención descrita", () => {
    const c = loadCtx();
    expect(c.registry).toContain("por sección del artículo y por resultado del asistente");
  });
});
