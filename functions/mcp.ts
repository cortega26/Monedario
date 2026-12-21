/**
 * Cloudflare Pages Function para `/mcp` (ADR-20261221).
 *
 * Servidor MCP Streamable HTTP (JSON-RPC 2.0, protocolo 2025-03-26) sin estado
 * y de solo lectura. Expone indicadores públicos de Chile y conversiones UF/UTM
 * respaldados únicamente por el artefacto estático `/api/indicadores-hoy.json`
 * servido desde `env.ASSETS` (cero red externa, cero estado compartido y cero
 * registro de entradas financieras del usuario).
 */

export interface McpAssetsBinding {
  fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response>;
}

export interface McpFunctionContext {
  request: Request;
  env: {
    ASSETS: McpAssetsBinding;
  };
}

interface IndicadorEntry {
  label: string;
  value: string;
  title: string;
  delta: { text: string; direction: "up" | "down" } | null;
}

interface IndicadoresHoyPayload {
  generatedAt: string;
  source: "live" | "snapshot" | "fallback";
  indicators: {
    uf: IndicadorEntry;
    utm: IndicadorEntry;
    dolar?: IndicadorEntry;
  };
}

interface JsonRpcRequest {
  jsonrpc: "2.0";
  id?: string | number | null;
  method: string;
  params?: Record<string, unknown>;
}

const PROTOCOL_VERSION = "2025-03-26";
const SERVER_NAME = "cl.monedario/indicadores";
const SERVER_VERSION = "1.0.0";
const MAX_BODY_BYTES = 16_384;
const DISCLAIMER =
  "Valores referenciales del snapshot publicado por Monedario; no constituyen asesoría financiera personalizada.";

