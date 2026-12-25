export const BCN_HISTORY_BASE_URL = "https://www.bcn.cl/historiadelaley/nc/historia-de-la-ley";

export const LEGAL_CITATION_REGISTRY = [
  {
    slug: "ley-18010-credito-dinero",
    numero: "18.010",
    historyPageId: "7525",
    canonicalIdNorma: "29438",
    aliases: ["29371", "29748"],
  },
  {
    slug: "ley-19496-proteccion-consumidor",
    numero: "19.496",
    historyPageId: "6746",
    // Texto refundido (DFL 3 de 2021). La historia de la ley aún apunta al original.
    canonicalIdNorma: "1160403",
    historyIdNorma: "61438",
    aliases: ["61438"],
  },
  {
    slug: "ley-19628-proteccion-datos",
    numero: "19.628",
    historyPageId: "6814",
    canonicalIdNorma: "141599",
    aliases: [],
  },
  {
    slug: "ley-19728-seguro-cesantia",
    numero: "19.728",
    historyPageId: "6053",
    canonicalIdNorma: "184979",
    aliases: ["196871"],
  },
  {
    slug: "ley-20009-tarjetas-fraude",
    numero: "20.009",
    historyPageId: "5611",
    canonicalIdNorma: "236736",
    aliases: ["237343", "236552"],
  },
  {
    slug: "ley-20555-sernac-financiero",
    numero: "20.555",
    historyPageId: "4528",
    canonicalIdNorma: "1032865",
    aliases: ["1038840"],
  },
  {
    slug: "ley-20575-datos-comerciales",
    numero: "20.575",
    historyPageId: "4533",
    canonicalIdNorma: "1037366",
    aliases: ["1035276"],
  },
  {
    slug: "ley-21133-honorarios-retencion",
    numero: "21.133",
    historyPageId: "7623",
    canonicalIdNorma: "1128420",
    aliases: ["1126386", "1129870"],
  },
  {
    slug: "ley-21236-portabilidad-financiera",
    numero: "21.236",
    historyPageId: "7757",
    canonicalIdNorma: "1146340",
    aliases: ["1147782"],
  },
  {
    slug: "ley-21521-fintech",
    numero: "21.521",
    historyPageId: "8102",
    canonicalIdNorma: "1187323",
    aliases: ["1181122"],
  },
  {
    slug: "ley-21680-registro-deuda-consolidada",
    numero: "21.680",
    historyPageId: "8310",
    canonicalIdNorma: "1204681",
    aliases: ["1202320"],
  },
  {
    slug: "ley-21719-proteccion-datos-modernizacion",
    numero: "21.719",
    historyPageId: "8352",
    canonicalIdNorma: "1209272",
    aliases: [],
  },
  {
    slug: "proyecto-reforma-previsional-2025",
    numero: "21.735",
    historyPageId: "8372",
    canonicalIdNorma: "1212060",
    aliases: [],
  },
  {
    slug: "ley-20255-reforma-previsional-2008",
    numero: "20.255",
    historyPageId: "5981",
    canonicalIdNorma: "269892",
    aliases: [],
  },
  {
    slug: "codigo-del-trabajo",
    numero: "CÓDIGO DEL TRABAJO",
    historyPageId: null,
    canonicalIdNorma: "207436",
    aliases: [],
  },
  {
    slug: "dfl-1-1998-impuesto-territorial",
    numero: "DFL-1/1998",
    historyPageId: null,
    canonicalIdNorma: "128563",
    aliases: [],
  },
  {
    slug: "ley-18469-fonasa",
    numero: "18.469",
    historyPageId: null,
    canonicalIdNorma: "29872",
    aliases: ["29581"],
  },
  {
    slug: "ley-18933-isapres",
    numero: "18.933",
    historyPageId: "7333",
    canonicalIdNorma: "30304",
    aliases: ["30208"],
  },
  {
    slug: "ley-20027-credito-aval-estado",
    numero: "20.027",
    historyPageId: "5827",
    canonicalIdNorma: "238989",
    aliases: [],
  },
  {
    slug: "ley-21130-modernizacion-bancaria",
    numero: "21.130",
    historyPageId: "7613",
    canonicalIdNorma: "1129754",
    aliases: [],
  },
  {
    slug: "ley-21561-reduccion-jornada",
    numero: "21.561",
    historyPageId: "8153",
    canonicalIdNorma: "1195526",
    aliases: [],
  },
];

/**
 * BCN idNorma values that appear in content but belong to laws without a
 * dedicated page in src/data/laws/. Each entry must be manually verified
 * against BCN before addition.
 *
 * Format: { idNorma, label } — label is for human reference only.
 */
export const KNOWN_IDS_WITHOUT_LAW_PAGES = [
  { idNorma: "1041744", label: "Decreto 43/2012 (Economía) — Reglamento de información de créditos de consumo" },
  { idNorma: "6369", label: "DL 825 — Ley sobre Impuesto a las Ventas y Servicios" },
  { idNorma: "6374", label: "DL 830 — Código Tributario" },
  { idNorma: "7054", label: "DL 3.063 — Ley de Rentas Municipales" },
  { idNorma: "29526", label: "Ley 18.101 — Arrendamiento de predios urbanos" },
  { idNorma: "29708", label: "Ley 18.290 — Ley de Tránsito" },
  { idNorma: "172986", label: "DFL 1/2000 — Texto refundido del Código Civil" },
  { idNorma: "1007469", label: "DFL 1/2007 — Texto refundido de la Ley de Tránsito N°18.290" },
  { idNorma: "1042092", label: "Ley 20.609 — Medidas contra la discriminación" },
  { idNorma: "1171923", label: "Ley 21.419 — Crea la Pensión Garantizada Universal" },
  { idNorma: "1220909", label: "Decreto 473 exento/2025 (Hacienda) — Umbral de restitución de 35 UF, Ley 20.009" },
  {
    idNorma: "249177",
    label:
      "DFL 1/2005 (Salud) — Texto refundido del DL 2.763/1979 y de las leyes 18.933 y 18.469 (Isapre)",
  },
  {
    idNorma: "1203779",
    label:
      "Ley 21.674 — Modifica el DFL 1/2005 (Salud); crea un nuevo modelo de atención en Fonasa",
  },
  {
    idNorma: "16346",
    label: "D.S. 950 — Reglamento del Boletín de Informaciones Comerciales",
  },
  {
    idNorma: "1058072",
    label:
      "Ley 20.720 — Reorganización y liquidación de empresas y personas; procedimiento concursal de renegociación (art. 260)",
  },
  {
    idNorma: "1201529",
    label:
      "Decreto 102/2024 — Fija tasas del impuesto territorial para el reavalúo agrícola 2024",
  },
  {
    idNorma: "1060038",
    label:
      "Ley 20.732 — Beneficio tributario para propietarios de bienes raíces (personas mayores)",
  },
  {
    idNorma: "1229250",
    label:
      "Ley 21.850 — Ley de Reconstrucción Nacional (exención de contribuciones para la vivienda principal de personas de 65 o más)",
  },
];

export function getHistoryUrl(historyPageId) {
  return `${BCN_HISTORY_BASE_URL}/${historyPageId}/`;
}
