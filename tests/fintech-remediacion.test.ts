import { existsSync, readFileSync } from "node:fs";
import { expect, it } from "vitest";
const read = (path: string) => readFileSync("src/data/" + path + ".md", "utf8");
const post = read("blog/bancos-y-fintech-chile");
it("distingue autorización, exención y despliegue", () => {
  expect(post).toContain("contrástala por separado");
  expect(post).not.toContain(
    "su autorización específica y si aplica alguna excepción"
  );
  expect(post).toContain("primera publicación de la NCG 514");
  expect(post).toContain("primera dictación (p. 41)");
  expect(post).toContain("previsión, no una fecha cierta");
});
it("separa tarifas y no anuncia contradicciones que el banco ya corrigió", () => {
  expect(post).toContain("indican $4.900 para la reposición con despacho");
  expect(post).toContain("Cada giro cuesta $300 y cada consulta de saldo cuesta $100");
  expect(post).not.toMatch(/3\.900|dos valores distintos|todavía incluye/);
  expect(read("glossary/cuenta-rut")).not.toContain("3.900");
  expect(
    readFileSync("src/data/correcciones.json", "utf8")
  ).not.toMatch(/tarifas contradictorias|discrepancia de precios/);
  expect(post).toContain("gratuitas desde el 15 de abril de 2026");
  expect(post).toContain("si entregas la tarjeta anterior");
  expect(post).toContain(
    "las fechas de la Ley 21.521 y la comparación histórica"
  );
});
it("limita los requisitos de apertura en las fichas relacionadas", () => {
  const m = read("blog/finanzas-para-migrantes-chile");
  expect(m).toContain("tener la app activa");
  expect(m).toContain("si el progenitor no es cliente");
  expect(m).not.toMatch(/start\.bancoestado|Basta con cédula/);
  expect(read("glossary/cuenta-rut")).not.toMatch(
    /14 millones|cualquier persona con RUT/
  );
});
it("separa publicación y vigencia general", () => {
  const law = read("laws/ley-21521-fintech");
  expect(law).toContain("effective: 2023-02-03");
  expect(law).toContain("4 de enero de 2023");
  expect(law).toContain("inscripción por sí sola no habilita");
  expect(law).not.toContain("50°+");
});

// Hechos verificados contra fuente primaria (auditoría 05 de #902). Cambiar
// una cifra, plazo o condición exige actualizar la fuente y esta tabla.
it.each([
  // tarifas
  ["blog/bancos-y-fintech-chile", "cuesta $1.000 en sucursales"],
  ["blog/bancos-y-fintech-chile", "Por deterioro, el cambio es gratis"],
  ["blog/bancos-y-fintech-chile", "En los cajeros de BancoEstado ambas operaciones son gratuitas."],
  ["blog/bancos-y-fintech-chile", "1,9% del monto, con un mínimo de US$0,5"],
  ["blog/bancos-y-fintech-chile", "UF 0,05 más IVA"],
  ["blog/fondo-emergencia-chile", "en cajeros de otros bancos cuestan $300"],
  // requisitos
  ["blog/bancos-y-fintech-chile", "**Edad mínima:** 12 años."],
  ["blog/bancos-y-fintech-chile", "**Renta y antecedentes:** BancoEstado no exige"],
  ["blog/bancos-y-fintech-chile", "caracteres especiales no reconocidos por el Registro Civil"],
  ["blog/bancos-y-fintech-chile", "más de 100 años"],
  ["blog/finanzas-para-migrantes-chile", "caracteres especiales no reconocidos por el Registro Civil"],
  ["blog/finanzas-para-migrantes-chile", "más de 100 años"],
  ["blog/finanzas-para-migrantes-chile", "debe estar legalizado o apostillado"],
  // plazos y normas
  ["blog/bancos-y-fintech-chile", "«entra en vigor a contar del 3 de febrero de 2024»"],
  ["blog/bancos-y-fintech-chile", "«anticipación mínima de 30 días corridos»"],
  ["blog/bancos-y-fintech-chile", "equivalente a 30 UF"],
  ["blog/bancos-y-fintech-chile", "«entrada en vigencia prevista para julio de 2027»"],
  ["blog/bancos-y-fintech-chile", "Julio de 2027 sería solo el inicio."],
  ["blog/bancos-y-fintech-chile", "entre 5 y 18 meses"],
  ["blog/bancos-y-fintech-chile", "entre 20 y 30 meses"],
  ["blog/bancos-y-fintech-chile", "La ausencia en el registro no acredita una exención."],
  ["blog/bancos-y-fintech-chile", "(n.º 3, 5 y 7)"],
  // tipos de cuenta en guías relacionadas
  ["blog/fondo-emergencia-chile", "la institución se obliga a pagar en un día prefijado"],
  ["blog/fondo-emergencia-chile", "con al menos 30 días corridos de anticipación"],
  ["blog/fondo-emergencia-chile", "hasta seis giros en doce meses sin perder los intereses"],
  ["blog/fondo-emergencia-chile", "hasta 30 UF cada vez, en días distintos"],
  ["glossary/cuenta-rut", "salvo que la persona lo contrate voluntariamente"],
  // fichas relacionadas
  ["glossary/cuenta-rut", "Algunas operaciones tienen tarifa."],
  ["laws/ley-21521-fintech", "está sujeto al consentimiento del cliente"],
  ["laws/ley-21521-fintech", "Este sistema todavía no opera"],
  ["laws/ley-21521-fintech", "Promueve la competencia e inclusión financiera a través de la innovación"],
])("%s conserva: %s", (path, fact) => {
  expect(read(path)).toContain(fact);
});

