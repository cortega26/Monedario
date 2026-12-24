/**
 * Cloudflare Pages Function para `/` (ADR-20261221).
 *
 * Implementa negociación de contenido `Accept: text/markdown` sin riesgo de
 * envenenamiento de caché HTML en el plan Free de Cloudflare:
 * - Solo se activa en `/` (acotado también por `public/_routes.json`).
 * - Si el cliente solicita explícitamente `text/markdown` con preferencia mayor
 *   o igual a `text/html` (RFC 9110), sirve el artefacto estático `/llms.txt`
 *   con `Content-Type: text/markdown; charset=utf-8`, `Vary: Accept`,
 *   `Content-Signal: search=yes, ai-train=no` y `Cache-Control: no-store`.
 * - En cualquier otro caso devuelve el HTML estático original con todas las
 *   cabeceras de `public/_headers` (CSP con hashes, HSTS, Link) más
 *   `Vary: Accept`.
 */

export interface PagesAssetsBinding {
  fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response>;
}

export interface PagesFunctionContext {
  request: Request;
  env: {
    ASSETS: PagesAssetsBinding;
  };
  next: () => Promise<Response>;
}

const CONTENT_SIGNAL = "search=yes, ai-train=no";
const HOME_API_CATALOG_LINK =
  '<https://monedario.cl/.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"';

function parseQuality(rawParams: string[]): number {
  for (const param of rawParams) {
    const [key, value] = param.split("=").map(part => part.trim());
    if (key?.toLowerCase() === "q" && value !== undefined) {
      const parsed = Number(value);
      if (!Number.isFinite(parsed) || parsed < 0 || parsed > 1) return 0;
      return parsed;
    }
  }
  return 1;
}

/**
 * Determina según RFC 9110 si la cabecera `Accept` solicita explícitamente
 * `text/markdown` con calidad > 0 y prioridad >= `text/html`.
 */
export function prefersMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false;

  let markdownQ: number | null = null;
  let htmlQ = 0;

  for (const part of acceptHeader.split(",")) {
    const segments = part
      .split(";")
      .map(s => s.trim())
      .filter(Boolean);
    if (segments.length === 0) continue;

    const mediaType = segments[0]!.toLowerCase();
    const q = parseQuality(segments.slice(1));

    if (mediaType === "text/markdown") {
      markdownQ = markdownQ === null ? q : Math.max(markdownQ, q);
    } else if (mediaType === "text/html") {
      htmlQ = Math.max(htmlQ, q);
    }
  }

  return markdownQ !== null && markdownQ > 0 && markdownQ >= htmlQ;
}

export function mergeVaryHeader(
  existing: string | null,
  token: string
): string {
  if (!existing || !existing.trim()) return token;
  const parts = existing
    .split(",")
    .map(part => part.trim())
    .filter(Boolean);
  const exists = parts.some(part => part.toLowerCase() === token.toLowerCase());
  return exists ? parts.join(", ") : [...parts, token].join(", ");
}

function buildMarkdownHeaders(): Headers {
  const headers = new Headers();
  headers.set("Content-Type", "text/markdown; charset=utf-8");
  headers.set("Vary", "Accept");
  headers.set("Content-Signal", CONTENT_SIGNAL);
  headers.set("Cache-Control", "no-store");
  headers.set("Link", HOME_API_CATALOG_LINK);
  headers.set(
    "Strict-Transport-Security",
    "max-age=31536000; includeSubDomains; preload"
  );
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("X-Frame-Options", "DENY");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set(
    "Permissions-Policy",
    "accelerometer=(), camera=(), geolocation=(), gyroscope=(), microphone=(), payment=(), usb=()"
  );
  return headers;
}

export async function onRequest(
  context: PagesFunctionContext
): Promise<Response> {
  const { request } = context;
  if (request.method !== "GET" && request.method !== "HEAD") {
    return context.next();
  }

  if (prefersMarkdown(request.headers.get("accept"))) {
    const assetUrl = new URL("/llms.txt", request.url);
    const assetResponse = await context.env.ASSETS.fetch(
      new Request(assetUrl.toString(), { method: "GET" })
    );
    if (assetResponse.ok) {
      const headers = buildMarkdownHeaders();
      return new Response(
        request.method === "HEAD" ? null : assetResponse.body,
        { status: 200, headers }
      );
    }
  }

  const htmlResponse = await context.next();
  const headers = new Headers(htmlResponse.headers);
  headers.set("Vary", mergeVaryHeader(headers.get("Vary"), "Accept"));
  return new Response(request.method === "HEAD" ? null : htmlResponse.body, {
    status: htmlResponse.status,
    statusText: htmlResponse.statusText,
    headers,
  });
}
