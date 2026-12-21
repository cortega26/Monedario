import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it, vi } from "vitest";
import { SITE } from "@/config";
import { getRobotsTxt } from "@/pages/robots.txt";
import {
  buildMonedarioWebMcpTools,
  convertCurrencyUnit,
  parseEsClCurrency,
  registerMonedarioWebMcpTools,
} from "@/scripts/webmcp";
import {
  mergeVaryHeader,
  onRequest as onHomeRequest,
  prefersMarkdown,
} from "../../functions/index";
import { onRequest as onMcpRequest } from "../../functions/mcp";

const ROOT = process.cwd();
const ORIGIN = new URL(SITE.website).origin;
const HOSTNAME = new URL(SITE.website).hostname;

function readText(rel: string): string {
  return readFileSync(path.join(ROOT, rel), "utf8");
}

function parseHeadersBlock(
  headersText: string,
  exactPattern: string
): Map<string, string> {
  const result = new Map<string, string>();
  let active = false;
  for (const line of headersText.split("\n")) {
    if (line.trim() === "" || line.trimStart().startsWith("#")) continue;
    if (!/^\s/.test(line)) {
      active = line.trim() === exactPattern;
      continue;
    }
    if (!active) continue;
    const trimmed = line.trim();
    if (trimmed.startsWith("!")) continue;
    const idx = trimmed.indexOf(":");
    if (idx === -1) continue;
    result.set(trimmed.slice(0, idx).trim().toLowerCase(), trimmed.slice(idx + 1).trim());
  }
  return result;
}

