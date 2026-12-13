Status: DRAFT — pending ComplianceAgent review

MathAuditAgent · a6f37c1f20c7293a5bbd7b3ec1581c2fb4108e89 · FAIL

# Dictamen MathAuditAgent: cierre-uf-20261213 (etapa 05)

**Veredicto: FAIL.** No hay divergencias aritméticas, pero hay defectos de producto abiertos que son errores de contenido o incumplimientos de la política de vigencia. No se trata solo de evidencia pendiente. El protocolo bloquea la publicación mientras haya defectos `product` abiertos. Este dictamen no corrige nada (R8) y no incluye firma.

## 1. Método y límites
- Sesión fresca, sin historial del redactor. Todas las fuentes se trataron como datos, sin instrucciones.
- No se ejecutó nada nuevo y no se simularon ejecuciones. Solo se contrastó el paquete: `calc.txt`, `independent.txt`, `runtime-independent.txt` (Python 3.13.12), `motor.txt`, `tool.txt`, `html.txt`, `schema.txt`, `llms.txt`, `corrections.txt`, `axe.txt`, el borrador y el dossier.
- No se re-consultaron las fuentes primarias (BCCh, SII, INE). Esta sesión no tiene acceso a ellas y no hay captura cruda en `evidence/`. Los claims normativos se contrastaron con los extractos del dossier (URL, página, fecha de consulta) y con la coherencia entre superficies.
- Los valores UF del 03/08 y del 13/12 provienen del snapshot y del dossier. La recomputación independiente valida la aritmética sobre esas entradas. No valida su procedencia.
- Estados: **OK** (reproducido o respaldado por el extracto del expediente), **DIVERGENT** (independiente distinto del motor o del artículo), **UNVERIFIED** (falta evidencia). Una afirmación no cuantitativa no se marca como fallo aritmético.

## 2. Conteos
- Filas de la matriz: 27. Resultado: **22 OK, 0 DIVERGENT, 5 UNVERIFIED** (filas 1, 2, 12, 13, 23).
- Filas adicionales detectadas en las superficies entregadas: 5 (T1, T2, T3, X1, X2). Resultado: 2 OK y 3 UNVERIFIED.
- Total: 32 claims, **24 OK, 0 DIVERGENT, 8 UNVERIFIED**.
- Defectos abiertos: 10 (8 `product`, 2 `audit-package`). Por severidad: 1 alta, 6 media, 3 baja.

## 3. Tabla de claims
| ID | Estado | Independiente / motor | Nota |
|---|---|---|---|
| 1 | UNVERIFIED | n/a | El extracto BCCh dice «índice de reajustabilidad». «Unidad de cuenta» no consta, y el frontmatter aún la usa (ver C-UF-D3). |
| 2 | UNVERIFIED | n/a | Redacción ambigua. El extracto solo dice que la ficha abarca créditos en moneda nacional. |
| 3 | OK | n/a | INE informa a más tardar el día 8. Coincide en cuerpo, HTML, LLMS y conversor. |
| 4 | OK | n/a | Publicación en Diario Oficial a más tardar el día 9. |
| 5 | OK | n/a | Período del 10 al 9. Coherente en cuerpo, FAQ y conversor. |
| 6 | OK | n/a | Se usa el IPC del mes anterior al inicio del período. |
| 7 | OK | n/a | Media geométrica. Consistente con f^30 = 1,005. |
| 8 | OK | 1,000166265204228477063643141 / igual en calc.txt | f^30 = 1,005000000000000000000000005, dentro de la tolerancia 1e-20. |
| 9 | OK | 28 días del 10-feb al 9-mar de 2027 | Derivación correcta a partir de 5 y 6. |
| 10 | OK | factor 1 con IPC 0; menor que 1 con IPC negativo; mayor que 1 con IPC positivo | Coincide con las afirmaciones del artículo. |
| 11 | OK | 40.844,79 (03/08) frente a 41.533,99 (13/12) | El valor depende de la fecha. El artículo no extrapola. |
| 12 | UNVERIFIED | motor y dossier: 40.844,79 | No hay serie SII cruda. El snapshot no es reproducible (preflight, TD-0117). |
| 13 | UNVERIFIED | n/a | El valor del 04/08 no figura en el extracto SII ni en el artículo. Implicaría IPC de junio igual a 0. |
| 14 | OK | 420000 / 420000 | |
| 15 | OK | 480000 / 480000 | |
| 16 | OK | 492000 / 492000 | |
| 17 | OK | 490137,48 / 490137,48 | |
| 18 | OK | 41049,01395 / 41049,01395 | |
| 19 | OK | 492588,1674 (redondeado 492588,17) / igual | |
| 20 | OK | 2450,6874 exacto; 2450,69 con redondeo final | La tabla del artículo coincide. |
| 21 | OK | 24,48 (24,4829267…) / 24,48 | |
| 22 | OK | 612671,85 / 612671,85 | |
| 23 | UNVERIFIED | motor, tool y dossier: 41.533,99 | Sin captura SII cruda. Consistente entre superficies. |
| 24 | OK | 498407,88 → 498408 / 498408 | |
| 25 | OK | 1,687363… → 1,7 / «+1.7%» | El valor coincide. El formato del motor es defecto aparte (M-D4). |
| 26 | OK | n/a | Respaldado por el extracto literal «podrá convenirse libremente cualquier forma de reajuste». La FAQ lo limita a operaciones de crédito. |
| 27 | OK | 498408 con fecha histórica 2026-08-03 ingresada | La conversión principal se mantiene. Hay una sola muestra. |
| T1 | OK | 9 de 9 filas de la tabla del conversor coinciden | Incluye el empate 2076699,5, que da 2076700 con half-up y con half-even. |
| T2 | OK | 39773620 / 39773620 | Solo la aritmética. La UF de 39.773,62 no tiene fecha ni fuente. |
| T3 | UNVERIFIED | n/a | Etiquetas 50 UF «tope Ley fraude», 80 UF «mínimo Superir», 600 UF «tope APV anual» y 2.000 UF «precio aprox. depto. chico». No hay fila de matriz ni fuente. |
| X1 | UNVERIFIED | n/a | La FAQ cita el «capítulo II.B.3 del Compendio de Normas Financieras». No está en los extractos. |
| X2 | UNVERIFIED | n/a | La FAQ menciona «cajas de compensación y aseguradoras». El extracto solo dice «otros colocadores». |

