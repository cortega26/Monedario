Status: DRAFT — pending ComplianceAgent review

MathAuditAgent · c10c6445fb2e0cec9a415211d530904778556a7a · FAIL

# Dictamen MathAuditAgent · cierre-ipc-20261213 (fase de dictamen, reglas de etapa 05)

**Veredicto: FAIL.** No hay divergencias aritméticas (0 DIVERGENT). El FAIL lo causan errores de producto comprobados en la evidencia: la vigencia declarada está vencida y contradice `updatedDate`, y el lead sigue hablando de «variación mensual». Además quedan 10 filas UNVERIFIED que son evidencia pendiente.

## 1. Método y límites
- No se ejecutó código nuevo ni se recalcularon hashes. Todos los valores salen de `evidence/independent.txt` (reimplementación independiente de Claude, Python 3.13.12), `calc.txt`, `motor.txt`, `html.txt`, `schema.txt`, `llms.txt` y `tool.txt`.
- Una fila solo es OK si hay valor o razonamiento analítico verificable. Las filas que dependen de texto de INE o Banco Central quedan UNVERIFIED cuando el expediente solo trae paráfrasis sin cita literal y sin recuperación independiente.
- Una afirmación no cuantitativa sin evidencia no se marca como fallo aritmético. Se deja UNVERIFIED.

## 2. Conteos
- Filas auditadas: 22 (las 21 de la matriz más la fila D1 de vigencia).
- **OK: 12 · DIVERGENT: 0 · UNVERIFIED: 10.**
- Defectos abiertos: 12 (8 de producto, 4 de audit-package). Alta: 1. Media: 6. Baja: 5.

## 3. Tabla de afirmaciones
| ID | Afirmación | Valor independiente | Motor / redactor | Estado |
|---|---|---|---|---|
| 1 | Canasta con ponderaciones (Laspeyres), INE §5 | n/d | n/d | UNVERIFIED: el extracto de §5 no está en el dossier |
| 2 | Seguimiento mensual nacional (nota 43) | n/d | n/d | UNVERIFIED: sin extracto |
| 3 | El gasto individual puede diferir del índice | Control V10: promedio simple 0,4833 distinto del ponderado 0,3666 | n/d | OK (consecuencia lógica; la premisa de pesos INE depende de la fila 1) |
| 4 | Mensual contra el mes anterior (§8.1.4 a) | n/d | n/d | UNVERIFIED: paráfrasis sin cita literal |
| 5 | Acumulada contra el diciembre previo (§8.1.4 b) | n/d | n/d | UNVERIFIED |
| 6 | A doce meses contra el mismo mes del año previo (§8.1.4 c) | n/d | n/d | UNVERIFIED |
| 7 | En diciembre acumulada y a doce meses coinciden (nota 83) | V7 es tautológico (ver M-D3) | calc.py: producto telescópico 12 meses contra cociente de índices, control en septiembre | UNVERIFIED: la parte normativa no tiene extracto; la numérica está cubierta por la fila 19 |
| 8 | Ponderaciones ficticias suman 100 | 100,0 | n/d | OK |
| 9 | Aporte de alimentos 0,1584 pp | 0,1584 | artículo 0,1584 (calc.txt no imprime aportes individuales) | OK |
| 10 | Total ficticio 0,3666 %, redondeado 0,4 % | 0,3666 y 0,4 | calc.txt 0.3666 | OK |
| 11 | Variación anual simulada 5 % | 5,00 | calc.txt 0.05 | OK |
| 12 | Acumulada simulada ≈ 2,94 % | 2,94 | calc.txt 0.0294117647… | OK |
| 13 | Dos meses compuestos 0,6008 % | 0,600800 (la suma ingenua 0,6 es distinta) | calc.txt 0.006008 | OK |
| 14 | El INE informa a más tardar el día 8 | n/d | n/d | UNVERIFIED: paráfrasis de la ficha BCCh |
| 15 | UF reajustada a diario del 10 al 9 | Solo conteo de días 28, 29, 30 y 31 coherente con el período 10→9 (V15) | n/d | UNVERIFIED: la regla BCCh no tiene cita literal |
| 16 | Ingreso fijo y costo creciente implican menor poder de compra | Identidad analítica, sin cifra | n/d | OK |
| 17 | Cuota fija en UF cambia con el valor en pesos | Identidad analítica (cantidad × valor de referencia) | n/d | OK |
| 18 | Peso base 2023 de alimentos y bebidas no alcohólicas 22,15348 % | n/d | n/d | UNVERIFIED: la cifra está fuera de las comillas del extracto y no hay recuperación independiente |
| 19 | Diciembre 107,1 sobre 102 da 5 % | 1,05 exacto | calc.txt 0.050000000000000000000000001 | OK (el ruido de 1e-27 es del contexto decimal de 28 dígitos; con aritmética exacta es 5 %) |
| 20 | Serie del actualizador 2025-01 a 2026-11 | Factor 1,0883, 8,8 % y 323 entradas, coherentes pero calculados hacia atrás desde la salida del motor (circular) | Motor $108.834, factor 1,0883, 23 meses; calc.txt 108834 | UNVERIFIED: las 23 tasas no tienen ancla primaria ni se reimplementaron |
| 21 | Inicio inclusive y efecto de excluir enero | 23 meses inclusive y 22 excluyendo enero | Motor «23 meses encadenados» desde 2025/01; calc.txt 22 meses = 107650 | OK (no hay corrida del motor desde febrero; la semántica inclusive queda demostrada por el conteo de 23) |
| D1 | Antigüedad de la vigencia al corte | 132 días; 102 sobre maxDays 30 | banner y validAsOf 2026-08-03 | OK (el cálculo es correcto y confirma el defecto C-IPC-D1) |

