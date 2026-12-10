# Paquete para aprobación humana — licencia-medica-desde-que-dia-pagan

PR: #857 (borrador) · Estado: **NO LISTO PARA APROBACIÓN — ITERACIÓN DETENIDA SIN PASS.** La tercera verificación de cierre de Codex devolvió `CONDITIONAL` con defectos de producto y de paquete abiertos. Se detuvo la iteración conforme a la regla de dos ciclos adicionales sin PASS. El diagnóstico de causa raíz está en `17-root-cause-diagnosis.md`. Nadie ha firmado; ningún gate `[X]`; no hay fusión ni despliegue.

## Historial de rondas (conservado íntegro)

| Ronda | Auditor | SHA auditado | Veredicto | Informe |
|---|---|---|---|---|
| 1 | `claude-opus-5-5`, sesión fresca | `2912ab9d` | FAIL (14 de producto, 3 del paquete) | `03-report.md`, `02-result.json` |
| 2 (delta) | `claude-opus-5-5`, sesión fresca | `b9ec8c39` | CONDITIONAL (N1–N7) | `07-delta-reaudit.md` |
| 3 | `claude-opus-5-5`, sesión fresca | `840e6a45` | CONDITIONAL (T1–T6) | `09-third-audit.md` |
| 4 (delta) | `claude-opus-5-5`, sesión fresca | `2d342235` | CONDITIONAL (Q1–Q5) | `10-fourth-delta-audit.md` |
| 5 | **Codex (GPT-6, OpenAI)**, independiente de sesión **y de familia** | `6a804eab2e64f0c61bc6b35262bee4b1de03279b` | **FAIL** (1 alto, 4 medios, 2 bajos de producto; 2 bajos del paquete) | `11-codex-focused-audit.md` (íntegro, sin alterar) |
| 6 | **Codex (GPT-6, OpenAI)**, re-auditoría focalizada (de sesión y de familia) | `4293165b852cce22a07722d9130733fc7c4e8658` | **CONDITIONAL** (0 altos, 4 medios P1/P2/P3/P6, 3 bajos P4/P5/P7; paquete AP-01/AP-02) | `15-codex-reaudit.md` (íntegro, sin alterar) |
| 7 | **Codex (GPT-6, OpenAI)**, primera verificación de cierre | `ad8eb714` | **CONDITIONAL** (C7-01–C7-06) | informe de la ronda 7, resumido en `17-root-cause-diagnosis.md` |
| 8 | **Codex (GPT-6, OpenAI)**, segunda verificación de cierre | `0ee58aa7` | **CONDITIONAL** (C8-01–C8-07) | informe de la ronda 8, resumido en `17-root-cause-diagnosis.md` |
| 9 | **Codex (GPT-6, OpenAI)**, tercera verificación de cierre | `33243228` | **CONDITIONAL** (C8-02, C8-03, C9-01, C9-02, C8-06, C8-07/AP-01) | `16-codex-closure-verification.md` (íntegro, sin alterar) |

Las rondas 1–4 son de la misma familia (Anthropic) que el redactor; las rondas 5–9 son de otra familia (Codex/OpenAI). La ronda 6 verificó la remediación de la ronda 5 y encontró defectos nuevos y residuales: **no hay PASS**. Las rondas 7–9 verificaron la remediación de las rondas anteriores; la ronda 9 sigue sin PASS. Sus conclusiones se conservan íntegras y no se alteran.

## Remediación de la ronda 6 (P1–P7, AP-01, AP-02)

Se verificó cada hallazgo contra la fuente primaria. Para eliminar la deriva entre superficies se creó una **fuente única de afirmaciones normativas** en `src/domain/editorial/licenciaMedicaClaims.ts` (patrón `ADR-20261027-payroll-rules-single-source`: la unidad es la regla, no el número). El asistente importa sus textos directamente; el artículo, `articleLead`, la FAQ, la página del asistente, el registro de correcciones y esta matriz se validan contra esa fuente en `tests/static-analysis/licencia-medica-claims-guard.test.ts`. El registro histórico de correcciones sigue siendo JSON literal y no se genera dinámicamente: la guarda solo comprueba consistencia.

