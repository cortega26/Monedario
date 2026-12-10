# Inventario de aserciones del artículo — fase 1 acotada

Fecha: 2026-12-10 · Estado: **borrador de alcance, no auditado.** Este inventario no afirma que las aserciones sean correctas: solo registra qué afirma el artículo, si el modelo actual la cubre y si el expediente tiene una fuente para ella. La lista cerrada de claims se deriva de este inventario, no del modelo de 143 componentes.

Artículo inventariado: `src/data/blog/licencia-medica-desde-que-dia-pagan.md` (incluye frontmatter, `articleLead`, cuerpo, FAQ y fuentes). Vectores de `00-scope.json`: V1–V10.

## 1. Cómo leer la tabla

- **Cobertura:** `modelo` = el modelo actual tiene un componente que enuncia la misma proposición; `parcial` = el modelo cubre una parte; `sin modelo` = el artículo lo afirma y el modelo no lo contiene.
- **Fuente:** `sí` = hay extracto primario en `evidence/remediation6|7|8/sources`; `parcial` = hay una fuente administrativa o secundaria; `no` = no hay extracto en el expediente.
- **Acción:** `modelar` = entra a la lista cerrada; `agregar fuente` = entra solo si se agrega el extracto primario; `enlazar` = se delega a la fuente oficial y no se modela; `recortar` = se propone retirar del artículo con alta material en `correcciones.json`.

## 2. Aserciones del artículo

### 2.1 Frontmatter y `articleLead`

| ID | Aserción | Vector | Cobertura | Fuente | Acción |
|---|---|---|---|---|---|
| A-01 | Licencia autorizada de 10 días o menos: subsidio desde el día 4; más de 10: desde el día 1. | V1 | modelo | sí | modelar |
| A-02 | Licencias continuas por el mismo cuadro clínico, sin solución de continuidad, suman días; si el total supera 10, se reliquida la primera y se paga desde el día 1. | V4 | modelo | sí | modelar |
| A-03 | Para dependientes, el monto se calcula sobre remuneración neta y subsidios previos, no sobre el sueldo bruto; independientes tienen reglas propias. | V2 | modelo | sí | modelar |
| A-04 | Ámbito: subsidio de origen común; maternidad, accidentes del trabajo y sector público quedan fuera. | — | modelo | sí | modelar |
| A-05 | `validAsOf` y fuentes oficiales del `articleLead`. | — | metadato | sí | mantener |

### 2.2 Regla fundamental

| ID | Aserción | Vector | Cobertura | Fuente | Acción |
|---|---|---|---|---|---|
| A-06 | La duración total de la licencia autorizada es la variable crítica. | V1 | parcial | sí | modelar |
| A-07 | Licencia de 1 a 10 días: paga desde el día 4; días 1–3 sin subsidio. | V1 | modelo | sí | modelar |
| A-08 | Licencia de 11 días o más: paga desde el día 1, sin días de espera. | V1 | modelo | sí | modelar |
| A-09 | Aplica a dependientes del sector privado y a independientes, Fonasa o Isapre. | V10 | modelo | parcial | agregar fuente |
| A-10 | Sector público: en general mantiene remuneración íntegra y no opera con la lógica de subsidio por tramos. | V6 | parcial | parcial | agregar fuente |
| A-11 | Si la resolución reduce días, el subsidio se paga solo por los días autorizados; la resolución fija días y monto. | V1 | parcial | sí | modelar |
| A-12 | Si la resolución reduce días, el modelo no afirma si cambia el umbral de carencia. | V1 | parcial | sí | documentar |

### 2.3 Quién paga

