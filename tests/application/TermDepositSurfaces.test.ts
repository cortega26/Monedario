import { readFileSync } from "node:fs";
import { expect, it } from "vitest";

it("mantiene el alcance bruto del DAP en sus puntos de entrada", () => {
  const read = (path: string) => readFileSync("src/" + path, "utf8");
  const article = read("data/blog/deposito-a-plazo-uf-vs-pesos.md");
  const tool = read("pages/calculadoras/deposito-a-plazo.astro");
  const paths = [
    "config/calculatorPortfolio.ts",
    "config/articleEntryGuides.ts",
    "pages/guias/ahorro-e-inversion/index.astro",
  ];
  const entries = paths.flatMap(path =>
    read(path)
      .split(/\n\s*\},/)
      .filter(block => block.includes('"/calculadoras/deposito-a-plazo/"'))
  );
  expect(entries.length).toBeGreaterThanOrEqual(paths.length);
  for (const text of [article.split("---")[1], tool, ...entries]) {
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
