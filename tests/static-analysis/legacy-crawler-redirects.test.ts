import { readFileSync } from "node:fs";
import { expect, it } from "vitest";

const rules = readFileSync("public/_redirects", "utf8")
  .split("\n")
  .map(line => line.trim().split(/\s+/));

it.each([
  ["/tuplatainforma/archives/", "/archives/"],
  [
    "/tuplatainforma/leyes/ley-19728-seguro-cesantia/",
    "/leyes/ley-19728-seguro-cesantia/",
  ],
  ["/sitemap.xml", "/sitemap-index.xml"],
])("redirects %s permanently in one step", (source, target) => {
  expect(rules.filter(([from]) => from === source)).toEqual([
    [source, target, "301"],
  ]);
  expect(rules.some(([from]) => from === target)).toBe(false);
});
