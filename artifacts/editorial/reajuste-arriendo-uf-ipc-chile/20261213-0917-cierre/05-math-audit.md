Status: DRAFT — pending ComplianceAgent review

MathAuditAgent · f2ba3361af5fa6a64214c3ef34a056f467eeab6c · FAIL

# Dictamen MathAuditAgent — cierre-arr-20261213 (fase de dictamen, reglas de etapa 05)

**Veredicto: FAIL.** No hay divergencias aritméticas. El FAIL se debe a errores de producto: la calculadora repite errores que el artículo ya corrigió, y la vigencia está vencida. Hay además evidencia normativa sin contrastar.

## Alcance y método
- Sesión fresca de Claude, sin acceso de escritura y sin historial del redactor (Codex GPT). Se cumple la separación de familias del protocolo §1.
- No se ejecutó código nuevo ni se simuló ninguna ejecución. Los valores independientes salen de la salida cruda `evidence/independent.txt`, que reporta 25 comprobaciones y 0 divergentes. Su código está en `evidence/independent.py.txt` y el entorno es Python 3.13.12 (`runtime-independent.txt`).
- Los hashes declarados en `00-scope.json` y `runtime-independent.txt` no se recalcularon en esta sesión. Solo se verificó que los hashes de `04-draft.md` y del blog coinciden entre sí: `298ec726…`.
- Las fuentes del dossier (BCN, BCCh, INE) son datos aportados por el redactor. No se pudieron contrastar contra el texto primario. Por eso toda fila normativa queda UNVERIFIED, no OK ni DIVERGENT.
- La comparación de superficies usó `04-draft.md`, `html.txt`, `llms.txt`, `schema.txt`, `tool.txt` y `motor.txt`. El cuerpo del artículo es idéntico en borrador, HTML y entrada llms.

## Conteo de claims
- Total: 26. OK: 12. DIVERGENT: 1. UNVERIFIED: 13.
- Filas 1–19: 9 OK y 10 UNVERIFIED.
- Filas adicionales X1–X7: 3 OK, 1 DIVERGENT y 3 UNVERIFIED.
- Defectos abiertos: 10 (7 de producto y 3 del paquete de auditoría).

## Tabla de claims
| ID | Afirmación | Estado | Evidencia |
|---|---|---|---|
| 1 | Ámbito urbano (Ley 18.101 art. 1) | UNVERIFIED | Dossier fila 1. Falta captura del texto primario. |
| 2 | El uso comercial no excluye por sí solo | UNVERIFIED | Inferencia a partir de una lista de exclusiones, sin texto literal del art. 2. |
| 3 | Estacionamiento como excepción (art. 2 N.º 5) | UNVERIFIED | El dossier solo dice «Art. 2, exclusiones», sin literal del N.º 5. |
| 4 | Mora: UF entre exigibilidad y pago, «regido o no por esta ley» | UNVERIFIED | Coherente con el extracto del dossier. Cálculo ilustrativo independiente: 24.000 sobre deuda de 480.000. |
| 5 | Reajuste ordinario según pacto (CC 1545) | UNVERIFIED | Inferencia acotada. El dossier cita CC 1545. |
| 6 | La ocupación sola no acredita renovación (CC 1956) | UNVERIFIED | El extracto habla de «mera tolerancia»; el artículo dice «ocupación». Hay un matiz por contrastar. |
| 7 | La UF puede subir, bajar o mantenerse | OK | Factor diario independiente: 1,000166 (IPC +0,5 %), 1,000000 (0 %) y 0,999900 (−0,3 %). Cierra a (1+IPC) en 30 días. |
| 8 | Ejemplo UF hipotético, sin serie real | OK | 38.500 × 1,05 = 40.425; variación 5,00 % igual en el motor. Solo valida la consistencia interna, no valores reales de UF. |
| 9 | 12 × 38.500 = 462.000 | OK | Independiente = motor = 462.000. |
| 10 | 12 × 40.425 = 485.100 | OK | Independiente = motor = 485.100. |
| 11 | Diferencia de 23.100 | OK | Independiente = motor = 23.100. |
| 12 | 480.000 × 5,8 % = 27.840 | OK | Independiente = motor = 27.840. |
| 13 | Nuevo arriendo 507.840 | OK | Independiente = motor = 507.840. |
| 14 | Intereses sobre la deuda reajustada (art. 21 inc. 2) | UNVERIFIED | Base independiente: 504.000. El redactor reporta 102.500 con otros insumos y no se recalculó con los mismos. La calculadora no liquida mora. |
| 15 | Renovación tácita: máximo tres meses en predios urbanos | UNVERIFIED | Número «tres meses» solo con extracto del dossier. |
| 16 | Mismas condiciones y posible repetición | UNVERIFIED | Ídem. |
| 17 | Alcance: vivienda urbana ordinaria | UNVERIFIED | Inferencia condicionada, sin texto primario. |
| 18 | «Año anterior» y «últimos 12 meses» pueden diferir | OK | Serie no permutable: 5,4286 % frente a 5,5320 %. La permutación no cambia el compuesto. Las líneas de 4 %, 0 % y −1 % de `calc.txt` no fueron recalculadas por separado. |
| 19 | Aumento anual de 334.080 (12 × 27.840) y factor ×1,0580 | OK | Independiente = motor. |
| X1 | Edad de vigencia: 132 días totales, 102 sobre el máximo de 30 | OK | `independent.txt`. Los 132 días no son retraso adicional. |
| X2 | Ejemplo de la herramienta: 400.000 × 1,035 = 414.000; alza de 14.000 | OK | `tool.txt` e independiente. |
| X3 | «Datos al 13 de diciembre de 2026» en la herramienta | UNVERIFIED | El snapshot económico está en el scope pero no en la evidencia. Además, la página dice «Verificado: 2026-03». |
| X4 | Bordes del motor: UF a la baja, IPC negativo, redondeo de .5 | UNVERIFIED | Solo se ejecutaron en el script independiente. Redondeo de 485.104,5: half-up 485.105 y half-even 485.104. El motor no se ejecutó en esos bordes. |
| X5 | dateModified y «Actualizado» coherentes (2026-12-13) | OK | `schema.txt` y `llms.txt` coinciden con el `updatedDate` del borrador. |
| X6 | `rss.xml` y el índice `llms.txt` | UNVERIFIED | Están en el scope pero no hay salida cruda. |
| X7 | Herramienta: la UF «sube con la inflación automáticamente cada mes» | DIVERGENT | Frente al factor diario independiente de 0,9999 con IPC negativo y al artículo. Es una divergencia cualitativa de coherencia, no un fallo aritmético. |