it("no reintroduce afirmaciones sin respaldo", () => {
  const glossary = read("glossary/cuenta-rut");
  expect(glossary).not.toMatch(/No tiene línea de crédito|sobregiro pactado/);
  expect(read("blog/fondo-emergencia-chile")).not.toMatch(
    /Similar en liquidez a la cuenta vista|retiros gratuitos|tasa menor a la pactada|recuperes menos/
  );
  expect(glossary).not.toMatch(/Maestro|Límite de depósitos|sin costo\./);
  expect(read("blog/fondo-emergencia-chile")).not.toContain("sin costo adicional");
  expect(read("laws/ley-21521-fintech")).not.toContain("portabilidad de información");
});

// NORMA_YMYL §2.5: una cifra de consenso se publica solo como orientación.
it.each([
  ["blog/fondo-emergencia-chile.md", "Una referencia habitual, no una norma, es juntar"],
  ["blog/como-elegir-inversion-segun-plazo-riesgo-objetivos.mdx", "Como referencia orientativa, no una norma"],
  ["blog/como-hacer-presupuesto-mensual-chile.md", "como referencia orientativa, 3–6 meses"],
  ["blog/primer-empleo-chile-guia-completa.md", "Una meta orientativa, no una norma"],
])("%s presenta la meta de meses como orientación", (file, label) => {
  expect(readFileSync("src/data/" + file, "utf8")).toContain(label);
});

// Retiradas en la auditoría 05 de #902 por inexactas o sin fuente.
it("no repone frases retiradas en las guías relacionadas", () => {
  const pages = [
    "fondo-emergencia-chile.md",
    "como-elegir-inversion-segun-plazo-riesgo-objetivos.mdx",
    "deposito-a-plazo-uf-vs-pesos.md",
    "primer-empleo-chile-guia-completa.md",
  ].map((p) => readFileSync("src/data/blog/" + p, "utf8"));
  for (const page of pages) {
    expect(page).not.toMatch(
      /recién al vencimiento|hasta una fecha de\s+vencimiento|pierde poder de compra real\.|fondos mutuos de deuda\)|Depende del contrato y la institución|subestima entre|artículo 59/
    );
  }
});

// El saneador de artículos elimina formularios: se insertan como isla.
it("inserta el cuestionario de inversión después de sanear", () => {
  expect(
    readFileSync(
      "src/data/blog/como-elegir-inversion-segun-plazo-riesgo-objetivos.mdx",
      "utf8"
    )
  ).toContain('<div data-island="inversion-checklist"></div>');
  for (const file of ["layouts/PostDetails.astro", "components/GlossaryContentWrapper.astro"]) {
    expect(readFileSync("src/" + file, "utf8")).toContain("inversion-checklist");
  }
});

