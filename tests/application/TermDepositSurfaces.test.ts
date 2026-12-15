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
  for (const [id, hash] of Object.entries({
    "fondo-emergencia-chile-intereses-dap-20261214":
      "9573ff3878a1b0ba7585b640237ff66d1adc8f2a07036ff718a811f7c5f7e0b2",
    "deposito-a-plazo-uf-vs-pesos-alcance-20261213":
      "9fc9cd392548848a88378d34ff2c20c06ba40a41500d25c822f8901238124426",
    "deposito-a-plazo-retencion":
      "c8726f0339e02e9f8cd10313588312f5e58153abdfff40cd2fcfa93ef7fb3e47",
  })) {
    const matches = rows.filter(row => row.id === id);
    expect(matches, id).toHaveLength(1);
    pin(id, JSON.stringify(matches[0]), hash);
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