## 4. Reconciliación de IDs previos (sin reescribirlos)
| ID previo | Estado | Nota |
|---|---|---|
| M-D1 | Abierto, acotado | Ya hay motor, HTML, JSON-LD, LLMS, versión de Python y hash de calc.py. Faltan rss.xml, dist/llms.txt (resumen), snapshot económico, catálogo, contenido relacionado y guardas de regresión. El motor solo tiene 1 vector. |
| M-D2 | Resuelto en calc.py | El producto telescópico se compara con el índice final, y el control de septiembre difiere (m=9) mientras diciembre coincide (m=12). El mismo patrón tautológico reaparece en independent.py y se registra como M-D3. |
| C-IPC-D1 | Abierto (alta) | Siguen el banner, validAsOf y la línea «a agosto de 2026» en 2026-08-03, con `updatedDate` y dateModified en 2026-12-13. Son 132 días de antigüedad total, 102 sobre el SLA de 30. |
| C-IPC-D2 | Abierto parcial | Se agregó la Respuesta rápida. Pero `articleLead.answer` sigue diciendo «variación mensual», y la Respuesta rápida no incluye excepciones ni vigencia propias (§2.3). |
| C-IPC-D3 | Abierto parcial | Se agregó la tabla 4, pero sin cita literal. Siguen sin extracto la lista de divisiones y el contenido del informe mensual INE. |
| C-IPC-A1 | Abierto, reducido | Ya están correcciones.json, HTML, JSON-LD, LLMS, actualizador, versión y hash. Falta el extracto de INE §5 y las notas 43 y 83. |

## 5. Hallazgos nuevos y razonamiento
- **M-D3 (audit-package):** independent.py compara una expresión consigo misma en «V7 acum dic == anual dic», tras un comentario que dice «no autorreferente». V7-cadena y V15-factor son identidades por construcción. V20 usa 108834 tomado del motor como valor «independiente». El cierre imprime «0 tautologías» y no las detecta. Además dice que las 23 tasas no están en el paquete, cuando calc.py.txt las contiene.
- **M-D5 (producto):** las 23 tasas vienen de mindicador.cl (agregador) con relleno del Banco Central. No hay URL, extracto ni fecha INE. La página muestra «Verificado: 2026-06» junto a datos a noviembre de 2026.
- **M-D6 (producto):** «hogares urbanos» no tiene fila en la matriz ni extracto, y choca con «hogares chilenos» y con «nacional».
- **M-D7, M-D8, M-D9 (producto, baja):** JSON-LD con etiqueta de migas derivada del slug y sin el PDF metodológico en la cita. Entrada de correcciones vaga, con una URL INE distinta de la del artículo. FAQ del día 8 que mezcla «informar» con «publicar».
- **M-D4 (audit-package):** el alcance no tiene `method.commands`, no incluye varios archivos de evidencia con hash y deja TD-0117 sin definir.

## 6. Casos borde
- **Ejecutados:**
  - aporte negativo (transporte);
  - septiembre contra diciembre;
  - suma ingenua contra compuesto;
  - febrero de 2027 y de 2028 (año bisiesto) y paso de diciembre a enero;
  - inclusive contra excluyendo enero;
  - redondeo de factor (108.830 contra 108.834).
- **No ejecutados:**
  - motor desde febrero;
  - origen en noviembre de 2026;
  - cadena con tasas negativas en el motor;
  - entradas inválidas.

## 7. Cierre
- Mantienen el FAIL: C-IPC-D1 (alta) y las contradicciones de C-IPC-D2.
- Para pasar a PASS hacen falta 0 defectos de producto abiertos, citas literales con URL y fecha para las filas 1, 2, 4–7, 14, 15 y 18, y anclaje primario de la serie (fila 20).
- La firma humana sigue pendiente. No se modificó nada durante la auditoría (R8).
