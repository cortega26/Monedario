# Plan — Opción C: recorte del artículo de licencia médica a un núcleo atómico

Fecha: 2026-12-10 · Estado: **plan propuesto, no ejecutado.** No se editó el artículo. Requiere pipeline editorial YMYL, separación de funciones y firma humana antes de publicar.

## 1. Objetivo

Reducir `src/data/blog/licencia-medica-desde-que-dia-pagan.md` a un núcleo de **~15–17 claims atómicos** que puedan sostenerse con una cita literal y cuatro fechas por claim. Las materias que no se pueden modelar con evidencia primaria completa se retiran o se delegan a la fuente oficial, con un enlace visible.

Esto cierra la fase 1 con un objeto acotado y verificable, en lugar de un modelo de 37 claims compuestos o de 143 componentes.

## 2. Núcleo que se conserva

| # | Claim | Fuente primaria |
|---|---|---|
| 1 | Subsidio desde el día 1 si la licencia dura más de 10 días; desde el día 4 si dura 10 o menos. | D.F.L. 44/1978 art. 14 |
| 2 | Licencias continuas, sin solución de continuidad y por el mismo cuadro clínico, suman días para la carencia. | Compendio L.III T.I §5; Dictamen 34891-2016 |
| 3 | Si la suma supera 10 días, corresponde reliquidar el primer subsidio; si ya se pagó desde el día 1, no. | D.F.L. 44 art. 14; Dictamen 34891-2016 |
| 4 | Un diagnóstico distinto puede corresponder al mismo cuadro clínico; SUSESO puede determinarlo. | Dictamen 34891-2016 |
| 5 | Si hay un día sin licencia o cuadros clínicos distintos, la carencia se evalúa por separado. | Compendio L.III T.I §5 |
| 6 | La remuneración neta es la imponible menos cotizaciones personales de pensión y salud y el impuesto. | D.F.L. 44 arts. 7–8; Compendio §7.2 |
| 7 | El subsidio diario es el promedio de la remuneración neta, del subsidio SIL o de ambos, de los tres meses calendario más próximos, dividido por 30. | D.F.L. 44 art. 8; Compendio §3.2 |
| 8 | Si faltan meses, se busca hasta 6 meses atrás; no se descartan meses con ingresos parciales. | Compendio §3.2 |
| 9 | No se consideran remuneraciones ocasionales ni períodos mayores a un mes; el subsidio de cesantía se exceptúa. | D.F.L. 44 arts. 8 y 10 |
| 10 | La AFC del 0,6% se descuenta del subsidio en contratos indefinidos; no aplica a plazo fijo, casa particular ni a quienes cotizaron 11 años. | Ley 19.728 art. 5; Compendio §7.2 |
| 11 | La AFC cubre todo el período si se devenga al menos un día; se calcula sobre el mes anterior o la pactada; tope 90 UF legal y 135,2 UF desde febrero de 2026. | Compendio §7.2; Ley 19.728 art. 6; SP topes 2026 |
| 12 | El subsidio diario no puede ser inferior a 1/30 del 50% del ingreso mínimo; con varios empleadores, el mínimo procede si la suma no supera el mínimo. | D.F.L. 44 art. 17 |
| 13 | El derecho a cobrar prescribe en 6 meses desde el término de cada licencia; en continuadas, por separado o desde la autorización posterior. | D.F.L. 1/2005 art. 155; Circular 3.917/2026 |
| 14 | Una gestión útil oportuna interrumpe la prescripción; caso fortuito o fuerza mayor acreditados impiden aplicarla. | Compendio L.III T.I §9 |
| 15 | Fonasa: reposición ante la COMPIN dentro de 5 días hábiles desde la notificación; Isapre: reclamo ante la COMPIN del domicilio dentro de 15 días hábiles desde la recepción del pronunciamiento; si la COMPIN mantiene, reposición dentro de 5 días hábiles. | Ley 19.880 art. 59; D.S. 3 arts. 39–40 |
| 16 | La COMPIN debe resolver la reposición en no más de 30 días hábiles desde la presentación. | Ley 19.880 art. 59 |
| 17 | La SUSESO no es instancia de apelación; requiere agotar las reposiciones ante la COMPIN y el plazo general es de 6 meses desde el término de cada licencia; excepciones por gestión útil, fuerza mayor, atraso de la COMPIN o pensión de invalidez. | Circular 3.917/2026; Compendio L.II T.IV §4 |
| 18 | El subsidio se mantiene hasta el término de la licencia aunque haya terminado el contrato. | D.F.L. 44 art. 15 |
| 19 | Si devuelven la licencia para completar datos, se completa dentro del 2.º día hábil siguiente; los plazos del art. 25 corren desde el reingreso. | D.S. 3 art. 19 |
| 20 | Ejemplo numérico con AFP Uno y Provida, meses, tabla SII y AFC. | Cálculo reproducible |

