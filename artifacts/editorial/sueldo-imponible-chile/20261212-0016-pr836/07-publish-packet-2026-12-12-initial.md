# Publish Packet

- Run id: `20261212-0016-pr836`
- Slug: `sueldo-imponible-chile`
- Source article: `src/data/blog/sueldo-imponible-chile.md`

## Estado del paquete

Status: BLOCKED — pending human sign-off

- Candidate PR: #836; el candidato queda identificado por el HEAD final del PR, que debe seguir en Draft.
- Este delta sincroniza `expectedValue` a 72802 y fecha el ejemplo IUSC para
  diciembre de 2026. También corrige APV A y acota AFC tras los hallazgos de
  MathAudit. `articleLead.validAsOf: 2026-11-20` se mantiene. El aviso visible
  conserva la fecha de revisión normativa general y separa el ejemplo fechado.
- `humanSignoff: null`. The packet is not publication authorization.
- No checklist item below has been signed by an agent; only a human may mark
  publication gates `[X]`.
- `updatedDate` de `sueldo-imponible-chile.md` se fija en 2026-12-12 porque el
  contenido visible del ejemplo, el umbral y el resultado cambian materialmente.
  El `updatedDate` generado de `utm-chile-que-es-como-funciona.md` se conserva
  en 2026-12-06: su token visible de UTM refleja el cambio mensual 72.440 →
  72.802; no se afirma una observación nueva para los demás parámetros.

- [ ] Brief listo
- [ ] Dossier listo
- [ ] Outline listo
- [ ] Draft listo
- [ ] Math audit listo o no aplica
- [ ] Compliance listo
- [ ] Fuentes completas
- [ ] Benchmark observations separadas de fuentes oficiales
- [ ] `localDelta` visible en el entregable final
- [ ] Ownership/no-canibalizacion revisado
- [ ] Fecha de corte visible para lectores
- [ ] Prompt-injection review completo: source-borne instructions were not followed; suspicious examples, if any, are labeled `PROMPT_INJECTION_CANDIDATE`
- [ ] `pnpm run check:hero-images` y `pnpm run check:hero-prompts` OK con el articulo ya en `draft: false` (`check:hero-images` excluye borradores: un OK con `draft: true` no cuenta)
- [ ] HumanEditor sign-off

## Verificación local del candidato (2026-12-12)

- Node.js 24.19.0; `pnpm run format:check`: PASS.
- `EDITORIAL_ENFORCE=1 pnpm run check:editorial`: PASS estricto; 54 artículos,
  48 YMYL conformes, 0 incumplimientos y 0 problemas de copy bloqueantes.
  Quedan dos avisos editoriales preexistentes y no bloqueantes de estructura.
- `pnpm run check:ci`: 229 archivos de test aprobados; 2.340 pruebas pasaron y
  1 se omitió. Pasaron lint, formato, boundaries, docs, frontmatter, citas,
  imágenes, risk tiers, correcciones (40 entradas), payroll y controles
  editoriales. Se detuvo en el único hallazgo de `check:editorial-timeliness`:
  fuente UTM 2026-12-01 posterior a `reviewDate=2026-11-20`. El gate no se marca
  como verde; requiere decisión editorial humana.
- `pnpm run check:editorial-timeliness`: FAIL por ese mismo hallazgo; `drift=1`,
  `stale=0`, `missingValidAsOf=0`.
- `pnpm run build`: PASS; Astro 689 archivos, 0 diagnósticos; 334 páginas;
  freeze de URLs 185 aprobadas / 186 generadas / 1 adición aprobada; Pagefind
  indexó 53 páginas; 9.794 enlaces sin roturas; 26 comprobaciones post-build.
- `pnpm run check:economic-source-consistency`: PASS, 6 datasets, sin cambios a
  la procedencia ni a consumidores.
- `pnpm run check:article-registration`: PASS, 54 artículos, drift=0, stale=0.
- `pnpm run check:routes`: PASS, 54 rutas, sin cambios.
- `git diff --check`: PASS. No hay despliegue de producción asociado a este
  candidato local.
- El intento de ComplianceAgent no alcanzó a leer fuentes y no aporta un
  resultado de auditoría; el estado permanece BLOCKED, no PASS.

## Texto de aprobación editorial solicitado

> Como HumanEditor, tras revisar el expediente de afirmaciones y las fuentes
> primarias del artículo “Sueldo imponible en Chile”, confirmo que los grupos
> enumerados en `02-dossier.md` están vigentes al **[FECHA REAL DE MI REVISIÓN]**.
> Autorizo actualizar `articleLead.validAsOf` y el aviso visible a esa fecha.
> Esta aprobación certifica únicamente la vigencia editorial revisada; **no
> autoriza publicar, marcar #836 ready ni fusionarlo**. `humanSignoff` debe
> registrarse solo después de completar también la auditoría independiente de
> ComplianceAgent.

## Nota

Este scaffold no vuelve el artículo compliant por sí solo. Este paquete focaliza el delta de #836 y no reemplaza el backfill histórico.

## Revisión focalizada del PR #836

- Recalcular UTM, umbral exento y ambos ejemplos con la tabla oficial de
  diciembre de 2026; PASS de MathAudit para aritmética y sensibilidad.
- Revisar la dependencia de UTA sin cambiar parámetros fiscales fijados por
  año tributario; $834.504 de AT2026 se conserva y no se sustituye por $873.624.
- Delta APV A: PASS independiente después de precisar valorización al 31 de
  diciembre y retiro antes de la edad de pensión.
- ComplianceAgent: bloqueado, sin veredicto; la CLI Claude Code requiere login.
  El informe independiente sigue pendiente para cerrar el paquete YMYL.
- Antes de merge, HumanEditor debe decidir si certifica la vigencia de las
  afirmaciones legales revisadas y si autoriza actualizar `articleLead.validAsOf`
  y la fecha de corte visible a la fecha real de esa revisión.
- Antes de la aprobación editorial solicitada, debe completarse la revisión
  independiente de ComplianceAgent y HumanEditor debe aceptar o rechazar las
  afirmaciones enumeradas en el dossier y decidir la fecha real de vigencia.
- Antes de publicación, HumanEditor debe firmar las puertas del paquete. La
  aprobación editorial de vigencia no equivale a autorización de publicación;
  `humanSignoff` permanece `null`.
