# Diagnóstico de causa raíz — revisión del modelo normativo (fase 1)

Fecha: 2026-12-10 · Estado: **ITERACIÓN DETENIDA SIN PASS.** No hay proyección al artículo, `articleLead`, FAQ, asistente, página del asistente, registro ni matriz. No hay `push`, fusión, despliegue ni firma humana.

El informe de la cuarta revisión independiente se conserva íntegro en `18-codex-normative-model-review-4.md` y no se alteró. El commit auditado es `7ede45f72cd6765af9e7d3dfdb9779cae6ad8a9a`.

## 1. Qué ocurrió

La fase 1 se sometió a revisión independiente del modelo normativo en cuatro oportunidades. Ninguna alcanzó PASS:

| Revisión | SHA auditado | Veredicto | Defectos abiertos |
|---|---|---|---|
| 1 | `69f87494` | FAIL | F1-01–F1-14 |
| 2 | `763a6733` | FAIL | F1-01–F1-14 |
| 3 | `0cb79c84` | FAIL | F1-01–F1-12 |
| 4 | `7ede45f7` | FAIL | M-01–M-12 |

La revisión 4 confirmó como correctas las decisiones centrales C8-02, C8-03, C8-06 y C9-01, la integridad de IDs, la cobertura declarada, los 16 plazos con `startEvent`, las 11 relaciones acíclicas, las 77 mutaciones y las 41 citas localizables. Los defectos abiertos ya no son erratas de la decisión jurídica: son **condiciones de aplicación, evidencia de vigencia y alcance** del modelo.

## 2. Causa raíz principal: el modelo es un tratado jurídico abierto, no un conjunto cerrado de claims

El modelo intenta codificar el detalle operativo completo del Compendio —procedimiento SUSESO, alternativas de prescripción, tope AFC, documentos por parte, supuesto maternal, postnatal, licencias posteriores sin densidad, etc.— en lugar de limitarse a las decisiones que el artículo necesita.

Eso produce un crecimiento estructural:

- 15 claims, 143 componentes, 77 aserciones, 16 plazos y 11 relaciones.
- Cada revisión agrega casos de borde; la siguiente revisión encuentra los defectos de esos casos nuevos.
- El criterio de PASS es «cero defectos normativos abiertos» sobre un universo legal no acotado. Ese criterio no se alcanza parchando el modelo por reacción.

La secuencia 14 → 12 → 12 defectos no es convergencia: es la misma cantidad de superficie nueva encontrada en cada ronda. La revisión 4 ya no discute las cuatro decisiones jurídicas; discute si el modelo aplica cada regla al caso correcto y si la evidencia acredita la fecha que declara.

## 3. Causa raíz de evidencia: una sola fecha cumple cuatro funciones

El modelo mezcla, en `effectiveFrom`, la fecha del instrumento, la fecha de la versión consultada, la fecha de entrada en vigencia y la fecha de consulta del precedente. La revisión 4 lo documenta en M-10:

- `2006-03-16` es la fecha de la **versión consultada** del D.S. 3, no la fecha de vigencia del art. 47.
- `2006-05-25` es la fecha del Dictamen 25245-2006, que aplica un criterio a subsidios iniciados en 2005.
- El extracto del art. 18 acredita la publicación de la reforma y una regla transitoria, pero no el inicio de todos sus efectos.
- El extracto de la Ley 19.728 no incluye el artículo transitorio que el modelo invoca para la fecha de vigencia.

La incorporación de `validityStatus`, `instrumentDate` y `consultedAt` no resolvió el problema porque el modelo sigue afirmando vigencia `proven` para fechas que solo acreditan la existencia de la fuente, no la entrada en vigor de la disposición.

## 4. Causa raíz de contenido: inferencia más allá de la fuente

Los defectos M-01 a M-12 comparten un patrón: el modelo completa lo que la fuente no dice con una inferencia jurídicamente razonable pero no acreditada.

| ID | Defecto | Inferencia que excede la fuente |
|---|---|---|
| M-01 | Vigencia de la Circular 3.917/2026 | El modelo dice que la publicación web no está acreditada; la nota 14 del Compendio sí acredita el 21-07-2026 para el Libro II. Además atribuye a la Circular reglas de tramitación que no modifica. |
| M-02 | Reposición CC-06 | La relación limita la reposición a que COMPIN mantenga el rechazo; el componente de destino admite a la Isapre afectada cuando COMPIN revierte. |
| M-03 | Antecedentes y pago previo CC-08 | El modelo presenta un paquete común de documentos; el Compendio los distingue por parte, afiliación y causal. El pago previo corresponde a la institución obligada cuando ella reclama. |
| M-04 | Gestión útil CC-10/CC-09 | El modelo reinicia seis meses desde cualquier gestión útil; el §9 formula expresamente el reinicio para fallas del pagador. |
| M-05 | Cómputos alternativos CC-10 | La privación de libertad debe haber impedido cobrar; el postnatal exige el supuesto maternal; faltan las licencias posteriores sin densidad. |
| M-06 | Tope AFC CC-04 | 90 UF es la referencia legal reajustable; 135,2 UF es el tope operativo para los períodos acreditados. El modelo no distingue período de remuneración, fecha del instrumento y fecha de pago. |
| M-07 | Reajuste CC-15 | El art. 18 exige 12 meses de **subsidio devengado** ininterrumpido, no 12 meses de serie de licencias. |
| M-08 | Ámbito y mínimo CC-01/02/03 | El ámbito de la guía SIL no es todo dependiente; el mínimo concurrente exige que la suma **no supere** el mínimo. |
| M-09 | Cómputo CC-07 | La presentación es el evento del plazo; el art. 25 regula el día siguiente a la notificación, no a la presentación. |
| M-10 | Vigencias | Fechas `proven` que acreditan versión, dictamen o publicación, no vigencia. |
| M-11 | Ejemplo CC-13 | «Provida es la comisión más alta» excede el extracto; el comando apunta a un script fuera de los directorios autorizados. |
| M-12 | Devolución CC-12 | «La entidad» es genérica; el art. 19 identifica la Unidad de Licencias Médicas, la COMPIN o la oficina Isapre, y exige que falten datos requeridos. |