El artículo puede conservar estos 20 claims agrupados en sus secciones actuales. Si se quiere bajar a ~15, se pueden fusionar 1–5 (carencia/continuidad), 6–9 (base/cálculo), 10–12 (AFC/mínimo) y 13–14 (prescripción), manteniendo una cita por sub-claim en el registro.

## 3. Materias que se retiran o se delegan

Se reemplazan por un párrafo breve con enlace a la fuente oficial; no se modelan:

- Tabla “Quién paga según tu situación” (Fonasa/Isapre/público/independiente): enlace a SUSESO/ChileAtiende.
- Requisitos de independientes (boletas, 12/6 meses, art. 149).
- Requisitos de dependientes (6/3 meses, contrato vigente, art. 4).
- Plazos de presentación (2/3 días hábiles; empleador 3 días; independiente 2 días) y rechazo por presentación fuera de plazo.
- Plazos de resolución de la entidad (7 días, prórroga, 60 días, Isapre 3 días) y silencio administrativo.
- Detalle del empleador y los 3 primeros días de la licencia corta.
- Estado “Pendiente de Resolución”.
- Tope imponible de la Superintendencia de Pensiones (se deja el enlace; el ejemplo usa el tope AFC).
- Checklist y errores comunes: se conservan como listas editoriales, no como claims normativos.

Cada materia retirada debe quedar con un enlace visible a la fuente oficial y, si el lector la necesita, con una frase de una línea que no afirme el detalle. La metadata `description`, `articleLead.covers` y `articleLead.limits` se ajusta para no prometer lo que el artículo ya no cubre.

## 4. Pipeline editorial obligatorio

El cambio es una **actualización YMYL sustantiva** (interpretación legal, elegibilidad y plazos). Aplica `context/EDITORIAL_AI_PIPELINE.md`:

- `ResearchAgent` / `DraftAgent`: nueva sesión de drafting.
- `MathAuditAgent`: audita el ejemplo y los cálculos.
- `ComplianceAgent`: sesión **fresca y separada**, sin exposición al borrador; no puede ser la misma sesión que redacta.
- `CopyEditAgent` / `SEOStructureAgent`: prosa y metadata.
- `HumanEditor`: firma final de publicación.

Artefactos mínimos en `artifacts/editorial/licencia-medica-desde-que-dia-pagan/<run-id>/`: `01-brief.yaml`, `02-dossier.md`, `03-outline.md`, `04-draft.md`, `05-math-audit.md`, `06-compliance.md`, `07-publish-packet.md`.

**Invariante:** `INVARIANT.EDITORIAL.SEPARATION_OF_DUTIES`. Este plan no redacta ni audita el artículo en la misma sesión. La sesión actual solo prepara el alcance y el plan.

## 5. Registro de corrección material

Se agregará una entrada nueva a `src/data/correcciones.json` (no se modifica la entrada histórica `licencia-medica-base-neta-y-plazos`). Borrador:

