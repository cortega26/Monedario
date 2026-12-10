# Prompt de revisión independiente — modelo normativo (fase 1)

Actúa como auditor independiente del **modelo normativo** de la guía de licencia médica, bajo `docs/editorial/AI_AUDIT_PROTOCOL.md` v1, reglas R1–R8. Sesión independiente de la redacción y de la familia del implementador. No modifiques archivos.

## Objeto

Revisa exclusivamente `src/domain/editorial/licenciaMedicaModel.ts` y sus extractos primarios en:

- `docs/editorial/audits/licencia-medica-20261209/evidence/remediation6/sources/`
- `docs/editorial/audits/licencia-medica-20261209/evidence/remediation7/sources/`
- `docs/editorial/audits/licencia-medica-20261209/evidence/remediation8/sources/`

No evalúes todavía el artículo, `articleLead`, FAQ, asistente, página del asistente ni `correcciones.json`: la proyección a esas superficies es la fase 2 y no forma parte de esta revisión. Tampoco evalúes el `02-result.json` histórico ni N4/#860.

## Decisiones jurídicas que el modelo debe reflejar

1. **C9-01.** En una serie reconocida como continuada se conserva la base de cálculo de la **primera** licencia, sin perjuicio de los reajustes legalmente aplicables. Fuentes: Dictamen 25245-2006 y Dictamen 131921-2022.
2. **C8-02.** La controversia sobre cálculo o pago del subsidio se distingue del rechazo o reducción de la licencia:
   - Fonasa: reposición ante la entidad pagadora, COMPIN o CCAF.
   - Isapre: reclamo ante la COMPIN correspondiente al domicilio fijado en el contrato.
   - Art. 47 del D.S. 3: 15 días hábiles desde la fecha del rechazo de cancelación del subsidio o de su pago insuficiente.
   - Si la reposición es negativa, puede reclamarse ante la SUSESO.
   - La vía general de SUSESO por rechazo o reducción no debe absorber la vía de cálculo.
3. **C8-03.** La reliquidación del primer subsidio por continuidad procede solo si la primera licencia se pagó con carencia; si ya se pagó desde el día 1, no corresponde reliquidar por ese concepto.
4. **C8-06.** La trazabilidad debe incluir el art. 6 de la Ley 19.728 para el tope de la AFC, una fuente para el ejemplo numérico de CC-13 y la constancia del párrafo residual del §8 del Compendio frente a la Circular 3.917/2026.

## Qué verificar

- Que cada regla tenga ámbito, condiciones, excepciones, evento inicial, plazo, vigencia y fuente.
- Que cada plazo (`deadline`) tenga un `startEvent` identificado y que el evento coincida con la fuente (especialmente art. 40 y art. 47 del D.S. 3).
- Que la regla de continuidad (CC-02) y la base de la primera licencia (CC-03) estén relacionadas explícitamente y sin contradicción.
- Que la vía de cálculo (CC-14) esté separada de la vía de rechazo/reducción (CC-08/CC-09), y que la primera instancia Fonasa e Isapre y el evento del art. 47 estén completos.
- Que la reliquidación (CC-02) tenga la condición de carencia y que la relación con CC-01 sea correcta.
- Que las condiciones y excepciones de AFC (CC-04), carencia (CC-01), fórmula (CC-03), SUSESO (CC-08/CC-09), cobro (CC-10), devolución (CC-12) y ejemplo (CC-13) estén completas y no se contradigan.
- Que cada componente tenga al menos una aserción de superficie y que cada superficie declarada tenga cobertura; que cada aserción tenga una mutación; que cada `startEventId` y cada relación apunten a componentes existentes.
- Que cada cita literal exista en el archivo que declara y que no se haya inventado una fuente.
- Que no haya una regla sin fuente, una condición sin excepción cuando corresponda, ni una relación circular o inexistente.
- Que el modelo no introduzca una regla que no esté respaldada por las fuentes consultadas. Si una fuente no alcanza para una afirmación, decláralo.

## Formato de salida

Devuelve:

1. **Veredicto del modelo:** `PASS` o `FAIL` (no uses CONDITIONAL para esta fase: o el modelo es normativamente completo o no lo es).
2. Tabla de defectos normativos: ID, severidad, componente(s), descripción, fuente/evidencia, corrección sugerida.
3. Confirmación de integridad estructural (IDs, cobertura, plazos, relaciones, citas).
4. Confirmación de que no revisaste ni modificaste las superficies editoriales.

Criterio de PASS: cero defectos normativos abiertos; todas las reglas, condiciones, excepciones, eventos, plazos, vigencias, relaciones y fuentes del modelo son correctos y están completos para las decisiones C8-02, C8-03, C8-06 y C9-01. Un PASS del modelo no es un PASS del artículo ni autoriza la firma humana.
