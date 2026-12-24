Status: DRAFT — pending ComplianceAgent review

MathAuditAgent · 525abc8694d3b298bcd83c1616a6800214d1879c · CONDITIONAL

# Dictamen MathAuditAgent — cierre-dap-20261213

**Alcance:** artículo `deposito-a-plazo-uf-vs-pesos` y sus superficies entregadas (commit `525abc86…`, packet `20261213-0917-cierre`). Etapa 05, protocolo AI_AUDIT_PROTOCOL v1.
**Método:** contraste fila a fila del dossier, el HTML, el LLMS, el JSON-LD, la salida de la calculadora (`motor.txt`), la salida del redactor (`calc.txt`) y la reimplementación independiente de Claude (`independent.py.txt` / `independent.txt`). No ejecuté nada adicional, no re-obtuve fuentes en línea y no recalculé hashes. Todo lo no verificado queda marcado como tal.

## Veredicto: CONDITIONAL

**Aritmética.** No encontré ningún fallo. Los 21 vectores y las cifras de ejemplo coinciden con la reimplementación independiente (`DISCREPANCIAS: ninguna`) y con la salida del redactor. Se verificaron estos valores:
- Saldos: $1.039.452, $1.029.784 y $1.049.704.
- Rendimientos reales: 1,93 %, 0,99 % y 0 %.
- Equilibrio de 2,93 % (exacto 2,9300054 %).
- Tasas a 180/365: 3,9452 % simple y 3,8683 % efectiva.
- Ejemplos de la calculadora: $123.288 y $73.973.
- Antigüedad de la revisión: 132 días, 102 sobre el máximo de 30.

La coherencia umbral/ganador se cumple en ambos escenarios. En el escenario 1 la UF sube 1,97 % y gana pesos. En el escenario 2 la UF sube 3,95 % y gana UF. El número 2,93 % es consistente en el lead, el cuerpo, el HTML, el LLMS y las FAQ de la calculadora. El error plausible `0,06×f = 2,96 %` no está presente.

**Por qué no es PASS.** Hay defectos abiertos de producto y evidencia pendiente:
1. Revisión normativa vencida y desalineada con `updatedDate` (C-DAP-D3).
2. Formato de porcentajes de la calculadora ambiguo en es-CL (N-D1).
3. Deferral de rescate sin `TODO:SOURCE` ni extracto CMF anexo (C-DAP-D4).
4. Tres filas normativas sin extracto textual suficiente (1, 2, 16, 18), más un caso de alcance del art. 57.
5. Matriz de seis superficies incompleta y casos borde sin contraste contra el motor.

No califico FAIL porque ninguna cifra es errónea. Los defectos confirmados son de formato, vigencia y trazabilidad, no de resultado. Si el equipo considera que la lectura `3.945 %` equivale a una cifra errónea para el lector, la severidad de N-D1 sube a alta y el veredicto pasa a FAIL.

## Conteos

- Claims totales: **29** (21 filas del dossier + 8 adicionales X1–X8).
- **OK: 21 · DIVERGENT: 2 · UNVERIFIED: 6.**
- Defectos abiertos: **9** (producto: 5 · audit-package: 4). Severidad alta: 0 · media: 5 · baja: 4.

## Tabla de claims

