# ADR-20261212 · Vigencia editorial y datos económicos

**Dirección aprobada. Cambio de SLA en borrador, sin activación ni firma.** Base 355d332bc1269d2b5691eb9f668b13b15e293262, corte 2026-12-12. Complementa los ADR de timeliness y volatile data del 2026-03-22. La entrada en vigor requiere revisión de los cinco vencimientos.

## Evidencia y decisión

Usar los campos existentes. Separar el vencimiento de las afirmaciones del control de sus entradas. Mantener una sola política y un solo informe en scripts/check-editorial-timeliness.mjs. Mantener las revisiones y la separación de funciones de NORMA_YMYL §5, AI_AUDIT_PROTOCOL y EDITORIAL_AI_PIPELINE. Un dato nuevo nunca certifica una norma.

En líneas 195–226 el modo runtime_snapshot_plus_editorial_review toma la mayor fecha entre la revisión y volatileSnapshot.lastUpdated, aun si corresponde a otro indicador. Afecta el SLA y daysSinceReview. Las comprobaciones strict en 368–382 siguen comparando reviewDate y expectedValue. El fallo no cambia el frontmatter ni por sí mismo el JSON-LD. El test en tests/scripts/check-editorial-timeliness.test.ts:343 exige hoy esta extensión.

Ejecuté el checker sobre copias de src/data/blog, src/config y los snapshots con EDITORIAL_TIMELINESS_ROOT temporal y EDITORIAL_TIMELINESS_TODAY=2026-12-12. Resultado de base 54 publicados, 0 stale, 0 drift, 0 sin validAsOf. Cinco registros con validAsOf 2026-08-03 y cadencia 30 vencían el 2026-09-02. Con lastUpdated 2026-12-11 aparecen con un día desde la revisión y vencimiento 2027-01-10. Control negativo con fecha global 2026-08-03 y mismos valores y disparadores produjo 5 stale y 0 drift.

- deposito-a-plazo-uf-vs-pesos
- que-es-el-apv
- que-es-el-ipc-chile-como-se-calcula
- que-es-la-uf
- reajuste-arriendo-uf-ipc-chile

Esto identifica plazos excedidos. La corrección o incorrección de las afirmaciones requiere evidencia aparte.

## Contratos propuestos

| Dimensión | Autoridad y regla de cambio | Resultado exigible |
|---|---|---|
| Vigencia normativa | articleLead.validAsOf y fuentes oficiales con versión y período. Solo tras decisión editorial documentada | dueDate = validAsOf + cadenceDays de la política efectiva. Vence al día siguiente. Mantener evergreen sin SLA y sin dependencias. Fechas ausentes, futuras o inválidas no prueban vigencia. Conservar el fallback histórico solo para diagnóstico |
| Datos | Snapshot económico, registro y snapshot editorial por id | Distinguir período aplicable, captura, última observación respaldada, proveedor efectivo y emisor. Verificar unidad, serie, licencia, procedencia y cadencia de cada dato antes de usarlo. Igual valor en otro mes no acredita por sí mismo observación ni prorroga normas |
| Cálculo y texto | Expresión o función existente, condiciones, redondeo, salida y contexto auditados | Solo recalcular para entradas acreditadas y la misma regla. Registrar id, período, huella de regla y entradas, resultados y diferencias públicas en el informe existente |
| Revisión humana | Expediente firmado con responsable, alcance, fecha y SHA. reviewPolicy.reviewedAt y reviewedBy reflejan revisión real | computedAt solo fecha el cómputo de política. Mantener buildReview en src/utils/articleStructuredData.ts. Corregir el comentario desactualizado en compute-review-policies.mjs:260. No generar firmas ni confundir fecha de corte legal con fecha de revisión |
| Modificación pública | updatedDate por cambio sustantivo visible documentado según §5 | Comparar antes/después normalizados de las secciones dependientes, excluyendo fechas autogeneradas y navegación. Conservar la fecha si solo cambia telemetría, si redondea igual sin cambiar contexto o si el ejemplo permanece histórico. Si cambia materialmente, registrar motivo, fuente y evidencia antes de modificar. Comprobar dateModified, RSS, índice y llms-full |

