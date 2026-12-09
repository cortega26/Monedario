// Aserción del heartbeat de la ingesta de la UF (refresh-uf-history.yml).
// Uso: node scripts/check-uf-series-horizon.mjs [--before YYYY-MM-DD]
// Env: UF_SERIES_PATH (serie a evaluar), UF_HORIZON_NOW (ISO, reloj de prueba).
// Exit 0 = la serie cubre el horizonte; exit 1 = retroceso, vacía o rezagada.

import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  evaluateUfSeriesEnd,
  ufPublicationHorizon,
} from "./lib/uf-publication-horizon.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const seriesPath =
  process.env.UF_SERIES_PATH ||
  path.resolve(here, "../src/data/economic-history/uf-historico.json");

const args = process.argv.slice(2);
const beforeIdx = args.indexOf("--before");
const before = beforeIdx >= 0 ? (args[beforeIdx + 1] ?? "") : "";
const today = (process.env.UF_HORIZON_NOW || new Date().toISOString()).slice(0, 10);

const series = JSON.parse(readFileSync(seriesPath, "utf8"));
const after = String((series.serie ?? []).at(-1)?.fecha ?? "");

console.log(`Serie nueva termina en: ${after || "<vacío>"}`);
console.log(
  `Horizonte de publicación requerido hoy (${today}): ${ufPublicationHorizon(today)}`
);

const errors = evaluateUfSeriesEnd({ before, after, today });
for (const error of errors) console.error(`::error::${error}`);
if (errors.length > 0) process.exit(1);
console.log("OK: la serie cubre el horizonte de publicación.");
