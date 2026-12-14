import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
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
const dapEntry =
  portfolio.match(
    /href: "\/calculadoras\/deposito-a-plazo\/",[\s\S]*?\n  },/
  )?.[0] ?? "";

describe("DAP: superficies sin retención del 4%", () => {
  it("las superficies existen y no prometen impuesto/retención del 4%", () => {
    expect(layoutTag).not.toBe("");
    expect(jsonLdTag).not.toBe("");
    expect(dapEntry).not.toBe("");

    for (const [name, surface] of [
      ["layout", layoutTag],
      ["jsonld", jsonLdTag],
      ["portfolio", dapEntry],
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

/**
 * D1/D2 (cierre C8 y 17): la entrada pública de correcciones debe aplicar el
 * límite del artículo 57 solo a las rentas del artículo 20 N.º 2. El sueldo
 * (art. 42 N.º 1) condiciona la elegibilidad, pero no integra la suma de
 * 20 UTM; los intereses se agregan entre todas las instituciones y el
 * límite es inclusivo («no exceda» / «no supera» las 20 UTM).
 */
const ARTICLE_57_REGISTRY_ENTRY_ID =
  "fondo-emergencia-chile-intereses-dap-20261214";

function articulo57RegistryWordingIsCorrect(rawText: string): boolean {
  const text = rawText.replace(/\s+/g, " ").trim();
  const limitAppliesOnlyToInterestIncome =
    /total de los intereses[^.]*no supera(?:n)? (?:las )?20 UTM/i.test(text);
  const interestsAreAggregatedAcrossInstitutions =
    /intereses obtenidos entre todas las instituciones/i.test(text);
  const salaryIsExplicitlyExcluded =
    /el sueldo no se incluye en el cálculo de este límite/i.test(text);
  const limitIsInclusive =
    /no supera(?:n)? (?:las )?20 UTM/i.test(text) &&
    !/(?:inferiores a|menor(?:es)? que|<)\s*20 UTM/i.test(text);
  const salarySummedIntoLimit =
    /\bjuntos?\b[^.]{0,60}20 UTM/i.test(text) ||
    /(?:la )?suma (?:del )?sueldo/i.test(text) ||
    /sueldo (?:más|mas) (?:los )?intereses[^.]{0,80}20 UTM/i.test(text) ||
    /(?:sueldo e intereses|intereses y sueldo)[^.]{0,80}\b(?:suman|suma)\b/i.test(
      text
    );
  return (
    limitAppliesOnlyToInterestIncome &&
    interestsAreAggregatedAcrossInstitutions &&
    salaryIsExplicitlyExcluded &&
    limitIsInclusive &&
    !salarySummedIntoLimit
  );
}

function article57RegistryEntryFixedText(): string {
  const registry = JSON.parse(
    readFileSync("src/data/correcciones.json", "utf8")
  ) as {
    corrections: Array<{ id: string; fixed?: string[] }>;
  };
  const matches = registry.corrections.filter(
    correction => correction.id === ARTICLE_57_REGISTRY_ENTRY_ID
  );
  expect(matches).toHaveLength(1);
  return (matches[0]?.fixed ?? []).join(" ");
}

it("C8/17: la entrada pública aplica el límite del art. 57 solo a los intereses", () => {
  const fixedText = article57RegistryEntryFixedText();

  // El límite corresponde exclusivamente a las rentas del art. 20 N.º 2.
  expect(fixedText).toContain(
    "el total de los intereses obtenidos entre todas las instituciones no supera las 20 UTM de diciembre del año respectivo"
  );
  // Los intereses se agregan entre todas las instituciones.
  expect(fixedText).toMatch(/entre todas las instituciones/);
  // El sueldo queda expresamente excluido del cálculo.
  expect(fixedText).toContain(
    "El sueldo no se incluye en el cálculo de este límite."
  );
  // El límite es inclusivo: «no supera las 20 UTM» admite exactamente 20 UTM.
  expect(fixedText).toMatch(/no supera las 20 UTM/);
  expect(fixedText).not.toMatch(/(?:inferiores a|menor(?:es)? que)\s*20 UTM/);

  expect(articulo57RegistryWordingIsCorrect(fixedText)).toBe(true);
});

it("C8/17: la guarda rechaza el texto defectuoso y variantes que suman el sueldo", () => {
  const defectiveVariants = [
    // Texto defectuoso vigente en 4ea3c0d2 («juntos» suma sueldo e intereses).
    "Si mantienes tu condición de trabajador dependiente y solo recibes sueldo e intereses bancarios, no tienes que declarar esos intereses en el Formulario 22 si juntos no superan 20 UTM de diciembre. La guía detalla los requisitos del artículo 57 y distingue declarar de pagar.",
    // Variante equivalente con «juntos», aun citando la exclusión del sueldo.
    "Si solo percibes sueldo e intereses bancarios y juntos no superan 20 UTM de diciembre, no tienes que declarar esos intereses en el Formulario 22. El sueldo no se incluye en el cálculo de este límite.",
    // Variante que suma explícitamente sueldo e intereses.
    "Cuando la suma del sueldo y los intereses bancarios no supera las 20 UTM de diciembre, no tienes que declarar esos intereses en el Formulario 22.",
    // Variante «sueldo más intereses».
    "Si el sueldo más los intereses no excede 20 UTM de diciembre del año respectivo, no tienes que declarar esos intereses en el Formulario 22, aunque el total de los intereses entre todas las instituciones tampoco los supere. El sueldo no se incluye en el cálculo de este límite.",
    // Sin exclusión expresa del sueldo.
    "Si mantienes tu condición de trabajador dependiente, no tienes que declarar los intereses en el Formulario 22 cuando el total de los intereses obtenidos entre todas las instituciones no supera las 20 UTM de diciembre del año respectivo.",
    // Sin agregación entre instituciones.
    "Si mantienes tu condición de trabajador dependiente, no tienes que declarar los intereses en el Formulario 22 cuando tus intereses no superan las 20 UTM de diciembre del año respectivo. El sueldo no se incluye en el cálculo de este límite.",
    // Límite exclusivo: exactamente 20 UTM quedaría fuera.
    "Si mantienes tu condición de trabajador dependiente, no tienes que declarar los intereses en el Formulario 22 cuando el total de los intereses obtenidos entre todas las instituciones es inferior a 20 UTM de diciembre del año respectivo. El sueldo no se incluye en el cálculo de este límite.",
  ];

  for (const variant of defectiveVariants) {
    expect(
      articulo57RegistryWordingIsCorrect(variant),
      variant
    ).toBe(false);
  }

  // Control positivo: la redacción corregida sí cumple los cuatro criterios.
  expect(
    articulo57RegistryWordingIsCorrect(
      "Si mantienes tu condición de trabajador dependiente y solo percibes sueldo e intereses bancarios, no tienes que declarar esos intereses en el Formulario 22 cuando el total de los intereses obtenidos entre todas las instituciones no supera las 20 UTM de diciembre del año respectivo. El sueldo no se incluye en el cálculo de este límite. La guía detalla las condiciones del artículo 57 y distingue entre declarar y pagar impuestos."
    )
  ).toBe(true);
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
