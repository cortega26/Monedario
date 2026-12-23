/**
 * Registro progresivo de herramientas WebMCP de solo lectura y cálculo local
 * (ADR-20261220). No realiza llamadas externas ni transmite datos financieros
 * fuera del navegador (INVARIANT.PRIVACY.NO_FINANCIAL_EGRESS).
 */

export interface IndicadorEntry {
  label: string;
  value: string;
  title: string;
  delta: { text: string; direction: "up" | "down" } | null;
}

export interface IndicadoresHoyPayload {
  generatedAt: string;
  source: "live" | "snapshot" | "fallback";
  indicators: {
    uf: IndicadorEntry;
    utm: IndicadorEntry;
    dolar?: IndicadorEntry;
  };
}

export interface WebMcpToolAnnotations {
  readOnlyHint: boolean;
  idempotentHint: boolean;
  openWorldHint: boolean;
}

export interface WebMcpToolDefinition {
  name: string;
  title: string;
  description: string;
  inputSchema: Record<string, unknown>;
  outputSchema: Record<string, unknown>;
  annotations: WebMcpToolAnnotations;
  execute: (args: Record<string, unknown>) => Promise<Record<string, unknown>>;
}

interface RegisterToolOptions {
  signal?: AbortSignal;
}

interface WindowToolManager {
  registerTool: (
    tool: {
      name: string;
      naturalLanguageProperties: {
        title: string;
        description: string;
        inputSchema: Record<string, unknown>;
        outputSchema: Record<string, unknown>;
        annotations: WebMcpToolAnnotations;
      };
      execute: WebMcpToolDefinition["execute"];
    },
    options?: RegisterToolOptions
  ) => unknown;
}

interface FlatModelContext {
  registerTool: (
    tool: WebMcpToolDefinition,
    options?: RegisterToolOptions
  ) => unknown;
}

export interface WebMcpEnvironment {
  window?: {
    toolManager?: WindowToolManager;
    addEventListener?: (type: string, listener: () => void) => void;
  };
  document?: {
    documentElement?: { dataset?: { privateCompute?: string } };
    modelContext?: FlatModelContext;
  };
  navigator?: {
    modelContext?: FlatModelContext;
  };
  fetchImpl?: typeof fetch;
}

const DISCLAIMER =
  "Valores referenciales del snapshot publicado por Monedario; no constituyen asesoría financiera personalizada.";
const INDICADORES_ENDPOINT = "/api/indicadores-hoy.json";

/**
 * Parsea un string monetario en formato es-CL (p. ej. "$39.841,72" o "$69.751")
 * a número finito positivo. Devuelve null si el formato no es válido.
 */
export function parseEsClCurrency(raw: string): number | null {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (!/^\$\d{1,3}(?:\.\d{3})*(?:,\d+)?$/.test(trimmed)) return null;
  const normalized = trimmed.slice(1).replace(/\./g, "").replace(",", ".");
  const value = Number(normalized);
  return Number.isFinite(value) && value > 0 ? value : null;
}

export function convertCurrencyUnit(
  amount: number,
  unitValueClp: number,
  direction: "to_clp" | "from_clp"
): number {
  if (!Number.isFinite(amount) || amount < 0) {
    throw new Error("El monto debe ser un número finito mayor o igual a 0.");
  }
  if (!Number.isFinite(unitValueClp) || unitValueClp <= 0) {
    throw new Error("El valor de referencia en CLP debe ser mayor que 0.");
  }
  if (direction === "to_clp") {
    return Math.round(amount * unitValueClp);
  }
  return Number((amount / unitValueClp).toFixed(4));
}

async function loadIndicadoresHoy(
  fetchImpl: typeof fetch
): Promise<IndicadoresHoyPayload> {
  const response = await fetchImpl(INDICADORES_ENDPOINT, {
    headers: { Accept: "application/json" },
  });
  if (!response.ok) {
    throw new Error(
      `No se pudieron cargar los indicadores (${response.status}).`
    );
  }
  return (await response.json()) as IndicadoresHoyPayload;
}

