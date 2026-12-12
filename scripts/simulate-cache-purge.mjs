// Offline only. Compare complete inventories of effective public responses.
// Never resolve credentials, infer a deployment from CI, or invoke a purge.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";
import { pathToFileURL } from "node:url";

const origin = "https://monedario.cl";
function inventory(input) {
  assert(input.environment === "production" && input.status === "success");
  assert(input.complete === true && input.origin === origin);
  assert(
    /^[0-9a-f]{40}$/.test(input.sha) && typeof input.id === "string" && input.id
  );
  assert(Array.isArray(input.responses) && input.responses.length);
  const rows = new Map();
  for (const row of input.responses) {
    const url = new URL(row.url);
    assert(url.origin === origin && row.url === origin + url.pathname);
    assert(!/[*\\]|%2f|%5c/i.test(row.url));
    assert(typeof row.variant === "string" && row.variant.trim());
    assert(/^[0-9a-f]{64}$/.test(row.sha256));
    assert(
      Number.isInteger(row.status) && row.status >= 200 && row.status < 400
    );
    assert(
      row.headers &&
        typeof row.headers === "object" &&
        !Array.isArray(row.headers)
    );
    assert(Object.keys(row.headers).every(key => key === key.toLowerCase()));
    if (row.status >= 300) assert(row.headers.location);
    const key = JSON.stringify([row.url, row.variant]);
    assert(!rows.has(key));
    rows.set(key, row);
  }
  return rows;
}

export function simulate(before, after) {
  const oldRows = inventory(before);
  const newRows = inventory(after);
  assert(
    before.id !== after.id &&
      Date.parse(before.completedAt) < Date.parse(after.completedAt)
  );
  const changes = [];
  for (const key of [
    ...new Set([...oldRows.keys(), ...newRows.keys()]),
  ].sort()) {
    const a = oldRows.get(key);
    const b = newRows.get(key);
    const reasons = [];
    if (!a || !b) reasons.push(a ? "removed" : "added");
    else {
      if (a.sha256 !== b.sha256) reasons.push("body");
      if (a.status !== b.status) reasons.push("status");
      if (!isDeepStrictEqual(a.headers, b.headers)) reasons.push("headers");
    }
    const { url, variant } = b ?? a;
    if (reasons.length) changes.push({ url, variant, reasons });
  }
  const identity = ({ id, sha, completedAt }) => ({ id, sha, completedAt });
  return {
    dryRun: true,
    before: identity(before),
    after: identity(after),
    overReviewLimit: changes.length > 50,
    changes,
  };
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  assert.equal(process.argv.length, 4);
  const [before, after] = process.argv
    .slice(2)
    .map(file => JSON.parse(readFileSync(file, "utf8")));
  console.log(JSON.stringify(simulate(before, after), null, 2));
}
