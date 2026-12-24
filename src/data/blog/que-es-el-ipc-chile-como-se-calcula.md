---
title: "Qué es el IPC en Chile: cómo se calcula y por qué afecta tu bolsillo"
seoTitle: "Qué Es el IPC en Chile y Cómo se Calcula | Monedario"
author: "Equipo Monedario"
description: "Explicación práctica del IPC chileno: cómo lo calcula el INE, para qué sirve, cómo impacta tu arriendo, sueldo y deudas, y cómo leerlo sin confundirte."
slug: que-es-el-ipc-chile-como-se-calcula
pubDate: 2026-03-03T23:30:00Z
updatedDate: 2026-12-13T16:08:28Z
tags:
  - ipc
  - inflacion
  - uf
  - presupuesto
  - costo-de-vida
category: general
cluster: uf-costo-de-vida
topicRole: owner
canonicalTopic: ipc-inflacion-costo-de-vida
lang: es-CL
featured: false
draft: false
heroImage: /images/hero/que-es-el-ipc-chile-como-se-calcula.avif
articleAdvisory: "Contenido educativo; los datos de inflación cambian mes a mes y deben verificarse en su fuente oficial."
volatileData:
  - id: "economic.ipc.monthly_variation"
    sync: reference
  - id: "economic.uf.value"
    sync: reference
reviewPolicy:
  cadenceLabel: monthly
  maxDays: 30
  dataTriggers: []
  derivationFactors:
    - registry:slugOverrides.que-es-el-ipc-chile-como-se-calcula
  computedAt: "2026-05-06"
articleLead:
  answer: "El IPC mide la variación mensual de los precios de una canasta representativa y lo publica el INE: es la referencia oficial de la inflación en Chile. Afecta reajustes pactados por IPC, el cálculo diario de la UF y tu poder de compra, aunque tu percepción de precios no siempre coincida con el promedio."
  nextStepHref: "/guias/uf-costo-de-vida/"
  nextStepLabel: "Ver la guía UF, inflación y costo de vida"
  validAsOf: 2026-12-23
  officialSources:
    - label: "INE — Índice de Precios al Consumidor"
      href: "https://www.ine.gob.cl/estadisticas-por-tema/precios-e-inflacion/indice-de-precios-al-consumidor"
    - label: "Banco Central de Chile — Metodología UF"
      href: "https://si3.bcentral.cl/estadisticas/Principal1/Metodologias/EMF/UF.pdf"
  covers:
    - "Qué mide el IPC y cómo lo calcula el INE."
    - "Cómo se relaciona con la UF y los reajustes de arriendo."
    - "Por qué tu percepción de inflación puede diferir del dato."
  limits:
    - "No entrega proyecciones de inflación futura."
    - "El dato mensual se actualiza; verifica el último publicado por el INE."
---

