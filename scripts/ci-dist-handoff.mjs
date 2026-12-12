// Bind all regular files (including dotfiles) to the producing workflow attempt.
import { createHash } from "node:crypto";
import { lstatSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";

const [mode] = process.argv.slice(2);
const { GITHUB_SHA, GITHUB_RUN_ID, GITHUB_RUN_ATTEMPT, DIST_PROOF } = process.env;
assert(GITHUB_SHA && GITHUB_RUN_ID && GITHUB_RUN_ATTEMPT);
assert.equal(execFileSync("git", ["rev-parse", "HEAD"], {encoding:"utf8"}).trim(), GITHUB_SHA);
const hash = createHash("sha256");
hash.update(JSON.stringify([GITHUB_SHA, GITHUB_RUN_ID, GITHUB_RUN_ATTEMPT, process.version]));
for (const input of ["pnpm-lock.yaml","astro.config.ts","src/infrastructure/economic/economic-parameters.snapshot.json"]) {
  hash.update(createHash("sha256").update(readFileSync(input)).digest());
}
const files = [];
function visit(path) {
  const info = lstatSync(path);
  if (info.isDirectory()) {
    for (const name of readdirSync(path).sort()) visit(path + "/" + name);
    return;
  }
  assert(info.isFile(), path);
  files.push(path);
}
visit("dist");
assert(files.includes("dist/.well-known/api-catalog"));
const proof = mode === "produce" ? {} : JSON.parse(DIST_PROOF);
function token(file, pattern, field) {
  const path = "dist/" + file;
  const body = readFileSync(path,"utf8");
  const value = body.match(pattern)?.[1];
  assert(value, file);
  if(mode === "produce") proof[field] = value;
  if(mode === "recover") {
    assert.equal(typeof proof[field],"string");
    writeFileSync(path,body.replaceAll(value,()=>proof[field]));
  }
}
token("sw.js",/const CACHE = "monedario-([a-z0-9]+)"/,"version");
token("api/indicadores-hoy.json",/"generatedAt":"([0-9TZ.:-]+)"/,"timestamp");
token("uf-hoy/index.html",/linearGradient id="(ufg[a-z0-9]+)"/,"gradient");
for (const path of files) {
  hash.update(JSON.stringify(path));
  hash.update(createHash("sha256").update(readFileSync(path)).digest());
}
const digest = hash.digest("hex");
if(mode === "produce") console.log(JSON.stringify({...proof,digest}));
else {
  assert(["recover","verify"].includes(mode));
  assert.equal(digest, proof.digest,"Build differs from this attempt's producer");
}
