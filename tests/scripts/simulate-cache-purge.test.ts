import { it, expect } from "vitest";
import { simulate } from "../../scripts/simulate-cache-purge.mjs";
const origin = "https://monedario.cl";
const row = {
  url: origin + "/",
  variant: "html",
  sha256: "a".repeat(64),
  status: 200,
  headers: { "cache-control": "public" },
};
const a = {
  origin,
  environment: "production",
  status: "success",
  complete: true,
  sha: "1".repeat(40),
  id: "a",
  completedAt: "2026-12-11T12:00:00Z",
  responses: [row],
};
const b = {
  ...a,
  id: "b",
  sha: "2".repeat(40),
  completedAt: "2026-12-12T12:00:00Z",
};
it("compares bodies, deletions, redirects and headers per variant", () => {
  const md = { ...row, variant: "markdown" };
  const asset = { ...row, url: origin + "/sw.js" };
  const old = { ...row, url: origin + "/old/" };
  const result = simulate(
    { ...a, responses: [row, md, asset, old] },
    {
      ...b,
      responses: [
        { ...row, headers: { link: "catalog" } },
        { ...asset, sha256: "b".repeat(64) },
        { ...old, status: 301, headers: { location: "/" } },
      ],
    }
  );
  expect(result.changes.map((x: { reasons: string[] }) => x.reasons)).toEqual([
    ["headers"],
    ["removed"],
    ["status", "headers"],
    ["body"],
  ]);
  expect(simulate(a, b).changes).toEqual([]);
});
it("rejects incomplete, duplicate, foreign, stale or preview inventories", () => {
  for (const change of [
    { complete: false },
    { status: "failure" },
    { environment: "preview" },
    { responses: [row, row] },
    { responses: [{ ...row, url: "https://example.org/" }] },
    { id: a.id },
    { completedAt: a.completedAt },
  ])
    expect(() => simulate(a, { ...b, ...change })).toThrow();
});
it("flags large inventories for review without expanding to a global purge", () => {
  const responses = Array.from({ length: 51 }, (_, i) => ({
    ...row,
    url: origin + "/" + i + "/",
  }));
  expect(simulate(a, { ...b, responses }).overReviewLimit).toBe(true);
});
