import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { SITE } from "@/config";

// El handler real de /api/indicadores-hoy.json se ejecuta contra distintos
// snapshots; solo se sustituye la frontera de datos económicos (sin refactor).
vi.mock("@/application/use-cases/GetEconomicParameters", () => ({
  getEconomicParameters: vi.fn(),
}));

import { getEconomicParameters } from "@/application/use-cases/GetEconomicParameters";
import { GET } from "@/pages/api/indicadores-hoy.json";

// ── Fixtures de archivos publicados ──────────────────────────────────────────

const ROOT = process.cwd();
const ORIGIN = new URL(SITE.website).origin;
const HOME_PATH = "/";
const CATALOG_PATH = "/.well-known/api-catalog";
const OPENAPI_PATH = "/api/indicadores-hoy.openapi.json";
const API_PATH = "/api/indicadores-hoy.json";
const LINKSET_CONTENT_TYPE =
  'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"';
const HOME_API_CATALOG_LINK =
  `<${ORIGIN}${CATALOG_PATH}>; rel="api-catalog"; type="application/linkset+json"`;

/** Únicas APIs verificadas como públicas y de solo lectura (RFC 9727, ADR-20261209). */
const ALLOWED_PUBLIC_APIS: readonly string[] = [API_PATH];
/**
 * Superficies que NUNCA deben anunciarse: monitoreo operativo, feed interno de
 * calculadora y colectores. Si una de ellas se vuelve pública a propósito, hay
 * que revisarla y moverla a ALLOWED_PUBLIC_APIS con su propio contrato.
 */
const PRIVATE_OR_INTERNAL: readonly string[] = [
  "/api/deploy-health.json",
  "/api/uf-historico-lookup.json",
];
const ALLOWED_RELATIONS = new Set([
  "anchor",
  "service-desc",
  "service-doc",
  "service-meta",
  "status",
  "item",
]);

function readText(rel: string): string {
  return readFileSync(path.join(ROOT, rel), "utf8");
}

const catalog = JSON.parse(readText("public/.well-known/api-catalog"));
const openapi = JSON.parse(readText("public/api/indicadores-hoy.openapi.json"));
const headersText = readText("public/_headers");
const docPageText = readText("src/pages/como-usamos-los-datos.astro");

// ── _headers: bloques por ruta ───────────────────────────────────────────────

type HeaderEntry = { name: string; value: string };
type HeaderBlock = {
  pattern: string;
  headers: Map<string, string>;
  entries: HeaderEntry[];
};

function parseHeaders(text: string): HeaderBlock[] {
  const blocks: HeaderBlock[] = [];
  let current: HeaderBlock | null = null;
  for (const line of text.split("\n")) {
    if (line.trim() === "" || line.trimStart().startsWith("#")) continue;
    if (!/^\s/.test(line)) {
      current = {
        pattern: line.trim(),
        headers: new Map(),
        entries: [],
      };
      blocks.push(current);
      continue;
    }
    const trimmed = line.trim();
    if (!current || trimmed.startsWith("!")) continue;
    const idx = trimmed.indexOf(":");
    const name = trimmed.slice(0, idx).trim().toLowerCase();
    const value = trimmed.slice(idx + 1).trim();
    current.entries.push({ name, value });
    current.headers.set(name, value);
  }
  return blocks;
}

function patternMatches(pattern: string, pathname: string): boolean {
  const regex = new RegExp(
    `^${pattern
      .split("*")
      .map(part => part.replace(/[.+?^${}()|[\]\\]/g, "\\$&"))
      .join(".*")}$`
  );
  return regex.test(pathname);
}

function headerBlocksFor(pathname: string): HeaderBlock[] {
  return parseHeaders(headersText).filter(block =>
    patternMatches(block.pattern, pathname)
  );
}

function headerValuesFor(
  text: string,
  pathname: string,
  name: string
): string[] {
  return parseHeaders(text)
    .filter(block => patternMatches(block.pattern, pathname))
    .flatMap(block =>
      block.entries
        .filter(entry => entry.name === name.toLowerCase())
        .map(entry => entry.value)
    );
}