- `id`: `licencia-medica-recorte-alcance-verificado`
- `date`: fecha de publicación del cambio.
- `title`: “Licencia médica: se retiran las materias sin modelo y fuente completa y se enlazan a la fuente oficial”.
- `wrong`: “El artículo afirmaba plazos de presentación y resolución, una tabla de pagadores, requisitos de independientes y dependientes y el pago de los tres primeros días por el empleador sin un modelo y una cita completa por claim.”
- `fixed`: “Se conserva el núcleo de carencia, continuidad, base, AFC, mínimo, prescripción y vías de reclamo, con una cita por claim. Las materias retiradas se enlazan a SUSESO, ChileAtiende y D.S. 3/1984.”
- `sources`: los extractos de `evidence/remediation8/sources` y las URLs oficiales.
- `prevention`: la guarda del núcleo y el registro cerrado de claims.

La entrada se agrega **después** de la edición y antes de publicar; `pnpm run check:correcciones` debe pasar.

## 6. Guarda y modelo

- Actualizar `src/domain/editorial/licenciaMedicaClaims.ts` para que la guarda cubra solo los claims del núcleo recortado; retirar las aserciones de las materias delegadas.
- Reemplazar el registro cerrado de 37 claims por un registro de ~20 claims atómicos, con una cita por claim y fechas por fuente (o `indeterminate` explícito).
- El modelo de 143 componentes ya está archivado; el registro de 37 claims se conserva como evidencia histórica, no como fuente viva.
- Añadir un test que verifique que cada claim del artículo recortado tiene su fila en el registro y que no hay filas fuera del artículo.

## 7. Gates y criterios de aceptación

- `pnpm run check:ci`
- `pnpm run build`
- `pnpm run check:rss`
- `pnpm run check:urls:ci`
- `pnpm run check:correcciones`
- `EDITORIAL_ENFORCE=1 pnpm run check:editorial`
- `pnpm run check:small-details:enforce`
- `pnpm exec playwright test` (si cambia el asistente)
- `uv run pytest`

Criterio de cierre: artículo recortado, guarda y registro alineados, corrección material registrada, pipeline completo con `ComplianceAgent` en sesión fresca y firma del `HumanEditor`.

## 8. Reversión y parada

- Punto de reversión de contenido: el artículo actual en `e36ab45e`.
- El artículo no se toca hasta que el alcance recortado esté aprobado y el pipeline tenga roles asignados.
- Si el recorte deja <12 claims o rompe la intención de búsqueda, detener y volver a la Opción D (reescritura con firma por claim).
- No se hace push, merge, deploy ni firma de publicación en esta fase.

## 10. Recorte adicional del 2026-12-11

La auditoría de compliance de la primera versión recortada encontró que el artículo aún afirmaba materias sin respaldo directo. El 2026-12-11 se aplicó un segundo recorte:

- Se retiraron la AFC detallada, el mínimo legal, la reliquidación general, la atribución del monto, la regla inversa de continuidad, el ejemplo 7+5, el Dictamen 34891 y las excepciones de SUSESO y prescripción.
- El ámbito se limitó a trabajadores dependientes del sector privado; independientes y sector público quedan fuera.
- El núcleo vigente es de **25 claims** (21 `proven`, 4 `out_of_scope`), con una cita literal por claim.
- La tabla de plazos se rotuló como resumen orientativo y la fila SUSESO se limitó a resoluciones de la COMPIN por rechazo o reducción.
- La devolución distingue entidad, empleador y trabajador independiente, y usa el art. 25 del D.S. 3/1984.
- La nota de alcance no delega materias: solo declara lo que la guía no cubre.

Este recorte reemplaza la lista de 20 claims de la sección 2 para efectos de la fase 1. Los claims retirados no se proyectan ni se auditan; quedan documentados como fuera de alcance.
