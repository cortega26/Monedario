Status: DRAFT — pending ComplianceAgent review

MathAuditAgent · 1c2e5f0178f866e535f7c7e9d92f78ae25fdcb83 · FAIL

# Dictamen MathAuditAgent — cierre-apv-20261213 (etapa 05)

**Veredicto: FAIL.** No hay fallo aritmético en el artículo ni en los vectores del motor. El FAIL se debe a defectos de producto abiertos en superficies entregadas: la calculadora contradice la regla de restitución del Régimen A y trae FAQs con topes contradictorios, la vigencia del artículo está vencida, y varias etiquetas de fuentes no coinciden con los extractos del dossier. Hay además evidencia pendiente de verificar (ver §6).

## 1. Método y límites
- No ejecuté ni simulé ningún cálculo. Todas las cifras de este dictamen salen de las salidas crudas del expediente: `calc.txt`, `motor.txt`, `independent.txt` y `tool.txt`.
- No recalculé los hashes de `00-scope.json` ni los de `runtime-independent.txt`. Dato del expediente: el hash de `04-draft.md` y el de `src/data/blog/que-es-el-apv.mdx` coinciden (472f8ed7…).
- Traté las fuentes como datos. Los extractos del dossier son resúmenes del redactor, salvo las citas entre «». Se aplicó el criterio de que un extracto sin cita literal no basta para marcar OK una regla jurídica.
- Una afirmación no cuantitativa sin extracto queda UNVERIFIED. No se marca como fallo aritmético.
- No se corrige nada en este audit (R8). No se emite divulgación pública: la revisión humana está pendiente.

## 2. Divergencia única del script independiente
`independent.txt` registra una sola línea DIV: «marginal en 70 UTM | propio 0.2300 | esperado 0.135».
- **Causa:** convención de borde del script. `mr()` usa intervalos `[lo, hi)`, pero el valor esperado de ese caso usa «hasta 70» con borde superior inclusivo.
- **Contraste con `calc.txt`:** el incremento sobre el UTM previo a 70 da 0.135, y a 71 da 0.230.
- **Inconsistencia del script:** en 13,5 UTM esperaba 0.04, que corresponde a la convención opuesta.
- **Efecto en el producto:** el texto del artículo («justo en 70 UTM el último peso aún está en el 13,5%») coincide con el extracto «13,5% hasta 70». No lo trato como defecto de producto. Lo registro como DIVERGENT en la fila 23 y como defecto de paquete (MA-D6). La inclusividad literal del borde no está citada en el dossier.
- **Fuera del borde:** en `independent.txt` los demás bordes del art. 43 coinciden con lo esperado. El bloque «Motor» coincide en sus 16 líneas, más la tasa marginal, el anual de planilla más directo y los tres ejemplos de la herramienta.

