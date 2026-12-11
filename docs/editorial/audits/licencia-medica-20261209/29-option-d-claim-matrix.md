# Matriz inicial Opción D — 64 aserciones del artículo

Generada desde `20-article-assertion-inventory.md`. Es un punto de partida para la firma jurídica por claim; no es todavía el registro canónico.

| A-ID | Aserción | Vector | Cobertura actual | Fuente | Acción | Claim provisional |
|---|---|---|---|---|---|---|
| A-01 | Licencia autorizada de 10 días o menos: subsidio desde el día 4; más de 10: desde el día 1. | V1 | modelo | sí | modelar | C-01 |
| A-02 | Licencias continuas por el mismo cuadro clínico, sin solución de continuidad, suman días; si el total supera 10, se reliquida la primera y se paga desde el día 1. | V4 | modelo | sí | modelar | C-02 |
| A-03 | Para dependientes, el monto se calcula sobre remuneración neta y subsidios previos, no sobre el sueldo bruto; independientes tienen reglas propias. | V2 | modelo | sí | modelar | C-03 |
| A-04 | Ámbito: subsidio de origen común; maternidad, accidentes del trabajo y sector público quedan fuera. | — | modelo | sí | modelar | C-04 |
| A-05 | `validAsOf` y fuentes oficiales del `articleLead`. | — | metadato | sí | mantener | C-05 |
| A-06 | La duración total de la licencia autorizada es la variable crítica. | V1 | parcial | sí | modelar | C-06 |
| A-07 | Licencia de 1 a 10 días: paga desde el día 4; días 1–3 sin subsidio. | V1 | modelo | sí | modelar | C-07 |
| A-08 | Licencia de 11 días o más: paga desde el día 1, sin días de espera. | V1 | modelo | sí | modelar | C-08 |
| A-09 | Aplica a dependientes del sector privado y a independientes, Fonasa o Isapre. | V10 | modelo | parcial | agregar fuente | C-09 |
| A-10 | Sector público: en general mantiene remuneración íntegra y no opera con la lógica de subsidio por tramos. | V6 | parcial | parcial | agregar fuente | C-10 |
| A-11 | Si la resolución reduce días, el subsidio se paga solo por los días autorizados; la resolución fija días y monto. | V1 | parcial | sí | modelar | C-11 |
| A-12 | Si la resolución reduce días, el modelo no afirma si cambia el umbral de carencia. | V1 | parcial | sí | documentar | C-12 |
| A-13 | Dependiente privado Fonasa: paga COMPIN o Caja de Compensación. | V6 | parcial | parcial | agregar fuente | C-13 |
| A-14 | Dependiente privado Isapre: paga la Isapre. | V6 | parcial | parcial | agregar fuente | C-14 |
| A-15 | Funcionario público con estatuto propio: el servicio mantiene remuneración. | V6 | parcial | parcial | agregar fuente | C-15 |
| A-16 | Independiente con requisitos: COMPIN/CCAF si Fonasa, o Isapre. | V6/V7 | parcial | parcial | agregar fuente | C-16 |
| A-17 | Boletas de honorarios: requisitos se entienden cumplidos del 1 de julio al 30 de junio siguiente (Ley 21.133). | V7 | sin modelo | no | agregar fuente | C-17 |
| A-18 | Otros independientes: 12 meses de afiliación a salud, 6 meses de cotizaciones dentro de esos 12 y al día (art. 149 D.F.L. 1/2005). | V7 | sin modelo | no | agregar fuente | C-18 |
| A-19 | El subsidio se calcula sobre remuneración neta: imponible menos cotizaciones de pensión y salud y impuesto único (D.F.L. 44 arts. 7–8). | V2 | modelo | sí | modelar | C-19 |
| A-20 | La cotización del seguro de cesantía no se resta de la base; se descuenta después, del subsidio. | V2 | modelo | sí | modelar | C-20 |
| A-21 | Fórmula: promedio de remuneración neta, subsidio SIL o ambos, de los tres meses calendario más próximos al inicio, dividido por 30. | V2 | modelo | sí | modelar | C-21 |
| A-22 | Si faltan meses, se busca hasta 6 meses atrás; no se descartan meses con ingresos parciales (Compendio §3.2). | V2 | modelo | sí | modelar | C-22 |
| A-23 | No se consideran remuneraciones ocasionales ni períodos mayores a un mes (art. 10). | V2 | modelo | sí | modelar | C-23 |
| A-24 | El subsidio de cesantía se exceptúa de la base (art. 8). | V2 | modelo | sí | modelar | C-24 |
| A-25 | Ejemplo: meses septiembre, octubre y noviembre de 2026; AFP Uno 10,46% + salud 7%; netos $660.320/$701.590/$742.860; promedio $701.590; $23.386/día. | V2 | modelo | sí | modelar | C-25 |
| A-26 | Con otra AFP el resultado va de $23.106 a $23.386/día. | V2 | modelo | parcial | agregar fuente | C-26 |
| A-27 | Durante la licencia, la entidad pagadora entera las cotizaciones de pensión y salud. | V2/V6 | parcial | parcial | agregar fuente | C-27 |
| A-28 | Contrato indefinido: la entidad descuenta del subsidio el 0,6% AFC; base el mes anterior o la pactada; ≈$180/día; cubre todo el período si se paga al menos un día; continuadas en conjunto; sin subsidio no hay descuento. | V2 | modelo | sí | modelar | C-28 |
| A-29 | AFC no aplica a casa particular ni a quienes cotizaron 11 años en esa relación. | V2 | modelo | sí | modelar | C-29 |
| A-30 | Tope AFC: ley fija 90 UF reajustables; desde febrero de 2026, 135,2 UF (Ley 19.728 arts. 5,6,8,9; Compendio §5 y §7.2). | V3 | parcial | sí | modelar | C-30 |
| A-31 | No hay tope propio de SUSESO para el subsidio; opera el tope imponible de la SP (D.L. 3.500 art. 16). | V3 | sin modelo | parcial | agregar fuente | C-31 |
| A-32 | Subsidio diario no inferior a 1/30 del 50% del ingreso mínimo (D.F.L. 44 art. 17). | V2 | modelo | sí | modelar | C-32 |
| A-33 | Con varios empleadores o calidades concurrentes, el mínimo procede si la suma de subsidios del mismo período no supera el mínimo. | V2 | parcial | sí | modelar | C-33 |
| A-34 | Primera licencia ≤10 días + otra sin solución de continuidad y mismo cuadro clínico: los días se suman. | V4 | modelo | sí | modelar | C-34 |
| A-35 | Un diagnóstico distinto puede corresponder al mismo cuadro clínico; SUSESO puede determinarlo (Dictamen 34891-2016). | V4 | modelo | sí | modelar | C-35 |
| A-36 | Si el total supera 10 días, la entidad reliquida el primer subsidio y paga desde el día 1; si la primera se pagó con carencia, corresponde reliquidar. | V4 | modelo | sí | modelar | C-36 |
| A-37 | Ejemplo 7 + 5 = 12 días: se paga desde el día 1 (12 días con subsidio en vez de 6). | V4 | modelo | sí | modelar | C-37 |
| A-38 | Si hay un día sin licencia o cuadros clínicos distintos, la carencia se evalúa por separado; cada licencia ≤10 tiene sus 3 primeros días sin subsidio. | V4 | modelo | sí | modelar | C-38 |
| A-39 | Licencia en papel, dependiente privado: 2 días hábiles desde el día hábil siguiente al inicio del reposo para entregarla al empleador; sector público: 3 días hábiles. | V8 | sin modelo | no | agregar fuente | C-39 |
| A-40 | Empleador: 3 días hábiles desde que recibe la licencia para enviarla a COMPIN, CCAF o Isapre. | V8 | sin modelo | no | agregar fuente | C-40 |
| A-41 | Independiente: 2 días hábiles para presentarla en COMPIN o Isapre. | V8 | sin modelo | no | agregar fuente | C-41 |
| A-42 | Licencia electrónica: el empleador la recibe directamente. | V8 | sin modelo | parcial | agregar fuente | C-42 |
| A-43 | Presentarla fuera de plazo permite que la rechacen (D.S. 3 arts. 11, 13 y 54). | V8 | sin modelo | no | agregar fuente | C-43 |
| A-44 | COMPIN/Unidad de Licencias Médicas: 7 días hábiles desde la recepción para pronunciarse; prórroga de 7 días hábiles o hasta 60 días si se piden exámenes; Isapre: 3 días hábiles; silencio = autorizada (D.S. 3 arts. 24 y 25). | V5 | sin modelo | no | agregar fuente | C-44 |
| A-45 | Fonasa: reposición ante la misma COMPIN dentro de 5 días hábiles desde la notificación. | V8 | modelo | sí | modelar | C-45 |
| A-46 | Isapre: reclamo ante la COMPIN del domicilio del contrato, dentro de 15 días hábiles desde la recepción del pronunciamiento. | V8 | modelo | sí | modelar | C-46 |
| A-47 | Legitimación: persona trabajadora o cargas familiares; empleador si la autorización es improcedente o excesiva (D.S. 3 art. 39). | V8 | parcial | parcial | agregar fuente | C-47 |
| A-48 | Si la COMPIN mantiene total o parcialmente el rechazo o la reducción, reposición ante la misma COMPIN dentro de 5 días hábiles desde la notificación. | V8 | modelo | sí | modelar | C-48 |
| A-49 | La Ley 19.880 (arts. 25 y 59) rige la reposición y da carácter hábil a los plazos. | V8 | modelo | sí | modelar | C-49 |
| A-50 | La COMPIN debe resolver la reposición en no más de 30 días hábiles desde la presentación. | V8 | modelo | sí | modelar | C-50 |
| A-51 | SUSESO no es instancia de apelación; requiere agotar las reposiciones ante la COMPIN y que todas las partes hayan resuelto; si la discrepancia es de cálculo y paga una CCAF, reclamar primero ante esa entidad. | V8 | parcial | parcial | agregar fuente | C-51 |
| A-52 | Plazo general SUSESO: 6 meses corridos desde el término de cada licencia (no desde la autorización ni la notificación). | V8 | modelo | sí | modelar | C-52 |
| A-53 | Excepciones SUSESO: gestiones útiles, caso fortuito/fuerza mayor, atraso de la COMPIN, pensión de invalidez (Compendio L2T4-4). | V8 | modelo | sí | modelar | C-53 |
| A-54 | El derecho a cobrar prescribe a los 6 meses corridos desde el término de la respectiva licencia. | V8 | modelo | sí | modelar | C-54 |
| A-55 | Licencias continuadas: por separado para cada una, desde su término o desde su autorización posterior (D.F.L. 1/2005 art. 155; Circular 3.917/2026). | V8 | modelo | sí | modelar | C-55 |
| A-56 | Una gestión útil oportuna interrumpe la prescripción; caso fortuito o fuerza mayor acreditados impiden aplicarla (Compendio §9). | V8 | modelo | sí | modelar | C-56 |
| A-57 | Si devuelven la licencia para completar datos, quien la tramitó debe completarla dentro del 2.º día hábil siguiente (D.S. 3 arts. 13, 19 y 24). | V8 | modelo | sí | modelar | C-57 |
| A-58 | «Pendiente de Resolución» es un estado de la COMPIN, no un rechazo. | V8 | parcial | parcial | agregar fuente | C-58 |
| A-59 | Requisitos dependientes: 6 meses de afiliación previsional, 3 meses de cotizaciones (90 días) dentro de los 6 anteriores y contrato vigente; trabajadores por día/turnos: 1 mes dentro de 180 días (D.F.L. 44 art. 4; SUSESO). | V10 | sin modelo | no | agregar fuente | C-59 |
| A-60 | Si la licencia empezó antes del término del contrato, el subsidio se sigue pagando hasta que termine la licencia (D.F.L. 44 art. 15). | V9 | parcial | sí | modelar | C-60 |
| A-61 | El empleador no paga el subsidio; si la licencia ≤10 no es continuación, los 3 primeros días no generan subsidio y el empleador no está obligado a pagarlos salvo pacto. | V9 | parcial | parcial | agregar fuente | C-61 |
| A-62 | Si la licencia es rechazada, no se paga subsidio mientras no se revierta la resolución. | V9 | parcial | parcial | agregar fuente | C-62 |
| A-63 | Documentos para apelar: copia de licencia, resolución, certificados, liquidaciones, comprobante de presentación, cronología. | V8 | sin modelo | no | enlazar | C-63 |
| A-64 | Errores comunes: confundir plazos, enviar respaldos incompletos, confundir devolución/pendiente con rechazo, no verificar cotizaciones, asumir que el subsidio es el sueldo bruto. | V8 | parcial | parcial | enlazar | C-64 |
