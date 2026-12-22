import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { ARTICLE_ENTRY_GUIDES } from "@/config/articleEntryGuides";
import type { WizardResult } from "@/domain/wizard/WizardConfig";
import { expect, it } from "vitest";

const read = (path: string) => readFileSync("src/" + path, "utf8");
const article = read("data/blog/deposito-a-plazo-uf-vs-pesos.md");
const tool = read("pages/calculadoras/deposito-a-plazo.astro");
const calc = "/calculadoras/deposito-a-plazo/";
const post = "/posts/deposito-a-plazo-uf-vs-pesos/";
const general =
  "/posts/ahorro-e-inversion-en-chile-instrumentos-costos-impuestos-2026/";
const overview = {
  label: "Ver guía general de ahorro e inversión →",
  href: general,
};
const back = [{ label: "Volver a la guía general", href: general }];
const simulate = { label: "Calcular depósito a plazo →", href: calc };
const education =
  "Orientación educativa: esta salida organiza el punto de partida, no reemplaza una evaluación individual.";

// Referencias editoriales de #889. Revisar explícitamente cada cambio de texto o ruta.
const reviewed = [
  {
    resultKey: "inflation-read",
    titulo: "Empieza por la guía general para comparar instrumentos",
    descripcion:
      "Cuando el foco es proteger valor frente a inflación, todavía importan mucho el plazo y la liquidez. La guía general es mejor punto de partida que una respuesta única demasiado estrecha.",
    primaryCta: overview,
    secondaryLinks: [
      { label: "Después revisar DAP en UF vs pesos", href: post },
    ],
    nota: education,
  },
  {
    resultKey: "inflation-calc",
    titulo: "Parte simulando un DAP y luego amplía la comparación",
    descripcion:
      "Si quieres aterrizar números rápido frente a inflación, una simulación de depósito a plazo sirve como primera referencia antes de ampliar la comparación a otros instrumentos.",
    primaryCta: simulate,
    secondaryLinks: back,
    nota: "Orientación educativa: esta salida usa el DAP como referencia inicial, no como respuesta universal.",
  },
  {
    resultKey: "short-term-liquidity-read",
    titulo: "Parte por comparar DAP en UF versus pesos",
    descripcion:
      "Con horizonte corto y prioridad de liquidez, la entrada más clara es entender cuándo un depósito a plazo en UF o en pesos encaja mejor antes de mirar alternativas más volátiles.",
    primaryCta: { label: "Leer DAP en UF vs pesos →", href: post },
    secondaryLinks: [
      { label: "Ver la guía general del cluster", href: general },
    ],
    nota: "Orientación educativa: esta ruta prioriza estabilidad y liquidez, no una recomendación prescriptiva.",
  },
  {
    resultKey: "short-term-liquidity-calc",
    titulo: "Aterriza primero el depósito a plazo",
    descripcion:
      "Con horizonte corto y prioridad de liquidez, la mejor entrada para calcular es un depósito a plazo: te permite aterrizar monto, plazo y rendimiento estimado sin agregar más complejidad que la necesaria.",
    primaryCta: { label: "Usar calculadora de depósito a plazo →", href: calc },
    secondaryLinks: [{ label: "Leer DAP en UF vs pesos", href: post }],
    nota: "Orientación educativa: una simulación no reemplaza revisar tasa, vencimiento y condiciones reales del producto.",
  },
  {
    resultKey: "extended-liquidity-read",
    titulo: "Empieza por la guía general y luego baja a instrumentos concretos",
    descripcion:
      "Si sigues priorizando liquidez para una meta de más de 12 meses, conviene partir por la comparación general antes de cerrar la decisión en un único instrumento.",
    primaryCta: overview,
    secondaryLinks: [{ label: "Luego revisar DAP en UF vs pesos", href: post }],
    nota: education,
  },
  {
    resultKey: "extended-liquidity-calc",
    titulo: "Usa un DAP como referencia y después abre la comparación",
    descripcion:
      "Si quieres partir calculando pero todavía priorizas liquidez en una meta de más de 12 meses, un DAP puede servir como referencia base antes de ampliar la comparación.",
    primaryCta: simulate,
    secondaryLinks: back,
    nota: "Orientación educativa: esta salida usa un DAP como referencia inicial, no como recomendación cerrada.",
  },
] satisfies WizardResult[];

