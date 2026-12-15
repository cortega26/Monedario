import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { CALCULATOR_PORTFOLIO } from "@/config/calculatorPortfolio";
import { describe, expect, it } from "vitest";

/**
 * Guarda D14 (re-auditoría plan 115): las superficies públicas del DAP
 * (title/description, JSON-LD y ficha del catálogo/LLM) no pueden prometer un
 * "impuesto 4%" ni una "retención de impuesto": el 4% es Impuesto Adicional de
 * no residentes (art. 59 inc. 2° N°1 a)/g) LIR) y el motor no retiene a
 * residentes. La mención correcta vive en la FAQ de la página.
 */
const page = readFileSync(
  "src/pages/calculadoras/deposito-a-plazo.astro",
  "utf8"
);
const layoutTag = page.match(/<Layout[\s\S]*?>/)?.[0] ?? "";
const jsonLdTag = page.match(/<CalculatorJsonLd[\s\S]*?\/>/)?.[0] ?? "";

const portfolio = readFileSync("src/config/calculatorPortfolio.ts", "utf8");
const dapHref = "/calculadoras/deposito-a-plazo/";

describe("DAP: superficies sin retención del 4%", () => {
  it("CAT1: la ficha principal conserva el alcance bruto revisado", () => {
    const entries = CALCULATOR_PORTFOLIO.filter(
      entry => entry.slug === "deposito-a-plazo"
    );
    expect(entries).toHaveLength(1);
    // El icono, la familia y la posición del atajo no son texto editorial.
    const editorial = Object.fromEntries(
      Object.entries(entries[0]).filter(
        ([key]) => !["icon", "family", "footerShortcutRank"].includes(key)
      )
    );
    expect(editorial).toStrictEqual({
      slug: "deposito-a-plazo",
      href: dapHref,
      title: "Calculadora Depósito a Plazo",
      description:
        "Calcula el interés bruto y el saldo bruto de tu DAP en pesos al vencimiento.",
      tag: "Ahorro",
      primaryJtbd: "Saber cuánto recibes antes de impuestos en un DAP en pesos.",
      whenToUse:
        "Cuando tienes o evalúas un depósito a plazo y quieres el rendimiento bruto al vencimiento.",
      notFor:
        "No compara DAPs entre bancos ni cubre instrumentos en UF o dólares — solo pesos y tasa anual simple con base 365.",
      related: [
        {
          href: "/calculadoras/interes-compuesto/",
          label: "Interés compuesto",
          when: "si quieres proyectar un ahorro en el largo plazo con reinversión, no un DAP de plazo fijo.",
        },
      ],
    });
  });

  it("CAT1: conserva los enlaces revisados que apuntan al DAP", () => {
    const incoming = CALCULATOR_PORTFOLIO.flatMap(({ slug, related }) =>
      related
        .filter(link => link.href === dapHref)
        .map(link => ({ slug, ...link }))
    );
    expect(incoming).toStrictEqual([
      {
        slug: "interes-compuesto",
        href: dapHref,
        label: "Depósito a plazo",
        when: "si tu inversión concreta es un DAP y necesitas calcular el interés simple y el monto bruto.",
      },
    ]);
  });

  it("las superficies existen y no prometen impuesto/retención del 4%", () => {
    expect(layoutTag).not.toBe("");
    expect(jsonLdTag).not.toBe("");

    for (const [name, surface] of [
      ["layout", layoutTag],
      ["jsonld", jsonLdTag],
    ] as const) {
      expect(surface, `${name}: no debe citar 4%`).not.toMatch(/4\s*%/);
      expect(surface, `${name}: no debe prometer impuesto/retención`).not.toMatch(
        /impuesto 4|retención de impuesto/i
      );
    }
  });
});

/**
 * D17 (pass4): el mismo hecho reapareció en contenido relacionado. Barrido del
 * corpus: toda mención de retención cerca de DAP/depósito a plazo debe aclarar
 * que el 4% es Impuesto Adicional de no residentes (art. 59 LIR).
 */
const BLOG_DIR = "src/data/blog";
const WINDOW = 180;

