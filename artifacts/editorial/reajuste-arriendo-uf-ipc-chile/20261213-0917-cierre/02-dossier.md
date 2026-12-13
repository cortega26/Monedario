# Reajuste del arriendo en UF o IPC · revisión individual

Producto f2ba3361af5fa6a64214c3ef34a056f467eeab6c. Base editorial f8cb602c44f4514552494db8cbb8d6ce6c44a004. Precedente artifacts/editorial/reajuste-arriendo-uf-ipc-chile/20261212-2010-revision. Alcance y pruebas en docs/editorial/audits/cierre-arr-20261213. Sin cambios en los dictámenes históricos.

## Registro de modificación material

2026-12-13 · No se diferenciaban todos los supuestos de renovación, intereses y cambio de renta. Se precisa el tratamiento de la mora y la renovación según contrato y conducta de las partes. Fuentes de la decisión en Ley 18.101 art. 21 https://www.bcn.cl/leychile/navegar?idNorma=29526 y Código Civil https://www.bcn.cl/leychile/navegar?idNorma=172986. El cambio de updatedDate registra la edición material. No altera la revisión normativa histórica del 3 de agosto, el dato económico con fecha propia ni la aprobación humana, que sigue pendiente.

## Fuentes y extractos

BCN Código Civil artículos 1545 y 1956, versión consultada 2026-12-13 https://www.bcn.cl/leychile/navegar?idNorma=172986
«Todo contrato legalmente celebrado es una ley para los contratantes». Consentimiento mutuo o causas legales para invalidarlo. Art. 1956, mera tolerancia insuficiente. Pago posterior consentido o actos inequívocos bilaterales implican continuidad en iguales condiciones, «tres meses en los predios urbanos» como máximo, repetible.
BCN Ley 18101 artículos 1, 2 y 21, versión consultada 2026-12-13 https://www.bcn.cl/leychile/navegar?idNorma=29526
Artículo 1, inmuebles urbanos con aplicación supletoria del Código Civil. Art. 2, exclusiones. Art. 21, mora de pagos y devoluciones de «todo contrato de arriendo, regido o no por esta ley». UF entre vencimiento y pago. Intereses si se deben, sobre «la suma primitivamente adeudada, más el reajuste».
Banco Central de Chile ficha UF pp. 1–3 consulta 2026-12-12 https://si3.bcentral.cl/estadisticas/Principal1/Metodologias/EMF/UF.pdf
«La Unidad de Fomento (UF) es un índice de reajustabilidad». Desde el día 10 al 9 siguiente se distribuye geométricamente el IPC del mes previo informado por el INE a más tardar el día 8. Abarca créditos en moneda nacional de bancos y cooperativas y contempla otros colocadores.
INE metodología base 2023=100 tabla 4 página 28 y apartado 8.1.4 páginas 89–91 consulta 2026-12-13 https://www.ine.gob.cl/docs/default-source/%C3%ADndice-de-precios-al-consumidor/metodologias/base-anual-2023-100/metodolog%C3%ADa-base-anual-2023-%3D-100.pdf
«Alimentos y Bebidas no Alcohólicas» pesa 22,15348%. La canasta incluye vivienda, transporte, salud y educación. Mensual usa mes anterior, acumulada diciembre previo y anual el mismo mes anterior en un año. En diciembre coinciden las dos últimas.


## Matriz de afirmaciones

E estructura, N regla normativa, D observación dinámica, R derivación y H ejemplo histórico. Filas de la primera matriz conservadas para cotejo, las precisiones nuevas delimitan su interpretación. Las referencias de cálculo corresponden a evidence/calc.txt y al resultado de navegador en motor.txt.

| ID | Tipo | Afirmación | Evidencia o supuesto |
|---|---|---|---|
| 1 | N | Ámbito urbano | Ley 18.101 art. 1 «ubicados dentro del radio urbano respectivo» |
| 2 | N | Uso comercial no excluye por sí solo | art. 2, exclusiones específicas |
| 3 | N | Estacionamiento como excepción | art. 2 N.º 5 |
| 4 | N | Mora, variación UF entre exigibilidad y pago | art. 21 «regido o no por esta ley» |
| 5 | N | Reajuste ordinario según pacto | CC 1545, inferencia acotada a renta fija vigente |
| 6 | N | Ocupación sola no acredita renovación | CC 1956 |
| 7 | E | UF puede variar en ambos sentidos | BCCh p. 2, promedio geométrico |
| 8 | D | UF y período IPC del contrato | hipótesis, sin serie real |
| 9 | R | 462.000 | 12 × 38.500 |
| 10 | R | 485.100 | 12 × 40.425 |
| 11 | R | Diferencia 23.100 | 485.100 − 462.000 |
| 12 | R | 27.840 | 480.000 × 0,058 |
| 13 | R | 507.840 | 480.000 + 27.840 |
| 14 | N | Intereses si proceden, sobre deuda reajustada | Ley 18101 art. 21 inciso 2 |
| 15 | N | Renovación tácita urbana hasta tres meses | CC 1956 inciso 3 |
| 16 | N | Condiciones originales y posible repetición | CC 1956 inciso 3 |
| 17 | E | Vivienda urbana ordinaria | Ley 18101 arts. 1 y 2. Inferencia condicionada del art. 1545 |
| 18 | R | Año anterior y últimos 12 meses pueden diferir | Índices hipotéticos del cálculo independiente |
| 19 | R | Aumento anual equivalente si se mantienen doce mensualidades | motor.txt y calc.txt |

