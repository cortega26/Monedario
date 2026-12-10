import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { LICENCIA_MEDICA_WIZARD_CONFIG } from "@/config/decisionWizards";
import {
  LICENCIA_MEDICA_CLAIMS,
  LICENCIA_MEDICA_DEADLINES,
  LICENCIA_MEDICA_TEXT as LM,
} from "@/domain/editorial/licenciaMedicaClaims";

// Guarda de regresión de `licencia-medica-base-neta-y-plazos` (auditorías
// licencia-medica-20261209, informes 11 y 15). Verifica cada afirmación de la
// fuente canónica (`src/domain/editorial/licenciaMedicaClaims.ts`) POR SECCIÓN
// del artículo, POR RESULTADO del asistente y POR CAMPO del registro, no por
// presencia de cadenas en archivos completos. Las mutaciones reproducen las
// regresiones de las rondas anteriores y las cinco adicionales de la ronda 6.

type Wizard = typeof LICENCIA_MEDICA_WIZARD_CONFIG;
interface Ctx {
  article: string;
  wizard: Wizard;
  registry: string; // entrada completa serializada, solo para trazabilidad
  registryFixed: string; // campo `fixed` de la entrada, validado por separado
  hub: string;
  wizardPage: string;
  matrix: string;
}

const read = (p: string) => readFileSync(p, "utf8");

function loadCtx(): Ctx {
  const reg = JSON.parse(read("src/data/correcciones.json")) as {
    corrections: Record<string, unknown>[];
  };
  const entry = reg.corrections.find(c => c.id === "licencia-medica-base-neta-y-plazos");
  if (!entry) throw new Error("registro sin la corrección licencia-medica-base-neta-y-plazos");
  const fixed = entry.fixed;
  if (!Array.isArray(fixed) || fixed.some(item => typeof item !== "string")) {
    throw new Error("el campo fixed del registro debe ser un arreglo de strings");
  }
  return {
    article: read("src/data/blog/licencia-medica-desde-que-dia-pagan.md"),
    wizard: structuredClone(LICENCIA_MEDICA_WIZARD_CONFIG),
    registry: JSON.stringify(entry),
    registryFixed: fixed.join("\n"),
    hub: read("src/pages/guias/empleo-ingresos/index.astro"),
    wizardPage: read("src/pages/guias/empleo-ingresos/licencia-medica-wizard.astro"),
    matrix: read(
      "docs/editorial/audits/licencia-medica-20261209/12-canonical-claims-matrix.md"
    ),
  };
}

