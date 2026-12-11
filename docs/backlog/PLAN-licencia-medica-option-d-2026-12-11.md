# Plan — Opción D: reescritura legal completa de la guía de licencia médica

Fecha: 2026-12-11 · Estado: **plan aprobado, ejecución iniciada.** No se modifica el artículo vivo hasta completar la matriz de claims, la firma jurídica por claim y el PASS independiente.

## 1. Por qué Opción D

Las cuatro auditorías de compliance sobre el artículo recortado no convergieron: 31 → 27 → 16 → 17 defectos. El recorte mínimo eliminó condiciones que la auditoría exige para que el artículo sea legalmente completo (derecho al SIL, autorización, excepciones SUSESO, prescripción de continuadas, vía Isapre/COMPIN, devolución condicionada). El usuario eligió restaurar el artículo completo con una fuente primaria y una firma por claim.

## 2. Alcance restaurado

La matriz de claims cubre las 64 aserciones del inventario `20-article-assertion-inventory.md`:

- **Carencia y continuidad:** día 4/día 1, días 1–3, licencia aislada de 1–3 días, suma de continuidad, pago desde día 1 si la suma supera 10, mismo cuadro clínico, reliquidación con carencia, ejemplo 7+5, regla inversa.
- **Ámbito, pagadores y requisitos:** dependientes privados e independientes, Fonasa/Isapre, tabla de pagadores, sector público, requisitos de independientes (Ley 21.133 y art. 149 D.F.L. 1/2005), requisitos de dependientes (art. 4 D.F.L. 44), contrato vigente, trabajadores por turnos/jornadas.
- **Cálculo:** remuneración neta, fórmula 3 meses/30, búsqueda de 6 meses, meses parciales, exclusiones de ocasionales y cesantía, AFC fuera de la base, ejemplo AFP Uno/Provida, AFC 0,6% (base, período, exclusiones, 11 años, tope 90/135,2 UF), mínimo y concurrencia, tope de pensión/salud, cotizaciones durante la licencia.
- **Rechazo o reducción:** Fonasa 5 días, Isapre 15 días, legitimación, reposición COMPIN 5 días, resolución 30 días, SUSESO agotamiento y 6 meses, excepciones SUSESO.
- **Prescripción:** 6 meses, continuadas por separado o autorización posterior, gestión útil, fuerza mayor.
- **Trámites:** plazos de presentación (2/3 días; empleador 3; independiente 2), rechazo por presentación fuera de plazo, plazos de resolución y silencio, devolución dentro del 2.º día hábil, contrato terminado, empleador y tres primeros días, “Pendiente de Resolución”.
- **Editorial:** checklist, errores comunes, fuentes.

## 3. Regla de evidencia

Cada claim atómico tendrá:

- `id`, enunciado, aserción del artículo.
- `sourceId` con organismo, instrumento, artículo/sección, URL canónica, fecha de publicación, vigencia, fecha de consulta, extracto y hash.
- `semanticSupport`: por qué la cita sostiene el enunciado completo, con las inferencias marcadas.
- `status`: `proven`, `not_proven`, `out_of_scope`.
- `surfaceAction`: qué superficie lo recibe y qué se retira.

No hay límite artificial de claims. Si una fuente no sostiene la afirmación, se marca `not_proven` y se decide: agregar fuente, reformular o retirar.

## 4. Fuentes faltantes o por reforzar

- Empleador y tres primeros días: falta un extracto de la Dirección del Trabajo o del Código del Trabajo.
- “Pendiente de Resolución”: falta el Compendio L.II T.II §5.2.
- Tabla de pagadores: la guía SIL cubre COMPIN/CCAF/Isapre; el sector público requiere la línea de mantención de remuneraciones.
- Requisitos de independientes: Ley 21.133 y art. 149 D.F.L. 1/2005; el contrato vigente de dependientes requiere la ficha SIL.
- Plazos de presentación/resolución: D.S. 3 arts. 11, 13, 24, 25 y 54 ya están en extractos.
- Tope de pensión/salud: D.L. 3.500 art. 16 y la nota SP de topes.
- Prescripción: D.F.L. 1/2005 art. 155, Compendio §8 y §9, Circular 3.917/2026.
- SUSESO: Compendio L.II T.IV §4 y Circular 3.917/2026.

## 5. Secuencia

1. Construir `29-option-d-claim-registry.json` con todos los claims atómicos y su procedencia.
2. Identificar `not_proven` y agregar fuentes primarias o retirar el claim.
3. Firma jurídica por claim: una persona con criterio jurídico valida enunciado, cita, fechas y condiciones.
4. Redactar el artículo completo desde la matriz firmada (`04-draft.md` nuevo).
5. Math audit independiente.
6. Compliance independiente con Codex sobre el paquete completo.
7. Si PASS: integrar artículo, asistente, guarda, FAQ, `correcciones.json` y derivadas; ejecutar gates.
8. Firma del `HumanEditor` y aprobación humana.

## 6. Separación de funciones

- DraftAgent: sesión de redacción.
- MathAuditAgent: sesión separada.
- ComplianceAgent: Codex en sesión fresca.
- Firma jurídica: persona con criterio jurídico (no el DraftAgent).
- HumanEditor: aprobación final.

## 7. Estado y reversión

- El artículo vivo sigue intacto.
- El registro mínimo de 26 claims y la auditoría 4 se conservan como evidencia histórica.
- Punto de reversión: `2cd1ddf8` (auditoría 4 registrada).
- No hay fusión, despliegue ni firma de publicación.

## 8. Condición de parada

Si la matriz firmada no puede sostener una afirmación con fuente primaria, se marca `not_proven` y se retira del artículo. Si más de 10 claims quedan `not_proven` después de la búsqueda de fuentes, se detiene la Opción D y se reconsidera el alcance con el usuario.
