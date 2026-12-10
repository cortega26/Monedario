# Paquete para aprobación humana — licencia-medica-desde-que-dia-pagan

PR: #857 (borrador) · Estado: **NO LISTO PARA APROBACIÓN.** Requiere una re-auditoría independiente y focalizada (Codex) con **PASS** (cero defectos de producto abiertos, de cualquier severidad, según `AI_AUDIT_PROTOCOL` §3). Nadie ha firmado; ningún gate `[X]`.

## Historial de rondas (conservado íntegro)
| Ronda | Auditor | SHA auditado | Veredicto | Informe |
|---|---|---|---|---|
| 1 | `claude-opus-5-5`, sesión fresca | `2912ab9d` | FAIL (14 de producto, 3 del paquete) | `03-report.md`, `02-result.json` |
| 2 (delta) | `claude-opus-5-5`, sesión fresca | `b9ec8c39` | CONDITIONAL (N1–N7) | `07-delta-reaudit.md` |
| 3 | `claude-opus-5-5`, sesión fresca | `840e6a45` | CONDITIONAL (T1–T6) | `09-third-audit.md` |
| 4 (delta) | `claude-opus-5-5`, sesión fresca | `2d342235` | CONDITIONAL (Q1–Q5) | `10-fourth-delta-audit.md` |
| 5 | **Codex (GPT-6, OpenAI)**, independiente de sesión **y de familia** | `6a804eab2e64f0c61bc6b35262bee4b1de03279b` | **FAIL** (1 alto, 4 medios, 2 bajos de producto; 2 bajos del paquete) | `11-codex-focused-audit.md` (íntegro, sin alterar) |
| 6 | **Codex (GPT-6, OpenAI)**, re-auditoría focalizada (de sesión y de familia) | `4293165b852cce22a07722d9130733fc7c4e8658` | **CONDITIONAL** (0 altos, 4 medios P1/P2/P3/P6, 3 bajos P4/P5/P7; paquete AP-01/AP-02) | `15-codex-reaudit.md` (íntegro, sin alterar) |

Las rondas 1–4 son de la misma familia (Anthropic) que el redactor; las rondas 5 y 6 son de otra familia (Codex/OpenAI). La ronda 6 verificó la remediación de la ronda 5 y encontró defectos nuevos y residuales: **no hay PASS**.

## Remediación de los hallazgos de la ronda 5
Se verificó cada hallazgo contra la fuente primaria (extractos en `evidence/remediation6/sources/`, hashes en `evidence/remediation6/SHA256SUMS.txt`) y se construyó la **matriz canónica** `12-canonical-claims-matrix.md` (regla, ámbito, condiciones, plazo y evento de inicio, fuente y superficies) que se aplicó a todas las superficies (artículo, `articleLead`, asistente y su página, registro de correcciones, derivadas `llms-full.txt`/JSON-LD, guarda). La matriz de cierre LM-01…LM-07 y AP-01…AP-02 está en el cuerpo del PR y en `14-closure-matrix.md`. El ejemplo de **$23.386/día** se conserva (recálculo independiente de Codex y de las rondas 3-4, sin evidencia primaria que lo cambie).

## Lo que sigue abierto (decide el humano)
1. **Re-auditoría de Codex sobre el HEAD resultante** con PASS. Hasta entonces este paquete no está listo.
2. Discrepancia entre fuentes oficiales (se documenta, no se oculta): la Circular 3.917/2026 y el art. 155 respaldan el cómputo individual por licencia; la FAQ 19935 y un párrafo residual del Compendio Libro III §8 aún dicen «desde el término de la última». El texto sigue la regla más reciente y conservadora y acota a licencias de origen común (el supuesto de maternidad que cuenta desde el término del descanso postnatal queda fuera del alcance de la guía).
3. N4 (JSON-LD de FAQ) es del componente y está en el issue #860.

## Evidencias
- Los `.html` crudos de fuentes se retiraron de `evidence/` (CodeQL marcaba JavaScript de terceros). Los manifiestos históricos `02-sources-sha256.txt` se conservan sin cambios; `02-sources-sha256.present.txt` valida lo presente y `evidence/*/MANIFEST-NOTE.md` + `evidence/remediation6/manifest-integrity.md` documentan lo ausente (los 16 `.html` de `delta` se recuperan del historial con su hash verificado; los de `third` y `fourth` no se commitearon).
- `02-result.json` documenta únicamente la **primera ronda sobre `2912ab9d`**: **no debe usarse para firmar**.

## Cómo debe firmarse (vinculación inequívoca a la SHA revisada)
La firma humana se registra copiando `13-human-signoff.template.json` a `13-human-signoff.json` y rellenándolo con: `reviewedCommit` (SHA de 40 caracteres que la persona efectivamente revisó), responsable, fecha, los informes revisados con su `sha256` y los hash de blob del artículo, el asistente y el registro de correcciones en ese commit. La verificación `python3 docs/editorial/audits/licencia-medica-20261209/evidence/remediation6/verify-signoff.py` falla si: el commit no existe; no es ancestro del HEAD; cambió algún archivo de contenido o de auditoría entre `reviewedCommit` y el HEAD (solo puede cambiar el propio archivo de firma); o los hashes declarados no coinciden. Una firma sobre otra SHA, o con cambios posteriores, no es válida. Este paquete **no** contiene ninguna firma.