it("DWIZ: conserva cada salida DAP y su ruta de lectura o cálculo", () => {
  const routes: Record<string, string> = {
    "intent-inflation": "inflation",
    "intent-liquidity-short": "short-term-liquidity",
    "intent-liquidity-extended": "extended-liquidity",
  };
  const actual = Object.values(ARTICLE_ENTRY_GUIDES).flatMap(({ id, config }) =>
    Object.entries(config.steps).flatMap(([stepKey, step]) =>
      step.opciones.flatMap(({ resultado, label }) => {
        const route = id === "ahorro-inversion-entry-guide" && routes[stepKey];
        const links = [
          resultado?.primaryCta,
          ...(resultado?.secondaryLinks ?? []),
          ...(resultado?.links ?? []),
        ];
        if (
          !route &&
          !reviewed.some(r => r.resultKey === resultado?.resultKey) &&
          !links.some(l => l?.href === calc || l?.href === post)
        )
          return [];
        return [{ route, label, resultado }];
      })
    )
  );
  expect(actual).toHaveLength(reviewed.length);
  for (const resultado of reviewed) {
    const key = resultado.resultKey;
    expect(
      actual.filter(x => x.resultado?.resultKey === key),
      key
    ).toStrictEqual([
      {
        route: key.replace(/-(calc|read)$/, ""),
        label: key.endsWith("-calc")
          ? "Simular / calcular"
          : "Entender opciones",
        resultado,
      },
    ]);
  }
});

it("HUB: conserva las tarjetas, el resumen y el ItemList del DAP", () => {
  const hub = read("pages/guias/ahorro-e-inversion/index.astro");
  const blocks = hub
    .split(/\n\s*\},/)
    .filter(b => b.includes(post) || b.includes(calc))
    .map(b => b.trim().replace(/^\{\s*/, ""));
  const title = "Depósito a plazo: UF vs pesos — qué conviene y cuándo";
  expect(blocks.sort()).toStrictEqual(
    [
      `"@type": "ListItem",
      position: 3,
      name: "${title}",
      url: \`\${SITE_BASE}${post}\`,`,
      `titulo: "${title}",
    resumen:
      "Comparativa para elegir entre tasa nominal y protección por reajuste según inflación esperada.",
    href: getPath("${post}"),`,
      `step: 3,
          title: "Depósito a plazo: UF vs pesos",
          description:
            "Cómo elegir según inflación esperada y plazo de tu meta.",
          href: "${post}",`,
      `step: 5,
          title: "Calculadora depósito a plazo",
          description:
            "Estima el interés simple y el saldo bruto al vencimiento de un depósito en pesos.",
          href: "${calc}",`,
    ].sort()
  );
});

