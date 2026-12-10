# Diagnóstico de causa raíz — iteración de cierre de licencia médica (PR #857)

Fecha: 2026-12-10 · Estado: **ITERACIÓN DETENIDA SIN PASS.** No hay firma humana, fusión ni despliegue. El informe final de Codex se conserva íntegro en `16-codex-closure-verification.md` y no se alteró.

## 1. Qué ocurrió

La remediación de P1–P7 y AP-01/AP-02 se completó y se sometió a verificación independiente. Tras la ronda 6 (`CONDITIONAL`), se autorizaron dos ciclos adicionales. Ninguno alcanzó PASS:

| Ronda | SHA auditado | Veredicto | Defectos abiertos |
|---|---|---|---|
| 7 | `ad8eb714` | CONDITIONAL | C7-01–C7-06 |
| 8 | `0ee58aa7` | CONDITIONAL | C8-01–C8-07 |
| 9 (final) | `33243228` | CONDITIONAL | C8-02, C8-03, C9-01, C9-02, C8-06, C8-07/AP-01 |

La ronda 9 confirmó como cerrados P1, P2 (rechazo/reducción), P3, P5, AP-02, C7-01–C7-05, C8-01, C8-04 y C8-05. Dejó abiertos los defectos de la tabla final y, con ellos, P4, P6, P7 y AP-01.

## 2. Causa raíz principal: el modelo legal se completó por reacción, no por diseño

La fuente canónica se creó después de la ronda 6 y se fue ampliando con cada hallazgo. El problema no fue un número mal copiado: fue un **modelo incompleto de las reglas que determinan el cómputo**. Faltaban campos que las superficies necesitaban y que cada auditoría fue descubriendo:

1. **C9-01 — base de la primera licencia en series continuadas.** La fórmula canónica dice «mes de inicio de la licencia». Para una continuación, SUSESO exige conservar la base de la **primera** licencia de la serie (Dictamen 25245-2006 y Dictamen 131921-2022). El modelo no tenía un campo `baseMonthRule` ni una regla específica para la rama de 11 días o más que se aplica a continuaciones. Al no modelarlo, la rama larga del asistente y CC-03 quedaron ambiguas.
2. **C8-02 — vía y evento del error de cálculo.** El modelo trataba el error de cálculo como si fuera un rechazo o una reducción. La primera instancia es la entidad pagadora (COMPIN o CCAF en Fonasa; COMPIN en Isapre), y el evento del plazo Isapre es la fecha del rechazo del pago o del pago insuficiente (D.S. 3, art. 47), no la «notificación del cálculo erróneo». Faltaban campos `calculationPath`, `calculationFirstInstance` y `calculationStartEvent`.
3. **C8-03 — condición de la reliquidación.** El modelo canónico y la rama larga del asistente exigen que la primera licencia se haya pagado con carencia; el lead, el cuerpo, la FAQ y el registro conservaron una reliquidación incondicional en algunas frases. La regla existía, pero no se proyectó a todas las superficies con una aserción de campo.

Estas tres brechas son **decisiones jurídicas de modelado**, no erratas. Mientras no se cierren, cada corrección de prosa crea una nueva contradicción en otra superficie.

## 3. Causa raíz técnica: la guarda verifica fragmentos, no el modelo completo

La guarda creció por acumulación de reglas y mutaciones. La ronda 9 reprodujo tres escapes con la suite en **41/41**:

- cambiar la reposición Fonasa de 5 a 15 días en el artículo;
- eliminar las exclusiones de la AFC en el campo `fixed` del registro;
- quitar la exclusión del sector público de la explicación estática del asistente.

También dejó pasar, en la ronda 8, el desplazamiento de la fuente de la matriz a otra columna y el divisor 60. La causa es estructural: la guarda comprueba la presencia de fragmentos en superficies seleccionadas a mano, no que **cada claim tenga una aserción por campo y por superficie declarada**. Es el mismo patrón que el `ADR-20261027-payroll-rules-single-source` advirtió para las guardas de texto: una guarda que depende de frases puede pasar una afirmación falsa si la frase correcta aparece en otro lugar.

La salida no es agregar tres mutaciones más. Es generar la tabla de aserciones desde la fuente canónica y exigir cobertura completa: cada claim debe declarar sus superficies y cada superficie debe tener al menos una aserción y una mutación. Una claim sin cobertura debe hacer fallar la suite.

## 4. Causa raíz del paquete: el veredicto de cierre sigue en prosa libre

El verificador de firma intenta leer el veredicto del informe de cierre con expresiones regulares. La ronda 9 demostró tres falsos positivos con `FIRMA VÁLIDA`:

- `PASS no concedido`;
- `PASS / FAIL`;
- un `PASS` seguido de un segundo veredicto `FAIL` en un encabezado Markdown de nivel 2.

La causa no es una expresión regular mal escrita: es que **un veredicto normativo no puede depender de prosa libre**. El paquete debe separar dos artefactos:

1. el informe narrativo para humanos (`16-codex-closure-verification.md`), conservado íntegro;
2. un artefacto estructurado y firmable (`16-codex-closure-verification.json`) con `verdict`, `auditedCommit`, `reportSha256`, `auditor`, `auditedAt` y `defects`. El verificador lee ese JSON, no el texto. La firma humana ata el JSON y el hash del informe narrativo.

## 5. Causa raíz de la evidencia de CI: el entorno del auditor no permite CI completo

Las ejecuciones locales de este repositorio pasaron: `check:ci` (exit 0), `build:ci`, `check:rss`, `check:urls:ci`, `check:economic-snapshot-freshness`, `EDITORIAL_ENFORCE=1`, `check:small-details:enforce` y `uv run pytest` (81 aprobadas, 1 omitida). Codex, en su sandbox, no pudo acreditar `check:ci` ni `check:urls:ci`: `spawnSync … EPERM` y `server_not_ready` por falta de permisos de subproceso y loopback. Tampoco hay ejecuciones de GitHub Actions para el SHA local.

Esto no es un defecto del artículo, pero **impide que la verificación de cierre sea independiente y reproducible en CI**. La evidencia local es necesaria, no suficiente. El siguiente ciclo debe ejecutarse sobre una rama publicada, con GitHub Actions en un entorno que permita subprocesos y loopback, o con un runner equivalente.

## 6. Decisiones que requieren intervención humana

Antes de una nueva implementación, se necesitan dos decisiones jurídicas explícitas:

1. **C9-01 — base de las licencias continuadas.** Confirmar que la base de cálculo se conserva desde la primera licencia de la serie y redactar la regla para artículo, lead, FAQ, asistente y registro. Fuentes: Dictamen 25245-2006, Dictamen 131921-2022 y Compendio L.III T.I §3.2/§5. No debe inferirse solo del texto actual.
2. **C8-02 — error de cálculo.** Confirmar la vía y el evento: Fonasa ante la entidad pagadora (COMPIN o CCAF); Isapre ante la COMPIN; plazo Isapre desde la fecha del rechazo del pago o del pago insuficiente (D.S. 3, art. 47). Fuentes: SUSESO, ciclo de vida del reclamo; D.S. 3 art. 47; Compendio L.II T.IV. No debe resolverse solo con una frase del asistente.

C8-03 (reliquidación condicionada) y C8-06 (trazabilidad de la matriz) son correcciones de consistencia/documentación, no disputas jurídicas; pueden ejecutarse junto con las dos decisiones anteriores.

## 7. Plan recomendado (no ejecutado en esta iteración)

1. **Congelar el modelo:** agregar a `licenciaMedicaClaims.ts` los campos `baseMonthRule` (primera licencia de la serie), `calculationPath`, `calculationFirstInstance`, `calculationStartEvent` y `reliquidationCondition`.
2. **Proyectar el modelo:** generar desde la fuente canónica la tabla de aserciones por claim y superficie; reemplazar la guarda de fragmentos por una guarda table-driven con cobertura obligatoria y una mutación por aserción.
3. **Estructurar el cierre:** añadir `16-codex-closure-verification.json`; el verificador de firma lee `verdict`, `auditedCommit` y `reportSha256`, no prosa libre.
4. **Publicar y ejecutar CI:** subir la rama (acción humana) y correr `check:ci`, `build:ci`, `check:rss`, `check:urls:ci`, `check:economic-snapshot-freshness`, `EDITORIAL_ENFORCE=1`, `check:small-details:enforce` y `uv run pytest` en GitHub Actions.
5. **Verificación final:** una nueva sesión independiente de Codex sobre el SHA con CI verde y PASS. Solo entonces se prepara la firma humana.
6. **Firma humana:** `reviewedCommit` debe ser la SHA que contiene el informe y el JSON de cierre; `decision` exactamente `APROBADO`; `reaudit.auditadoCommit` la SHA de contenido; el diff entre ambas solo el informe/JSON de cierre.

## 8. Estado y reversión

- No se firmó, fusionó ni desplegó nada.
- El PR #857 sigue abierto y en borrador.
- Los manifiestos históricos y los informes de auditoría anteriores no se alteraron.
- La rama conserva la remediación completa y es reversible: el punto anterior a esta iteración es `a9a4d890`. Si se decide no continuar, se puede volver a ese punto sin tocar `main`.
- No se debe presentar el CI local verde como evidencia suficiente de exactitud normativa ni como PASS.

## 9. Conclusión

La iteración no convergió porque el problema dejó de ser una lista de erratas y pasó a ser un **modelo jurídico incompleto** con una **guarda de texto reactiva** y un **veredicto de cierre en prosa libre**. La remediación de P1–P7 y AP-02 sí avanzó y está documentada; lo que falta es cerrar el modelo de C8-02/C9-01, generar la cobertura desde ese modelo, estructurar el cierre y acreditar CI en un entorno independiente. Hasta entonces, el paquete no está listo para aprobación humana.