export function buildMonedarioWebMcpTools(
  fetchImpl: typeof fetch = fetch
): WebMcpToolDefinition[] {
  return [
    {
      name: "get_indicadores_economicos_chile",
      title: "Indicadores económicos de Chile (UF, UTM, dólar)",
      description:
        "Obtiene UF, UTM y dólar observado publicados en el snapshot público local /api/indicadores-hoy.json con su valor numérico, formato es-CL, atribución y fecha de build.",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      outputSchema: {
        type: "object",
        properties: {
          generatedAt: { type: "string" },
          source: { type: "string" },
          uf: { type: "object" },
          utm: { type: "object" },
          dolar: { type: ["object", "null"] },
          disclaimer: { type: "string" },
        },
        required: ["generatedAt", "source", "uf", "utm", "disclaimer"],
      },
      annotations: {
        readOnlyHint: true,
        idempotentHint: true,
        openWorldHint: false,
      },
      execute: async () => {
        const data = await loadIndicadoresHoy(fetchImpl);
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
      },
    },
    {
      name: "convertir_uf_clp",
      title: "Convertir entre UF y pesos chilenos (CLP)",
      description:
        "Convierte un monto entre Unidad de Fomento (UF) y pesos chilenos (CLP) localmente usando la UF vigente publicada en /api/indicadores-hoy.json.",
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
      outputSchema: {
        type: "object",
        properties: {
          montoEntrada: { type: "number" },
          unidadEntrada: { type: "string" },
          resultado: { type: "number" },
          unidadResultado: { type: "string" },
          ufReferenciaClp: { type: "number" },
          referencia: { type: "string" },
          source: { type: "string" },
          generatedAt: { type: "string" },
          disclaimer: { type: "string" },
        },
        required: [
          "montoEntrada",
          "unidadEntrada",
          "resultado",
          "unidadResultado",
          "ufReferenciaClp",
          "referencia",
          "source",
          "generatedAt",
          "disclaimer",
        ],
      },
      annotations: {
        readOnlyHint: true,
        idempotentHint: true,
        openWorldHint: false,
      },
      execute: async args => {
        const monto = Number(args.monto);
        const direccion = args.direccion;
        if (direccion !== "uf_a_clp" && direccion !== "clp_a_uf") {
          throw new Error("direccion debe ser 'uf_a_clp' o 'clp_a_uf'.");
        }
        const data = await loadIndicadoresHoy(fetchImpl);
        const ufValue = parseEsClCurrency(data.indicators.uf.value);
        if (ufValue === null) {
          throw new Error("No se pudo interpretar el valor de la UF.");
        }
        const toClp = direccion === "uf_a_clp";
        const resultado = convertCurrencyUnit(
          monto,
          ufValue,
          toClp ? "to_clp" : "from_clp"
        );
        return {
          montoEntrada: monto,
          unidadEntrada: toClp ? "UF" : "CLP",
          resultado,
          unidadResultado: toClp ? "CLP" : "UF",
          ufReferenciaClp: ufValue,
          referencia: data.indicators.uf.title,
          source: data.source,
          generatedAt: data.generatedAt,
          disclaimer: DISCLAIMER,
        };
      },
    },
    {
      name: "convertir_utm_clp",
      title: "Convertir entre UTM y pesos chilenos (CLP)",
      description:
        "Convierte un monto entre Unidad Tributaria Mensual (UTM) y pesos chilenos (CLP) localmente usando la UTM vigente publicada en /api/indicadores-hoy.json.",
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
      outputSchema: {
        type: "object",
        properties: {
          montoEntrada: { type: "number" },
          unidadEntrada: { type: "string" },
          resultado: { type: "number" },
          unidadResultado: { type: "string" },
          utmReferenciaClp: { type: "number" },
          referencia: { type: "string" },
          source: { type: "string" },
          generatedAt: { type: "string" },
          disclaimer: { type: "string" },
        },
        required: [
          "montoEntrada",
          "unidadEntrada",
          "resultado",
          "unidadResultado",
          "utmReferenciaClp",
          "referencia",
          "source",
          "generatedAt",
          "disclaimer",
        ],
      },
      annotations: {
        readOnlyHint: true,
        idempotentHint: true,
        openWorldHint: false,
      },
      execute: async args => {
        const monto = Number(args.monto);
        const direccion = args.direccion;
        if (direccion !== "utm_a_clp" && direccion !== "clp_a_utm") {
          throw new Error("direccion debe ser 'utm_a_clp' o 'clp_a_utm'.");
        }
        const data = await loadIndicadoresHoy(fetchImpl);
        const utmValue = parseEsClCurrency(data.indicators.utm.value);
        if (utmValue === null) {
          throw new Error("No se pudo interpretar el valor de la UTM.");
        }
        const toClp = direccion === "utm_a_clp";
        const resultado = convertCurrencyUnit(
          monto,
          utmValue,
          toClp ? "to_clp" : "from_clp"
        );
        return {
          montoEntrada: monto,
          unidadEntrada: toClp ? "UTM" : "CLP",
          resultado,
          unidadResultado: toClp ? "CLP" : "UTM",
          utmReferenciaClp: utmValue,
          referencia: data.indicators.utm.title,
          source: data.source,
          generatedAt: data.generatedAt,
          disclaimer: DISCLAIMER,
        };
      },
    },
  ];
}

