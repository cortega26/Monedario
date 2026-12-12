import { expect, it, afterEach } from "vitest";
import {
  mkdtempSync,
  mkdirSync,
  rmSync,
  writeFileSync,
  symlinkSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  manifest,
  compareObserved,
} from "../../scripts/build-deployment-manifest.mjs";
import { simulate } from "../../scripts/simulate-cache-purge.mjs";

const sha = "a".repeat(40);
const root = mkdtempSync(join(tmpdir(), "build-manifest-"));
afterEach(() => rmSync(root, { recursive: true, force: true }));

function fixture() {
  mkdirSync(join(root, ".well-known"), { recursive: true });
  writeFileSync(
    join(root, "_headers"),
    "# internal\n/*\n  Cache-Control: public\n"
  );
  writeFileSync(join(root, "_redirects"), "/old /new/ 301\n");
  writeFileSync(join(root, ".well-known/api-catalog"), "abc");
  writeFileSync(join(root, "index.html"), "secret body");
  return () => manifest(root, sha, "abc12345-1234-1234-1234-123456789abc");
}

it("tracks build bytes deterministically without asserting edge coverage", () => {
  const read = fixture();
  const data = read();
  expect(data).toEqual(read());
  expect(data.complete).toBe(false);
  expect(() => simulate(data, data)).toThrow();
  expect(JSON.stringify(data)).not.toMatch(/secret body|internal/);
  expect(data.artifacts).toContainEqual(
    expect.objectContaining({
      path: ".well-known/api-catalog",
      sha256:
        "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",
    })
  );
  expect(data.artifacts).toContainEqual(
    expect.objectContaining({ route: "/" })
  );
  expect(data.redirects).toEqual(["/old /new/ 301"]);
  expect(data.headers).toEqual([
    "/*",
    {
      name: "cache-control",
      valueSha256: expect.stringMatching(/^[a-f0-9]{64}$/),
    },
  ]);
  writeFileSync(join(root, "index.html"), "changed");
  expect(read()).not.toEqual(data);
});

it("rejects symlinks and missing or invalid identity", () => {
  const read = fixture();
  expect(() => manifest(root, sha, "")).toThrow();
  expect(() =>
    manifest(root, "HEAD", "abc12345-1234-1234-1234-123456789abc")
  ).toThrow();
  symlinkSync("index.html", join(root, "alias"));
  expect(read).toThrow();
});

it("rejects private directives, redirect queries and hidden inputs", () => {
  const read = fixture();
  writeFileSync(join(root, "_headers"), "/*\n  Set-Cookie: sensitive");
  expect(read).toThrow();
  fixture();
  writeFileSync(join(root, "_redirects"), "/old /new?token=secret 302");
  expect(read).toThrow();
  fixture();
  writeFileSync(join(root, ".env"), "secret");
  expect(read).toThrow();
});

it("binds independent observations to the declared deployment and requires coverage", () => {
  const build = fixture()();
  const origin = "https://monedario.cl";
  const responses = ["/", "/.well-known/api-catalog", "/old"].map(path => ({
    url: origin + path,
    variant: "identity",
    status: 200,
    headers: {},
    sha256: "1".repeat(64),
  }));
  const a = {
    origin,
    sha,
    id: build.id,
    complete: true,
    status: "success",
    environment: "production",
    completedAt: "2026-12-11T00:00:00Z",
    responses,
  };
  const b = {
    ...a,
    id: "abcdef12-1234-1234-1234-123456789abc",
    completedAt: "2026-12-12T00:00:00Z",
  };
  const next = { ...build, id: b.id };
  expect(() => compareObserved(build, a, build, b)).toThrow();
  expect(() =>
    compareObserved(build, a, next, { ...b, responses: responses.slice(0, 2) })
  ).toThrow();
  expect(() =>
    compareObserved(build, a, next, { ...b, complete: false })
  ).toThrow();
  expect(compareObserved(build, a, next, b).changes).toEqual([]);
});