it("mantiene el registro de las correcciones publicadas", () => {
  const { corrections } = JSON.parse(
    readFileSync("src/data/correcciones.json", "utf8")
  ) as { corrections: { id: string }[] };
  const ids = corrections.map((c) => c.id);
  expect(ids).toEqual(
    expect.arrayContaining([
      "bancos-fintech-registro-y-autorizacion",
      "ley-fintech-vigencia-y-registro",
      "cuentarut-requisitos-glosario",
      "cuentarut-menores-migrantes",
      "fondo-emergencia-giros-cuentarut",
      "fondo-emergencia-cuenta-de-ahorro",
      "deposito-a-plazo-retiro-anticipado",
      "asesores-inversion-registro",
      "deposito-a-plazo-ejemplo-inflacion",
      "fondo-emergencia-tributacion-intereses",
    ])
  );
  // Solo se registran errores que llegaron a publicarse.
  expect(ids).not.toContain("bancos-fintech-excepciones-reposicion");
});

const file = (path: string) => readFileSync(path, "utf8");
const auditedCorrections = [
  "deposito-a-plazo-ejemplo-inflacion",
  "fondo-emergencia-tributacion-intereses",
  "asesores-inversion-registro",
  "fondo-emergencia-giros-cuentarut",
  "fondo-emergencia-cuenta-de-ahorro",
  "deposito-a-plazo-retiro-anticipado",
  "cuentarut-menores-migrantes",
  "cuentarut-requisitos-glosario",
  "ley-fintech-vigencia-y-registro",
  "bancos-fintech-registro-y-autorizacion",
];
const corrections = () =>
  (
    JSON.parse(file("src/data/correcciones.json")) as {
      corrections: {
        id: string;
        date: string;
        pages: { href: string }[];
      }[];
    }
  ).corrections.filter(c => auditedCorrections.includes(c.id));

// Texto congelado para verificación. Si este test falla, contrasta el cambio con
// la fuente primaria y solo entonces actualiza con `vitest -u`.
it("no cambia el texto congelado sin volver a verificarlo", async () => {
  const blog = "src/data/blog/";
  // Vitest crea la foto si falta fuera de CI: sin este control pasaría en falso.
  expect(existsSync("tests/__snapshots__/fintech-texto-congelado.snap")).toBe(
    true
  );
  const frozen = [
    file(blog + "bancos-y-fintech-chile.md"),
    file(blog + "finanzas-para-migrantes-chile.md"),
    file(blog + "fondo-emergencia-chile.md"),
    file(blog + "como-elegir-inversion-segun-plazo-riesgo-objetivos.mdx"),
    file(blog + "deposito-a-plazo-uf-vs-pesos.md"),
    file(blog + "como-hacer-presupuesto-mensual-chile.md"),
    file(blog + "primer-empleo-chile-guia-completa.md"),
    file("src/components/InversionReadinessChecklist.astro"),
    file("src/data/glossary/cuenta-rut.md"),
    file("src/data/laws/ley-21521-fintech.md"),
    file("src/pages/guias/bancos-fintech/index.astro"),
    JSON.stringify(corrections(), null, 2),
  ].join("\n=====\n");
  await expect(frozen).toMatchFileSnapshot(
    "./__snapshots__/fintech-texto-congelado.snap"
  );
});

it("fecha cada página corregida al menos en el día de su corrección", () => {
  for (const { date, pages } of corrections()) {
    for (const { href } of pages) {
      const slug = /^\/posts\/([^/]+)\/$/.exec(href)?.[1];
      if (!slug) continue;
      const extension = slug.startsWith("como-elegir") ? ".mdx" : ".md";
      const updated = /^updatedDate: (\d{4}-\d{2}-\d{2})/m.exec(
        file("src/data/blog/" + slug + extension)
      )?.[1];
      expect(updated && updated >= date, `${slug}: ${updated} < ${date}`).toBe(
        true
      );
    }
  }
});

it("fecha la verificación de las leyes sin depender de la zona horaria", () => {
  const page = readFileSync("src/pages/leyes/[slug].astro", "utf8");
  expect(page).toMatch(/lastVerified\.toLocaleDateString[^;]*timeZone: "UTC"/s);
});