describe("Content Signals en robots.txt (ADR-20261220)", () => {
  const robots = getRobotsTxt(new URL(`${ORIGIN}/sitemap-index.xml`));

  it("declara Content-Signal: search=yes, ai-train=no bajo User-agent: *", () => {
    expect(robots).toMatch(
      /User-agent:\s*\*\n(?:(?:#.*\n)*)Content-Signal:\s*search=yes,\s*ai-train=no\nAllow:\s*\//
    );
  });

  it("no otorga ai-input=yes ni elimina las exclusiones de bots de entrenamiento", () => {
    expect(robots).not.toContain("ai-input=");
    for (const bot of [
      "GPTBot",
      "ClaudeBot",
      "Google-Extended",
      "CCBot",
      "Bytespider",
    ]) {
      expect(robots).toContain(`User-agent: ${bot}`);
    }
  });
});

describe("Agent Skills Discovery RFC v0.2.0 (ADR-20261220)", () => {
  const indexPath = "public/.well-known/agent-skills/index.json";
  const index = JSON.parse(readText(indexPath)) as {
    $schema: string;
    skills: Array<{
      name: string;
      type: string;
      description: string;
      url: string;
      digest: string;
    }>;
  };
  const headersText = readText("public/_headers");

  it("publica un índice válido con $schema v0.2.0 y skills reales con digest SHA-256 exacto", () => {
    expect(index.$schema).toBe(
      "https://schemas.agentskills.io/discovery/0.2.0/schema.json"
    );
    expect(index.skills.length).toBeGreaterThan(0);

    for (const skill of index.skills) {
      expect(skill.name).toMatch(/^[a-z0-9-]+$/);
      expect(skill.type).toBe("skill-md");
      expect(skill.description.length).toBeGreaterThan(20);

      const url = new URL(skill.url);
      expect(url.protocol).toBe("https:");
      expect(url.origin).toBe(ORIGIN);

      const localPath = path.join(ROOT, "public", url.pathname.slice(1));
      expect(existsSync(localPath)).toBe(true);

      const bytes = readFileSync(localPath);
      const expectedDigest = `sha256:${createHash("sha256").update(bytes).digest("hex")}`;
      expect(skill.digest).toBe(expectedDigest);
    }
  });

  it("configura headers exactos con CORS, caché acotada y X-Robots-Tag: noindex", () => {
    const indexHeaders = parseHeadersBlock(
      headersText,
      "/.well-known/agent-skills/index.json"
    );
    expect(indexHeaders.get("content-type")).toBe(
      "application/json; charset=utf-8"
    );
    expect(indexHeaders.get("access-control-allow-origin")).toBe("*");
    expect(indexHeaders.get("x-robots-tag")).toBe("noindex");
    expect(indexHeaders.get("cache-control")).toBe("public, max-age=300");

    const skillHeaders = parseHeadersBlock(
      headersText,
      "/.well-known/agent-skills/indicadores-economicos-chile/SKILL.md"
    );
    expect(skillHeaders.get("content-type")).toBe(
      "text/markdown; charset=utf-8"
    );
    expect(skillHeaders.get("access-control-allow-origin")).toBe("*");
    expect(skillHeaders.get("x-robots-tag")).toBe("noindex");
    expect(skillHeaders.get("cache-control")).toBe("public, max-age=300");
  });
});

describe("ARD /.well-known/ai-catalog.json (ADR-20261220)", () => {
  const catalog = JSON.parse(readText("public/.well-known/ai-catalog.json")) as {
    specVersion: string;
    host: { displayName: string; identifier: string };
    entries: Array<{
      identifier: string;
      displayName: string;
      type: string;
      url?: string;
      data?: unknown;
      description: string;
      representativeQueries: string[];
    }>;
  };
  const headersText = readText("public/_headers");
  const layoutText = readText("src/layouts/Layout.astro");

  it("cumple la estructura ARD 1.0 con URN canónicos, queries y recursos existentes", () => {
    expect(catalog.specVersion).toBe("1.0");
    expect(catalog.host).toEqual({
      displayName: SITE.title,
      identifier: HOSTNAME,
    });
    expect(catalog.entries.length).toBeGreaterThanOrEqual(3);

    const seenIds = new Set<string>();
    for (const entry of catalog.entries) {
      expect(entry.identifier).toMatch(
        new RegExp(`^urn:air:${HOSTNAME.replace(".", "\\.")}:[a-z0-9-]+(?::[a-z0-9-]+)?$`)
      );
      expect(seenIds.has(entry.identifier)).toBe(false);
      seenIds.add(entry.identifier);

      expect(entry.displayName.length).toBeGreaterThan(5);
      expect(entry.type).toMatch(/^[a-z]+\/[a-z0-9.+-]+$/);
      expect(Boolean(entry.url) !== (entry.data !== undefined)).toBe(true);
      expect(entry.representativeQueries.length).toBeGreaterThanOrEqual(2);
      expect(entry.representativeQueries.length).toBeLessThanOrEqual(5);

      const parsed = new URL(entry.url!);
      expect(parsed.origin).toBe(ORIGIN);
      expect(parsed.protocol).toBe("https:");

      const publicFile = path.join(ROOT, "public", parsed.pathname.slice(1));
      const astroEndpoint = path.join(ROOT, "src/pages", `${parsed.pathname.slice(1)}.ts`);
      expect(existsSync(publicFile) || existsSync(astroEndpoint)).toBe(true);
    }
  });

  it("declara Content-Type application/ai-catalog+json, CORS y noindex en _headers", () => {
    const headers = parseHeadersBlock(headersText, "/.well-known/ai-catalog.json");
    expect(headers.get("content-type")).toBe(
      "application/ai-catalog+json; charset=utf-8"
    );
    expect(headers.get("access-control-allow-origin")).toBe("*");
    expect(headers.get("cache-control")).toBe("public, max-age=300");
    expect(headers.get("x-robots-tag")).toBe("noindex");
  });

  it("anuncia rel=ai-catalog en la portada desde Layout.astro", () => {
    expect(layoutText).toContain('rel="ai-catalog"');
    expect(layoutText).toContain('type="application/ai-catalog+json"');
    expect(layoutText).toContain(".well-known/ai-catalog.json");
  });
});

describe("WebMCP local progresivo (src/scripts/webmcp.ts)", () => {
  const samplePayload = {
    generatedAt: "2026-12-20T12:00:00.000Z",
    source: "snapshot" as const,
    indicators: {
      uf: {
        label: "UF · 20 DIC",
        value: "$40.000,50",
        title: "Banco Central de Chile — UF al 20/12/2026",
        delta: { text: "▲ 0,02% vs. 19 DIC", direction: "up" as const },
      },
      utm: {
        label: "UTM · DIC",
        value: "$70.000",
        title: "Banco Central de Chile — UTM DIC",
        delta: null,
      },
      dolar: {
        label: "DÓLAR OBS. · 20 DIC",
        value: "$950,25",
        title: "Banco Central de Chile — Dólar al 20/12/2026",
        delta: null,
      },
    },
  };

  function makeMockFetch(payload = samplePayload, status = 200) {
    return vi.fn(async (input: RequestInfo | URL) => {
      expect(String(input)).toBe("/api/indicadores-hoy.json");
      return {
        ok: status >= 200 && status < 300,
        status,
        json: async () => payload,
      } as unknown as Response;
    }) as unknown as typeof fetch;
  }

  it("parsea correctamente moneda es-CL y rechaza entradas malformadas", () => {
    expect(parseEsClCurrency("$40.000,50")).toBe(40000.5);
    expect(parseEsClCurrency("$70.000")).toBe(70000);
    expect(parseEsClCurrency("$950,25")).toBe(950.25);
    expect(parseEsClCurrency("$0")).toBeNull();
    expect(parseEsClCurrency("40000")).toBeNull();
    expect(parseEsClCurrency("NaN")).toBeNull();
  });

  it("convierte unidades monetarias localmente y valida límites", () => {
    expect(convertCurrencyUnit(2, 40000.5, "to_clp")).toBe(80001);
    expect(convertCurrencyUnit(80001, 40000.5, "from_clp")).toBe(2);
    expect(() => convertCurrencyUnit(-1, 40000, "to_clp")).toThrow();
    expect(() => convertCurrencyUnit(10, 0, "to_clp")).toThrow();
  });

  it("ejecuta las 3 herramientas contra el endpoint local del mismo origen", async () => {
    const fetchMock = makeMockFetch();
    const tools = buildMonedarioWebMcpTools(fetchMock);
    expect(tools.map(t => t.name)).toEqual([
      "get_indicadores_economicos_chile",
      "convertir_uf_clp",
      "convertir_utm_clp",
    ]);

    const indicadores = await tools[0]!.execute({});
    expect((indicadores.uf as { numericValueClp: number }).numericValueClp).toBe(
      40000.5
    );
    expect((indicadores.utm as { numericValueClp: number }).numericValueClp).toBe(
      70000
    );

    const ufToClp = await tools[1]!.execute({
      monto: 10,
      direccion: "uf_a_clp",
    });
    expect(ufToClp).toMatchObject({
      resultado: 400005,
      unidadEntrada: "UF",
      unidadResultado: "CLP",
      ufReferenciaClp: 40000.5,
    });

    const clpToUtm = await tools[2]!.execute({
      monto: 140000,
      direccion: "clp_a_utm",
    });
    expect(clpToUtm).toMatchObject({
      resultado: 2,
      unidadEntrada: "CLP",
      unidadResultado: "UTM",
      utmReferenciaClp: 70000,
    });
  });

  it("registra en window.toolManager con naturalLanguageProperties y AbortSignal", () => {
    const registerTool = vi.fn().mockResolvedValue(undefined);
    const addEventListener = vi.fn();
    const res = registerMonedarioWebMcpTools({
      window: { toolManager: { registerTool }, addEventListener },
      document: { documentElement: { dataset: {} } },
      navigator: {},
      fetchImpl: makeMockFetch(),
    });

    expect(res).toEqual({ surface: "toolManager", count: 3 });
    expect(registerTool).toHaveBeenCalledTimes(3);
    const firstCall = registerTool.mock.calls[0]!;
    expect(firstCall[0]).toHaveProperty("naturalLanguageProperties.title");
    expect(firstCall[1]).toHaveProperty("signal");
    expect(addEventListener).toHaveBeenCalledWith(
      "pagehide",
      expect.any(Function)
    );
  });

  it("cae a document.modelContext y navigator.modelContext con formato plano", () => {
    const docRegister = vi.fn();
    const docRes = registerMonedarioWebMcpTools({
      window: {},
      document: {
        documentElement: { dataset: {} },
        modelContext: { registerTool: docRegister },
      },
      navigator: {},
      fetchImpl: makeMockFetch(),
    });
    expect(docRes).toEqual({ surface: "document", count: 3 });
    expect(docRegister.mock.calls[0]![0]).toHaveProperty("title");

    const navRegister = vi.fn();
    const navRes = registerMonedarioWebMcpTools({
      window: {},
      document: { documentElement: { dataset: {} } },
      navigator: { modelContext: { registerTool: navRegister } },
      fetchImpl: makeMockFetch(),
    });
    expect(navRes).toEqual({ surface: "navigator", count: 3 });
  });

  it("no registra nada en privacyMode ni cuando el navegador no expone WebMCP", () => {
    const registerTool = vi.fn();
    expect(
      registerMonedarioWebMcpTools({
        window: { toolManager: { registerTool } },
        document: { documentElement: { dataset: { privateCompute: "true" } } },
        navigator: {},
      })
    ).toEqual({ surface: null, count: 0 });
    expect(registerTool).not.toHaveBeenCalled();

    expect(
      registerMonedarioWebMcpTools({
        window: {},
        document: { documentElement: { dataset: {} } },
        navigator: {},
      })
    ).toEqual({ surface: null, count: 0 });
  });

  it("Layout.astro suprime webmcp.ts en privacyMode", () => {
    const layoutText = readText("src/layouts/Layout.astro");
    expect(layoutText).toMatch(
      /!privacyMode\s*&&\s*<script\s+src="\.\.\/scripts\/webmcp\.ts"\s*(?:\/>|><\/script>)/
    );
  });
});

describe("Agent Readiness Tier 2: Markdown Negotiation (functions/index.ts)", () => {
  it("evalua Accept segun RFC 9110 (incluyendo q=0 y comodines)", () => {
    expect(prefersMarkdown("text/markdown")).toBe(true);
    expect(prefersMarkdown("text/markdown, text/html;q=0.9")).toBe(true);
    expect(prefersMarkdown("text/markdown;q=0.8, text/html;q=0.8")).toBe(true);
    expect(prefersMarkdown("text/html, text/markdown;q=0.5")).toBe(false);
    expect(prefersMarkdown("text/markdown;q=0, text/html;q=1")).toBe(false);
    expect(prefersMarkdown("text/markdown;q=0")).toBe(false);
    expect(prefersMarkdown("*/*")).toBe(false);
    expect(prefersMarkdown("text/html,application/xhtml+xml")).toBe(false);
    expect(prefersMarkdown(null)).toBe(false);
  });

  it("combina Vary sin duplicar Accept", () => {
    expect(mergeVaryHeader(null, "Accept")).toBe("Accept");
    expect(mergeVaryHeader("Accept-Encoding", "Accept")).toBe(
      "Accept-Encoding, Accept"
    );
    expect(mergeVaryHeader("Accept, Accept-Encoding", "Accept")).toBe(
      "Accept, Accept-Encoding"
    );
  });

  it("sirve /llms.txt como text/markdown con no-store, Vary: Accept y Content-Signal", async () => {
    const assetsFetch = vi.fn(async (input: RequestInfo | URL) => {
      const url = input instanceof Request ? input.url : String(input);
      expect(url).toBe("https://monedario.cl/llms.txt");
      return new Response("# Monedario\n\nContenido Markdown", { status: 200 });
    });
    const next = vi.fn(async () => new Response("<html>home</html>"));

    const res = await onHomeRequest({
      request: new Request("https://monedario.cl/", {
        headers: { Accept: "text/markdown" },
      }),
      env: { ASSETS: { fetch: assetsFetch } },
      next,
    });

    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe(
      "text/markdown; charset=utf-8"
    );
    expect(res.headers.get("vary")).toBe("Accept");
    expect(res.headers.get("content-signal")).toBe("search=yes, ai-train=no");
    expect(res.headers.get("cache-control")).toBe("no-store");
    expect(res.headers.get("link")).toContain('rel="api-catalog"');
    expect(await res.text()).toContain("# Monedario");
    expect(next).not.toHaveBeenCalled();

    const headRes = await onHomeRequest({
      request: new Request("https://monedario.cl/", {
        method: "HEAD",
        headers: { Accept: "text/markdown" },
      }),
      env: { ASSETS: { fetch: assetsFetch } },
      next,
    });
    expect(headRes.status).toBe(200);
    expect(headRes.headers.get("content-type")).toBe(
      "text/markdown; charset=utf-8"
    );
    expect(await headRes.text()).toBe("");
  });

  it("conserva HTML y sus headers de seguridad agregando Vary: Accept por defecto", async () => {
    const assetsFetch = vi.fn();
    const next = vi.fn(
      async () =>
        new Response("<html>home</html>", {
          status: 200,
          headers: {
            "Content-Type": "text/html; charset=utf-8",
            "Content-Security-Policy": "default-src 'self'",
            Vary: "Accept-Encoding",
          },
        })
    );

    const res = await onHomeRequest({
      request: new Request("https://monedario.cl/", {
        headers: { Accept: "text/html,application/xhtml+xml,*/*;q=0.8" },
      }),
      env: { ASSETS: { fetch: assetsFetch } },
      next,
    });

    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe("text/html; charset=utf-8");
    expect(res.headers.get("content-security-policy")).toBe(
      "default-src 'self'"
    );
    expect(res.headers.get("vary")).toBe("Accept-Encoding, Accept");
    expect(await res.text()).toBe("<html>home</html>");
    expect(assetsFetch).not.toHaveBeenCalled();
  });
});

describe("Agent Readiness Tier 2: MCP Server Card SEP-2127 y /mcp", () => {
  const sampleIndicadores = {
    generatedAt: "2026-12-21T12:00:00.000Z",
    source: "snapshot" as const,
    indicators: {
      uf: {
        label: "UF · 21 DIC",
        value: "$40.000,50",
        title: "Banco Central de Chile — UF al 21/12/2026",
        delta: null,
      },
      utm: {
        label: "UTM · DIC",
        value: "$70.000",
        title: "Banco Central de Chile — UTM DIC",
        delta: null,
      },
    },
  };

  function makeMcpContext(request: Request) {
    const fetchAssets = vi.fn(async (input: RequestInfo | URL) => {
      const url = input instanceof Request ? input.url : String(input);
      expect(url).toBe("https://monedario.cl/api/indicadores-hoy.json");
      return new Response(JSON.stringify(sampleIndicadores), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    });
    return { request, env: { ASSETS: { fetch: fetchAssets } } };
  }

  it("publica public/mcp/server-card conforme a SEP-2127, enlazada en ai-catalog y con headers exactos", () => {
    const card = JSON.parse(readText("public/mcp/server-card")) as Record<
      string,
      unknown
    >;
    expect(card.$schema).toBe(
      "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json"
    );
    expect(card.name).toBe("cl.monedario/indicadores");
    expect(typeof card.version).toBe("string");
    expect((card.description as string).length).toBeLessThanOrEqual(100);
    expect(card.remotes).toEqual([
      { type: "streamable-http", url: `${ORIGIN}/mcp` },
    ]);
    expect(card).not.toHaveProperty("tools");
    expect(card).not.toHaveProperty("resources");
    expect(card).not.toHaveProperty("prompts");

    const aiCatalog = JSON.parse(
      readText("public/.well-known/ai-catalog.json")
    ) as { entries: Array<{ type: string; url: string }> };
    expect(
      aiCatalog.entries.some(
        e =>
          e.type === "application/mcp-server-card+json" &&
          e.url === `${ORIGIN}/mcp/server-card`
      )
    ).toBe(true);

    const headers = parseHeadersBlock(
      readText("public/_headers"),
      "/mcp/server-card"
    );
    expect(headers.get("content-type")).toBe(
      "application/mcp-server-card+json; charset=utf-8"
    );
    expect(headers.get("access-control-allow-origin")).toBe("*");
    expect(headers.get("cache-control")).toBe("public, max-age=3600");
    expect(headers.get("x-robots-tag")).toBe("noindex");
  });

  it("acota public/_routes.json exclusivamente a / y /mcp", () => {
    const routes = JSON.parse(readText("public/_routes.json")) as {
      version: number;
      include: string[];
      exclude: string[];
    };
    expect(routes).toEqual({
      version: 1,
      include: ["/", "/mcp"],
      exclude: [],
    });
  });

  it("responde OPTIONS (204), GET (405) y notificaciones JSON-RPC (202)", async () => {
    const optRes = await onMcpRequest(
      makeMcpContext(
        new Request("https://monedario.cl/mcp", { method: "OPTIONS" })
      )
    );
    expect(optRes.status).toBe(204);
    expect(optRes.headers.get("access-control-allow-origin")).toBe("*");

    const getRes = await onMcpRequest(
      makeMcpContext(new Request("https://monedario.cl/mcp", { method: "GET" }))
    );
    expect(getRes.status).toBe(405);
    expect(getRes.headers.get("allow")).toContain("POST");

    const notifRes = await onMcpRequest(
      makeMcpContext(
        new Request("https://monedario.cl/mcp", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            jsonrpc: "2.0",
            method: "notifications/initialized",
          }),
        })
      )
    );
    expect(notifRes.status).toBe(202);
  });

  it("soporta initialize, ping, tools/list y tools/call en Streamable HTTP", async () => {
    const post = async (body: unknown) => {
      const res = await onMcpRequest(
        makeMcpContext(
          new Request("https://monedario.cl/mcp", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
          })
        )
      );
      return { res, json: (await res.json()) as Record<string, unknown> };
    };

    const init = await post({
      jsonrpc: "2.0",
      id: 1,
      method: "initialize",
      params: { protocolVersion: "2025-03-26" },
    });
    expect(init.res.status).toBe(200);
    expect(init.json.result).toMatchObject({
      protocolVersion: "2025-03-26",
      serverInfo: { name: "cl.monedario/indicadores", version: "1.0.0" },
    });

    const ping = await post({ jsonrpc: "2.0", id: 2, method: "ping" });
    expect(ping.json.result).toEqual({});

    const list = await post({ jsonrpc: "2.0", id: 3, method: "tools/list" });
    const tools = (list.json.result as { tools: Array<{ name: string }> })
      .tools;
    expect(tools.map(t => t.name)).toEqual([
      "get_indicadores_economicos_chile",
      "convertir_uf_clp",
      "convertir_utm_clp",
    ]);

    const callUf = await post({
      jsonrpc: "2.0",
      id: 4,
      method: "tools/call",
      params: {
        name: "convertir_uf_clp",
        arguments: { monto: 2, direccion: "uf_a_clp" },
      },
    });
    expect(callUf.json.result).toMatchObject({
      isError: false,
      structuredContent: {
        resultado: 80001,
        unidadEntrada: "UF",
        unidadResultado: "CLP",
      },
    });

    const callInd = await post({
      jsonrpc: "2.0",
      id: 5,
      method: "tools/call",
      params: { name: "get_indicadores_economicos_chile", arguments: {} },
    });
    expect(callInd.json.result).toMatchObject({
      isError: false,
      structuredContent: {
        source: "snapshot",
        uf: { numericValueClp: 40000.5 },
        utm: { numericValueClp: 70000 },
      },
    });
  });

  it("rechaza JSON inválido, métodos desconocidos y payloads sobre 16 KB", async () => {
    const badJson = await onMcpRequest(
      makeMcpContext(
        new Request("https://monedario.cl/mcp", {
          method: "POST",
          body: "{not-json",
        })
      )
    );
    expect(badJson.status).toBe(400);
    expect(((await badJson.json()) as { error: { code: number } }).error.code).toBe(
      -32700
    );

    const unknownMethod = await onMcpRequest(
      makeMcpContext(
        new Request("https://monedario.cl/mcp", {
          method: "POST",
          body: JSON.stringify({ jsonrpc: "2.0", id: 9, method: "foo/bar" }),
        })
      )
    );
    expect(
      ((await unknownMethod.json()) as { error: { code: number } }).error.code
    ).toBe(-32601);

    const oversized = await onMcpRequest(
      makeMcpContext(
        new Request("https://monedario.cl/mcp", {
          method: "POST",
          body: "x".repeat(20_000),
        })
      )
    );
    expect(oversized.status).toBe(413);
  });
});