describe("DAP: retención del 4% solo no residentes en contenido relacionado", () => {
  it("ningún artículo atribuye retención por DAP a residentes", () => {
    const files = readdirSync(BLOG_DIR).filter(
      file => file.endsWith(".md") || file.endsWith(".mdx")
    );

    for (const file of files) {
      const content = readFileSync(path.join(BLOG_DIR, file), "utf8");
      let index = content.search(/retención/i);
      while (index !== -1) {
        const context = content.slice(
          Math.max(0, index - WINDOW),
          index + WINDOW
        );
        if (/DAP|depósito a plazo/i.test(context)) {
          expect(
            context,
            `${file}: retención junto a DAP sin aclarar no residentes: ${context.slice(0, 100)}`
          ).toMatch(/no residente|Impuesto Adicional/i);
        }
        const next = content.slice(index + 1).search(/retención/i);
        index = next === -1 ? -1 : index + 1 + next;
      }
    }
  });

  it("ninguna página .astro de guías o calculadoras la atribuye a residentes", () => {
    for (const dir of ["src/pages/guias", "src/pages/calculadoras"]) {
      for (const entry of readdirSync(dir, { recursive: true })) {
        const file = typeof entry === "string" ? entry : entry.toString();
        if (!file.endsWith(".astro")) continue;
        const full = path.join(dir, file);
        const content = readFileSync(full, "utf8");
        let index = content.search(/retención/i);
        while (index !== -1) {
          const context = content.slice(
            Math.max(0, index - WINDOW),
            index + WINDOW
          );
          if (/DAP|depósito a plazo/i.test(context)) {
            expect(
              context,
              `${full}: retención junto a DAP sin aclarar no residentes: ${context.slice(0, 100)}`
            ).toMatch(/no residente|Impuesto Adicional/i);
          }
          const next = content.slice(index + 1).search(/retención/i);
          index = next === -1 ? -1 : index + 1 + next;
        }
      }
    }
  });
});

it("C8/17: la entrada pública conserva el texto íntegro revisado", () => {
  const registry = JSON.parse(
    readFileSync("src/data/correcciones.json", "utf8")
  ) as { corrections: Array<{ id: string; fixed?: string[] }> };
  const matches = registry.corrections.filter(
    entry => entry.id === "fondo-emergencia-chile-intereses-dap-20261214"
  );
  expect(matches).toHaveLength(1);

  // Referencia independiente de MathAudit #889. Cualquier cambio de esta
  // afirmación requiere revisar explícitamente el texto y esta referencia.
  expect(matches[0].fixed).toStrictEqual([
    "Si mantienes tu condición de trabajador dependiente y solo percibes sueldo e intereses bancarios, no tienes que declarar esos intereses en el Formulario 22 cuando el total de los intereses obtenidos entre todas las instituciones no supera las 20 UTM de diciembre del año respectivo. El sueldo no se incluye en el cálculo de este límite. La guía detalla las condiciones del artículo 57 y distingue entre declarar y pagar impuestos.",
  ]);
});

it("C8: la residencia por sí sola no obliga a declarar intereses DAP", () => {
  const guide = readFileSync(path.join(BLOG_DIR, "fondo-emergencia-chile.md"), "utf8");
  const answer = guide.split("¿El fondo de emergencia paga impuestos?**")[1]?.split("\n**¿")[0] ?? "";
  // 12 + 8 UTM entre bancos alcanza el límite inclusivo, 12 + 9 lo supera.
  expect(answer).toContain("en conjunto no superan 20 UTM de diciembre");
  expect(answer).toContain("artículo 20 N.º 2");
  expect(answer).toContain("artículo 57");
  expect(answer).toContain("artículo 22");
  expect(answer).toContain("42 N.º 1");
  expect(answer).toMatch(/dependiente[^\n]*no tienes que declarar esos intereses en el Formulario 22/);
  const registry = readFileSync("src/data/correcciones.json", "utf8");
  for (const text of [guide, registry, page, portfolio]) {
    expect(text).not.toMatch(/(?:intereses|residente)[^.\n]{0,160}\b(?:se declaran|debes declararlos|siempre hay que declarar)\b/i);
  }
});
