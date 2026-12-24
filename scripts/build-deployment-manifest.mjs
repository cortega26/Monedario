// Offline sidecar for the exact upload directory. Never synthesize HTTP responses.
import { simulate } from "./simulate-cache-purge.mjs";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { lstatSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const digest = bytes => createHash("sha256").update(bytes).digest("hex");
const declarations = bytes =>
  bytes
    .toString("utf8")
    .split(/\r?\n/)
    .filter(line => !/^\s*(#|$)/.test(line));

function header(line) {
  if (/^\/[\w./*-]*$/.test(line)) return line;
  if (/^ +! Access-Control-Allow-Origin$/i.test(line)) return line;
  const match = /^ +([\w-]+): (.+)$/.exec(line);
  assert(match, "Unsupported header declaration");
  const [, name, value] = match;
  assert(
    /^(cache-control|content-security-policy|content-type|link|permissions-policy|referrer-policy|strict-transport-security|x-content-type-options|x-frame-options|x-robots-tag)$/i.test(
      name
    ),
    "Unexpected header"
  );
  // Keep the policy comparable without storing URLs, nonces or arbitrary values.
  return { name: name.toLowerCase(), valueSha256: digest(value) };
}

function redirect(line) {
  assert(
    /^\/(?!\/)[\w./-]*\s+\/(?!\/)[\w./-]*\s+30[1278]$/.test(line),
    "Unsupported redirect"
  );
  return line;
}

function* walk(base, prefix = "") {
  for (const name of readdirSync(join(base, prefix)).sort()) {
    const path = prefix + name;
    assert(
      !name.startsWith(".") || path === ".well-known",
      "Unexpected hidden entry"
    );
    const info = lstatSync(join(base, path));
    if (info.isDirectory()) yield* walk(base, path + "/");
    else {
      assert(info.isFile(), "Expected regular file");
      yield path;
    }
  }
}

export function manifest(base, sha, id) {
  assert(typeof sha === "string" && /^[a-f0-9]{40}$/.test(sha));
  assert(
    typeof id === "string" &&
      /^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(id)
  );
  assert(lstatSync(base).isDirectory());
  const artifacts = [];
  let headers, redirects;
  for (const path of walk(base)) {
    const bytes = readFileSync(join(base, path));
    let route = null;
    if (path === "_headers") headers = declarations(bytes).map(header);
    else if (path === "_redirects")
      redirects = declarations(bytes).map(redirect);
    else if (path !== "CNAME" && path !== "_routes.json") {
      route =
        "/" +
        path
          .split("/")
          .map(encodeURIComponent)
          .join("/")
          .replace(/(^|\/)index\.html$/, "$1");
    }
    artifacts.push({ path, sha256: digest(bytes), route });
  }
  assert(
    headers && redirects && artifacts.some(file => file.route === "/"),
    "Missing build inputs"
  );
  return {
    provenance: "dist-only/operator-supplied-identity",
    sha,
    id,
    complete: false,
    variants: ["static-file"],
    artifacts,
    headers,
    redirects,
  };
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  assert.equal(process.argv.length, 4);
  console.log(
    JSON.stringify(manifest("dist", process.argv[2], process.argv[3]), null, 2)
  );
}

// Necessary lower bound only. Variant completeness requires independent evidence.
function checkCoverage(build, observed) {
  assert.equal(build.id, observed.id);
  assert.equal(build.sha, observed.sha);
  const paths = new Set(
    observed.responses.map(row => new URL(row.url).pathname)
  );
  for (const { route } of build.artifacts) {
    if (route !== null)
      assert(paths.has(route), "Missing artifact observation");
  }
  for (const rule of build.redirects) {
    assert(paths.has(rule.split(/\s+/)[0]), "Missing redirect observation");
  }
}

export function compareObserved(previousBuild, before, nextBuild, after) {
  checkCoverage(previousBuild, before);
  checkCoverage(nextBuild, after);
  return simulate(before, after);
}
