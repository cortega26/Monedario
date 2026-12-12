import { expect, it } from "vitest";
import { summarizeBody } from "../../scripts/hero-images/lib.mjs";

it("strips closed comments before truncating without joining text", () => {
  expect(summarizeBody("<!-- markdownlint-disable MD013 -->\n<!--a\nb-->Uno<!--x-->dos")).toBe("Uno dos");
  expect(summarizeBody("<!--long header-->Primero segundo", 7)).toBe("Primero...");
  expect(summarizeBody("<!-- sin cierre\nVisible")).toContain("Visible");
  expect(summarizeBody("`<!--literal-->`")).toContain("literal");
});

it("truncates the visible link label at the real index limit", () => {
  const label = "a".repeat(281);
  expect(summarizeBody(`<!-- skip -->[${label}](/ruta/)`)).toBe("a".repeat(280) + "...");
});