| ID | Aserción | Vector | Cobertura | Fuente | Acción |
|---|---|---|---|---|---|
| A-13 | Dependiente privado Fonasa: paga COMPIN o Caja de Compensación. | V6 | parcial | parcial | agregar fuente |
| A-14 | Dependiente privado Isapre: paga la Isapre. | V6 | parcial | parcial | agregar fuente |
| A-15 | Funcionario público con estatuto propio: el servicio mantiene remuneración. | V6 | parcial | parcial | agregar fuente |
| A-16 | Independiente con requisitos: COMPIN/CCAF si Fonasa, o Isapre. | V6/V7 | parcial | parcial | agregar fuente |
| A-17 | Boletas de honorarios: requisitos se entienden cumplidos del 1 de julio al 30 de junio siguiente (Ley 21.133). | V7 | sin modelo | no | agregar fuente |
| A-18 | Otros independientes: 12 meses de afiliación a salud, 6 meses de cotizaciones dentro de esos 12 y al día (art. 149 D.F.L. 1/2005). | V7 | sin modelo | no | agregar fuente |

### 2.4 Cálculo

| ID | Aserción | Vector | Cobertura | Fuente | Acción |
|---|---|---|---|---|---|
| A-19 | El subsidio se calcula sobre remuneración neta: imponible menos cotizaciones de pensión y salud y impuesto único (D.F.L. 44 arts. 7–8). | V2 | modelo | sí | modelar |
| A-20 | La cotización del seguro de cesantía no se resta de la base; se descuenta después, del subsidio. | V2 | modelo | sí | modelar |
| A-21 | Fórmula: promedio de remuneración neta, subsidio SIL o ambos, de los tres meses calendario más próximos al inicio, dividido por 30. | V2 | modelo | sí | modelar |
| A-22 | Si faltan meses, se busca hasta 6 meses atrás; no se descartan meses con ingresos parciales (Compendio §3.2). | V2 | modelo | sí | modelar |
| A-23 | No se consideran remuneraciones ocasionales ni períodos mayores a un mes (art. 10). | V2 | modelo | sí | modelar |
| A-24 | El subsidio de cesantía se exceptúa de la base (art. 8). | V2 | modelo | sí | modelar |
| A-25 | Ejemplo: meses septiembre, octubre y noviembre de 2026; AFP Uno 10,46% + salud 7%; netos $660.320/$701.590/$742.860; promedio $701.590; $23.386/día. | V2 | modelo | sí | modelar |
| A-26 | Con otra AFP el resultado va de $23.106 a $23.386/día. | V2 | modelo | parcial | agregar fuente |
| A-27 | Durante la licencia, la entidad pagadora entera las cotizaciones de pensión y salud. | V2/V6 | parcial | parcial | agregar fuente |
| A-28 | Contrato indefinido: la entidad descuenta del subsidio el 0,6% AFC; base el mes anterior o la pactada; ≈$180/día; cubre todo el período si se paga al menos un día; continuadas en conjunto; sin subsidio no hay descuento. | V2 | modelo | sí | modelar |
| A-29 | AFC no aplica a casa particular ni a quienes cotizaron 11 años en esa relación. | V2 | modelo | sí | modelar |
| A-30 | Tope AFC: ley fija 90 UF reajustables; desde febrero de 2026, 135,2 UF (Ley 19.728 arts. 5,6,8,9; Compendio §5 y §7.2). | V3 | parcial | sí | modelar |
| A-31 | No hay tope propio de SUSESO para el subsidio; opera el tope imponible de la SP (D.L. 3.500 art. 16). | V3 | sin modelo | parcial | agregar fuente |
| A-32 | Subsidio diario no inferior a 1/30 del 50% del ingreso mínimo (D.F.L. 44 art. 17). | V2 | modelo | sí | modelar |
| A-33 | Con varios empleadores o calidades concurrentes, el mínimo procede si la suma de subsidios del mismo período no supera el mínimo. | V2 | parcial | sí | modelar |

### 2.5 Licencias continuadas