## 3. Tabla de afirmaciones
| ID | Estado | Nota |
|---|---|---|
| 1 | OK | Extracto SP APV |
| 2 | UNVERIFIED | Sin extracto literal de 20 L. La matriz dice «alternancia» y el artículo dice «combinar en el mismo año» |
| 3 | OK | 600 UF conjunto; 12×50 UF − 600 UF = 0 |
| 4 | UNVERIFIED | Sin extracto de 20 L letra a |
| 5 | OK | 15%; 330.000 sobre 2.200.000 |
| 6 | UNVERIFIED | Sin extracto sobre depósito anual en cuenta especial |
| 7 | OK | 6 UTM = 436.812; UTM circular (ver 24) |
| 8 | UNVERIFIED | Cita parcial; falta la oración operativa y «mismo año» |
| 9 | OK | 40 UTM × 15% = 6 UTM; coincide con motor y `calc.txt` |
| 10 | OK | min(15% del retiro, saldo): 100000 / 150000 / 0; el motor no la calcula |
| 11 | OK | Extracto Guía pp. 30–31 |
| 12 | OK | 50 UF = 2.076.700 |
| 13 | UNVERIFIED | El extracto de Circ. 51 p.16 trata sueldo empresarial; ja287 es histórico |
| 14 | OK | 600 − 480 = 120 UF |
| 15 | UNVERIFIED | Lectura dependiente: 0 / +13,4672 / −14,1002 UF |
| 16 | OK | 14 / 3 / 36 / 10 |
| 17 | OK | Retención 15%; la tasa final equivalente es 10,9091% |
| 18 | OK | Impuesto acumulado 4,96 UTM en 70 y 9,56 UTM en 90; marginal 0,23 en 70 UTM + $1 |
| 19 | OK | Sujeto a MA-D4 (mixta) |
| 20 | OK | 0 → 0; 3 → 4,5; 4 → 6; 5 → 6. Depende de la lectura de la fila 8 |
| 21 | OK | 14 y 10 |
| 22 | OK | 120 UF |
| 23 | DIVERGENT | Solo el borde exacto de 70 UTM, por convención (§2) |
| 24 | UNVERIFIED | UTM 72.802 y UF 41.533,99 derivadas del propio motor |
| 25 | OK | Caso motor completo |
| 26 | OK | Remisión al IGC (resuelve C-APV-D4) |
| 27 | OK | 1.095.255; 4.497; 911.922; 0; 53.965. Parámetros AFP/salud/cesantía sin ancla (MA-D7) |
| E1 | DIVERGENT | Criterio de mixta insuficiente |
| E2 | DIVERGENT | La calculadora dice «devolver el bono recibido» |
| E3 | DIVERGENT | FAQs de la calculadora con topes contradictorios |
| E4 | DIVERGENT | Umbral 70 UTM: imponible frente a líquida |
| E5 | OK | `dateModified` = `updatedDate` |
| E6 | DIVERGENT | `validAsOf` 2026-08-03 frente a `maxDays` 30 |
| E7 | OK | Ejemplos de la calculadora: 48.000 / 180.000 / 7.500 |
| E8 | OK | Impuesto acumulado en bordes art. 43 |
| E9 | UNVERIFIED | Etiquetas de «Fuentes» no respaldadas por los extractos |
| E10 | UNVERIFIED | Bases mayores a 90 UTM sin ancla ni vector de motor |

## 4. Conteos
- Filas 1–27 de la matriz: **19 OK, 7 UNVERIFIED, 1 DIVERGENT** (total 27).
- Filas adicionales E1–E10: 3 OK, 5 DIVERGENT, 2 UNVERIFIED (total 10).
- Total: **37 afirmaciones; 22 OK, 9 UNVERIFIED, 6 DIVERGENT**.
- Defectos abiertos: 14. Producto: 9 (M-D3, C-APV-D1, C-APV-D2, MA-D1, MA-D2, MA-D3, MA-D4, MA-D5, MA-D8). Paquete de auditoría: 5 (M-D1, MA-D6, MA-D7 y los dos cerrados abajo no cuentan aquí; ver lista JSON).

## 5. Reconciliación de IDs previos (sin reescribirlos)
| ID previo | Resultado | Motivo |
|---|---|---|
| M-D1 | Abierto (parcial) | Ya hay entorno, hash de `calc.py` y salidas de motor/HTML/JSON-LD/LLMS del artículo. Faltan el código y los tests del motor, el JSON-LD, el catálogo y el LLMS de la calculadora, el contenido de `rss.xml` y `llms.txt`, y el `<title>`/meta/noindex renderizados. Falta `method.commands` en el scope |
| M-D2 | Cerrado | Umbrales y tasas 13,5/30/50/70/90 anclados en el extracto SII. Queda >90 UTM sin ancla (E10) |
| M-D3 | Abierto | El artículo ya usa UF homogéneas (120 UF). Pero el extracto «600 UF de cierre menos planilla» admite la lectura en pesos, con desfase de +13,4672 o −14,1002 UF |
| C-APV-D1 | Abierto | Desapareció la contradicción «corte 2026-03-12». Persiste `validAsOf` 2026-08-03, con 132 días de antigüedad según el dossier frente a `maxDays` 30. Las reglas se consultaron el 2026-12-13 sin declarar vigencia a esa fecha |
| C-APV-D2 | Abierto | El texto ya expresa un tope sobre el ahorro computable, con 4,5 UTM en el ejemplo de 3 UTM de cotizaciones. La lectura umbral frente a tope no tiene la cita operativa de 20 O |
| C-APV-D3 | Cerrado | Fórmula ×1,1 + 3 pp y excepción de pensionados reproducidas (14 / 10); delimitado a dependientes |
| C-APV-D4 | Cerrado | El texto remite al IGC en forma y oportunidad, sin mes fijo |
| C-APV-A1 | Cerrado | Los extractos de Circ. 24, ja287, FAQ 5883, tabla SII y Compendio están en el dossier; `correcciones.txt` coincide con la corrección del 2026-12-13. Abre MA-D3 (etiquetas) |