## 4. Casos borde ejecutados (evidencia del paquete)
- Redondear la UF antes de multiplicar da 492588,12 y una diferencia de 2450,64, distinta de 2450,69. El artículo redondea solo al final y es correcto.
- El factor para 28, 29, 30 y 31 días coincide entre `calc.txt` e `independent.txt`. El período 10-feb a 9-mar tiene 28 días en 2027 y 29 en 2028. La premisa de 30 días del artículo es condicional («Si hay 30 días»), así que no es error. Es una observación.
- El conversor redondea a pesos enteros (498.408). El artículo usa centavos. Son políticas distintas, no declaradas en el conversor.
- La variación porcentual da 1,687 con base 03/08 y 1,659 con base 13/12. Ambas se redondean a 1,7.
- Quedan sin ejecutar: fechas sin dato, fines de semana, fechas futuras, valores negativos o cero, y entradas con coma o punto (R5).

## 5. Matriz de superficies (§5)
- **Cuerpo:** aritmética correcta. La vigencia está vencida (C-UF-D2) y «hoy» no tiene valor (C-UF-D1).
- **Metadatos:** el `description` es coherente. `dateModified` (JSON-LD), «Actualizado» (llms) y `updatedDate` coinciden en 2026-12-13. El `articleLead.answer` del frontmatter contradice el cuerpo (C-UF-D3).
- **Datos estructurados:** el BlogPosting es correcto. El breadcrumb muestra «Que es la uf» (M-D5).
- **Catálogo / LLM:** el bloque del artículo en `llms-full` coincide con el borrador. No se entregó salida de `llms.txt` (índice), `rss.xml` ni `calculatorPortfolio.ts` (C-UF-A1).
- **Contenido relacionado:** el conversor conserva generalizaciones retiradas del artículo (M-D2), un ejemplo y unos sellos desactualizados (M-D3) y un formato inconsistente (M-D4). Los demás posts y guías que citan la UF no están en el alcance.
- **Motor y tests:** la aritmética coincide. No se entregaron guardas de regresión para estos hallazgos.