| ID | Aserción | Vector | Cobertura | Fuente | Acción |
|---|---|---|---|---|---|
| A-34 | Primera licencia ≤10 días + otra sin solución de continuidad y mismo cuadro clínico: los días se suman. | V4 | modelo | sí | modelar |
| A-35 | Un diagnóstico distinto puede corresponder al mismo cuadro clínico; SUSESO puede determinarlo (Dictamen 34891-2016). | V4 | modelo | sí | modelar |
| A-36 | Si el total supera 10 días, la entidad reliquida el primer subsidio y paga desde el día 1; si la primera se pagó con carencia, corresponde reliquidar. | V4 | modelo | sí | modelar |
| A-37 | Ejemplo 7 + 5 = 12 días: se paga desde el día 1 (12 días con subsidio en vez de 6). | V4 | modelo | sí | modelar |
| A-38 | Si hay un día sin licencia o cuadros clínicos distintos, la carencia se evalúa por separado; cada licencia ≤10 tiene sus 3 primeros días sin subsidio. | V4 | modelo | sí | modelar |

### 2.6 Plazos de presentación y resolución

| ID | Aserción | Vector | Cobertura | Fuente | Acción |
|---|---|---|---|---|---|
| A-39 | Licencia en papel, dependiente privado: 2 días hábiles desde el día hábil siguiente al inicio del reposo para entregarla al empleador; sector público: 3 días hábiles. | V8 | sin modelo | no | agregar fuente |
| A-40 | Empleador: 3 días hábiles desde que recibe la licencia para enviarla a COMPIN, CCAF o Isapre. | V8 | sin modelo | no | agregar fuente |
| A-41 | Independiente: 2 días hábiles para presentarla en COMPIN o Isapre. | V8 | sin modelo | no | agregar fuente |
| A-42 | Licencia electrónica: el empleador la recibe directamente. | V8 | sin modelo | parcial | agregar fuente |
| A-43 | Presentarla fuera de plazo permite que la rechacen (D.S. 3 arts. 11, 13 y 54). | V8 | sin modelo | no | agregar fuente |
| A-44 | COMPIN/Unidad de Licencias Médicas: 7 días hábiles desde la recepción para pronunciarse; prórroga de 7 días hábiles o hasta 60 días si se piden exámenes; Isapre: 3 días hábiles; silencio = autorizada (D.S. 3 arts. 24 y 25). | V5 | sin modelo | no | agregar fuente |

### 2.7 Rechazo o reducción

| ID | Aserción | Vector | Cobertura | Fuente | Acción |
|---|---|---|---|---|---|
| A-45 | Fonasa: reposición ante la misma COMPIN dentro de 5 días hábiles desde la notificación. | V8 | modelo | sí | modelar |
| A-46 | Isapre: reclamo ante la COMPIN del domicilio del contrato, dentro de 15 días hábiles desde la recepción del pronunciamiento. | V8 | modelo | sí | modelar |
| A-47 | Legitimación: persona trabajadora o cargas familiares; empleador si la autorización es improcedente o excesiva (D.S. 3 art. 39). | V8 | parcial | parcial | agregar fuente |
| A-48 | Si la COMPIN mantiene total o parcialmente el rechazo o la reducción, reposición ante la misma COMPIN dentro de 5 días hábiles desde la notificación. | V8 | modelo | sí | modelar |
| A-49 | La Ley 19.880 (arts. 25 y 59) rige la reposición y da carácter hábil a los plazos. | V8 | modelo | sí | modelar |
| A-50 | La COMPIN debe resolver la reposición en no más de 30 días hábiles desde la presentación. | V8 | modelo | sí | modelar |
| A-51 | SUSESO no es instancia de apelación; requiere agotar las reposiciones ante la COMPIN y que todas las partes hayan resuelto; si la discrepancia es de cálculo y paga una CCAF, reclamar primero ante esa entidad. | V8 | parcial | parcial | agregar fuente |
| A-52 | Plazo general SUSESO: 6 meses corridos desde el término de cada licencia (no desde la autorización ni la notificación). | V8 | modelo | sí | modelar |
| A-53 | Excepciones SUSESO: gestiones útiles, caso fortuito/fuerza mayor, atraso de la COMPIN, pensión de invalidez (Compendio L2T4-4). | V8 | modelo | sí | modelar |

### 2.8 Prescripción del cobro