export function registerMonedarioWebMcpTools(env: WebMcpEnvironment = {}): {
  surface: "toolManager" | "document" | "navigator" | null;
  count: number;
} {
  const win =
    env.window ??
    (typeof window !== "undefined"
      ? (window as unknown as WebMcpEnvironment["window"])
      : undefined);
  const doc =
    env.document ??
    (typeof document !== "undefined"
      ? (document as unknown as WebMcpEnvironment["document"])
      : undefined);
  const nav =
    env.navigator ??
    (typeof navigator !== "undefined"
      ? (navigator as unknown as WebMcpEnvironment["navigator"])
      : undefined);

  if (doc?.documentElement?.dataset?.privateCompute === "true") {
    return { surface: null, count: 0 };
  }

  const toolManager = win?.toolManager;
  const docContext = doc?.modelContext;
  const navContext = nav?.modelContext;

  const hasToolManager = typeof toolManager?.registerTool === "function";
  const hasDocContext = typeof docContext?.registerTool === "function";
  const hasNavContext = typeof navContext?.registerTool === "function";

  if (!hasToolManager && !hasDocContext && !hasNavContext) {
    return { surface: null, count: 0 };
  }

  const fetchImpl = env.fetchImpl ?? globalThis.fetch.bind(globalThis);
  const tools = buildMonedarioWebMcpTools(fetchImpl);
  const controller =
    typeof AbortController !== "undefined" ? new AbortController() : undefined;
  const options = controller ? { signal: controller.signal } : undefined;

  if (controller && typeof win?.addEventListener === "function") {
    win.addEventListener("pagehide", () => controller.abort());
  }

  let registered = 0;

  if (hasToolManager && toolManager) {
    for (const tool of tools) {
      try {
        const result = toolManager.registerTool(
          {
            name: tool.name,
            naturalLanguageProperties: {
              title: tool.title,
              description: tool.description,
              inputSchema: tool.inputSchema,
              outputSchema: tool.outputSchema,
              annotations: tool.annotations,
            },
            execute: tool.execute,
          },
          options
        );
        void Promise.resolve(result).catch(() => {});
        registered += 1;
      } catch {
        // Ignorar errores de APIs experimentales para no degradar la carga.
      }
    }
    return { surface: "toolManager", count: registered };
  }

  const flatContext = hasDocContext ? docContext : navContext;
  const surface = hasDocContext ? "document" : "navigator";
  if (flatContext) {
    for (const tool of tools) {
      try {
        const result = flatContext.registerTool(tool, options);
        void Promise.resolve(result).catch(() => {});
        registered += 1;
      } catch {
        // Ignorar errores de APIs experimentales para no degradar la carga.
      }
    }
  }

  return { surface, count: registered };
}

if (typeof window !== "undefined") {
  registerMonedarioWebMcpTools();
}