## 6. Defectos nuevos y evidencia pendiente
- **MA-D1:** la calculadora dice «Debes devolver el bono recibido» (tabla y dos FAQs). El extracto de la Guía y el artículo indican una restitución de min(15% del retiro, saldo).
- **MA-D2:** la calculadora duplica la FAQ con respuestas distintas. Una dice «límite conjunto A y B… 10 veces las cotizaciones»; la otra dice «600 UF en Régimen B» sin la conjunción A+B ni el límite de 10×. Además, la tabla dice «Sin tope de beneficio» para B. Esto afecta la coherencia interna.
- **MA-D3:** cuatro etiquetas del bloque «Fuentes» no coinciden con sus extractos:
  - ja287 aparece como «tope mensual/anual» y es un oficio de 2002 que el dossier llama contraste histórico.
  - FAQ 5883 se rotula «regímenes… art. 42 bis», pero el extracto trata la rentabilidad del retiro.
  - Circ. 24 se rotula «sobre retiros y retención», pero el extracto es un contexto judicial específico.
  - Compendio 2929 se rotula «bonificación fiscal», pero el extracto es un índice.
  - Circ. 51 p.16 respalda topes de dependientes en el texto, pero su extracto trata sueldo empresarial.
- **MA-D4:** la condición de mixta no es suficiente. Con base de 80 UTM/mes y aporte de 100 UTM se cumplen ambas condiciones del texto, y aun así solo A = 6,0000, solo B = 23,0000 y A40+B = 19,8000. Con aporte de 240 UTM: 6,0000 / 43,8000 / 44,4000.
- **MA-D5:** la calculadora dice «imponible mensual por debajo de ~70 UTM». El umbral de 70 UTM aplica a renta líquida; el equivalente en imponible, sin topes, es 86,2813 UTM.
- **MA-D8:** la metodología de la calculadora muestra «Verificado: 2026-01» frente a ediciones del 2026-12-13.
- **MA-D6 y MA-D7 (paquete de auditoría):** convención de bordes inconsistente en el script. Además, la etiqueta «esperado/motor» mezcla expectativas propias con el motor, que solo se compara en el primer bloque. UTM y UF se derivan del propio motor (5.096.140/70 y 24.920.394/600), y AFP 11,27%, salud 7% y cesantía 0,6% salen de la UI de la calculadora sin fuente primaria. Los valores en pesos no son independientes.

## 7. Condiciones de cierre
- Corregir en un cambio posterior con su propio ciclo: restitución y FAQs de la calculadora, etiquetas de fuentes, vigencia y fecha de verificación, y criterio de mixta.
- Aportar la cita literal de 20 L / 20 O (alternancia, depósito anual, oración del 10×) y de 42 bis N°2 (lectura de unidades).
- Anclar UTM, UF y parámetros de AFP, salud y cesantía.
- Entregar el motor, sus tests y las superficies faltantes.
- Re-auditar con la matriz de seis superficies. No se aplica `PASS` mientras existan defectos de producto abiertos.