| ID | Afirmación | Valor independiente | Motor / evidencia | Estado |
|---|---|---|---|---|
| 1 | No reajustable: mínimo 7 días para pago de intereses | Sin valor independiente: el extracto no incluye la cláusula rectora | Extracto CMF del dossier | UNVERIFIED |
| 2 | UF o IVP: 90 días y excepción de otros sistemas | Ídem: no se confirma que sea plazo de pago y no de contratación | Extracto CMF del dossier | UNVERIFIED |
| 3 | UF: variación del IPC distribuida geométricamente del día 10 al 9 | Coincide con el extracto BCCh | BCCh pp. 1–3 | OK |
| 4 | Reajuste efectivo depende de fechas; se usa hipótesis explícita | Texto del artículo coincide | HTML/LLMS | OK |
| 5 | Impuesto depende de la situación; sin estimación neta | El artículo y la calculadora hablan de saldo bruto | html.txt, tool.txt | OK |
| 6 | Pesos 1.039.452 | 1.039.452 | motor.txt: $1.039.452 | OK |
| 7 | UF escenario 1: 1.029.784 | 1.029.784 | n/a (sin motor); calc.txt: 1029784 | OK |
| 8 | UF escenario 2: 1.049.704 | 1.049.704 | n/a; calc.txt: 1049704 | OK |
| 9 | Pesos real 1,93 % | 1,93 | n/a; calc.txt: 1,9344 % | OK |
| 10 | Pesos real 0 % | 0,00 | n/a; calc.txt: 0 | OK |
| 11 | UF real 0,99 % (ambos escenarios) | 0,99 | n/a; calc.txt: 0,98630 % | OK |
| 12 | Equilibrio ≈ 2,93 % | 2,93 (exacto 2,9300054) | n/a; calc.txt: 0,0293000543 | OK |
| 13 | 8 % a 180/365: 3,9452 % simple, 3,8683 % efectiva | 3,9452 / 3,8683 | calc.txt idéntico | OK |
| 14 | DAP de tasa fija con vencimiento pactado | Coincide con el extracto CMF | Extracto del dossier | OK |
| 15 | BancoEstado no permite retiro anticipado en ese producto | Coincide con el extracto literal; alcance limitado a su ficha | Dossier (no reproducible por HTTP directo) | OK |
| 16 | SII AT 2026: intereses al Global Complementario | Sin extracto textual; solo paráfrasis | Dossier | UNVERIFIED |
| 17 | 20 UTM de diciembre, monto agregado | 20; coincide con el extracto literal «veinte unidades tributarias mensuales… en conjunto» | Dossier | OK |
| 18 | Otras rentas solo arts. 22 y/o 42 N.º 1 | Solo paráfrasis; el extracto literal no lo contiene | Dossier | UNVERIFIED |
| 19 | Monto bruto 1.039.452; interés 39.452; 3,945 % | 1.039.452 / 39.452 / 3,945 | motor.txt idéntico | OK |
| 20 | Plazos distintos exigen supuesto de reinversión | Identidad de factores sobre el mismo horizonte | Paso 1 del artículo | OK |
| 21 | Simulador: simple, base 365, sin tasa efectiva | Con base 365 → 1.039.452; base 366 → 1.039.344; base 360 → 1.040.000; compuesto → 1.038.683 | motor.txt = 1.039.452 (un solo vector) | OK |
| X1 | Cifras consistentes entre lead, cuerpo, HTML, LLMS y FAQ de la calculadora | 2,93 % y todos los saldos iguales | Lectura de html.txt, llms.txt, tool.txt | OK |
| X2 | 132 días desde 2026-08-03 y 102 sobre maxDays 30 | 132 / 102 | independent.txt | OK |
| X3 | FAQ 5M, 5 %, 180 d → 123.288 / 5.123.288 | 123.288 / 5.123.288 | tool.txt (texto estático, no corrida del motor) | OK |
| X4 | Paso a paso 5M, 6 %, 90 d → 73.973 / 5.073.973 | 73.973 / 5.073.973 | tool.txt (texto estático) | OK |
| X5 | La calculadora muestra porcentajes en formato es-CL | 3,945 % y 8,00 % | motor.txt: `3.945%` y `8.00%` junto a `$1.039.452` | DIVERGENT |
| X6 | `updatedDate` coincide con «Última revisión» (NORMA §1.1.9) | 2026-12-13 | Texto: 3 de agosto de 2026; 102 días sobre maxDays | DIVERGENT |
| X7 | Casos borde contra el motor | Umbral a 365 d: 5,8824 %; 1 día: 0,016437 %; pesos 2 % vs UF 8 %: −2,8466 %; empate .5: half-up 1 / half-even 0; redondeo anticipado: 1.039.500 | Sin salida del motor | UNVERIFIED |
| X8 | Metadatos, JSON-LD de calculadora, catálogo, RSS y contenido relacionado | Sin valor | No entregados | UNVERIFIED |

## Hallazgos principales

**1. Formato de porcentajes de la calculadora (N-D1).** `motor.txt` muestra «$1.039.452» (punto de miles, es-CL) junto a «Rentabilidad del período 3.945%» y «Tasa anual simple 8.00%» (punto decimal). En es-CL `3.945%` puede leerse como tres mil novecientos cuarenta y cinco por ciento. El valor numérico es correcto (3,9452 % redondeado a 3,945), pero la presentación contradice el artículo (`3,9452 %`) y la propia pantalla. Según NORMA §5.4, un cambio de presentación que altera un número visible es material.

**2. Vigencia (C-DAP-D3).** `validAsOf` = 2026-08-03 con `maxDays` 30 y cadencia mensual: han pasado 132 días, 102 sobre el máximo. El texto sigue diciendo «Última revisión normativa registrada el 3 de agosto» mientras `updatedDate` es 2026-12-13. El dossier reconoce que la revisión normativa está pendiente y no la renueva. Eso es honesto, pero el estado sigue incumpliendo NORMA §1.1.3 y §1.1.9 en su lectura literal. `reviewPolicy.computedAt` sigue en 2026-05-14.