// ── Validación del catálogo (RFC 9727 Apéndice A.1 / RFC 9264) ───────────────

function fileForUrl(url: URL): string {
  return url.pathname.endsWith("/")
    ? `src/pages${url.pathname.slice(0, -1)}.astro`
    : `public${url.pathname}`;
}

function validateCatalog(doc: unknown, origin: string): string[] {
  const errors: string[] = [];
  const linkset = (doc as { linkset?: unknown } | null)?.linkset;
  if (!Array.isArray(linkset) || linkset.length === 0) {
    return ["linkset debe ser un arreglo no vacío"];
  }
  for (const context of linkset as Record<string, unknown>[]) {
    const anchor = context.anchor;
    if (typeof anchor !== "string") {
      errors.push("cada contexto necesita un anchor string");
      continue;
    }
    let anchorUrl: URL;
    try {
      anchorUrl = new URL(anchor);
    } catch {
      errors.push(`anchor no es una URL absoluta: ${anchor}`);
      continue;
    }
    if (anchorUrl.origin !== origin || anchorUrl.protocol !== "https:") {
      errors.push(`anchor fuera del origen HTTPS canónico: ${anchor}`);
    }
    if (PRIVATE_OR_INTERNAL.includes(anchorUrl.pathname)) {
      errors.push(`anchor apunta a una superficie interna: ${anchor}`);
    } else if (!ALLOWED_PUBLIC_APIS.includes(anchorUrl.pathname)) {
      errors.push(`anchor no está en la lista de APIs públicas: ${anchor}`);
    }
    if (!existsSync(path.join(ROOT, `src/pages${anchorUrl.pathname}.ts`))) {
      errors.push(`anchor sin ruta en src/pages: ${anchor}`);
    }
    for (const [relation, targets] of Object.entries(context)) {
      if (relation === "anchor") continue;
      if (!ALLOWED_RELATIONS.has(relation)) {
        errors.push(`relación desconocida: ${relation}`);
        continue;
      }
      if (!Array.isArray(targets) || targets.length === 0) {
        errors.push(`${relation} debe ser un arreglo no vacío`);
        continue;
      }
      for (const target of targets as Record<string, unknown>[]) {
        if (typeof target.href !== "string" || typeof target.type !== "string") {
          errors.push(`${relation} necesita href y type string`);
          continue;
        }
        let href: URL;
        try {
          href = new URL(target.href);
        } catch {
          errors.push(`${relation} href no es absoluto: ${target.href}`);
          continue;
        }
        if (href.origin !== origin || href.protocol !== "https:") {
          errors.push(`${relation} href fuera del origen canónico: ${target.href}`);
        }
        if (!existsSync(path.join(ROOT, fileForUrl(href)))) {
          errors.push(`${relation} href sin recurso publicado: ${target.href}`);
        }
      }
    }
    if (!Array.isArray(context["service-desc"])) {
      errors.push(`falta service-desc para ${anchor}`);
    }
    if (!Array.isArray(context["service-doc"])) {
      errors.push(`falta service-doc para ${anchor}`);
    }
  }
  return errors;
}

// ── Mini validador JSON Schema (subconjunto usado por el OpenAPI) ────────────
// Sin dependencias nuevas: soporta $ref local, type (incl. arreglos), enum,
// pattern, format date-time, required y properties.

type Schema = {
  $ref?: string;
  type?: string | string[];
  enum?: unknown[];
  pattern?: string;
  format?: string;
  required?: string[];
  properties?: Record<string, Schema>;
};