| ID | Aserción | Vector | Cobertura | Fuente | Acción |
|---|---|---|---|---|---|
| A-54 | El derecho a cobrar prescribe a los 6 meses corridos desde el término de la respectiva licencia. | V8 | modelo | sí | modelar |
| A-55 | Licencias continuadas: por separado para cada una, desde su término o desde su autorización posterior (D.F.L. 1/2005 art. 155; Circular 3.917/2026). | V8 | modelo | sí | modelar |
| A-56 | Una gestión útil oportuna interrumpe la prescripción; caso fortuito o fuerza mayor acreditados impiden aplicarla (Compendio §9). | V8 | modelo | sí | modelar |

### 2.9 Devolución, ejemplo y requisitos

| ID | Aserción | Vector | Cobertura | Fuente | Acción |
|---|---|---|---|---|---|
| A-57 | Si devuelven la licencia para completar datos, quien la tramitó debe completarla dentro del 2.º día hábil siguiente (D.S. 3 arts. 13, 19 y 24). | V8 | modelo | sí | modelar |
| A-58 | «Pendiente de Resolución» es un estado de la COMPIN, no un rechazo. | V8 | parcial | parcial | agregar fuente |
| A-59 | Requisitos dependientes: 6 meses de afiliación previsional, 3 meses de cotizaciones (90 días) dentro de los 6 anteriores y contrato vigente; trabajadores por día/turnos: 1 mes dentro de 180 días (D.F.L. 44 art. 4; SUSESO). | V10 | sin modelo | no | agregar fuente |
| A-60 | Si la licencia empezó antes del término del contrato, el subsidio se sigue pagando hasta que termine la licencia (D.F.L. 44 art. 15). | V9 | parcial | sí | modelar |
| A-61 | El empleador no paga el subsidio; si la licencia ≤10 no es continuación, los 3 primeros días no generan subsidio y el empleador no está obligado a pagarlos salvo pacto. | V9 | parcial | parcial | agregar fuente |
| A-62 | Si la licencia es rechazada, no se paga subsidio mientras no se revierta la resolución. | V9 | parcial | parcial | agregar fuente |
| A-63 | Documentos para apelar: copia de licencia, resolución, certificados, liquidaciones, comprobante de presentación, cronología. | V8 | sin modelo | no | enlazar |
| A-64 | Errores comunes: confundir plazos, enviar respaldos incompletos, confundir devolución/pendiente con rechazo, no verificar cotizaciones, asumir que el subsidio es el sueldo bruto. | V8 | parcial | parcial | enlazar |

## 3. Conteo y decisión de alcance

- Aserciones inventariadas: **64**.
- Candidatas a claim atómico (agrupando repeticiones): **~36–40**.
- Aserciones sin fuente en el expediente: **A-17, A-18, A-39, A-40, A-41, A-43, A-44, A-59** (8). Con fuente solo administrativa/parcial: A-09, A-10, A-13, A-14, A-15, A-16, A-27, A-31, A-42, A-47, A-51, A-58, A-61, A-62 (14).
- La condición de detención del advisor se cumple: **>40 claims atómicos potenciales y ≥3 aserciones sin fuente**.

### Decisión requerida

El inventario muestra que el artículo afirma más de lo que el modelo y el expediente cubren. Antes de la revisión 5 hay dos caminos:

1. **A2+ — ampliar el expediente y modelar las ~36–40 claims.** Agregar extractos primarios de D.S. 3 arts. 11, 13, 24, 25 y 39; D.F.L. 44 arts. 4 y 15; D.F.L. 1/2005 art. 149; Ley 21.133; fuentes de quién paga y del silencio administrativo; y firmar el alcance. Es más trabajo, pero conserva el artículo publicado.
2. **Opción C — recortar el artículo a las claims ya acreditadas.** Retirar o delegar a fuente oficial los plazos de presentación/resolución, la tabla de pagadores, los requisitos de independientes y dependientes, y las frases sobre el empleador. Exige alta material en `correcciones.json` y una revisión editorial; no se hace en la misma sesión que la auditoría.

No se debe lanzar la revisión 5 hasta que el alcance esté firmado. Un quinto FAIL sobre una frontera no firmada repite el modo de fallo.
