import { readFileSync } from "node:fs";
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
