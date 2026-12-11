import type { APIRoute } from "astro";
import {
  fmtDelta,
  fmtDiaMesCorto,
  fmtFecha,
  fmtMesCorto,
  getIndicadores,
} from "@/utils/indicadores";

// Re-export para tests/consumidores (fuente única en @/utils/indicadores).
export { fmtDelta, fmtDiaMesCorto, fmtMesCorto };

export function fmtClp(value: number, decimals = 0): string {
  return `$${value.toLocaleString("es-CL", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;
}

export function buildDelta(
  current: number,
  prev: { valor: number; fecha: string } | undefined,
  formatVs: (fecha: string) => string
) {
  if (!prev) return null;
  const up = current >= prev.valor;
  return {
    text: `${up ? "▲" : "▼"} ${fmtDelta(current, prev.valor)}% vs. ${formatVs(prev.fecha)}`,
    direction: up ? "up" : "down",
  };
}

export const OFFICIAL_SOURCES: Record<string, string> = {
  uf: "Banco Central de Chile",
  dolar: "Banco Central de Chile",
};

/**
 * La UTM se atribuye al proveedor registrado en el snapshot: durante la transición
 * (ADR-20261209-utm-bcch-primary) puede conservar un valor obtenido del SII, que no
 * debe atribuirse al BCCh. Sin registro de procedencia no se nombra un organismo.
 */
export const UTM_PROVIDER_LABELS: Record<string, string> = {
  BCCh: "Banco Central de Chile",
  SII: "SII",
};

export function buildTitle(
  indicator: string,
  source: string,
  description: string,
  provider?: string
): string {
  if (source === "fallback") return "Valor de referencia aproximado";
  const organism =
    indicator === "utm"
      ? (UTM_PROVIDER_LABELS[provider ?? ""] ?? "Fuente oficial")
      : (OFFICIAL_SOURCES[indicator] ?? "Fuente oficial");
  return `${organism} — ${description}`;
}

export const GET: APIRoute = async () => {
  const indicadores = await getIndicadores();
  const ufFecha = indicadores.fechas.uf;
  const utmFecha = indicadores.fechas.utm;
  const dolarFecha = indicadores.fechas.dolar ?? indicadores.fecha;
  const src = indicadores.source;

  const payload = {
    generatedAt: new Date().toISOString(),
    source: src,
    indicators: {
      uf: {
        label: `UF · ${fmtDiaMesCorto(ufFecha)}`,
        value: fmtClp(indicadores.uf, 2),
        title: buildTitle("uf", src, `UF al ${fmtFecha(ufFecha)}`),
        delta: buildDelta(indicadores.uf, indicadores.prev?.uf, fmtDiaMesCorto),
      },
      utm: {
        label: `UTM · ${fmtMesCorto(utmFecha)}`,
        value: fmtClp(Math.round(indicadores.utm)),
        title: buildTitle(
          "utm",
          src,
          `UTM ${fmtMesCorto(utmFecha)}`,
          indicadores.utmProvider
        ),
        delta: buildDelta(indicadores.utm, indicadores.prev?.utm, fmtMesCorto),
      },
      ...(indicadores.dolar !== undefined
        ? {
            dolar: {
              label: `DÓLAR OBS. · ${fmtDiaMesCorto(dolarFecha)}`,
              value: fmtClp(indicadores.dolar, 2),
              title: buildTitle(
                "dolar",
                src,
                `Dólar al ${fmtFecha(dolarFecha)}`
              ),
              delta: buildDelta(
                indicadores.dolar,
                indicadores.prev?.dolar,
                fmtDiaMesCorto
              ),
            },
          }
        : {}),
    },
  };

  return new Response(JSON.stringify(payload), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=300, must-revalidate",
    },
  });
};