// ── Parsers por sección / resultado / campo ──────────────────────────────────
function sections(article: string): Record<string, string> {
  const body = article.split(/\n---\n/).slice(1).join("\n---\n");
  const out: Record<string, string> = {};
  for (const block of body.split(/\n## /)) {
    const nl = block.indexOf("\n");
    if (nl > 0) out[block.slice(0, nl).replace(/^## /, "").trim()] = block.slice(nl + 1);
  }
  return out;
}
const section = (article: string, heading: string): string => {
  const s = sections(article)[heading];
  if (s === undefined) throw new Error(`falta la sección «${heading}»`);
  return s;
};
const sec = (ctx: Ctx, heading: string): string => section(ctx.article, heading);
const line = (text: string, startsWith: string): string => {
  const found = text.split("\n").find(l => l.trimStart().startsWith(startsWith));
  if (!found) throw new Error(`falta la línea «${startsWith}»`);
  return found;
};
const plain = (text: string): string =>
  text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`>#]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
const contains = (text: string, fragment: string): boolean =>
  plain(text).includes(plain(fragment));
const frontmatter = (article: string): string => article.split(/\n---\n/)[0] ?? "";
const leadAnswer = (article: string): string => {
  const m = frontmatter(article).match(/^\s{2}answer:\s*"(.*)"\s*$/m);
  if (!m) throw new Error("falta articleLead.answer");
  return m[1] ?? "";
};
const leadCovers = (article: string): string =>
  frontmatter(article)
    .split("\n")
    .filter(l => l.trimStart().startsWith('- "'))
    .join("\n");
const faqAnswer = (article: string, question: string): string => {
  const blocks = section(article, "Preguntas frecuentes").split(/\n### /).slice(1);
  const block = blocks.find(b => b.startsWith(question));
  if (!block) throw new Error(`falta la FAQ «${question}»`);
  return block.slice(question.length).trim();
};
function matrixCells(matrix: string): Map<string, string[]> {
  const out = new Map<string, string[]>();
  for (const row of matrix.split("\n")) {
    if (!row.startsWith("| CC-")) continue;
    const cells = row.split("|").map(c => c.trim());
    if (cells[1]) out.set(cells[1], cells);
  }
  return out;
}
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
    const m = typeof p === "string"
      ? (rest.indexOf(p) >= 0 ? { index: rest.indexOf(p), len: p.length } : null)
      : (() => {
          const x = p.exec(rest);
          return x ? { index: x.index, len: x[0].length } : null;
        })();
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
const D = LICENCIA_MEDICA_DEADLINES;
const plazoIsapre = `${D.isapreReclamo.cantidad} ${D.isapreReclamo.unidad} desde ${D.isapreReclamo.inicio}`;
const plazoReposicion = `${D.isapreReposicion.cantidad} ${D.isapreReposicion.unidad} desde ${D.isapreReposicion.inicio}`;
const plazoResolucion = `${D.isapreResolucion.cantidad} ${D.isapreResolucion.unidad} desde ${D.isapreResolucion.inicio}`;
const plazoSuseso = `${D.susesoReclamo.cantidad} ${D.susesoReclamo.unidad} desde ${D.susesoReclamo.inicio}`;
const plazoCobro = `${D.cobro.cantidad} ${D.cobro.unidad} desde ${D.cobro.inicio}`;

// ── Reglas (cada una devuelve el id de la regla violada, o nada) ─────────────
type Rule = (ctx: Ctx) => string[];
const bad = (ok: boolean, id: string, detail: string): string[] =>
  ok ? [] : [`${id}: ${detail}`];

const RULES: Record<string, Rule> = {
  // LM-01 · CC-06: la vía Isapre conserva sus etapas (reclamo 15 → reposición misma COMPIN 5)
  ISAPRE_SEQ: ctx => {
    const plazos = sec(ctx, S.plazos);
    const apelar = res(ctx, "licencia-apelar");
    const dia4 = res(ctx, "licencia-corta-privado-dia-4");
    const reg = ctx.registryFixed;
    return [
      ...bad(inOrder(line(plazos, "- **Isapre:**"), "15 días hábiles", "reposición ante la misma COMPIN", "5 días hábiles"), "ISAPRE_SEQ", "artículo, sección de plazos"),
      ...bad(inOrder(line(sec(ctx, S.pasos), "3."), "Isapre", "15 días hábiles", "reposición ante la misma COMPIN", "5 días hábiles"), "ISAPRE_SEQ", "artículo, paso 3"),
      ...bad(inOrder(apelar.descripcion, "En Isapre", "15 días hábiles", "reposición ante la misma COMPIN", "5 días hábiles"), "ISAPRE_SEQ", "asistente licencia-apelar, descripción"),
      ...bad(inOrder(apelar.pasos[2] ?? "", "Isapre", "15 días hábiles", "reposición ante la misma COMPIN", "5 días hábiles"), "ISAPRE_SEQ", "asistente licencia-apelar, paso 3"),
      ...bad(inOrder(dia4.pasos[2] ?? "", "En Isapre", "15 días hábiles", "reposición ante la misma COMPIN", "5 días hábiles"), "ISAPRE_SEQ", "asistente licencia-corta-privado-dia-4, paso 3"),
      ...bad(inOrder(reg, "primero reclamo ante la COMPIN", "15 días hábiles", "reposición ante la misma COMPIN", "5 días hábiles"), "ISAPRE_SEQ", "registro de correcciones"),
      ...bad(!/saltarse la reposici|reclama directamente ante la SUSESO/i.test(plazos + ctx.article + JSON.stringify(ctx.wizard) + reg), "ISAPRE_SEQ", "texto que permite saltar la reposición"),
    ];
  },
  // P1 · CC-06/LM-03: el plazo Isapre empieza con la recepción del pronunciamiento, no con la emisión
  ISAPRE_DIES_A_QUO: ctx => {
    const plazos = sec(ctx, S.plazos);
    const isapre = line(plazos, "- **Isapre:**");
    const paso3 = line(sec(ctx, S.pasos), "3.");
    const apelar = res(ctx, "licencia-apelar");
    const dia4 = res(ctx, "licencia-corta-privado-dia-4");
    const continuacion = res(ctx, "licencia-continuacion-posible-dia-1");
    const all = [isapre, paso3, apelar.descripcion, apelar.pasos[2] ?? "", dia4.pasos[2] ?? "", continuacion.pasos[2] ?? "", ctx.registryFixed].join("\n");
    const hasDeadline = (t: string) =>
      contains(t, plazoIsapre) &&
      contains(t, plazoReposicion) &&
      contains(t, LM.isapre.domicilio);
    return [
      ...bad(hasDeadline(isapre), "ISAPRE_DIES_A_QUO", "artículo, viñeta Isapre"),
      ...bad(hasDeadline(paso3), "ISAPRE_DIES_A_QUO", "artículo, paso 3"),
      ...bad(hasDeadline(apelar.descripcion), "ISAPRE_DIES_A_QUO", "asistente licencia-apelar, descripción"),
      ...bad(hasDeadline(apelar.pasos[2] ?? ""), "ISAPRE_DIES_A_QUO", "asistente licencia-apelar, paso 3"),
      ...bad(hasDeadline(dia4.pasos[2] ?? ""), "ISAPRE_DIES_A_QUO", "asistente licencia-corta-privado-dia-4, paso 3"),
      ...bad(hasDeadline(continuacion.pasos[2] ?? ""), "ISAPRE_DIES_A_QUO", "asistente licencia-continuacion-posible-dia-1, paso 3"),
      ...bad(hasDeadline(ctx.registryFixed), "ISAPRE_DIES_A_QUO", "registro de correcciones"),
      ...bad(!/desde la resolución de la isapre|desde la emisión|desde la fecha de emisión/.test(plain(all)), "ISAPRE_DIES_A_QUO", "texto que cuenta desde la emisión o la resolución"),
    ];
  },
  // P1 · CC-06: legitimación inicial del art. 39
  ISAPRE_LEGITIMACION: ctx => [
    ...bad(contains(line(sec(ctx, S.plazos), "- **Isapre:**"), LM.isapre.legitimacion), "ISAPRE_LEGITIMACION", "artículo, viñeta Isapre"),
    ...bad(contains(res(ctx, "licencia-apelar").descripcion, LM.isapre.legitimacion), "ISAPRE_LEGITIMACION", "asistente licencia-apelar"),
    ...bad(contains(ctx.registryFixed, LM.isapre.legitimacion), "ISAPRE_LEGITIMACION", "registro de correcciones"),
  ],
  // P1 · CC-07: la reposición se resuelve en 30 días hábiles desde su presentación
  ISAPRE_RESOLUCION: ctx => {
    const plazos = line(sec(ctx, S.plazos), "- **Resolución de la reposición:**");
    const apelar = res(ctx, "licencia-apelar");
    return [
      ...bad(contains(plazos, plazoResolucion), "ISAPRE_RESOLUCION", "artículo, viñeta de resolución"),
      ...bad(contains(apelar.descripcion, plazoResolucion), "ISAPRE_RESOLUCION", "asistente licencia-apelar, descripción"),
      ...bad(contains(apelar.pasos[3] ?? "", plazoResolucion), "ISAPRE_RESOLUCION", "asistente licencia-apelar, paso 4"),
      ...bad(contains(ctx.registryFixed, plazoResolucion), "ISAPRE_RESOLUCION", "registro de correcciones"),
    ];
  },
  // P1 · el resultado de continuación no puede saltar la reposición Isapre
  ISAPRE_CONTINUACION: ctx => {
    const paso = res(ctx, "licencia-continuacion-posible-dia-1").pasos[2] ?? "";
    return bad(contains(paso, "reposición ante la misma COMPIN") && contains(paso, "5 días hábiles"), "ISAPRE_CONTINUACION", "asistente continuación, paso 3");
  },
  // LM-01 · CC-08: la SUSESO solo tras agotar la COMPIN; no es alternativa a la reposición
  SUSESO_GATE: ctx => {
    const plazos = sec(ctx, S.plazos);
    const reclamo = line(plazos, "- **Reclamación general ante la SUSESO:**");
    const apelar = res(ctx, "licencia-apelar");
    const paso4 = line(sec(ctx, S.pasos), "4.");
    return [
      ...bad(contains(reclamo, "agotaron las instancias de reclamo ante la COMPIN") && contains(reclamo, "pronunciamiento sobre la reposición"), "SUSESO_GATE", "artículo, viñeta de la reclamación general"),
      ...bad(contains(paso4, "haya resuelto todas las reposiciones presentadas") && contains(paso4, "Sin ese pronunciamiento de la COMPIN, la SUSESO no la admite"), "SUSESO_GATE", "artículo, paso 4"),
      ...bad(contains(apelar.descripcion, "resueltas todas las reposiciones presentadas") && contains(apelar.pasos[3] ?? "", "haya resuelto todas las reposiciones"), "SUSESO_GATE", "asistente licencia-apelar"),
      ...bad(!/reposición[^.\n]*\)\s*o reclamo ante la SUSESO/.test(ctx.article), "SUSESO_GATE", "la SUSESO presentada como alternativa a la reposición"),
    ];
  },
  // C8-02 · una discrepancia de cálculo no exige agotar la COMPIN cuando paga una CCAF
  SUSESO_CALCULO: ctx => {
    const paso = res(ctx, "licencia-continuacion-posible-dia-1").pasos[2] ?? "";
    const reclamo = line(sec(ctx, S.plazos), "- **Reclamación general ante la SUSESO:**");
    return [
      ...bad(contains(paso, LM.suseso.calculo) && !contains(paso, "reclama ante la SUSESO solo cuando se hayan agotado las instancias de reclamo ante la COMPIN"), "SUSESO_CALCULO", "asistente continuación, paso 3"),
      ...bad(contains(reclamo, "Caja de Compensación") && contains(reclamo, "entidad pagadora"), "SUSESO_CALCULO", "artículo, viñeta SUSESO"),
    ];
  },
  // P2 · CC-08: condiciones de admisibilidad completas
  SUSESO_CONDICIONES: ctx => {
    const reclamo = line(sec(ctx, S.plazos), "- **Reclamación general ante la SUSESO:**");
    const apelar = res(ctx, "licencia-apelar");
    return [
      ...bad(contains(reclamo, "todas las reposiciones presentadas"), "SUSESO_CONDICIONES", "artículo: faltan las reposiciones resueltas"),
      ...bad(contains(apelar.descripcion, LM.suseso.agotamiento) && contains(apelar.descripcion, LM.suseso.todas), "SUSESO_CONDICIONES", "asistente licencia-apelar"),
      ...bad(contains(ctx.registryFixed, LM.suseso.agotamiento) && contains(ctx.registryFixed, LM.suseso.todas), "SUSESO_CONDICIONES", "registro de correcciones"),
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
      ...bad(contains(reclamo, plazoSuseso), "DIES_A_QUO", "viñeta de la reclamación general"),
      ...bad(contains(paso4, "6 meses corridos desde el término de la licencia"), "DIES_A_QUO", "paso 4"),
      ...bad(contains(apelar.descripcion, plazoSuseso) && contains(apelar.pasos[4] ?? "", plazoSuseso), "DIES_A_QUO", "asistente"),
      ...bad(sixMonths.flat().every(x => !/notific/.test(x.replace("ni desde la notificación", ""))), "DIES_A_QUO", "plazo de 6 meses contado desde una notificación"),
      ...bad(contains(confundir, "recepción de su pronunciamiento") && contains(confundir, "notificación de la resolución que impugnas") && contains(confundir, "término de cada licencia"), "DIES_A_QUO", "«Errores comunes» no distingue las tres fechas"),
    ];
  },
  // LM-02 · CC-09/CC-10: excepciones del reclamo y efecto distinto de la gestión útil en el cobro
  EXCEPCIONES: ctx => {
    const plazos = sec(ctx, S.plazos);
    const cobro = line(plazos, "- **Excepciones del cobro:**");
    const reclamo = line(plazos, "- **Excepciones del reclamo ante la SUSESO:**");
    const apelar = res(ctx, "licencia-apelar");
    return [
      ...bad(contains(cobro, "interrumpe") && !contains(cobro, "nunca interrumpe") && contains(cobro, "caso fortuito o la fuerza mayor acreditados impiden aplicarla"), "EXCEPCIONES", "cobro: efecto de la gestión útil"),
      ...bad(contains(reclamo, "gestiones útiles que suspenden el plazo") && contains(reclamo, "caso fortuito o fuerza mayor") && contains(reclamo, "atraso de la COMPIN") && contains(reclamo, "pensión de invalidez") && contains(reclamo, "licencias anteriores a la pensión"), "EXCEPCIONES", "reclamo: excepciones del Compendio"),
      ...bad(contains(apelar.pasos[4] ?? "", "gestiones útiles") && contains(apelar.pasos[4] ?? "", "pensión de invalidez"), "EXCEPCIONES", "asistente licencia-apelar, paso 5"),
      ...bad(contains(line(sec(ctx, S.pasos), "4."), "excepciones"), "EXCEPCIONES", "el paso 4 no remite a las excepciones"),
      ...bad(contains(ctx.registryFixed, "gestiones útiles") && contains(ctx.registryFixed, "pensión de invalidez"), "EXCEPCIONES", "registro de correcciones"),
    ];
  },
  // P2 · CC-09: las excepciones no se pueden abreviar hasta perder sus condiciones
  EXCEPCIONES_PRECISAS: ctx => {
    const apelar = res(ctx, "licencia-apelar");
    const reclamo = line(sec(ctx, S.plazos), "- **Excepciones del reclamo ante la SUSESO:**");
    return [
      ...bad(contains(reclamo, "excede su plazo") && contains(reclamo, "rechazadas o reducidas"), "EXCEPCIONES_PRECISAS", "artículo"),
      ...bad(contains(apelar.pasos[4] ?? "", "excede su plazo") && contains(apelar.pasos[4] ?? "", "rechazadas o reducidas"), "EXCEPCIONES_PRECISAS", "asistente licencia-apelar, paso 5"),
      ...bad(contains(ctx.registryFixed, "excede su plazo") && contains(ctx.registryFixed, "rechazadas o reducidas"), "EXCEPCIONES_PRECISAS", "registro de correcciones"),
    ];
  },
  // Cobro (CC-10): ancla propia, distinta del reclamo
  COBRO_ANCLA: ctx => {
    const plazos = sec(ctx, S.plazos);
    const cobro = line(plazos, "- **Cobro del subsidio (prescripción):**");
    const reclamo = line(plazos, "- **Reclamación general ante la SUSESO:**");
    return [
      ...bad(contains(cobro, plazoCobro) && contains(cobro, "por separado para cada una") && contains(cobro, "desde su autorización, si esta fue posterior"), "COBRO_ANCLA", "viñeta del cobro"),
      ...bad(contains(reclamo, "(no desde su autorización ni desde la notificación)"), "COBRO_ANCLA", "el reclamo SUSESO no excluye la autorización"),
      ...bad(contains(ctx.registryFixed, "desde su autorización si esta fue posterior"), "COBRO_ANCLA", "registro: falta la autorización posterior"),
    ];
  },
  // CC-12: devolución de licencias
  DEVOLUCION: ctx => {
    const b = line(sec(ctx, S.errores), "- **Confundir una licencia devuelta");
    return bad(contains(b, "2.º día hábil siguiente") && contains(b, "arts. 13, 19 y 24") && !contains(b, "décimo"), "DEVOLUCION", "plazo de devolución");
  },
  // LM-05 · CC-04: AFC
  AFC: ctx => {
    const f = sec(ctx, S.formula);
    return bad(
      contains(f, "todo el período de incapacidad") && contains(f, "si se paga al menos un día de subsidio") && contains(f, "no hay descuento") && contains(f, "casa particular") && contains(f, "11 años") && contains(f, "unos $180 por cada día de reposo"),
      "AFC", "condiciones del descuento de cesantía"
    );
  },
  // P5 · CC-04: base supletoria y período conjunto
  AFC_BASE: ctx => {
    const f = sec(ctx, S.formula);
    return [
      ...bad(contains(f, "en su defecto, la pactada en el contrato de trabajo"), "AFC_BASE", "artículo: falta la base contractual supletoria"),
      ...bad(contains(f, "en conjunto") && contains(f, "90 UF reajustables") && contains(f, "135,2 UF"), "AFC_BASE", "artículo: faltan período conjunto o tope vigente"),
      ...bad(contains(ctx.registryFixed, "en su defecto, la pactada en el contrato de trabajo") && contains(ctx.registryFixed, "en conjunto") && contains(ctx.registryFixed, "90 UF reajustables") && contains(ctx.registryFixed, "135,2 UF"), "AFC_BASE", "registro de correcciones"),
    ];
  },
  // LM-04 · CC-02: mismo cuadro clínico
  CUADRO_CLINICO: ctx => {
    const cont = sec(ctx, S.continuadas);
    const w = res(ctx, "licencia-continuacion-posible-dia-1");
    const q = JSON.stringify(ctx.wizard.steps["continuacion-corta"]);
    return [
      ...bad(contains(cont, "mismo cuadro clínico") && contains(cont, "Un diagnóstico distinto puede corresponder al mismo cuadro clínico") && contains(cont, "cuadros clínicos distintos"), "CUADRO_CLINICO", "artículo"),
      ...bad(contains(frontmatter(ctx.article), "mismo cuadro clínico"), "CUADRO_CLINICO", "articleLead"),
      ...bad(contains(w.descripcion, "mismo cuadro clínico") && contains(w.pasos[0] ?? "", "mismo cuadro clínico") && contains(q, "mismo cuadro clínico") && !/mismo diagnóstico|idéntico diagnóstico|diagnóstico idéntico/.test(plain(w.descripcion)), "CUADRO_CLINICO", "asistente"),
      ...bad(contains(ctx.registryFixed, "mismo cuadro clínico"), "CUADRO_CLINICO", "registro"),
      ...bad(!/se tratan como licencias separadas|solo se unen/.test(ctx.article + ctx.registryFixed), "CUADRO_CLINICO", "regla categórica por diagnóstico"),
    ];
  },
  // P7 · la mutación de la ronda 6 vivía en articleLead.answer, no en covers
  ARTICLE_LEAD_CUADRO: ctx => {
    const answer = leadAnswer(ctx.article);
    const covers = leadCovers(ctx.article);
    return [
      ...bad(contains(answer, "mismo cuadro clínico"), "ARTICLE_LEAD_CUADRO", "articleLead.answer no usa el cuadro clínico"),
      ...bad(contains(answer, "sin solución de continuidad"), "ARTICLE_LEAD_CUADRO", "articleLead.answer no exige continuidad"),
      ...bad(contains(answer, "trabajadores dependientes") && contains(answer, "subsidios por incapacidad laboral"), "ARTICLE_LEAD_CUADRO", "articleLead.answer no delimita la base"),
      ...bad(!/mismo diagnóstico|idéntico diagnóstico|diagnóstico idéntico/.test(plain(answer)), "ARTICLE_LEAD_CUADRO", "articleLead.answer exige un diagnóstico idéntico"),
      ...bad(contains(covers, "mismo cuadro clínico"), "ARTICLE_LEAD_CUADRO", "covers perdió la expresión correcta"),
    ];
  },
  // LM-06 · CC-03: tres meses más próximos
  FORMULA: ctx => {
    const f = sec(ctx, S.formula);
    const d4 = res(ctx, "licencia-corta-privado-dia-4").descripcion;
    const d1 = res(ctx, "licencia-larga-privado-dia-1").descripcion;
    return [
      ...bad(contains(f, "tres meses calendario más próximos") && contains(f, "hasta 6 meses hacia atrás") && !contains(f, "calendario anteriores"), "FORMULA", "artículo"),
      ...bad([d4, d1].every(d => contains(d, "más próximos") && contains(d, "el seguro de cesantía no se resta de la base") && !contains(d, "calendario anteriores")), "FORMULA", "asistente"),
      ...bad(contains(ctx.registryFixed, "más próximos"), "FORMULA", "registro"),
    ];
  },
  // P6 · CC-03: los subsidios previos integran la base abreviada
  FORMULA_SUBSIDIOS: ctx => {
    const d4 = res(ctx, "licencia-corta-privado-dia-4").descripcion;
    const d1 = res(ctx, "licencia-larga-privado-dia-1").descripcion;
    const faq = faqAnswer(ctx.article, "¿La fórmula incluye los subsidios por incapacidad laboral que recibí antes?");
    return [
      ...bad([d4, d1].every(d => contains(d, "subsidio por incapacidad laboral o de ambos") && contains(d, "devengados") && contains(d, "subsidio de cesantía se exceptúa de la base")), "FORMULA_SUBSIDIOS", "asistente"),
      ...bad(contains(sec(ctx, S.formula), "subsidio de cesantía se exceptúa de la base"), "FORMULA_SUBSIDIOS", "artículo"),
      ...bad(contains(faq, "del subsidio por incapacidad laboral o de ambos") && contains(faq, "subsidio de cesantía se exceptúa"), "FORMULA_SUBSIDIOS", "FAQ"),
      ...bad(contains(ctx.registryFixed, "subsidio por incapacidad laboral o de ambos") && contains(ctx.registryFixed, "subsidio de cesantía se exceptúa de la base") && contains(ctx.registryFixed, "devengados"), "FORMULA_SUBSIDIOS", "registro"),
    ];
  },
  // C8-04 · la fórmula se delimita a dependientes; independientes tienen reglas propias
  FORMULA_AMBITO: ctx => {
    const faq = faqAnswer(ctx.article, "¿La fórmula incluye los subsidios por incapacidad laboral que recibí antes?");
    return [
      ...bad(contains(faq, "Para trabajadores dependientes") && contains(faq, "independiente"), "FORMULA_AMBITO", "FAQ de la fórmula"),
      ...bad(contains(ctx.registryFixed, "Para trabajadores dependientes") && contains(ctx.registryFixed, "independientes tienen reglas propias"), "FORMULA_AMBITO", "registro de correcciones"),
    ];
  },
  // P6 · CC-03: la fórmula abreviada conserva la exclusión del art. 10
  FORMULA_ART10: ctx => {
    const d4 = res(ctx, "licencia-corta-privado-dia-4").descripcion;
    const d1 = res(ctx, "licencia-larga-privado-dia-1").descripcion;
    return [
      ...bad([d4, d1].every(d => contains(d, "ocasionales") && contains(d, "períodos mayores a un mes")), "FORMULA_ART10", "asistente"),
      ...bad(contains(ctx.registryFixed, "ocasionales"), "FORMULA_ART10", "registro"),
    ];
  },
  // P7 · la fórmula abreviada no puede dividir por 90
  FORMULA_DIVISOR: ctx => {
    const f = sec(ctx, S.formula);
    const d4 = res(ctx, "licencia-corta-privado-dia-4").descripcion;
    const d1 = res(ctx, "licencia-larga-privado-dia-1").descripcion;
    const wizard = [d4, d1].join("\n");
    return [
      ...bad(/÷\s*30|dividido por 30/.test(plain(f)) && !/÷\s*(?:60|90)|dividido por (?:60|90)/.test(plain(f)), "FORMULA_DIVISOR", "artículo"),
      ...bad(/dividido por 30/.test(plain(wizard)) && !/dividido por (?:60|90)/.test(plain(wizard)), "FORMULA_DIVISOR", "asistente"),
      ...bad(contains(ctx.registryFixed, "dividido por 30") && !contains(ctx.registryFixed, "dividido por 90"), "FORMULA_DIVISOR", "registro"),
    ];
  },
  // P4 · CC-01/CC-02: la carencia en FAQ y explicación estática suma la duración autorizada
  CARENCIA_FAQ: ctx => {
    const corta = faqAnswer(ctx.article, "¿Si mi licencia es corta, siempre me pagan desde el día 1?");
    const largaFaq = faqAnswer(ctx.article, "¿Qué pasa si mi licencia de 11 días o más continúa una de 10 días o menos?");
    const empleador = faqAnswer(ctx.article, "¿Mi empleador me paga los días de licencia?");
    const larga = res(ctx, "licencia-larga-privado-dia-1");
    return [
      ...bad(contains(corta, "sin solución de continuidad") && contains(corta, "sus días se suman") && !contains(corta, "no se suman") && contains(corta, "reliquidar") && contains(corta, "si se pagó con carencia"), "CARENCIA_FAQ", "FAQ de licencia corta"),
      ...bad(contains(largaFaq, "reliquidar") && contains(largaFaq, "mismo cuadro clínico"), "CARENCIA_FAQ", "FAQ de continuación larga"),
      ...bad(contains(empleador, "que no sea continuación") && contains(empleador, "si la licencia corta es continuación"), "CARENCIA_FAQ", "FAQ del empleador"),
      ...bad(contains(larga.descripcion, "reliquidar") && contains(larga.descripcion, "continúa") && contains(larga.descripcion, "si se pagó con carencia"), "CARENCIA_FAQ", "asistente licencia-larga"),
      ...bad(contains(ctx.wizardPage, "reliquidar") && contains(ctx.wizardPage, "suman"), "CARENCIA_FAQ", "explicación estática del asistente"),
    ];
  },
  // P3 · ámbito de origen común explícito en el artículo, el lead y la página del asistente
  SCOPE: ctx => {
    const body = ctx.article.split(/\n---\n/).slice(1).join("\n---\n");
    return [
      ...bad(contains(body, LM.scope.instruccion), "SCOPE", "artículo: falta la instrucción de alcance"),
      ...bad(contains(frontmatter(ctx.article), "origen común") && contains(frontmatter(ctx.article), "maternidad") && contains(frontmatter(ctx.article), "accidentes del trabajo") && contains(frontmatter(ctx.article), "sector público"), "SCOPE", "articleLead: falta el límite de alcance"),
      ...bad(contains(ctx.wizardPage, "origen común") && contains(ctx.wizardPage, "maternidad"), "SCOPE", "página del asistente: falta el alcance"),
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
  // Matriz canónica: cada claim proyecta regla, ámbito, condiciones, excepciones y plazos
  MATRIZ: ctx => {
    const cellsById = matrixCells(ctx.matrix);
    const issues: string[] = [];
    for (const claim of LICENCIA_MEDICA_CLAIMS) {
      const cells = cellsById.get(claim.id);
      if (!cells) {
        issues.push(`MATRIZ: falta la fila ${claim.id}`);
        continue;
      }
      const row = cells.join(" | ");
      const sourceCell = cells[6] ?? "";
      if (!contains(row, claim.regla)) issues.push(`MATRIZ: ${claim.id} no contiene la regla canónica`);
      if (!contains(row, claim.ambito)) issues.push(`MATRIZ: ${claim.id} no contiene el ámbito`);
      if (!contains(sourceCell, claim.fuente)) issues.push(`MATRIZ: ${claim.id} no contiene la fuente primaria canónica en su columna`);
      for (const c of claim.condiciones) if (!contains(row, c)) issues.push(`MATRIZ: ${claim.id} no contiene la condición «${c}»`);
      for (const e of claim.excepciones) if (!contains(row, e)) issues.push(`MATRIZ: ${claim.id} no contiene la excepción «${e}»`);
      for (const p of claim.plazos) {
        if (!contains(row, `${p.cantidad} ${p.unidad}`)) issues.push(`MATRIZ: ${claim.id} no contiene el plazo ${p.cantidad} ${p.unidad}`);
        if (!contains(row, p.inicio)) issues.push(`MATRIZ: ${claim.id} no contiene el evento «${p.inicio}»`);
      }
    }
    return issues;
  },
};

const violations = (ctx: Ctx): string[] => Object.values(RULES).flatMap(r => r(ctx));

// ── Mutaciones: cada una debe ser detectada por la regla indicada ────────────
function mutLine(article: string, startsWith: string, from: string | RegExp, to: string): string {
  let hit = 0;
  const out = article.split("\n").map(l => {
    if (l.trimStart().startsWith(startsWith)) {
      hit++;
      const n = l.replace(from, to);
      if (n === l) throw new Error(`la mutación no cambió «${startsWith}»`);
      return n;
    }
    return l;
  });
  if (hit !== 1) throw new Error(`línea no única «${startsWith}» (${hit})`);
  return out.join("\n");
}
function mutResult(ctx: Ctx, key: string, f: (r: Result) => void) {
  f(res(ctx, key));
}
const clone = (c: Ctx): Ctx => ({ ...c, wizard: structuredClone(c.wizard) });
const must = <T,>(v: T | undefined): T => {
  if (v === undefined) throw new Error("mutación sin objetivo");
  return v;
};

const MUTATIONS: { name: string; expect: string; apply: (c: Ctx) => void }[] = [
  // Las seis de la auditoría de Codex (informe 11, LM-07)
  { name: "1 la Isapre salta la reposición (asistente)", expect: "ISAPRE_SEQ", apply: c => { mutResult(c, "licencia-apelar", r => { r.pasos[2] = must(r.pasos[2]).replace(/si la COMPIN mantiene[^.]*\./, "reclama directamente ante la SUSESO."); }); } },
  { name: "2 el plazo SUSESO cuenta desde la notificación (paso 4)", expect: "DIES_A_QUO", apply: c => { c.article = mutLine(c.article, "4. **Cuando la COMPIN", "6 meses corridos desde el término de la licencia", "6 meses desde que se notificó la reposición"); } },
  { name: "3 se invierte el efecto de la gestión útil (cobro)", expect: "EXCEPCIONES", apply: c => { c.article = mutLine(c.article, "- **Excepciones del cobro:**", "**interrumpe**", "**nunca interrumpe**"); } },
  { name: "4 se altera el plazo de devolución (Q3)", expect: "DEVOLUCION", apply: c => { c.article = c.article.replace("2.º día hábil siguiente", "décimo día hábil siguiente"); } },
  { name: "5 se invierte la condición del descuento de cesantía (Q4)", expect: "AFC", apply: c => { c.article = c.article.replace("si se paga al menos un día de subsidio", "incluso cuando no se pague ningún día de subsidio"); } },
  { name: "6 el registro contradice la vía (permite saltar la reposición)", expect: "ISAPRE_SEQ", apply: c => { c.registryFixed = c.registryFixed.replace("si la COMPIN mantiene el rechazo o la reducción, reposición ante la misma COMPIN", "si la COMPIN mantiene el rechazo o la reducción, salto de la reposición ante la COMPIN"); } },
  // Adicionales por sección y por resultado del asistente (ronda anterior)
  { name: "7 el asistente pierde la excepción de pensión de invalidez", expect: "EXCEPCIONES", apply: c => { mutResult(c, "licencia-apelar", r => { r.pasos[4] = must(r.pasos[4]).replace(/ni respecto de licencias anteriores[^.]*\./, "."); }); } },
  { name: "8 la fórmula vuelve a «anteriores» en el artículo", expect: "FORMULA", apply: c => { c.article = c.article.replace("tres meses calendario más próximos al mes de inicio de la licencia ÷ 30", "tres meses calendario anteriores al mes de inicio de la licencia ÷ 30"); } },
  { name: "9 el asistente vuelve a «mismo diagnóstico» en la continuación", expect: "CUADRO_CLINICO", apply: c => { mutResult(c, "licencia-continuacion-posible-dia-1", r => { r.descripcion = r.descripcion.replace("mismo cuadro clínico", "mismo diagnóstico"); }); } },
  { name: "10 el paso 4 pierde el agotamiento de la COMPIN", expect: "SUSESO_GATE", apply: c => { c.article = mutLine(c.article, "4. **Cuando la COMPIN", " Sin ese pronunciamiento de la COMPIN, la SUSESO no la admite.", ""); } },
  { name: "11 «Errores comunes» vuelve a contar desde la notificación", expect: "DIES_A_QUO", apply: c => { c.article = mutLine(c.article, "- **Confundir desde cuándo", /para la reclamación general ante la SUSESO, desde el término de cada licencia \(regla general\)/, "para la reclamación general ante la SUSESO, desde la notificación"); } },
  { name: "12 el cobro se ancla en la notificación", expect: "COBRO_ANCLA", apply: c => { c.article = mutLine(c.article, "- **Cobro del subsidio (prescripción):**", "desde el término de la respectiva licencia", "desde la notificación de la respectiva licencia"); } },
  { name: "13 el hub vuelve a prometer la «regla exacta»", expect: "SUPERFICIES", apply: c => { c.hub = c.hub.replace("revisa qué regla aplica a tu caso", "obtén la regla exacta para tu caso"); } },
  // Las cinco adicionales de la ronda 6 (P7)
  { name: "14 Isapre cuenta desde la emisión (artículo)", expect: "ISAPRE_DIES_A_QUO", apply: c => { c.article = c.article.replace("recepción del pronunciamiento de la Isapre", "emisión del pronunciamiento de la Isapre"); } },
  { name: "15 la AFC se liquida por separado en continuadas (artículo)", expect: "AFC_BASE", apply: c => { c.article = c.article.replace("el período se considera en conjunto", "el período se liquida por separado"); } },
  { name: "16 el asistente divide por 90 después de promediar", expect: "FORMULA_DIVISOR", apply: c => { mutResult(c, "licencia-corta-privado-dia-4", r => { r.descripcion = r.descripcion.replace("dividido por 30", "dividido por 90"); }); } },
  { name: "17 la FAQ niega la continuidad", expect: "CARENCIA_FAQ", apply: c => { c.article = c.article.replace("sin solución de continuidad, sus días se suman", "sin solución de continuidad, sus días no se suman"); } },
  { name: "18 articleLead.answer exige idéntico diagnóstico", expect: "ARTICLE_LEAD_CUADRO", apply: c => { c.article = c.article.replace("sin solución de continuidad y por el mismo cuadro clínico", "sin solución de continuidad y por idéntico diagnóstico"); } },
  // Cobertura adicional del registro y de la continuación (P1/P7)
  { name: "19 el registro cuenta Isapre desde la resolución", expect: "ISAPRE_DIES_A_QUO", apply: c => { c.registryFixed = c.registryFixed.replace("recepción del pronunciamiento de la Isapre", "resolución de la Isapre"); } },
  { name: "20 la continuación Isapre salta la reposición", expect: "ISAPRE_CONTINUACION", apply: c => { mutResult(c, "licencia-continuacion-posible-dia-1", r => { r.pasos[2] = must(r.pasos[2]).replace(/si la COMPIN mantiene[^.]*\./, "reclama directamente ante la SUSESO."); }); } },
  { name: "21 la resolución de la reposición pasa a días corridos", expect: "ISAPRE_RESOLUCION", apply: c => { c.article = c.article.replace("30 días hábiles desde la presentación de la reposición", "30 días corridos desde la presentación de la reposición"); } },
  // Cobertura de la verificación de cierre (C7-01, C7-03, C7-04, C7-02)
  { name: "22 el tope AFC vuelve a 90 UF sin reajuste", expect: "AFC_BASE", apply: c => { c.article = c.article.replace("90 UF reajustables anualmente y, desde febrero de 2026, el tope es 135,2 UF", "90 UF"); } },
  { name: "23 el registro omite la autorización posterior del cobro", expect: "COBRO_ANCLA", apply: c => { c.registryFixed = c.registryFixed.replace("desde su término o desde su autorización si esta fue posterior", "desde su término"); } },
  { name: "24 se elimina la exclusión del subsidio de cesantía", expect: "FORMULA_SUBSIDIOS", apply: c => { c.article = c.article.replace(" El subsidio de cesantía se exceptúa de la base de cálculo (art. 8).", ""); } },
  { name: "25 la matriz vuelve a limitar la Isapre a dependientes", expect: "MATRIZ", apply: c => { c.matrix = c.matrix.replace("Trabajadores dependientes e independientes afiliados a Isapre.", "Trabajadores dependientes afiliados a Isapre."); } },
  // Cobertura de la segunda verificación de cierre (C8-01–C8-07)
  { name: "26 la continuación vuelve a exigir agotar la COMPIN para un cálculo", expect: "SUSESO_CALCULO", apply: c => { mutResult(c, "licencia-continuacion-posible-dia-1", r => { r.pasos[2] = "Si hay discrepancia en el cálculo y te paga la COMPIN o una Caja de Compensación, reclama ante la SUSESO solo cuando se hayan agotado las instancias de reclamo ante la COMPIN y resuelto todas las reposiciones presentadas."; }); } },
  { name: "27 la FAQ del empleador vuelve a negar la continuidad", expect: "CARENCIA_FAQ", apply: c => { c.article = c.article.replace("En una licencia de 10 días o menos que no sea continuación de otra por el mismo cuadro clínico", "En una licencia de 10 días o menos"); } },
  { name: "28 el lead omite la delimitación a dependientes", expect: "ARTICLE_LEAD_CUADRO", apply: c => { c.article = c.article.replace("Para trabajadores dependientes, el monto se calcula", "El monto se calcula"); } },
  { name: "29 la FAQ omite la delimitación a dependientes", expect: "FORMULA_AMBITO", apply: c => { c.article = c.article.replace("Para trabajadores dependientes, sí. La base es", "Sí. La base es"); } },
  { name: "30 la reposición se cuenta desde la dictación de la resolución", expect: "ISAPRE_DIES_A_QUO", apply: c => { c.article = mutLine(c.article, "- **Isapre:**", "notificación de la resolución de la COMPIN", "dictación de la resolución de la COMPIN"); } },
  { name: "31 el lead elimina la exclusión de accidentes del trabajo", expect: "SCOPE", apply: c => { c.article = c.article.replace("maternidad, accidentes del trabajo y sector público", "maternidad y sector público"); } },
  { name: "32 la FAQ incluye el subsidio de cesantía en la base", expect: "FORMULA_SUBSIDIOS", apply: c => { c.article = c.article.replace("La base es el promedio de la remuneración mensual neta, del subsidio por incapacidad laboral o de ambos", "La base es el promedio de la remuneración mensual neta, del subsidio o de ambos"); } },
  { name: "33 la fuente de la matriz se desplaza a otra columna", expect: "MATRIZ", apply: c => { c.matrix = c.matrix.replace("| D.S. 3/1984 arts. 39 y 40; Compendio L.II T.IV §§2-3; Ley 19.880 arts. 25 y 59; ChileAtiende 682. |", "| — |").replace("Procede contra el rechazo, la modificación o la reducción de la licencia.", "Procede contra el rechazo, la modificación o la reducción de la licencia. D.S. 3/1984 arts. 39 y 40; Compendio L.II T.IV §§2-3; Ley 19.880 arts. 25 y 59; ChileAtiende 682."); } },
  { name: "34 el asistente divide por 60 después de promediar", expect: "FORMULA_DIVISOR", apply: c => { mutResult(c, "licencia-corta-privado-dia-4", r => { r.descripcion = r.descripcion.replace("dividido por 30", "dividido por 60"); }); } },
];

const EVIDENCE = "docs/editorial/audits/licencia-medica-20261209/evidence";
const EXPECTED_SOURCE_FILES: Record<string, string[]> = {
  "CC-01": [`${EVIDENCE}/remediation7/sources/dfl44-art14.txt`],
  "CC-02": [
    `${EVIDENCE}/remediation6/sources/L3T1-5.txt`,
    `${EVIDENCE}/remediation6/sources/Dictamen-34891-2016.txt`,
  ],
  "CC-03": [
    `${EVIDENCE}/remediation6/sources/L3T1-3-excerpt-3.2.txt`,
    `${EVIDENCE}/remediation7/sources/dfl44-art10.txt`,
    `${EVIDENCE}/remediation7/sources/dfl44-art8.txt`,
  ],
  "CC-04": [
    `${EVIDENCE}/remediation7/sources/ley19728-arts5-10.txt`,
    `${EVIDENCE}/remediation6/sources/L3T1-7.2.txt`,
    `${EVIDENCE}/remediation7/sources/sp-topes-2026.txt`,
  ],
  "CC-05": [`${EVIDENCE}/remediation6/sources/L2T4-2.txt`],
  "CC-06": [
    `${EVIDENCE}/remediation6/sources/DS3-art40.txt`,
    `${EVIDENCE}/remediation6/sources/L2T4-2.txt`,
  ],
  "CC-07": [
    `${EVIDENCE}/remediation6/sources/L2T4-2.txt`,
    `${EVIDENCE}/remediation6/sources/l19880.txt`,
  ],
  "CC-08": [`${EVIDENCE}/remediation6/sources/L2T4-4.txt`],
  "CC-09": [`${EVIDENCE}/remediation6/sources/L2T4-4.txt`],
  "CC-10": [
    `${EVIDENCE}/remediation6/sources/L2T4-4.txt`,
    `${EVIDENCE}/remediation6/sources/L3T1-9.txt`,
    `${EVIDENCE}/remediation7/sources/compendio-l3t1-8-circular.txt`,
  ],
  "CC-11": [
    `${EVIDENCE}/remediation6/sources/DS3-art40.txt`,
    `${EVIDENCE}/remediation6/sources/L2T4-4.txt`,
  ],
  "CC-12": [`${EVIDENCE}/remediation7/sources/ds3-art19.txt`],
  "CC-13": [],
};

describe("licencia médica: guarda por sección del artículo y resultado del asistente", () => {
  it("el contenido vigente cumple todas las reglas de la matriz canónica", () => {
    expect(violations(loadCtx())).toEqual([]);
  });

  it("el articleLead conserva la regla de pago y la base neta, y el artículo no usa «imponible» como base", () => {
    const lead = frontmatter(loadCtx().article);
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
    expect(c.registry).toContain("fuente canónica de afirmaciones");
  });

  it("cada afirmación canónica cita una fuente primaria que existe y contiene la cita", () => {
    for (const claim of LICENCIA_MEDICA_CLAIMS) {
      for (const ref of claim.sourceRefs) {
        expect(existsSync(ref.file), `${claim.id}: falta ${ref.file}`).toBe(true);
        expect(plain(read(ref.file)), `${claim.id}: la cita no está en ${ref.file}`).toContain(plain(ref.quote));
      }
    }
  });

  it("la matriz canónica contiene todas las reglas, ámbitos, condiciones, excepciones y plazos", () => {
    const found = violations(loadCtx()).filter(v => v.startsWith("MATRIZ:"));
    expect(found).toEqual([]);
  });

  it("cada claim cita exactamente los archivos primarios esperados", () => {
    for (const [id, files] of Object.entries(EXPECTED_SOURCE_FILES)) {
      const claim = LICENCIA_MEDICA_CLAIMS.find(candidate => candidate.id === id);
      expect(claim, `falta ${id}`).toBeDefined();
      const actual = [...new Set(claim?.sourceRefs.map(ref => ref.file))].sort();
      expect(actual, id).toEqual([...files].sort());
    }
  });
});