function resolveRef(ref: string): Schema {
  const parts = ref.replace(/^#\//, "").split("/");
  let node: unknown = openapi;
  for (const part of parts) node = (node as Record<string, unknown>)[part];
  return node as Schema;
}

function typeOf(value: unknown): string {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  return typeof value;
}

function validate(schema: Schema, value: unknown, at = "$"): string[] {
  const resolved = schema.$ref ? resolveRef(schema.$ref) : schema;
  const errors: string[] = [];
  if (resolved.type) {
    const types = Array.isArray(resolved.type) ? resolved.type : [resolved.type];
    if (!types.includes(typeOf(value))) {
      return [`${at}: tipo ${typeOf(value)} no está en [${types.join(", ")}]`];
    }
  }
  if (resolved.enum && !resolved.enum.includes(value)) {
    errors.push(`${at}: ${JSON.stringify(value)} fuera del enum`);
  }
  if (typeof value === "string") {
    if (resolved.pattern && !new RegExp(resolved.pattern, "u").test(value)) {
      errors.push(`${at}: "${value}" no cumple el pattern`);
    }
    if (
      resolved.format === "date-time" &&
      !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?Z$/.test(value)
    ) {
      errors.push(`${at}: "${value}" no es date-time`);
    }
  }
  if (typeOf(value) === "object") {
    const record = value as Record<string, unknown>;
    for (const key of resolved.required ?? []) {
      if (!(key in record)) errors.push(`${at}: falta la propiedad ${key}`);
    }
    for (const [key, sub] of Object.entries(resolved.properties ?? {})) {
      if (key in record) errors.push(...validate(sub, record[key], `${at}.${key}`));
    }
  }
  return errors;
}

/** Propiedades presentes en el valor que el esquema no documenta (deriva). */
function undocumentedKeys(schema: Schema, value: unknown, at = "$"): string[] {
  const resolved = schema.$ref ? resolveRef(schema.$ref) : schema;
  if (typeOf(value) !== "object" || !resolved.properties) return [];
  const record = value as Record<string, unknown>;
  const errors: string[] = [];
  for (const key of Object.keys(record)) {
    const sub = resolved.properties[key];
    if (!sub) errors.push(`${at}.${key}`);
    else errors.push(...undocumentedKeys(sub, record[key], `${at}.${key}`));
  }
  return errors;
}

function responseSchema(): Schema {
  return openapi.paths[API_PATH].get.responses["200"].content[
    "application/json"
  ].schema;
}

// ── Pruebas ──────────────────────────────────────────────────────────────────

describe("catálogo /.well-known/api-catalog (RFC 9727)", () => {
  it("es un Linkset JSON válido con anclas canónicas y recursos reales", () => {
    expect(validateCatalog(catalog, ORIGIN)).toEqual([]);
    expect(catalog.linkset).toHaveLength(1);
    expect(catalog.linkset[0].anchor).toBe(`${ORIGIN}${API_PATH}`);
  });

  it("deriva sus URLs del sitio configurado (sin hosts hardcodeados distintos)", () => {
    const urls = JSON.stringify(catalog).match(/https?:\/\/[^"]+/g) ?? [];
    expect(urls.length).toBeGreaterThan(0);
    for (const url of urls) expect(new URL(url).origin).toBe(ORIGIN);
  });

  it("declara tipos de medio coherentes con lo que se sirve", () => {
    const context = catalog.linkset[0];
    const desc = context["service-desc"][0];
    const doc = context["service-doc"][0];
    expect(new URL(desc.href).pathname).toBe(OPENAPI_PATH);
    const served = headerBlocksFor(OPENAPI_PATH)
      .map(block => block.headers.get("content-type"))
      .filter((value): value is string => Boolean(value));
    expect(served).toHaveLength(1);
    expect(served[0]!.split(";")[0]).toBe(desc.type);
    expect(doc.type).toBe("text/html");
    expect(doc.href).toBe(`${ORIGIN}/como-usamos-los-datos/#api-indicadores-hoy`);
  });

  it("el ancla de service-doc existe en la página documentada", () => {
    const fragment = new URL(catalog.linkset[0]["service-doc"][0].href).hash;
    expect(docPageText).toContain(`id="${fragment.slice(1)}"`);
  });

  it("no incluye status: no existe un endpoint público de estado", () => {
    expect(catalog.linkset[0]).not.toHaveProperty("status");
  });

  it("rechaza APIs internas, hosts ajenos, URLs relativas y relaciones desconocidas", () => {
    const base = structuredClone(catalog);
    const withAnchor = (anchor: string) => {
      const doc = structuredClone(base);
      doc.linkset[0].anchor = anchor;
      return doc;
    };
    for (const internal of PRIVATE_OR_INTERNAL) {
      expect(
        validateCatalog(withAnchor(`${ORIGIN}${internal}`), ORIGIN).join("\n")
      ).toContain("superficie interna");
    }
    expect(
      validateCatalog(withAnchor("https://example.com/api/indicadores-hoy.json"), ORIGIN)
    ).not.toEqual([]);
    expect(
      validateCatalog(withAnchor(`${ORIGIN}/api/otra.json`), ORIGIN).join("\n")
    ).toContain("lista de APIs públicas");
    expect(validateCatalog(withAnchor("/api/indicadores-hoy.json"), ORIGIN)).not.toEqual([]);

    const relative = structuredClone(base);
    relative.linkset[0]["service-desc"][0].href = OPENAPI_PATH;
    expect(validateCatalog(relative, ORIGIN).join("\n")).toContain("no es absoluto");

    const unknown = structuredClone(base);
    unknown.linkset[0].made_up = [{ href: `${ORIGIN}/`, type: "text/html" }];
    expect(validateCatalog(unknown, ORIGIN).join("\n")).toContain("relación desconocida");

    const missing = structuredClone(base);
    missing.linkset[0]["service-desc"][0].href = `${ORIGIN}/api/no-existe.json`;
    expect(validateCatalog(missing, ORIGIN).join("\n")).toContain("sin recurso publicado");

    expect(validateCatalog({ linkset: [] }, ORIGIN)).not.toEqual([]);
    expect(validateCatalog({}, ORIGIN)).not.toEqual([]);
  });
});

describe("reglas _headers del catálogo", () => {
  it("anuncia una sola vez el catálogo existente desde la regla exacta de inicio", () => {
    const links = headerValuesFor(headersText, HOME_PATH, "link");
    expect(links).toEqual([HOME_API_CATALOG_LINK]);

    const match = /^<([^<>]+)>; rel="api-catalog"; type="application\/linkset\+json"$/.exec(
      links[0]!
    );
    expect(match).not.toBeNull();
    const target = new URL(match![1]!);
    expect(target.protocol).toBe("https:");
    expect(target.origin).toBe(ORIGIN);
    expect(target.pathname).toBe(CATALOG_PATH);
    expect(target.search).toBe("");
    expect(target.hash).toBe("");
    expect(
      existsSync(path.join(ROOT, "public", target.pathname.slice(1)))
    ).toBe(true);

    const exact = headerBlocksFor(HOME_PATH).find(
      block => block.pattern === HOME_PATH
    );
    expect(exact).toBeDefined();
    expect(exact!.headers.get("link")).toBe(HOME_API_CATALOG_LINK);
    expect(exact!.headers.get("cache-control")).toBe("public, max-age=300");
  });

  it("rechaza Link duplicado, inválido o ausente en la página de inicio", () => {
    const rootRule = `# Homepage\n/\n  Cache-Control: public, max-age=300\n  Link: ${HOME_API_CATALOG_LINK}`;
    const duplicate = headersText.replace(
      rootRule,
      `${rootRule}\n  Link: ${HOME_API_CATALOG_LINK}`
    );
    expect(headerValuesFor(duplicate, HOME_PATH, "link")).not.toEqual([
      HOME_API_CATALOG_LINK,
    ]);

    const invalidTarget = headersText.replace(
      HOME_API_CATALOG_LINK,
      `<https://example.com${CATALOG_PATH}>; rel="api-catalog"; type="application/linkset+json"`
    );
    expect(headerValuesFor(invalidTarget, HOME_PATH, "link")).not.toEqual([
      HOME_API_CATALOG_LINK,
    ]);

    const invalidPath = headersText.replace(
      HOME_API_CATALOG_LINK,
      `<${ORIGIN}/api/no-existe.json>; rel="api-catalog"; type="application/linkset+json"`
    );
    expect(headerValuesFor(invalidPath, HOME_PATH, "link")).not.toEqual([
      HOME_API_CATALOG_LINK,
    ]);

    const missing = headersText.replace(`  Link: ${HOME_API_CATALOG_LINK}\n`, "");
    expect(headerValuesFor(missing, HOME_PATH, "link")).not.toEqual([
      HOME_API_CATALOG_LINK,
    ]);
  });

  it("fija Content-Type RFC 9264 con perfil RFC 9727, Link api-catalog y caché acotada", () => {
    const blocks = headerBlocksFor(CATALOG_PATH);
    const exact = blocks.find(block => block.pattern === CATALOG_PATH);
    expect(exact).toBeDefined();
    expect(exact!.headers.get("content-type")).toBe(LINKSET_CONTENT_TYPE);
    expect(exact!.headers.get("link")).toBe(
      `<${ORIGIN}${CATALOG_PATH}>; rel="api-catalog"`
    );
    const cache = exact!.headers.get("cache-control") ?? "";
    const maxAge = Number(/max-age=(\d+)/.exec(cache)?.[1]);
    expect(maxAge).toBeGreaterThan(0);
    expect(maxAge).toBeLessThanOrEqual(3600);
    expect(cache).not.toContain("no-transform");
  });

  it("ninguna otra regla coincidente redefine Content-Type, Cache-Control ni Link", () => {
    const expected: [string, string[]][] = [
      [HOME_PATH, ["link"]],
      [CATALOG_PATH, ["content-type", "cache-control", "link"]],
      [OPENAPI_PATH, ["content-type", "cache-control"]],
    ];
    for (const [pathname, names] of expected) {
      const blocks = headerBlocksFor(pathname);
      for (const name of names) {
        const setters = blocks.filter(block => block.headers.has(name));
        expect(setters.map(block => block.pattern)).toEqual([pathname]);
      }
    }
    // La descripción OpenAPI no duplica el descubrimiento del catálogo.
    expect(
      headerBlocksFor(OPENAPI_PATH).some(block => block.headers.has("link"))
    ).toBe(false);
  });

  it("marca noindex solo los dos documentos técnicos nuevos, sin bloquear su acceso", () => {
    for (const pathname of [CATALOG_PATH, OPENAPI_PATH]) {
      const exact = headerBlocksFor(pathname).find(
        block => block.pattern === pathname
      );
      expect(exact!.headers.get("x-robots-tag")).toBe("noindex");
    }
    // El endpoint de datos y el resto del sitio no cambian su política.
    expect(
      headerBlocksFor(API_PATH).some(block => block.headers.has("x-robots-tag"))
    ).toBe(false);
    const robotsBlocks = parseHeaders(headersText).filter(block =>
      block.headers.has("x-robots-tag")
    );
    expect(robotsBlocks.map(block => block.pattern).sort()).toEqual(
      [
        "/.well-known/agent-skills/index.json",
        "/.well-known/agent-skills/indicadores-economicos-chile/SKILL.md",
        "/.well-known/ai-catalog.json",
        "/.well-known/api-catalog",
        "/api/indicadores-hoy.openapi.json",
        "/mcp/server-card",
        "/og-image",
      ].sort()
    );
  });

  it("conserva los encabezados de seguridad globales y sin CORS", () => {
    const global = headerBlocksFor(CATALOG_PATH).find(block => block.pattern === "/*");
    expect(global).toBeDefined();
    for (const name of [
      "content-security-policy",
      "strict-transport-security",
      "x-content-type-options",
      "x-frame-options",
    ]) {
      expect(global!.headers.has(name)).toBe(true);
    }
    expect(headersText).toContain("! Access-Control-Allow-Origin");
  });

  it("mantiene /* como primer bloque", () => {
    expect(parseHeaders(headersText)[0]!.pattern).toBe("/*");
  });
});

describe("descripción OpenAPI de /api/indicadores-hoy.json", () => {
  it("es un documento OpenAPI 3.x bien formado con servidor canónico y solo GET", () => {
    expect(openapi.openapi).toMatch(/^3\.\d+\.\d+$/);
    expect(openapi.info.title).toBeTruthy();
    expect(openapi.info.version).toBeTruthy();
    expect(openapi.servers).toEqual([{ url: ORIGIN }]);
    expect(Object.keys(openapi.paths)).toEqual([API_PATH]);
    expect(Object.keys(openapi.paths[API_PATH])).toEqual(["get"]);
    const get = openapi.paths[API_PATH].get;
    expect(get.operationId).toBeTruthy();
    expect(Object.keys(get.responses)).toEqual(["200"]);
    expect(openapi.security).toBeUndefined();
    expect(openapi.paths[API_PATH].get.parameters).toBeUndefined();
  });

  it("todas las $ref locales resuelven", () => {
    const refs = JSON.stringify(openapi).match(/"\$ref":\s*"([^"]+)"/g) ?? [];
    expect(refs.length).toBeGreaterThan(0);
    for (const raw of refs) {
      const ref = /"\$ref":\s*"([^"]+)"/.exec(raw)![1]!;
      expect(resolveRef(ref), ref).toBeDefined();
    }
  });

  it("el ejemplo del documento cumple su propio esquema", () => {
    const example =
      openapi.paths[API_PATH].get.responses["200"].content["application/json"].example;
    expect(validate(responseSchema(), example)).toEqual([]);
    expect(undocumentedKeys(responseSchema(), example)).toEqual([]);
  });

  it("no promete garantías que el contrato no establece", () => {
    const text = JSON.stringify(openapi).toLowerCase();
    for (const claim of ["sla garantizado", "rate limit:", "oauth", "apikey"]) {
      expect(text).not.toContain(claim);
    }
  });
});