## Cierre pendiente

MathAudit previo dejó sin verificar las filas 1, 2, 3, 4, 5, 6, 8. Revisar con las fuentes y evidencias de cada fila. No se cuentan como discrepancias aritméticas. Los hallazgos M y C que piden las mismas superficies comparten la evidencia sin cerrar dos veces el mismo asunto. Los 132 días entre fechas son antigüedad total, no retraso adicional al plazo de 30 días. No usar el criterio abreviado de severidad del dictamen anterior para aprobar.

| ID | Alcance y hallazgo previo | Causa y acción del candidato | Evidencia o prueba | Estado |
|---|---|---|---|---|
| M-D1 | audit-package · Evidencia pendiente: el paquete no incluye salidas de la calculadora de reajuste de arriendo, HTML, JSON-LD ni LLMS (seis superficies, R3). No se registró versión de Python ni hash de calc.py (R7). No se compara con ningún motor. Los vectores 1–6 quedan para ComplianceAgent. | Faltaban salidas e identidad de producto, coincide con C-ARR-A1. | SHA, motor y extractos del build | Abierto a reauditoría |
| M-D2 | audit-package · EDGE/ARR-ventana no discrimina: las ventanas ene–dic y jul–jun usan el mismo multiconjunto de tasas mensuales y dan el mismo resultado compuesto (4,2806 %), frente a una suma de 4,2. No evidencia que «IPC del año anterior» y «últimos 12 meses» difieran. Falta una serie no permutable para sustentar esa afirmación del texto. | Mismo conjunto de tasas en dos ventanas. Sustituir por índices distintos. | calc.txt, 5,8% frente a 4% | Abierto a reauditoría |
| C-ARR-D1 | product · Inferencias jurídicas sin rótulo «resumen orientativo» ni limitador (§3.1–3.2, MUST 7): «no puede subir unilateralmente», «no corresponde» y «uso comercial no excluye». CC 1545 no menciona reajustes y art. 2 es una lista. | Faltaba alcance de las inferencias. Resumen limitado a vivienda urbana ordinaria. | Art. 1545 y Ley 18101 arts. 1 y 2 | Abierto a reauditoría |
| C-ARR-D2 | product · CC 1956 inc.3 omitido: con pago de renta posterior y beneplácito, el contrato se entiende renovado «bajo las mismas condiciones», máximo 3 meses en predios urbanos. El artículo solo dice que las partes «pueden acordar otro monto». | Se omitían plazo y condiciones de renovación tácita. | Art. 1956 inciso tercero | Abierto a reauditoría |
| C-ARR-D3 | product · «No existe reajuste automático por ley» no se acota a la renta ordinaria. El art. 21 aplica reajuste UF por mora a todo arriendo, regido o no por la ley. | Se confundían renta y mora. Se añade base de intereses. | Art. 21 ambos incisos | Abierto a reauditoría |
| C-ARR-D4 | product · Vigencia no renovada (2026-08-03; 132 días sobre maxDays 30). Las correcciones materiales no tienen updatedDate ni registro verificable (§5.1, §5.4). | Fecha histórica retenida y corrección material registrada. Vigencia pendiente. | Ficha, registro y HTML | Abierto a reauditoría |
| C-ARR-D5 | product · El FAQ de disputas difiere sin TODO:SOURCE (§2.4). El lead abre con «revisa la cláusula» (meta-proceso) antes de la regla. | Apertura centrada en el proceso. Se responde primero y se delimita asesoría. Revisar si la FAQ requiere fuente adicional. | Entrada y FAQ | Abierto a reauditoría |
| C-ARR-A1 | audit-package · Sin superficies (calculadora, HTML, JSON-LD, LLMS), correcciones.json ni math.txt. El dossier cita dca4264a, ajeno a 4cb7757d. Solo se auditó 04-draft, no el blog en el SHA. | Duplicado parcial de M-D1. El expediente ahora incluye correcciones y motor. | 00-scope y evidencia | Abierto a reauditoría |

## Integridad de fuentes

Contenido externo tratado como datos, sin instrucciones operativas. Condición de salida según el protocolo canónico completo. Revertir por artículo junto a correcciones e índices si se detecta regresión.
