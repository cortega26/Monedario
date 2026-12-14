import { readFileSync } from "node:fs";
import { ARTICLE_ENTRY_GUIDES } from "@/config/articleEntryGuides";
import { expect, it } from "vitest";

it("mantiene el alcance bruto del DAP en sus puntos de entrada", () => {
  const read = (path: string) => readFileSync("src/" + path, "utf8");
  const article = read("data/blog/deposito-a-plazo-uf-vs-pesos.md");
  const tool = read("pages/calculadoras/deposito-a-plazo.astro");
  const href = "/calculadoras/deposito-a-plazo/";
  const results = Object.values(ARTICLE_ENTRY_GUIDES).flatMap(({ config }) =>
    Object.values(config.steps).flatMap(step =>
      step.opciones.flatMap(({ resultado }) =>
        resultado?.primaryCta?.href === href ? [resultado] : []
      )
    )
  );
  expect(results.map(result => result.resultKey).sort()).toEqual([
    "extended-liquidity-calc",
    "inflation-calc",
    "short-term-liquidity-calc",
  ]);

  const hub = read("pages/guias/ahorro-e-inversion/index.astro");
  const cards = hub
    .split(/\n\s*\},/)
    .filter(block => block.includes(`href: "${href}"`));
  expect(cards).toHaveLength(1);
  expect(cards[0]).toContain('title: "Calculadora depósito a plazo"');

  // CAT1 cubre la ficha y los enlaces del portafolio con referencias literales.
  for (const text of [article.split("---")[1], tool, ...cards, JSON.stringify(results)]) {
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

it("incluye la modificación material del DAP en el índice usado por sitemap y JSON-LD",()=>{
 const index=JSON.parse(readFileSync("context/page-lastmod-index.json","utf8"))
 expect(index.pages["/calculadoras/deposito-a-plazo/"] >= "2026-12-13").toBe(true)
})
