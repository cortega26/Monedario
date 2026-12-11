# Inventario de coherencia de superficies — licencia médica (Opción C)

Fecha: 2026-12-10 · Estado: **borrador de trabajo.** No se modificó el artículo vivo ni el asistente. Este inventario registra qué afirma cada superficie y qué debe alinearse después de que el borrador recortado pase math audit y compliance.

## 1. Superficies

| Superficie | Archivo | Estado |
|---|---|---|
| Artículo | `src/data/blog/licencia-medica-desde-que-dia-pagan.md` | Intacto; el borrador vive en `04-draft.md` |
| `articleLead` | frontmatter del artículo | Borrador actualizado en `04-draft.md` |
| FAQ | sección del artículo | Borrador actualizado en `04-draft.md` |
| Asistente (config) | `src/config/decisionWizards.ts` | Pendiente de alinear |
| Asistente (página) | `src/pages/guias/empleo-ingresos/licencia-medica-wizard.astro` | Pendiente de revisar |
| Guarda de texto | `src/domain/editorial/licenciaMedicaClaims.ts` | Pendiente de alinear |
| Registro de correcciones | `src/data/correcciones.json` | Entrada histórica no se toca; falta entrada nueva |
| Derivadas | `llms-full.txt`, JSON-LD | Se generan del artículo; revisar tras el cambio |
| Otros posts/glosario | búsqueda `licencia médica`, `subsidio`, `COMPIN` | Pendiente de búsqueda y revisión |

## 2. Hallazgos de coherencia

### 2.1 Asistente: resultado de sector público

`decisionWizards.ts` repite tres veces el resultado `licencia-publico-remuneracion` y afirma:

- “Los funcionarios públicos con estatuto propio generalmente mantienen su remuneración íntegra durante la licencia médica.”
- “Entrega la licencia a tu empleador dentro de 3 días hábiles, contados desde el día hábil siguiente al inicio del reposo, si es en papel.”

El artículo recortado deja el sector público fuera de alcance y retira los plazos de presentación. **Acción:** reemplazar el resultado por una nota de alcance (“el sector público tiene reglas propias; esta guía no lo cubre”) sin el plazo de 3 días ni la afirmación de remuneración íntegra, o retirar la rama pública del asistente si no aporta a la intención principal.

### 2.2 Asistente: frecuencia de pago

`licencia-larga-privado-dia-1` afirma: “El subsidio se paga al menos con la misma periodicidad que tu remuneración y nunca con un intervalo superior a un mes.”

Esa afirmación no está en el artículo recortado ni en el registro de fuentes. **Acción:** retirarla o agregar fuente y claim atómico si se decide conservar.

### 2.3 Asistente: vía de cálculo

`licencia-continuacion-posible-dia-1` usa `LM.suseso.calculo`, que afirma: “en Isapre, ante la COMPIN dentro de 15 días hábiles desde la notificación del cálculo erróneo”.

La vía de cálculo es distinta de la vía de rechazo/reducción y no está en el alcance del artículo recortado. **Acción:** retirar la frase de la vía de cálculo del resultado de continuación o reemplazarla por un enlace a la guía de cálculo, sin afirmar el plazo.

### 2.4 Guarda `licenciaMedicaClaims.ts`

La guarda conserva 13 claims y textos auxiliares (`LM.suseso.calculo`, `LM.afc.sinSubsidio`, etc.). Varios siguen siendo válidos para el núcleo; otros corresponden a materias retiradas. **Acción:** reducir la guarda a los claims del artículo recortado y eliminar de `LICENCIA_MEDICA_TEXT` las frases que el asistente ya no debe usar (cálculo, sector público detallado, frecuencia de pago).

### 2.5 Registro de correcciones

La entrada `licencia-medica-base-neta-y-plazos` es histórica y no se modifica. **Acción:** agregar una entrada nueva `licencia-medica-recorte-alcance-verificado` después de la edición, con `wrong`, `fixed`, `sources` y `prevention`, y ejecutar `pnpm run check:correcciones`.

### 2.6 Otras superficies

Buscar en `src/data/blog`, `src/data/laws`, `src/pages/llms-full.txt.ts`, `src/components/ArticleJsonLd.astro` y el glosario cualquier afirmación sobre:

- tabla de pagadores;
- requisitos de acceso de dependientes/independientes;
- plazos de presentación o resolución;
- pago del empleador en los tres primeros días;
- “Pendiente de Resolución”.

**Acción:** si una superficie repite una materia retirada, se actualiza o se enlaza a la fuente oficial; no se deja una afirmación huérfana.

## 3. Orden de actualización

1. Cerrar el borrador recortado (`04-draft.md`) y el math audit.
2. Compliance en sesión fresca sobre el borrador y el registro de fuentes.
3. Aplicar el borrador al artículo vivo y actualizar `articleLead`/FAQ.
4. Actualizar el asistente y la guarda en el mismo cambio.
5. Agregar la entrada de `correcciones.json`.
6. Regenerar derivadas (`build`) y verificar `llms-full.txt`/JSON-LD.
7. Ejecutar gates: `check:ci`, `build`, `check:rss`, `check:urls:ci`, `check:correcciones`, `EDITORIAL_ENFORCE=1`, `check:small-details:enforce`.
8. Firma del `HumanEditor`.

## 4. Invariante

La coherencia se verifica contra el registro de claims y el registro de fuentes, no contra la prosa de una sola superficie. Ninguna superficie puede afirmar una materia que el artículo recortado ya no cubre.