- **P1** — Isapre: 15 días hábiles desde la recepción del pronunciamiento, COMPIN del domicilio fijado en el contrato, reposición de 5 días hábiles desde la notificación, resolución en 30 días hábiles desde la presentación y legitimación del art. 39 (trabajador o cargas; empleador frente a autorización improcedente o excesiva). Corregido en artículo, asistente, página del asistente y registro.
- **P2** — Excepciones del reclamo: el atraso de la COMPIN debe exceder su plazo y la invalidez se refiere a licencias anteriores rechazadas o reducidas con dictamen definitivo y ejecutoriado. Corregido en artículo, asistente y registro.
- **P3** — Ámbito de origen común explícito en el artículo, el lead y la página del asistente; la maternidad, los accidentes del trabajo y el sector público quedan fuera. La discrepancia con la FAQ 19935 y el párrafo maternal del §9 se documenta abajo.
- **P4** — Carencia: la FAQ y la explicación estática suman la duración autorizada de licencias continuas y mencionan la reliquidación; la rama de 11 días o más advierte la reliquidación si continúa una licencia corta.
- **P5** — AFC: base contractual supletoria, período completo (incluidos días de carencia), tope legal de 90 UF reajustable y tope vigente de 135,2 UF desde febrero de 2026, exclusiones y condición de al menos un día de subsidio. Corregido en artículo y registro.
- **P6** — Fórmula abreviada: incluye subsidios previos y la exclusión del art. 10; no divide por 90.
- **P7** — Guarda: 34 mutaciones (las 6 originales, las 7 de la ronda anterior, las 5 de la ronda 6, 3 de cobertura, 4 de la primera verificación de cierre y 9 de la segunda) exigen fallo de la regla correspondiente sobre el párrafo, resultado, FAQ o campo exacto.
- **AP-01** — Verificador de firma endurecido: fecha válida y no futura, decisión exactamente `APROBADO`, informes y hashes obligatorios, `reaudit.verdict` exactamente `PASS`, `auditedCommit` ancestro de `reviewedCommit` con diff limitado al informe de cierre, y rechazo de cambios confirmados o locales distintos de la firma. Además, el verificador lee el informe de cierre y exige que mencione la SHA auditada y que su línea de veredicto declare `PASS` (no `CONDITIONAL` ni `FAIL`). Pruebas de rechazo en `tests/test_verify_human_signoff.py` (19 pruebas).
- **AP-02** — `remediation6/SHA256SUMS.txt` incluye el hash faltante del Dictamen 34891-2016 (13/13). Los manifiestos históricos no se tocaron; se añadieron manifiestos `recoverable` y `verify-evidence.py` (37/37, 43/43, 32/32 presentes; 16/16, 15/15 y 16/16 recuperables por contenido). Notas corregidas para no exagerar la pérdida.

**Estado final de esta ronda:** la ronda 9 confirmó P1, P2 (rechazo/reducción), P3, P5 y AP-02. P4, P6, P7 y AP-01 quedaron parciales o abiertos por C8-02, C8-03, C9-01, C9-02, C8-06 y C8-07/AP-01. No se presentan como resueltos.

### Cierre de la verificación de cierre (C7-01–C7-06)

La primera verificación de cierre de Codex sobre `ad8eb714` devolvió `CONDITIONAL` con seis defectos nuevos dentro del mismo alcance. Se corrigieron y se incorporaron a la guarda:

- **C7-01** — El tope de la AFC no es 90 UF sin más: la ley fija 90 UF reajustables y, desde febrero de 2026, el tope vigente es 135,2 UF. Corregido en artículo, registro, matriz y guarda; el artículo declara `volatileData` para el tope.
- **C7-02** — CC-06 ya no limita la vía Isapre a dependientes: incluye dependientes e independientes.
- **C7-03** — El registro del cobro incluye el inicio desde la autorización posterior de cada licencia continuada.
- **C7-04** — La base distingue el subsidio por incapacidad laboral y excluye expresamente el subsidio de cesantía (art. 8); la FAQ ya no generaliza «subsidios».
- **C7-05** — La guarda valida el campo `fixed` del registro por separado (no el JSON completo), exige la fuente primaria en la fila de la matriz y fija los archivos primarios esperados por claim.
- **C7-06** — El verificador ya no confía solo en el JSON: lee el informe de cierre, exige la SHA auditada y un veredicto `PASS`; las pruebas cubren un informe `CONDITIONAL` con JSON `PASS` y un informe sin la SHA auditada.

### Estado tras las rondas 8 y 9 (C8 y C9)

La ronda 8 confirmó C8-01, C8-04 y C8-05. La ronda 9 confirmó además C7-01–C7-05 y mantuvo abiertos los siguientes defectos, que **no se presentan como resueltos**:

- **C8-02 (media, producto):** la vía de cálculo sigue imprecisa. El asistente nombra a COMPIN o CCAF como primera instancia, pero luego pide agotar una reposición sin nombrar la entidad; el artículo omite la vía Isapre para un pago insuficiente; el evento de los 15 días no coincide con el art. 47 (fecha del rechazo del pago o del pago insuficiente). Requiere una decisión jurídica y una corrección coordinada.
- **C8-03 (baja, producto):** el lead, la FAQ de continuación larga, la FAQ del empleador y `fixed[1]` todavía ordenan reliquidar sin exigir que la primera licencia se haya pagado con carencia.
- **C9-01 (media, producto):** la rama de 11 días o más aplica la fórmula al mes de inicio de «la licencia» aunque la salida contemple continuaciones. SUSESO exige conservar la base de la **primera** licencia de la serie (Dictamen 25245-2006 y Dictamen 131921-2022). La salvedad falta también en CC-03.
- **C9-02 (baja, producto):** la guarda siguió en 41/41 al cambiar la reposición Fonasa de 5 a 15 días, al eliminar las exclusiones AFC de `fixed` y al quitar la exclusión del sector público de la explicación estática.
- **C8-06 (baja, paquete):** CC-04 no cita el art. 6 en su columna legal; CC-13 no tiene `sourceRefs`; el §8 vigente conserva un párrafo que menciona la última licencia de origen común y conviene registrar esa discrepancia en CC-10.
- **C8-07/AP-01 (media, paquete):** el verificador aceptó `PASS no concedido`, `PASS / FAIL` y un `PASS` seguido de un segundo veredicto `FAIL` en un encabezado Markdown de nivel 2. La lectura del veredicto en prosa libre no es un mecanismo fiable.

C7-06 quedó superado por C8-07/AP-01: la lectura del informe mejoró, pero el parser de veredicto sigue siendo heuristico.

## Lo que sigue abierto (decide el humano)

La iteración se detuvo. El detalle está en `17-root-cause-diagnosis.md`; en resumen:

1. **Decisiones jurídicas:** confirmar C9-01 (base de la primera licencia en series continuadas, con Dictamen 25245-2006 y Dictamen 131921-2022) y C8-02 (vía y evento del error de cálculo, con D.S. 3 art. 47 y la orientación de SUSESO). No deben resolverse solo con una frase del asistente.
2. **Correcciones de consistencia:** C8-03 (reliquidación condicionada) y C8-06 (trazabilidad de la matriz y `sourceRefs` de CC-13).
3. **Guarda:** reemplazar la verificación por fragmentos por una tabla generada desde la fuente canónica, con cobertura obligatoria por claim y por superficie; C9-02 demuestra que agregar mutaciones reactivas no basta.
4. **Cierre estructurado:** añadir un `16-codex-closure-verification.json` con `verdict`, `auditedCommit` y `reportSha256`; el verificador debe leer ese JSON, no prosa libre (C8-07/AP-01).
5. **CI independiente:** publicar la rama y ejecutar GitHub Actions en un entorno con subprocesos y loopback; el sandbox de Codex no pudo acreditar `check:ci` ni `check:urls:ci` por `EPERM`.
6. **Verificación final y firma:** nueva sesión independiente de Codex con PASS y, solo entonces, firma humana conforme a la sección siguiente.
7. Discrepancia entre fuentes oficiales (se documenta, no se oculta): la Circular 3.917/2026 y el art. 155 respaldan el cómputo individual por licencia; la FAQ 19935 y un párrafo residual del Compendio Libro III §8 aún dicen «desde el término de la última». El texto sigue la regla más reciente y conservadora y acota a licencias de origen común (el supuesto de maternidad que cuenta desde el término del descanso postnatal queda fuera del alcance de la guía).
8. N4 (JSON-LD de FAQ) es del componente y está en el issue #860.

