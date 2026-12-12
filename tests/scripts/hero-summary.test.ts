import { expect, it } from "vitest";
import { summarizeBody } from "../../scripts/hero-images/lib.mjs";

it("strips closed comments before truncating without joining text", () => {
  expect(summarizeBody("<!-- markdownlint-disable MD013 -->\n<!--a\nb-->Uno<!--x-->dos")).toBe("Uno dos");
  expect(summarizeBody("<!--long header-->Primero segundo", 7)).toBe("Primero...");
  expect(summarizeBody("<!-- sin cierre\nVisible")).toContain("Visible");
  expect(summarizeBody("`<!--literal-->`")).toContain("literal");
});