describe("compatibilidad del esquema con respuestas reales del handler", () => {
  const prev = (valor: number) => ({ valor, fecha: "2026-08-01" });
  const base = {
    uf: 41000.5,
    utm: 72802.4,
    ipc: 0.3,
    lastUpdated: "2026-12-09",
    source: "snapshot" as const,
  };

  async function respond(parameters: Record<string, unknown>) {
    vi.mocked(getEconomicParameters).mockResolvedValue({
      parameters,
      telemetryFlag: "economic_parameters_snapshot",
    } as never);
    const response = await GET({} as never);
    return { response, body: await response.json() };
  }

  beforeEach(() => {
    vi.mocked(getEconomicParameters).mockReset();
  });

  it("snapshot completo con dólar y deltas no nulos", async () => {
    const { response, body } = await respond({
      ...base,
      dolar: 1028.39,
      prev: { uf: prev(40990), utm: prev(72000), dolar: prev(1036) },
    });
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("application/json");
    expect(validate(responseSchema(), body)).toEqual([]);
    expect(undocumentedKeys(responseSchema(), body)).toEqual([]);
    expect(body.indicators.uf.delta.direction).toBe("up");
    expect(body.indicators.dolar.delta.direction).toBe("down");
  });

  it("sin dólar ni valores previos: dolar ausente y delta null", async () => {
    const { body } = await respond(base);
    expect(validate(responseSchema(), body)).toEqual([]);
    expect(undocumentedKeys(responseSchema(), body)).toEqual([]);
    expect(body.indicators).not.toHaveProperty("dolar");
    expect(body.indicators.uf.delta).toBeNull();
    expect(body.indicators.utm.delta).toBeNull();
  });

  it("valores iguales cuentan como up y delta parcial convive con null", async () => {
    const { body } = await respond({
      ...base,
      dolar: 1000,
      prev: { uf: prev(41000.5) },
    });
    expect(validate(responseSchema(), body)).toEqual([]);
    expect(body.indicators.uf.delta.direction).toBe("up");
    expect(body.indicators.utm.delta).toBeNull();
    expect(body.indicators.dolar.delta).toBeNull();
  });

  it("fallback: título de referencia aproximada y source documentado", async () => {
    const { body } = await respond({ ...base, source: "fallback" });
    expect(validate(responseSchema(), body)).toEqual([]);
    expect(body.source).toBe("fallback");
    expect(body.indicators.uf.title).toBe("Valor de referencia aproximado");
  });

  it("live también es un source documentado", async () => {
    const { body } = await respond({ ...base, source: "live" });
    expect(validate(responseSchema(), body)).toEqual([]);
  });

  it("el validador detecta incumplimientos del contrato", async () => {
    const { body } = await respond({ ...base, dolar: 1028.39 });
    type MutablePayload = {
      generatedAt: string;
      source?: string;
      indicators: { uf: { value: unknown; delta: unknown }; utm?: unknown };
    };
    const mutate = (fn: (copy: MutablePayload) => void) => {
      const copy: MutablePayload = structuredClone(body);
      fn(copy);
      return validate(responseSchema(), copy);
    };
    expect(mutate(copy => (copy.indicators.uf.value = 41000.5))).not.toEqual([]);
    expect(mutate(copy => (copy.source = "primary"))).not.toEqual([]);
    expect(mutate(copy => delete copy.source)).not.toEqual([]);
    expect(mutate(copy => delete copy.indicators.utm)).not.toEqual([]);
    expect(mutate(copy => (copy.indicators.uf.delta = { text: "x" }))).not.toEqual([]);
    expect(
      mutate(copy => (copy.indicators.uf.delta = { text: "▲ 1% vs. 1 ENE", direction: "flat" }))
    ).not.toEqual([]);
    expect(mutate(copy => (copy.generatedAt = "ayer"))).not.toEqual([]);
    expect(undocumentedKeys(responseSchema(), { ...body, extra: 1 })).toEqual(["$.extra"]);
  });
});