## Evidencias

- Fuente única: `src/domain/editorial/licenciaMedicaClaims.ts`; matriz: `12-canonical-claims-matrix.md`; guarda: `tests/static-analysis/licencia-medica-claims-guard.test.ts` (41 pruebas, 34 mutaciones).
- Extractos primarios: `evidence/remediation6/sources/` (13 archivos, `SHA256SUMS.txt` 13/13) y `evidence/remediation7/sources/` (7 extractos nuevos: D.F.L. 44 arts. 8, 10 y 14, D.S. 3 art. 19, Ley 19.728 arts. 5–10, topes SP 2026 y §8 de la Circular 3.917, con `SHA256SUMS.txt` 7/7).
- Manifiestos: `python3 docs/editorial/audits/licencia-medica-20261209/evidence/remediation6/verify-evidence.py` → `verify-evidence.out.txt`. Los `.html` crudos siguen fuera de `evidence/` (CodeQL); los manifiestos históricos `02-sources-sha256.txt` se conservan sin cambios; `02-sources-sha256.present.txt` y `02-sources-sha256.recoverable.txt` documentan lo presente y lo recuperable.
- `02-result.json` documenta únicamente la **primera ronda sobre `2912ab9d`**: **no debe usarse para firmar**.
- El registro `src/data/correcciones.json` es parte del mismo PR #857, aún abierto y no fusionado. La entrada se completa antes de la publicación; no se reescribe un registro ya publicado ni se convierte en contenido dinámico.

## Cómo debe firmarse (solo después de un PASS)

**No aplicar todavía:** la ronda 9 no tiene PASS. El mecanismo descrito es el vigente, pero el plan de causa raíz recomienda sustituir la lectura del veredicto en prosa por un `16-codex-closure-verification.json` estructurado antes de la firma definitiva.

La firma humana se registra copiando `13-human-signoff.template.json` a `13-human-signoff.json` y rellenándolo con:

- `reviewedCommit`: SHA completa de 40 caracteres del commit que contiene el informe de cierre y que la persona revisó.
- `reviewedBy` y `reviewedAt`: responsable y fecha ISO válida, no futura.
- `decision`: exactamente `APROBADO`.
- `reportsReviewed`: los informes 11, 12, 14, 15 y 16 con su `sha256` completo.
- `contentBlobs`: los blobs de artículo, `decisionWizards.ts`, página del asistente, `correcciones.json`, fuente canónica, guarda y matriz en `reviewedCommit`.
- `reaudit`: auditor, `reportFile` = `16-codex-closure-verification.md`, `verdict` = `PASS` y `auditedCommit` = SHA de contenido auditada por Codex.

La verificación `python3 docs/editorial/audits/licencia-medica-20261209/evidence/remediation6/verify-signoff.py` falla si: falta el archivo o un campo; la fecha es inválida o futura; la decisión no es `APROBADO`; falta un informe, hash o blob; el commit no existe o no es ancestro del HEAD; la re-auditoría no declara `PASS` o su `auditedCommit` no es ancestro de `reviewedCommit`; entre `auditedCommit` y `reviewedCommit` cambió algo distinto del informe de cierre; o hay cambios confirmados o locales después de `reviewedCommit` distintos de `13-human-signoff.json`. Este paquete **no** contiene ninguna firma.