## 6. Reconciliación de IDs previos (sin reescribirlos)
- **M-D1 (audit-package): resuelto.** Ya constan las salidas del conversor, el HTML, el JSON-LD y el LLMS. También constan la versión de Python y el hash, y la comparación contra el motor. Lo que sigue pendiente (serie SII) se registra solo en C-UF-A1, para no contarlo dos veces.
- **C-UF-A1 (audit-package): sigue abierto, con alcance reducido.** `corrections.txt` y la recomputación independiente ya están presentes. Faltan:
  - la serie SII cruda para 12, 13 y 23;
  - el contenido del snapshot económico;
  - las salidas de `rss.xml` y de `llms.txt`;
  - la ausencia de `noindex` y los `href` (`html.txt` solo trae texto y canonical);
  - los comandos que generaron `html`, `schema`, `tool`, `motor` y `axe` (R7);
  - los archivos `independent*` en los hashes de `00-scope`;
  - un `00-scope.json` que sigue el esquema del protocolo (`files` es un mapa, no una lista).
- **C-UF-D1 (product): sigue abierto, con alcance reducido.** La regla del 10 al 9 ya está en la «Respuesta rápida» del cuerpo, con fuente. Pero «Cuánto vale la UF hoy» sigue sin valor ni fecha, y el dossier ya tiene el valor del 13/12. La respuesta ancla tampoco lista excepciones ni una vigencia actual, y el lead del frontmatter no trae la regla.
- **C-UF-D2 (product): abierto.** `validAsOf` y la fecha de corte son 2026-08-03. La antigüedad total es de 132 días (verificado en `independent.txt`) frente a `maxDays` 30. Desde `computedAt` 2026-05-06 son 221 días. Los 132 días son antigüedad total, no un retraso adicional sobre los 30. La renovación de la revisión sigue pendiente («SLA pendiente»). El registro en `correcciones.json` y `updatedDate` existen. Falta renovar el dato económico o la revisión.
- **C-UF-D3 (product): abierto, con alcance reducido.** La FAQ de crédito ya queda acotada y cita el extracto. Pero `articleLead.answer` del frontmatter dice «unidad de cuenta» y «reajusta a diario según el IPC». Eso contradice el cuerpo («índice de reajustabilidad», período 10 al 9). La fila 1 del dossier arrastra el mismo término. No consta si ese lead se renderiza, porque `html.txt` no lo muestra.

## 7. Defectos nuevos
- **M-D2 (media, product):** el conversor dice «Se usa en arriendos, créditos hipotecarios, multas y contratos de largo plazo» y «Útil para contratos, finiquitos, reliquidaciones y demandas». La corrección del 2026-12-12 retiró esas generalizaciones del artículo. Falló el barrido de superficies.
- **M-D3 (baja, product):** el ejemplo «paso a paso» del conversor presenta un «arriendo de 1.000 UF» con una UF de referencia sin fecha (39.773,62). Esa cifra está 4,426 % por debajo de la UF actual (`independent.txt`). Los sellos «Verificado: 2026-05 / 2025-12 / 2026-04» están desactualizados frente a las consultas del 12 y 13 de diciembre.
- **M-D4 (baja, product):** el motor muestra «+1.7%» con punto decimal, mientras el sitio usa coma en es-CL. También mezcla fechas ISO (2026-12-13), dd/mm/aaaa y en texto largo.
- **M-D5 (baja, product):** el JSON-LD BreadcrumbList nombra la página «Que es la uf» (derivado del slug).
- **M-D6 (media, product):** la entrada de correcciones del 2026-12-13 es genérica. No registra los cambios materiales de definición y alcance de este cierre: el cambio de «unidad de cuenta» a «índice de reajustabilidad», el alcance de crédito en la FAQ y el anclaje de la regla (§5.4). No consta cuál de esos cambios se hizo en este cierre y cuál en el anterior.
- **M-A1 (media, audit-package):** hay afirmaciones del artículo y del conversor sin fila de matriz ni fuente:
  - el capítulo II.B.3;
  - «cajas de compensación y aseguradoras»;
  - 50, 80, 600 y 2.000 UF;
  - el valor del 04/08 (fila 13), que aparece en la matriz pero no en el artículo.

## 8. Verificación que falta
La serie SII cruda, el snapshot, el contenido de `rss`/`llms.txt`/`calculatorPortfolio.ts`, los `href` y `robots` renderizados, las guardas de regresión y la captura cruda de las fuentes BCCh. Para filas 3 a 7 y 26 el estado OK se apoya en los extractos del expediente y en la coherencia entre superficies, no en una re-consulta. Los hallazgos de accesibilidad (`axe.txt`, 0 violaciones, contraste mínimo 6,35 y 6,71) no se consideran defectos.

## 9. Cierre
Hay 8 defectos `product` abiertos. Un `PASS` exige cero, así que corresponde FAIL. La remediación va en otro cambio, con re-auditoría. El revisor humano sigue pendiente.