// Pasajes largos contrastados en el expediente f225242b. Revisar el diff
// editorial antes de cambiar una huella, incluso si solo cambia el formato.
it("Texto DAP: preserva metadatos, FAQ, explicación y correcciones", () => {
  const pin = (name: string, value: string | undefined, hash: string) => {
    expect(
      createHash("sha256")
        .update(value ?? "")
        .digest("hex"),
      name
    ).toBe(hash);
  };
  const section = (source: string, start: string, end: string) => {
    const parts = source.split(start);
    expect(parts, start).toHaveLength(2);
    return parts[1].split(end)[0];
  };
  pin(
    "frontmatter",
    article.split("---")[1],
    "550eaee2792e20f5d7b91902ea5fb5a6e0345de2bb2fafdd59796a13df11f805"
  );
  pin(
    "tributación",
    section(article, "## Liquidez y tributación", "\n## "),
    "26ed5e9eed9fb98059e531ec4351b9193ae24af50eaf72054991651fa384785e"
  );
  pin(
    "fondo",
    section(
      read("data/blog/fondo-emergencia-chile.md"),
      "¿El fondo de emergencia paga impuestos?**",
      "\n**¿"
    ),
    "48a59b3e2ce7d8d546eb07c794e6de4e9ad9faee15d486f1aed3787fd3277774"
  );
  pin(
    "FAQ",
    section(tool, "const dapFaqs = ", "---"),
    "1b6053ea52b1db862a4bc1fe420209ba19c4e15ca089057ace4d35f00be7e125"
  );
  pin(
    "Layout y JSON-LD",
    tool.match(/<Layout[\s\S]*?<Header \/>/)?.[0],
    "8a66d61ac189e3eb40c031984ffa94ad228c92fe2c6738a7c632c4953b5cef84"
  );
  pin(
    "ejemplo y explicación",
    tool.match(
      /Ejemplo de interés simple[\s\S]*?<\/CalculatorExplainerSection>/
    )?.[0],
    "8e57a25aeba4cec2d249421d874efc33fbc1613bad5a3bbfae652da1a6c7d813"
  );
  expect(tool.match(/note\.textContent\s*=[^;]*;/g)).toStrictEqual([
    'note.textContent =\n      "El saldo es bruto. Revisa las exenciones y tu situación tributaria antes de estimar el rendimiento neto.";',
  ]);
  expect(
    tool.match(/<CalculatorHero\s+title="[^"]*"\s+description="[^"]*"/g)
  ).toStrictEqual([
    '<CalculatorHero\n      title="Calculadora de Depósito a Plazo"\n      description="Estima el rendimiento de tu DAP: interés pagado al vencimiento y monto final. Ingresa monto, plazo y tasa anual simple."',
  ]);
  expect(tool.match(/notes="[^"]*"/g)).toStrictEqual([
    'notes="Interés simple en pesos sobre 365 días. El saldo bruto incluye el capital y el interés del período. La simulación no calcula impuestos ni reajustes en UF."',
  ]);
  const rows: { id: string }[] = JSON.parse(
    read("data/correcciones.json")
  ).corrections;
  for (const expected of [
    {
      id: "fondo-emergencia-chile-intereses-dap-20261214",
      date: "2026-12-14",
      title: "Cuándo declarar los intereses de un depósito a plazo",
      pages: [
        {
          href: "/posts/fondo-emergencia-chile/",
          label: "Fondo de emergencia en Chile",
        },
        {
          href: "/correcciones/",
          label: "Aclaración sobre la retención del 29 de septiembre",
        },
      ],
      wrong: [
        "La guía y la explicación de la corrección sobre retención daban a entender que residir en Chile bastaba para tener que declarar los intereses.",
      ],
      fixed: [
        "Si mantienes tu condición de trabajador dependiente y solo percibes sueldo e intereses bancarios, no tienes que declarar esos intereses en el Formulario 22 cuando el total de los intereses obtenidos entre todas las instituciones no supera las 20 UTM de diciembre del año respectivo. El sueldo no se incluye en el cálculo de este límite. La guía detalla las condiciones del artículo 57 y distingue entre declarar y pagar impuestos.",
      ],
      affected:
        "Personas que mantienen su fondo de emergencia en depósitos a plazo.",
      sources:
        "https://www.sii.cl/preguntas_frecuentes/declaracion_renta/001_140_1289.htm https://www.sii.cl/preguntas_frecuentes/declaracion_renta/001_140_2738.htm https://www.bcn.cl/leychile/navegar?idNorma=6368",
      prevention:
        "Contrastar la regla general con la excepción para trabajadores dependientes y comprobar el límite conjunto en la guía.",
    },
    {
      id: "deposito-a-plazo-uf-vs-pesos-alcance-20261213",
      date: "2026-12-13",
      title: "Depósitos a plazo en UF y pesos, rendimiento bruto y retiro",
      pages: [
        {
          href: "/posts/deposito-a-plazo-uf-vs-pesos/",
          label: "Depósitos en UF o pesos",
        },
        {
          href: "/calculadoras/deposito-a-plazo/",
          label: "Calculadora de depósito a plazo",
        },
        {
          href: "/guias/ahorro-e-inversion/",
          label: "Guía de ahorro e inversión",
        },
      ],
      wrong: [
        "La conversión numérica podía ocultar fracciones inválidas. El redondeo podía restar pesos al interés, saldo y diferencia entre simulaciones. La respuesta, el catálogo y la tarjeta de la guía de ahorro prometían un resultado neto después de impuestos. La herramienta anualizaba linealmente y lo llamaba tasa efectiva. Faltaban el equilibrio, los mínimos de contratación, las condiciones del rescate y el alcance de la exención.",
      ],
      fixed: [
        "Se valida la escritura original y se comparan los saldos visibles. Los importes se calculan con fracciones exactas hasta redondear al peso. La comparación usa factores a igual horizonte y separa rendimiento nominal, real y saldo bruto. El simulador usa interés simple sobre 365 días y coma decimal. Se explican los plazos, la autorización de retiro y el límite conjunto del artículo 57.",
      ],
      affected:
        "Personas que comparan ofertas de depósitos bancarios a plazo fijo.",
      sources:
        "https://www.cmfchile.cl/portal/normativa/624/articles-28907_doc_pdf.pdf https://www.bcentral.cl/documents/33528/115568/bcch_compendio_091869_es.pdf/68b017bd-259a-d6df-c597-784c20d18a2f?download=true&t=1625765065727&version=1.2 https://www.bcn.cl/leychile/navegar?idNorma=6368 https://www.sii.cl/preguntas_frecuentes/declaracion_renta/001_140_2738.htm",
      prevention:
        "Contrastar artículo, catálogo, salidas del motor y fuentes primarias en cada revisión.",
    },
    {
      id: "deposito-a-plazo-retencion",
      date: "2026-09-29",
      title: "Supuesta retención del 4% en depósitos a plazo",
      pages: [
        {
          href: "/calculadoras/deposito-a-plazo/",
          label: "Calculadora de depósito a plazo",
        },
        {
          href: "/posts/fondo-emergencia-chile/",
          label: "Artículo sobre fondo de emergencia",
        },
      ],
      wrong: [
        "La calculadora descontaba de los intereses una retención del 4% y el título, la descripción y otras páginas hablaban de un «impuesto del 4%» para cualquier persona.",
      ],
      fixed: [
        "Para personas residentes en Chile, el banco no retiene impuesto: los intereses se consideran para el Impuesto Global Complementario, con las excepciones del artículo 57. Consulta la aclaración del 14 de diciembre de 2026 sobre cuándo declararlos. El 4% es un impuesto adicional que aplica solo a personas sin domicilio ni residencia en Chile. La calculadora muestra el interés y el monto al vencimiento sin descuentos.",
      ],
      affected:
        "Quienes compararon depósitos a plazo con la calculadora o con las guías de ahorro: el interés neto se mostraba menor que el real.",
      sources:
        "SII, pregunta frecuente 001.140.2738 y Oficio N° 2047; Ley sobre Impuesto a la Renta, art. 59.",
      prevention:
        "Una guarda automática revisa artículos, guías y calculadoras, y falla si vuelve a aparecer la retención del 4% como regla general.",
    },
  ]) {
    expect(rows.filter(row => row.id === expected.id)).toStrictEqual([
      expected,
    ]);
  }
});