describe("documentación para personas", () => {
  it("la página documenta endpoint, catálogo, OpenAPI y cada campo del esquema", () => {
    expect(docPageText).toContain('id="api-indicadores-hoy"');
    for (const needle of [
      `GET ${ORIGIN}${API_PATH}`,
      `${ORIGIN}${CATALOG_PATH}`,
      `${ORIGIN}${OPENAPI_PATH}`,
      "RFC 9727",
    ]) {
      expect(docPageText).toContain(needle);
    }
    const schemas = openapi.components.schemas as Record<string, Schema>;
    const fields = new Set<string>();
    const collect = (schema: Schema) => {
      for (const [key, sub] of Object.entries(schema.properties ?? {})) {
        fields.add(key);
        collect(sub);
      }
    };
    for (const schema of Object.values(schemas)) collect(schema);
    for (const field of ["generatedAt", "source", "indicators", "label", "value", "title", "delta", "text", "direction", "dolar"]) {
      expect(fields.has(field), `esquema sin ${field}`).toBe(true);
      expect(docPageText, `página sin ${field}`).toContain(field);
    }
    for (const value of ["snapshot", "live", "fallback", "up", "down"]) {
      expect(docPageText, `página sin ${value}`).toContain(value);
    }
  });

  it("aclara que generatedAt no prueba vigencia y que la información es referencial", () => {
    expect(docPageText).toMatch(/no prueba que los\s+valores estén al día/);
    expect(docPageText).toContain("no constituye asesoría");
    expect(docPageText).toMatch(/no otorga una\s+licencia sobre esos datos/);
  });
});

describe("superficies no anunciadas", () => {
  it("las APIs internas existen pero no aparecen en el catálogo ni en OpenAPI", () => {
    for (const internal of PRIVATE_OR_INTERNAL) {
      expect(existsSync(path.join(ROOT, `src/pages${internal}.ts`))).toBe(true);
      expect(JSON.stringify(catalog)).not.toContain(internal);
      expect(JSON.stringify(openapi)).not.toContain(internal);
    }
  });

  it("todo endpoint de src/pages/api está clasificado como público o interno", () => {
    const known = [...ALLOWED_PUBLIC_APIS, ...PRIVATE_OR_INTERNAL];
    const dir = path.join(ROOT, "src/pages/api");
    const routes = readdirSync(dir).map(file => `/api/${file.replace(/\.ts$/, "")}`);
    expect(routes.filter(route => !known.includes(route))).toEqual([]);
  });
});