**3. Rescate (C-DAP-D4, parte restante).** La parte tributaria quedó resuelta. Ya no hay promesa de «neto» y se cita art. 57 y SII 2738. El deferral de rescate («comprueba la cláusula») es plausible bajo §2.4(2), pero no hay `TODO:SOURCE` documentado. `04-draft.md` y el artículo del blog tienen el mismo hash (`1ef47374…`), así que el marcador no existe en ninguno. El dossier tampoco anexa el texto CMF de rescate que la observación 33870 mencionaba.

**4. Filas normativas sin extracto suficiente.** En las filas 1 y 2 el extracto CMF («7 días… o a 90 días…») no incluye la cláusula que lo rige. La afirmación de que se trata del plazo de pago de intereses y reajustes es una glosa del dossier. Es justo la distinción plazo de pago vs. plazo de contratación que motivó C-DAP-D2, así que no puedo cerrarla. En las filas 16 y 18 solo hay paráfrasis. En la fila 18 el extracto literal «en conjunto» es ambiguo sobre si los 20 UTM se refieren solo al art. 20 N.º 2 o también a las rentas de los arts. 22 y 42 N.º 1.

**5. Coherencia de superficies.** El cuerpo cita BCN art. 57, SII 2738 y BancoEstado, pero `officialSources`, la sección «Fuentes y referencias primarias» y `citation`/`isBasedOn` del JSON-LD solo listan CMF, BCCh y SII 0597 (N-D2). La FAQ «¿Cómo comparo dos tasas con plazos distintos?» sigue sin definir tasa simple o compuesta ni supuesto de reinversión (N-D3). La calculadora muestra «Verificado: 2011-09 / 2026-03 / 2026-05» y cita el Oficio 2047 (art. 59, no residentes), que no sustenta ningún contenido de la página (N-D4). El registro `corrections.json` no menciona el retiro de la promesa «neto después de impuestos» del lead que describe C-DAP-D4 (N-D5).

**6. Paquete de auditoría.** Faltan:
- Salidas de la calculadora (título, meta description, canonical, noindex, JSON-LD de la calculadora), de `calculatorPortfolio.ts`, de `rss.xml` y de `check:correcciones`/`check:rss`/`check:routes`.
- El barrido de contenido relacionado (guías, glosario, otros posts) con variantes del tipo «90 días», «neto» y «tasa efectiva».
- La guarda de regresión (§5.b).
- Los casos borde contrastados contra el motor.
- `method.commands` en `00-scope.json`.

Además, `independent.py` compara contra constantes escritas a mano, no contra las superficies. El valor «Empate exacto» es tautológico. El chequeo «umbral art 57» de `calc.py` solo compara con 20 y no verifica la ley. La referencia a TD-0117 queda sin explicar. Los archivos `independent.*`, `original.py.txt` y `runtime-independent.txt` no figuran en los hashes del scope. La adaptación del coordinador en la línea 15 (comparación directa de booleanos) está documentada y no altera las fórmulas.

## Reconciliación de IDs previos

- **M-D2 y C-DAP-D5 (tasa simple vs compuesta):** cerrados en el cuerpo. El paso 2 define ambos factores y los valores 3,9452 % y 3,8683 % están verificados. El residuo de la FAQ pasa a N-D3.
- **C-DAP-D1 (respuesta ancla):** cerrado. El lead y la «Respuesta rápida» traen el umbral 2,93 % verificado, con vigencia y fuentes en el bloque siguiente.
- **C-DAP-D2 (90 días en la matriz):** la contradicción interna está resuelta. La interpretación de la fuente sigue sin verificar y se cubre en C-DAP-A1 y en las filas 1 y 2.
- **C-DAP-D3:** abierto, acotado a la desalineación y al vencimiento. `updatedDate` y el registro de corrección sí están presentes.
- **C-DAP-D4:** abierto, acotado al deferral de rescate. La parte tributaria y la promesa de «neto» quedaron resueltas.
- **M-D1 y C-DAP-A1:** parcialmente cerrados. Ya están SHA, versión de Python, hash de `calc.py`, salidas de HTML, JSON-LD, LLMS, motor y corrections. Quedan los residuos descritos arriba, uno para evidencia de superficies y otro para extractos de fuentes.

## Condiciones para pasar a PASS

Hay que cerrar los defectos de producto abiertos: C-DAP-D3, C-DAP-D4, N-D1, N-D2, N-D3, N-D4 y N-D5. Cada corrección debe barrer las seis superficies, con guarda de regresión y re-auditoría en otro ciclo (R8). La revisión normativa y la firma humana siguen pendientes (`humanSignoff` = null). No se debe divulgar públicamente hasta completarlas.