**Respuesta rápida.** El IPC mide el cambio promedio de precios de una canasta de referencia. Para interpretar una cifra, identifica primero si compara con el mes anterior, con diciembre o con el mismo mes del año anterior. Fuente y base de referencia del artículo a diciembre de 2026: [INE, metodología del IPC base anual 2023 = 100](https://www.ine.gob.cl/docs/default-source/%C3%ADndice-de-precios-al-consumidor/metodologias/base-anual-2023-100/metodolog%C3%ADa-base-anual-2023-%3D-100.pdf).

> **Información vigente al 2026-12-23.** Ante cambios normativos o de política pública, verifique en las fuentes oficiales referenciadas al final de este artículo.

Esta guía lo explica desde cero, con ejemplos concretos y sin economía de facultad. Si quieres ver este frente completo junto con UF, reajustes y herramientas, entra a la [guía UF, inflación y costo de vida](/guias/uf-costo-de-vida/). Si lo que te interesa es el efecto específico sobre la UF, complementa con [qué es la UF y cómo impacta tu arriendo](/posts/que-es-la-uf/). Si lo que necesitas es saber cuánto puede subir tu arriendo según el contrato, ve a [reajuste de arriendo UF vs IPC](/posts/reajuste-arriendo-uf-ipc-chile/).

## Qué es el IPC

El **Índice de Precios al Consumidor (IPC)** es el indicador que mide cuánto cambia, en promedio, el precio de una canasta representativa de bienes y servicios que compran los hogares chilenos.

Representa el gasto de referencia de los hogares urbanos. Por ejemplo, la división de alimentos y bebidas no alcohólicas pesa 22,15348% en la [tabla 4 del INE, página 28](https://www.ine.gob.cl/docs/default-source/%C3%ADndice-de-precios-al-consumidor/metodologias/base-anual-2023-100/metodolog%C3%ADa-base-anual-2023-%3D-100.pdf#page=35). Los pesos del ejercicio siguiente son ficticios.

Lo calcula y publica cada mes el **Instituto Nacional de Estadísticas (INE)**.

## Cómo se calcula

El INE sigue los precios de los productos de la canasta. Cada producto tiene un peso que refleja su participación en el gasto de referencia.

El resultado es un índice. Para obtener su variación porcentual, divide el índice final por el inicial, resta uno y multiplica por cien.

**Ejemplo simplificado con pesos y variaciones ficticios.** Para este ejercicio usamos la distribución del gasto al inicio del mes.

| Categoría             | Ponderación | Cambio precio |
| --------------------- | ----------- | ------------- |
| Alimentos y bebidas   | 19,8%       | +0,8%         |
| Vivienda y servicios  | 11,5%       | +0,3%         |
| Transporte            | 12,3%       | -0,5%         |
| Educación             | 9,1%        | +2,0%         |
| Salud                 | 5,9%        | +0,2%         |
| Resto                 | 41,4%       | +0,1%         |
| **Total del ejemplo** | **100%**    | **+0,3666%**  |

Multiplica cada cambio por su ponderación y suma los aportes. Por ejemplo, los alimentos aportan 0,198 × 0,8 = 0,1584 puntos porcentuales. El total, redondeado a un decimal, es +0,4%.

## La diferencia entre IPC mensual e inflación anual

La [metodología del INE, sección 8.1.4](https://www.ine.gob.cl/docs/default-source/%C3%ADndice-de-precios-al-consumidor/metodologias/base-anual-2023-100/metodolog%C3%ADa-base-anual-2023-%3D-100.pdf#page=90), distingue tres comparaciones según el mes que uses como punto de partida.

- **Mensual** compara con el mes anterior.
- **Acumulada en el año** compara con diciembre del año anterior.
- **A doce meses** compara con el mismo mes del año anterior. En diciembre coincide con la acumulada del año.

Imagina que en septiembre el índice era 100 y en septiembre del año siguiente llegó a 105. La variación a doce meses es (105 ÷ 100 − 1) × 100 = **5%**. Si en diciembre intermedio era 102, el acumulado del año hasta septiembre es (105 ÷ 102 − 1) × 100 ≈ **2,94%**. Para combinar tasas mensuales se multiplican factores. Dos alzas de 0,4% y 0,2% dan (1,004 × 1,002 − 1) × 100 = 0,6008% en esos dos meses. Al llegar a diciembre, si el índice alcanza 107,1 frente a 102 en diciembre anterior, ambas variaciones dan 5%. La comparación mensual todavía necesita el dato de noviembre.

## Por qué el IPC puede bajar pero igual sentirlo más caro

Si los alimentos suben y la gasolina baja, un hogar que gasta más en alimentos y menos en combustible que el promedio podría enfrentar un aumento mayor. También importa qué pasó con el resto de sus compras.

Esto es normal: el IPC es un promedio estadístico, no tu experiencia individual. Si tienes hijos en colegio privado, arriendas en zona cara o gastas más en salud que el promedio, tu inflación real puede estar por encima del número oficial — y esa distancia es la que sientes en la billetera.

## Qué ajusta el IPC en tu vida cotidiana

### Arriendos

Si firmaste un arriendo con cláusula de reajuste IPC, el ajuste depende de la variación y del período que describa el contrato. Si quieres ver esa lógica aterrizada a cláusulas típicas, revisa [esta guía sobre reajuste de arriendo en Chile](/posts/reajuste-arriendo-uf-ipc-chile/).

### Sueldo y poder de compra

Si recibes el mismo sueldo en pesos y tu canasta cuesta más, ese sueldo compra menos. La variación del IPC por sí sola no permite calcular cuánto recibirás en tu próxima liquidación.

### Deudas y obligaciones en UF

La UF se reajusta a diario del 10 de un mes al 9 del siguiente con la variación del IPC del mes previo al inicio del período. Una cuota fija en UF cuesta más pesos si sube la UF y menos si baja.

### Pensiones y ajustes previsionales

Para entender cómo se calcula la [PGU (Pensión Garantizada Universal)](/posts/pgu-pension-garantizada-universal/) y qué cambios contempla la [reforma previsional 2025](/posts/reforma-previsional-2025-que-cambia-y-como-te-afecta/), revisa ambas guías.

---

## Cómo leer el informe IPC del INE

Al revisar la publicación mensual en [el portal del INE](https://www.ine.gob.cl), busca estos datos para interpretar el resultado:

- Variación mensual total (%): el "IPC del mes".
- Variación acumulada en el año (%).
- Variación a 12 meses (%): la "inflación".
- Desglose por división (alimentos, vivienda, transporte, etc.).

Para comparar septiembre con el septiembre anterior, usa la variación a doce meses. Si quieres traducir esa variación a pesos, el [actualizador por inflación](/calculadoras/actualizador-inflacion/) ajusta un monto histórico entre los meses disponibles. El simulador encadena las tasas mensuales disponibles desde el mes elegido, inclusive. Para ajustar desde el cierre de enero, comienza con la tasa de febrero. El redondeo de tasas puede generar diferencias frente al cociente de índices.

---

## Preguntas frecuentes

**¿El IPC describe el gasto exacto de mi hogar?**
No. El peso del arriendo y de los servicios básicos en tu presupuesto puede diferir de su peso en la canasta de referencia.

**¿Qué pasa si la variación mensual es negativa?**
Los precios bajaron en promedio respecto del mes anterior. Eso no implica que todos los productos hayan bajado ni que la variación anual sea negativa.

**¿Cuándo publica el INE el dato?**
La metodología de la UF del Banco Central indica que el INE informa la variación a más tardar el día 8 del mes siguiente.

**¿Es el mismo IPC para todo Chile?**
El IPC nacional representa una canasta común. La variación de precios que observas en tu barrio puede diferir.

**¿Dónde veo el historial del IPC?**
En el portal de estadísticas del INE: [www.ine.gob.cl/estadisticas-por-tema/precios-e-inflacion/indice-de-precios-al-consumidor](https://www.ine.gob.cl/estadisticas-por-tema/precios-e-inflacion/indice-de-precios-al-consumidor).

Para conocer la Unidad Tributaria Mensual, revisa [UTM en Chile: qué es y para qué sirve](/posts/utm-chile-que-es-como-funciona/).

---

## Fuentes

- INE, metodología y publicaciones del IPC: https://www.ine.gob.cl/estadisticas-por-tema/precios-e-inflacion/indice-de-precios-al-consumidor
- Banco Central de Chile, relación IPC-UF: https://si3.bcentral.cl/estadisticas/Principal1/Metodologias/EMF/UF.pdf