El esquema en src/content.config.ts admite strict y reference con expectedValue opcional. Hay 20 declaraciones strict y 12 reference. Mantener strict intacto para valores que afirman vigencia, sin reescribir expectedValue desde el mismo snapshot que lo valida. reference expresa dependencia, no permiso automático. El registro src/config/editorial-volatile-data-registry.json declara la fuente canónica. refresh-editorial-volatile-data.mjs:140–173 copia esa etiqueta y puede recurrir a fechas anteriores. Contrastar con provenance e indicatorUpdatedAt del snapshot económico antes de autorizar nada. Un proveedor alternativo requiere evidencia y atribución propias. Datos retenidos por falta de fuente no equivalen a nueva observación. Mantener los controles de licencias, consistencia y frescura.

## Automatización mínima optativa

1. Mantener el flujo refresh-economic-snapshot.yml y sus PR revisables. Sin auto-merge. Usar editorial-volatile-changes.mjs para identificar candidatos. Hoy compute-review-policies.mjs:245–280 puede actualizar updatedDate por coincidencia de disparador sin acreditar que haya cambiado la salida.
2. Empezar con una lista explícita vacía en la política existente. Habilitar por slug, dato y uso, con referencia al expediente aprobado y huella del texto y regla normalizados, incluidos umbrales, condiciones y redondeo. Primer piloto posible tras aprobación, token directo de valor vigente en utm-chile-que-es-como-funciona. Conservar ejemplos fechados. Reusar src/utils/economicInterpolation.ts y las funciones de dominio. No añadir un evaluador ni inferir seguridad por ausencia de números.
3. Comparar datos anterior y nuevo para el mismo período objetivo y todas las entradas dependientes. Si falta una observación, cambia ley, versión, supuesto, fórmula, proveedor sin acreditar, valor fijo vigente o contexto, bloquear y listar causa y superficies. Validar antes de generar. Un valor que no cambia puede avanzar de período solo con evidencia de ese período.
4. Evaluar en build con el snapshot económico real, no solo con el editorial. Contrastar resultados en HTML, tablas, texto, FAQ, JSON-LD y derivados donde existan. Si falta un token, queda texto antiguo o se cruza una rama no auditada, detener. Para tramos auditados exigir selección completa, aritmética decimal, igualdad en límites, moneda, no negatividad y pruebas a ambos lados. El MVP excluye fórmulas tributarias ramificadas.
5. Una dependencia mixta conserva strict. Para independizar un ejemplo histórico en una fase posterior, vincularlo explícitamente a período, tabla archivada, valor fijo y prueba de inmutabilidad. Separar el token vigente del ejemplo y aprobar esa migración individualmente. No convertir en bloque strict a reference. Si no hay historia acreditada, conservar el bloqueo. Las correcciones materiales siguen sujetas a correcciones.json.

## Ensayo de #836 sin publicación

El artículo ya desplegado distingue un ejemplo de diciembre de 2026 y mantiene strict con expectedValue 72802. No se modificó. En una copia temporal se avanzaron TODAY y lastUpdated a 2027-01-01, se fijó lastObservedAt de UTM a esa fecha como fixture y se cambió reviewTriggerDate solo si cambió el valor. Se ejecutó el checker real. El cálculo de sensibilidad es independiente, en centavos para el tramo adyacente, y no acredita una tabla futura.

| UTM hipotética | 13,5 UTM | Impuesto para RLI 983.280 | drift del checker |
|---|---:|---:|---|
| 72.802 | 982.827 | 18,12 | ninguno |
| 72.835 | 983.272,50 | 0,30 | sueldo-imponible-chile |
| 72.836 | 983.286 | exento | sueldo-imponible-chile |

RLI 971.520 sigue exenta en los tres casos. Para 983.280, comparar primero con el límite inclusivo. En el primer tramo gravado, centavos = 4 × RLI − 54 × UTM. Aplicar esa fórmula ciegamente al último caso daría −0,24. No usar un recorte a cero para ocultar un tramo incorrecto. En los tres ensayos aparecieron además dos vencimientos calendarios independientes. El vencimiento de deposito-a-plazo-uf-vs-pesos pasó al 31 de enero por fecha global. El ensayo prueba el guard y la aritmética, no una actualización real, una adquisición de BCCh ni el render de enero.

## Alternativas y despliegue