## Reconciliación de IDs previos (sin reescribirlos)
| ID | Disposición |
|---|---|
| M-D1 | Sigue abierto, con alcance reducido. Ahora hay salidas de calculadora, HTML, JSON-LD y LLMS, versión de Python y hashes. Siguen faltando catálogo, contenido relacionado, tests y guardas, el snapshot, `rss.xml` y el índice `llms.txt`. |
| M-D2 | Cierre propuesto. La serie no permutable de 18 meses muestra que las ventanas difieren y que la permutación no altera el compuesto. |
| C-ARR-D1 | Sigue abierto. El rótulo «resumen orientativo» ya existe en el cuerpo del artículo, pero su alcance es vivienda. La FAQ de locales comerciales queda fuera de ese alcance, y la calculadora afirma lo mismo sin rótulo. |
| C-ARR-D2 | Cierre propuesto en el producto, porque el texto ya incluye plazo, condiciones y repetición. La fidelidad al texto de BCN sigue UNVERIFIED (filas 6, 15 y 16). |
| C-ARR-D3 | Cierre propuesto para el artículo, que ya separa la renta ordinaria de la mora y fija la base de intereses. El residual de la calculadora se registra en MA-D1. |
| C-ARR-D4 | Sigue abierto. |
| C-ARR-D5 | Sigue abierto, con alcance reducido. El primer párrafo ya responde, pero queda lo que se detalla abajo. |
| C-ARR-A1 | Cierre propuesto. El expediente incluye superficies y `correcciones.json`. El SHA del dossier es coherente. Los hashes de `04-draft.md` y del blog coinciden en el scope. Los hashes declarados no se recalcularon. |

## Defectos abiertos
- **MA-D1 (producto, alta).** La calculadora repite dos errores que `corrections.txt` registra como corregidos el 2026-12-12.
  - `tool.txt` dice que la UF «sube con la inflación automáticamente cada mes».
  - `motor.txt` dice que el reajuste por IPC «solo puede hacerse en la fecha de renovación anual», frente a «periodicidad pactada» en el artículo.
  - Además fija la UF «del día de pago» y dice que el propietario «solo puede subir al renovar o renegociar», sin rótulo orientativo.
  - Falla el barrido de las seis superficies (§5) y la coherencia (MUST 8).
- **C-ARR-D4 (producto, alta).** El artículo dice «vigente al 2026-08-03», con 132 días de antigüedad y 102 sobre el máximo de 30. `computedAt` es 2026-05-06. El texto editado el 2026-12-13 no puede quedar cubierto por una vigencia de agosto. Falla el MUST 3 y la política de revisión.
- **C-ARR-D5 (producto, media).**
  - La FAQ de disputas difiere el tribunal y el procedimiento sin `TODO:SOURCE` en `04-draft.md`, que es idéntico al blog (§2.4). Esos datos son públicos en BCN.
  - La calculadora nombra al «Juzgado de Letras» sin fuente, lo que contradice la FAQ.
  - `articleLead.answer` sigue abriendo con «revisa la cláusula». No aparece en `html.txt`, así que no se sabe si se renderiza.
- **C-ARR-D1 (producto, media).** Es el residual descrito arriba: la FAQ de locales comerciales sin alcance ni limitador propio, y la calculadora sin rótulo.
- **MA-D2 (producto, media).** La calculadora muestra «Verificado: 2026-03» para INE y BCCh junto a «Datos al 13 de diciembre de 2026». La fecha del dato económico no se puede comprobar.
- **MA-D5 (producto, baja).** La FAQ 1 dice «Solo si el contrato lo permite». El cuerpo admite además el acuerdo al renovar y el reajuste por mora.
- **M-D1 (paquete, media)**, **MA-D3 (paquete, media)** y **MA-D4 (paquete, baja)**. Se detallan en la lista de defectos. Incluyen la matriz de superficies incompleta, el motor sin ejecutar en bordes (R5) y `calc.py.txt` con un comentario que no corresponde a los pares calculados.

## Verificación que falta
- Contrastar con BCN el texto de Ley 18.101 arts. 1, 2 y 21 y de CC arts. 1545 y 1956 (filas 1–6 y 14–17).
- Entregar el snapshot económico y las salidas de `rss.xml` y del índice `llms.txt`.
- Ejecutar el motor en bordes y entregar los tests o guardas de regresión.
- La revisión humana sigue pendiente, y la divulgación pública no corresponde mientras haya defectos de producto abiertos.