const MCP_TOOLS = [
  {
    name: "get_indicadores_economicos_chile",
    title: "Indicadores económicos de Chile (UF, UTM, dólar)",
    description:
      "Obtiene UF, UTM y dólar observado publicados en el snapshot público /api/indicadores-hoy.json de Monedario con valor numérico, formato es-CL, atribución y fecha de build.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  {
    name: "convertir_uf_clp",
    title: "Convertir entre UF y pesos chilenos (CLP)",
    description:
      "Convierte un monto entre Unidad de Fomento (UF) y pesos chilenos (CLP) usando la UF vigente publicada en /api/indicadores-hoy.json.",
    inputSchema: {
      type: "object",
      properties: {
        monto: {
          type: "number",
          minimum: 0,
          description: "Monto numérico mayor o igual a 0 a convertir.",
        },
        direccion: {
          type: "string",
          enum: ["uf_a_clp", "clp_a_uf"],
          description: "Dirección de conversión: uf_a_clp o clp_a_uf.",
        },
      },
      required: ["monto", "direccion"],
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  {
    name: "convertir_utm_clp",
    title: "Convertir entre UTM y pesos chilenos (CLP)",
    description:
      "Convierte un monto entre Unidad Tributaria Mensual (UTM) y pesos chilenos (CLP) usando la UTM vigente publicada en /api/indicadores-hoy.json.",
    inputSchema: {
      type: "object",
      properties: {
        monto: {
          type: "number",
          minimum: 0,
          description: "Monto numérico mayor o igual a 0 a convertir.",
        },
        direccion: {
          type: "string",
          enum: ["utm_a_clp", "clp_a_utm"],
          description: "Dirección de conversión: utm_a_clp o clp_a_utm.",
        },
      },
      required: ["monto", "direccion"],
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
] as const;

function parseEsClCurrency(raw: string): number | null {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (!/^\$\d{1,3}(?:\.\d{3})*(?:,\d+)?$/.test(trimmed)) return null;
  const value = Number(trimmed.slice(1).replace(/\./g, "").replace(",", "."));
  return Number.isFinite(value) && value > 0 ? value : null;
}

function convertUnit(
  amount: number,
  unitValueClp: number,
  toClp: boolean
): number {
  if (!Number.isFinite(amount) || amount < 0) {
    throw new Error("El monto debe ser un número finito mayor o igual a 0.");
  }
  if (!Number.isFinite(unitValueClp) || unitValueClp <= 0) {
    throw new Error("El valor de referencia en CLP debe ser mayor que 0.");
  }
  return toClp
    ? Math.round(amount * unitValueClp)
    : Number((amount / unitValueClp).toFixed(4));
}

function baseHeaders(extra: Record<string, string> = {}): Headers {
  const headers = new Headers({
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers":
      "Content-Type, Accept, MCP-Protocol-Version, Mcp-Session-Id",
    "Cache-Control": "no-store",
    "X-Robots-Tag": "noindex",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload",
    ...extra,
  });
  return headers;
}

function jsonRpcResult(
  id: string | number | null,
  result: Record<string, unknown>,
  status = 200
): Response {
  return new Response(JSON.stringify({ jsonrpc: "2.0", id, result }), {
    status,
    headers: baseHeaders({ "Content-Type": "application/json; charset=utf-8" }),
  });
}

function jsonRpcError(
  id: string | number | null,
  code: number,
  message: string,
  status = 200
): Response {
  return new Response(
    JSON.stringify({ jsonrpc: "2.0", id, error: { code, message } }),
    {
      status,
      headers: baseHeaders({
        "Content-Type": "application/json; charset=utf-8",
      }),
    }
  );
}

async function readBoundedText(
  request: Request,
  limitBytes: number
): Promise<{ ok: true; text: string } | { ok: false; status: number }> {
  const declaredLength = request.headers.get("content-length");
  if (declaredLength !== null) {
    const parsedLength = Number(declaredLength);
    if (Number.isFinite(parsedLength) && parsedLength > limitBytes) {
      return { ok: false, status: 413 };
    }
  }

  if (!request.body) {
    return { ok: true, text: "" };
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (!value) continue;
    total += value.byteLength;
    if (total > limitBytes) {
      await reader.cancel();
      return { ok: false, status: 413 };
    }
    chunks.push(value);
  }

  const merged = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return { ok: true, text: new TextDecoder().decode(merged) };
}

async function loadIndicadores(
  context: McpFunctionContext
): Promise<IndicadoresHoyPayload> {
  const url = new URL("/api/indicadores-hoy.json", context.request.url);
  const response = await context.env.ASSETS.fetch(
    new Request(url.toString(), { method: "GET" })
  );
  if (!response.ok) {
    throw new Error(`No se pudo cargar /api/indicadores-hoy.json (${response.status}).`);
  }
  return (await response.json()) as IndicadoresHoyPayload;
}

async function executeTool(
  toolName: string,
  args: Record<string, unknown>,
  context: McpFunctionContext
): Promise<Record<string, unknown>> {
  const data = await loadIndicadores(context);

  if (toolName === "get_indicadores_economicos_chile") {
    return {
      generatedAt: data.generatedAt,
      source: data.source,
      uf: {
        ...data.indicators.uf,
        numericValueClp: parseEsClCurrency(data.indicators.uf.value),
      },
      utm: {
        ...data.indicators.utm,
        numericValueClp: parseEsClCurrency(data.indicators.utm.value),
      },
      dolar: data.indicators.dolar
        ? {
            ...data.indicators.dolar,
            numericValueClp: parseEsClCurrency(data.indicators.dolar.value),
          }
        : null,
      disclaimer: DISCLAIMER,
    };
  }

  if (toolName === "convertir_uf_clp") {
    const monto = Number(args.monto);
    const direccion = args.direccion;
    if (direccion !== "uf_a_clp" && direccion !== "clp_a_uf") {
      throw new Error("direccion debe ser 'uf_a_clp' o 'clp_a_uf'.");
    }
    const ufValue = parseEsClCurrency(data.indicators.uf.value);
    if (ufValue === null) {
      throw new Error("No se pudo interpretar el valor de la UF.");
    }
    const toClp = direccion === "uf_a_clp";
    return {
      montoEntrada: monto,
      unidadEntrada: toClp ? "UF" : "CLP",
      resultado: convertUnit(monto, ufValue, toClp),
      unidadResultado: toClp ? "CLP" : "UF",
      ufReferenciaClp: ufValue,
      referencia: data.indicators.uf.title,
      source: data.source,
      generatedAt: data.generatedAt,
      disclaimer: DISCLAIMER,
    };
  }

  if (toolName === "convertir_utm_clp") {
    const monto = Number(args.monto);
    const direccion = args.direccion;
    if (direccion !== "utm_a_clp" && direccion !== "clp_a_utm") {
      throw new Error("direccion debe ser 'utm_a_clp' o 'clp_a_utm'.");
    }
    const utmValue = parseEsClCurrency(data.indicators.utm.value);
    if (utmValue === null) {
      throw new Error("No se pudo interpretar el valor de la UTM.");
    }
    const toClp = direccion === "utm_a_clp";
    return {
      montoEntrada: monto,
      unidadEntrada: toClp ? "UTM" : "CLP",
      resultado: convertUnit(monto, utmValue, toClp),
      unidadResultado: toClp ? "CLP" : "UTM",
      utmReferenciaClp: utmValue,
      referencia: data.indicators.utm.title,
      source: data.source,
      generatedAt: data.generatedAt,
      disclaimer: DISCLAIMER,
    };
  }

  throw new Error(`Herramienta desconocida: ${toolName}`);
}

export async function onRequest(
  context: McpFunctionContext
): Promise<Response> {
  const { method } = context.request;

  if (method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: baseHeaders({ "Access-Control-Max-Age": "86400" }),
    });
  }

  if (method !== "POST") {
    return new Response(
      JSON.stringify({
        error:
          "Use POST for MCP Streamable HTTP JSON-RPC requests. Server Card is at https://monedario.cl/mcp/server-card.",
      }),
      {
        status: 405,
        headers: baseHeaders({
          Allow: "POST, OPTIONS",
          "Content-Type": "application/json; charset=utf-8",
        }),
      }
    );
  }

  const bodyResult = await readBoundedText(context.request, MAX_BODY_BYTES);
  if (!bodyResult.ok) {
    return jsonRpcError(null, -32600, "Request body exceeds 16 KB limit.", 413);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(bodyResult.text);
  } catch {
    return jsonRpcError(null, -32700, "Parse error: invalid JSON.", 400);
  }

  if (
    !parsed ||
    typeof parsed !== "object" ||
    Array.isArray(parsed) ||
    (parsed as JsonRpcRequest).jsonrpc !== "2.0" ||
    typeof (parsed as JsonRpcRequest).method !== "string"
  ) {
    return jsonRpcError(null, -32600, "Invalid JSON-RPC 2.0 request.", 400);
  }

  const rpc = parsed as JsonRpcRequest;
  const hasId = Object.prototype.hasOwnProperty.call(rpc, "id");
  const id = rpc.id ?? null;

  if (!hasId) {
    return new Response(null, { status: 202, headers: baseHeaders() });
  }

  switch (rpc.method) {
    case "initialize":
      return jsonRpcResult(id, {
        protocolVersion: PROTOCOL_VERSION,
        capabilities: {
          tools: { listChanged: false },
        },
        serverInfo: {
          name: SERVER_NAME,
          version: SERVER_VERSION,
        },
        instructions:
          "Herramientas de solo lectura basadas en el snapshot público /api/indicadores-hoy.json de Monedario (Chile). Valores referenciales; no constituyen asesoría financiera.",
      });

    case "ping":
      return jsonRpcResult(id, {});

    case "tools/list":
      return jsonRpcResult(id, { tools: MCP_TOOLS });

    case "tools/call": {
      const params = rpc.params ?? {};
      const toolName = params.name;
      const toolArgs = params.arguments;
      if (typeof toolName !== "string") {
        return jsonRpcError(id, -32602, "Invalid params: missing tool name.");
      }
      if (
        toolArgs !== undefined &&
        (typeof toolArgs !== "object" ||
          toolArgs === null ||
          Array.isArray(toolArgs))
      ) {
        return jsonRpcError(
          id,
          -32602,
          "Invalid params: arguments must be an object."
        );
      }
      const isKnownTool = MCP_TOOLS.some(t => t.name === toolName);
      if (!isKnownTool) {
        return jsonRpcError(id, -32602, `Unknown tool: ${toolName}`);
      }
      try {
        const result = await executeTool(
          toolName,
          (toolArgs as Record<string, unknown> | undefined) ?? {},
          context
        );
        return jsonRpcResult(id, {
          content: [{ type: "text", text: JSON.stringify(result) }],
          structuredContent: result,
          isError: false,
        });
      } catch (error) {
        const message =
          error instanceof Error ? error.message : "Error ejecutando herramienta.";
        return jsonRpcResult(id, {
          content: [{ type: "text", text: message }],
          isError: true,
        });
      }
    }

    default:
      return jsonRpcError(id, -32601, `Method not found: ${rpc.method}`);
  }
}