- Mantener el máximo global cuesta poco y oculta los cinco plazos. Cambiarlo por la última observación de cada dato sigue confundiendo una cotización con una revisión legal.
- Exigir firma completa por cualquier cambio diario conserva control pero repite trabajo sobre reglas idénticas. Un motor nuevo de reglas duplicaría dominio, interpolación y auditoría. Se propone separar fechas y autorizar usos uno a uno sobre el flujo actual.
- PR 1, 1–2 días técnicos. Añadir en el mismo informe el vencimiento normativo paralelo al vigente y motivos por dependencia. Medir divergencia sin aliviar gates. Asignar a HumanEditor los cinco casos para revisión real antes del cambio bloqueante. Si falta evidencia seguir mostrando el vencimiento, sin fechas de gracia.
- PR 2, 1–2 días más revisión humana. Hacer vinculante la fecha normativa y sustituir el test que valida la extensión por casos negativos. Mantener reportes compatibles y documentar que effectiveReviewDate deja de extender el plazo. Exigir que el workflow propague el fallo según el contrato aprobado y probar PR y cron. No cambiar cadencias para vaciar el informe.
- PR 3, 3–5 días para el piloto. Validar procedencia, salida y huella en los controles existentes, adaptar actualización de fecha, y probar dos ciclos simulados y uno real antes de ampliar. Medir PR sin cambios visibles, intervenciones por ciclo, discrepancias de fechas y bloqueos por procedencia. Objetivo cero renovaciones normativas automáticas y cero fechas públicas por metadatos solos.

Extender check-editorial-timeliness, refresh-editorial-volatile-data, editorial-volatile-changes y pruebas de políticas, interpolación y datos estructurados. Cubrir cambio ajeno, mismo valor en mes nuevo, fecha futura, review ausente, cadencia exacta y +1 día, strict con valor coincidente pero trigger posterior, pérdida de fuente, fallback, IPC/UTA de períodos distintos, edición manual, empate por redondeo y cambio de tramo. Ejecutar check:ci, build, RSS, consistencia y frescura antes de activar.

Rollback por PR. Desactivar autorizaciones de cálculo y conservar strict y la fecha normativa separada. Si falla el informe, bloquear renovaciones automáticas y usar la última evidencia humana comprobable hasta reparar. Restaurar artefactos por SHA, nunca inventar observaciones ni revertir correcciones válidas. Riesgo principal de la migración localizable en los cinco plazos y en contenido mixto.

Véase el [diagnóstico operativo](../backlog/DIAGNOSTICO-mantenimiento-2026-12-12.md).

## Decisión de implementación · 12 de diciembre

El mandato pide reproducir y corregir el contrato directamente. El ensayo comparativo en copias aisladas sustituye el período de observación en producción. El PR queda en borrador mientras existan vencimientos sin resolver. effectiveReviewDate permanece nulo como campo legado, sin sustituir reviewDate. Para contenido con SLA se rechaza la ausencia de validAsOf y una fecha futura. El modo evergreen conserva su excepción. Sin automatización nueva. El estado histórico del snapshot y los datos públicos no se modifican. La configuración de CI permite el error en PR y sigue bloqueando la ejecución programada. Un PR verde no autoriza integrar este cambio.

En el ensayo sobre la base vigente se reprodujeron exactamente los cinco plazos de este ADR. El build de control y el candidato solo difieren por generatedAt, versión de sw.js y el identificador aleatorio del SVG de uf-hoy. Artículos, índice, RSS y LLMS se conservan. Derivar los cinco casos a HumanEditor para verificación individual con fuentes y expediente antes de integrar. Si hay desviación sustantiva aplicar separación de funciones y registro de correcciones.

## Revisión de los vencimientos y activación · 23 de diciembre de 2026

Esta sección reemplaza el estado «sin activación ni firma» del encabezado.

Quedaban cuatro vencimientos: APV, IPC, UF y reajuste de arriendo; `deposito-a-plazo-uf-vs-pesos` ya contaba con una revisión posterior. Las fuentes se comprobaron el 23 de diciembre de 2026 sin hallar cambios que los afecten. Alcance, fuentes y límites: [informe de vigencia](../../artifacts/editorial/que-es-el-apv/20261213-0917-cierre/vigencia-20261223.md).

Firma: la persona propietaria, como editora, firmó la revisión de los cuatro artículos al 2026-12-23 y autorizó actualizar sus fechas y fusionar #872 («Sí» en la sesión de trabajo, registrado también en el PR). Próximo vencimiento: 2027-01-22.