Ninguno de estos defectos se corrige agregando una frase más. Cada corrección abre la pregunta por el caso de borde siguiente.

## 5. Causa raíz de proceso: la revisión audita un universo, no un contrato de evidencia

El prompt de revisión pide verificar «cada regla, condición, excepción, evento, plazo, vigencia y fuente» y exige «cero defectos normativos abiertos». Eso convierte cada revisión en una auditoría jurídica de novo del Compendio, no en la verificación de una lista cerrada de claims.

Además, cada ciclo fue una expansión, no un delta convergente:

- Revisión 1 → 2: se agregaron reglas, fuentes y mutaciones.
- Revisión 2 → 3: se agregaron componentes y aserciones.
- Revisión 3 → 4: se agregaron `validityStatus`, fechas y 26 componentes/5 aserciones nuevas.

El modelo creció más rápido que la evidencia que lo respalda. La revisión independiente hizo exactamente lo que el prompt le pidió; el defecto está aguas arriba, en el alcance del modelo y en la matriz de evidencia.

## 6. Por qué no corresponde otro ciclo de parches

- La condición de detención se cumplió: tres ciclos de remediación sin PASS.
- Los últimos tres ciclos corrigieron los hallazgos anteriores y produjeron un conjunto nuevo, no vacío: 14 → 12 → 12.
- Los defectos restantes no son de redacción ni de una fuente faltante: son de **diseño del objeto revisado**.
- Volver a parchar M-01–M-12 produciría M-13–M-2x en la revisión 5, porque el modelo sigue cubriendo un universo abierto y sigue infiriendo vigencia y aplicación donde la fuente no alcanza.

## 7. Camino recomendado (no ejecutado en esta iteración)

### Opción A — matriz de evidencia por claim y modelo acotado (recomendada)

1. **Congelar una lista cerrada de claims** exigidos por el artículo: C8-02 (vía y evento), C8-03 (reliquidación), C8-06 (art. 6 AFC, ejemplo y párrafo residual), C9-01 (base de la primera licencia) y la regla de carencia CC-01/CC-02. Entre 15 y 25 claims, no 143 componentes.
2. **Crear una matriz por claim** con: ID, enunciado exacto, fuente primaria, cita literal, fecha del instrumento, fecha de la versión, fecha de vigencia, fecha de consulta, estado (`proven`, `not_proven`, `out_of_scope`) y superficies.
3. **Modelar solo los claims `proven`.** Todo el detalle adyacente del Compendio (SUSESO, prescripción alternativa, tope AFC histórico, documentos por parte, maternal/postnatal) pasa a un anexo «no modelado / fuera de alcance» con su razón.
4. **Pedir a Codex que audite solo la lista cerrada** y los componentes derivados de ella. El criterio de PASS pasa a ser: cero defectos en los claims de la lista y ninguna afirmación del modelo fuera de la lista.

### Opción B — firma jurídica previa de la matriz

Antes de la próxima revisión Codex, una persona con criterio jurídico valida la lista de claims y la matriz de evidencia. Codex verifica consistencia y trazabilidad, no reconstruye el derecho desde cero.

### Opción C — artículo más angosto

Si el artículo solo necesita responder «desde qué día pagan» y separar la vía de cálculo, se puede reducir el modelo a CC-01/CC-02/CC-03/CC-08/CC-14 y enlazar las demás materias a las fuentes oficiales. El modelo deja de intentar ser un compendio y vuelve a ser una guía.

## 8. Estado y reversión

- Commit auditado y detenido: `7ede45f72cd6765af9e7d3dfdb9779cae6ad8a9a` en `fix/risk-tiers-licencia-medica`.
- No se proyectó el modelo a ninguna superficie editorial.
- No se tocó el artículo, `articleLead`, FAQ, asistente, página del asistente, `correcciones.json`, la matriz ni el registro.
- No se tocaron el `02-result.json` histórico ni N4/#860.
- No hay `push`, fusión, despliegue ni firma.
- Punto de reversión anterior: `0cb79c84` (modelo revisado en la ronda 3).
- Los informes de auditoría anteriores no se alteraron.

## 9. Conclusión

La revisión del modelo no convergió porque el objeto revisado dejó de ser una lista de decisiones jurídicas y pasó a ser una síntesis abierta del Compendio, con evidencia heterogénea y un campo de vigencia que cumple cuatro funciones distintas. El siguiente paso no es otro parche: es acotar los claims, separar fecha de instrumento, versión, vigencia y consulta, marcar explícitamente lo no acreditado y auditar esa lista cerrada. Hasta entonces, la fase 2 sigue bloqueada.