it("mantiene el alcance bruto del DAP en sus puntos de entrada", () => {
  for (const text of [article.split("---")[1], tool]) {
    expect(text).not.toMatch(
      /(?:interés|saldo|monto|resultado) neto|tasa TIR/i
    );
  }
  expect(tool).not.toContain("ja2047");
  for (const text of [article, tool]) {
    expect(text).toContain("20 UTM");
    expect(text).toContain("001_140_2738.htm");
    expect(text).toContain("idNorma=6368");
    expect(text).toMatch(/reinviertes/i);
  }
});

it("incluye la modificación material del DAP en el índice usado por sitemap y JSON-LD", () => {
  const index = JSON.parse(
    readFileSync("context/page-lastmod-index.json", "utf8")
  );
  expect(index.pages["/calculadoras/deposito-a-plazo/"] >= "2026-12-13").toBe(
    true
  );
});

it("DAP: ART.equil", () => {
  expect(article).toContain(
    "3. Calcula el **reajuste de equilibrio = factor en pesos ÷ factor en UF − 1**. El factor en UF incluye solo el interés pactado en esa unidad. La fórmula sale de igualar el saldo en pesos con el saldo reajustado. Si ambos factores son iguales, el umbral es cero."
  );
});
it("DAP: ART.faq.rescate", () => {
  expect(article).toContain(
    "Solo si la institución lo autoriza. La solicitud formal con al menos 3 días hábiles bancarios de anticipación no garantiza el rescate ni la tasa original."
  );
});
it("DAP: ART.formula, ART.num.efectivo, ART.num.simple", () => {
  expect(article).toContain(
    "2. Pide la convención de la tasa, la base de días y el monto al vencimiento. Si la tasa anual en forma decimal es r y la fracción de año es f, el factor simple es **1 + r × f**. Con tasa efectiva anual y equivalencia compuesta es **(1 + r) elevado a f**. A 180/365, un 8% simple rinde 3,9452% y uno efectivo, 3,8683%. Comprueba cuál usó la institución."
  );
});
it("DAP: ART.min.dias", () => {
  expect(article).toContain(
    "La CMF exceptúa de esos 90 días para el pago a los sistemas distintos de UF o IVP. También hay mínimos de **contratación**. Para los depósitos bancarios a plazo fijo comparados aquí, la [norma bancaria de la CMF](https://www.cmfchile.cl/portal/normativa/624/articles-28907_doc_pdf.pdf) exige pactar al menos 7 días corridos sin reajuste y 90 días corridos en UF o IVP. No confundas un mínimo legal con una oferta disponible. Las cuentas de ahorro a plazo y las operaciones de retrocompra tienen reglas propias."
  );
});
it("DAP: ART.num.cero, ART.num.real8, ART.num.uf8", () => {
  expect(article).toContain(
    "- **Con 8% anual supuesto**, en UF recibes $1.000.000 × (1 + 0,02 × f) × (1 + 0,08 × f) = **$1.049.704**. UF rinde 0,99% real. En pesos el rendimiento iguala la inflación y el retorno real bruto es **0%**."
  );
});
it("DAP: ART.num.pesos", () => {
  expect(article).toContain(
    "En pesos obtienes $1.000.000 × (1 + 0,08 × f) = **$1.039.452**. Para obtener el rendimiento real divide el saldo por el capital inicial y por (1 + inflación del período), y resta 1."
  );
});
it("DAP: ART.num.real4, ART.num.uf4", () => {
  expect(article).toContain(
    "- **Con 4% anual supuesto**, en UF recibes $1.000.000 × (1 + 0,02 × f) × (1 + 0,04 × f) = **$1.029.784**. En términos reales, pesos rinde 1,93% y UF 0,99%."
  );
});
it("DAP: ART.num.umbral", () => {
  expect(article).toContain(
    "**Respuesta rápida.** Para comparar dos ofertas por el mismo capital y hasta la misma fecha, calcula cuánto debe variar la UF para empatar. Si un depósito en pesos paga 8% anual simple y uno en UF paga 2% anual simple, ambos a 180 días con base 365, basta una subida de la UF de aproximadamente **2,93% en esos 180 días** para igualar el pago bruto. Sobre el umbral exacto gana UF, bajo él ganan pesos. No es una proyección de inflación."
  );
});
