---
title: "Depósito a plazo: UF vs pesos — qué conviene y cuándo"
description: "Comparativa práctica para elegir depósito a plazo en UF o pesos según inflación, plazo, liquidez y costo de oportunidad real en Chile 2026."
slug: deposito-a-plazo-uf-vs-pesos
author: "Equipo Monedario"
pubDate: 2026-02-28T16:10:00Z
updatedDate: 2026-12-13T12:24:32Z
tags:
  - deposito-a-plazo
  - uf
  - ahorro
  - inversiones
category: ahorro-inversion
cluster: ahorro-e-inversion
topicRole: owner
canonicalTopic: deposito-plazo-uf-vs-pesos
lang: es-CL
featured: false
draft: false
heroImage: /images/hero/deposito-a-plazo-uf-vs-pesos.avif
volatileData:
  - id: "economic.uf.value"
    sync: reference
  - id: "economic.ipc.monthly_variation"
    sync: reference
articleLead:
  answer: "Con igual plazo y capital, divide el factor de pago en pesos por el factor en UF y resta uno. Si la UF sube más que ese umbral, el depósito en UF paga más pesos antes de impuestos. Con tasas simples de 8% y 2% a 180 días sobre 365, el equilibrio es aproximadamente 2,93% de reajuste en esos 180 días."
  calculatorHref: "/calculadoras/deposito-a-plazo/"
  calculatorLabel: "Calcular el monto bruto en pesos"
  nextStepHref: "/calculadoras/interes-compuesto/"
  nextStepLabel: "Comparar con interés compuesto"
  validAsOf: 2026-08-03
  officialSources:
    - label: "CMF Educa — Depósitos a plazo"
      href: "https://www.cmfchile.cl/educa/621/w3-article-27170.html"
    - label: "SII — Preguntas frecuentes renta"
      href: "https://www.sii.cl/preguntas_frecuentes/declaracion_renta/001_140_0597.htm"
  covers:
    - "Cómo calcular el reajuste de equilibrio de la UF."
    - "Cómo cambia el resultado cuando ajustas plazo y tasa."
    - "Qué impuestos y restricciones revisar antes de contratar."
  limits:
    - "No compara ofertas específicas entre bancos."
    - "No proyecta portafolios con reinversión de largo plazo."
    - "No reemplaza asesoría tributaria individual."
reviewPolicy:
  cadenceLabel: monthly
  maxDays: 30
  dataTriggers: []
  derivationFactors:
    - registry:slugOverrides.deposito-a-plazo-uf-vs-pesos
  computedAt: "2026-05-14"
---

**Respuesta rápida.** Para comparar dos ofertas por el mismo capital y hasta la misma fecha, calcula cuánto debe variar la UF para empatar. Si un depósito en pesos paga 8% anual simple y uno en UF paga 2% anual simple, ambos a 180 días con base 365, basta una subida de la UF de aproximadamente **2,93% en esos 180 días** para igualar el pago bruto. Sobre el umbral exacto gana UF, bajo él ganan pesos. No es una proyección de inflación.

> Ejemplo hipotético calculado el 13 de diciembre de 2026. El [Banco Central](https://si3.bcentral.cl/estadisticas/Principal1/Metodologias/EMF/UF.pdf) explica el desfase entre la UF y el IPC. Para los plazos de pago consulta la [CMF](https://www.cmfchile.cl/educa/621/w3-article-27170.html). Última revisión normativa registrada el 3 de agosto de 2026.

Para una mirada más amplia de instrumentos, revisa primero la [guía de ahorro e inversión en Chile](/posts/ahorro-e-inversion-en-chile-instrumentos-costos-impuestos-2026/). Si quieres entender cómo funciona la UF antes de comparar tasas, parte por la [guía UF, inflación y costo de vida](/guias/uf-costo-de-vida/). Y si ya tienes tasa, plazo y monto definidos, aterriza el cálculo con la [calculadora de depósito a plazo](/calculadoras/deposito-a-plazo/).

## Antes de comparar: lo que esta guía asume

Que tienes claridad del plazo exacto en que necesitas usar ese dinero. Que puedes dejarlo inmovilizado hasta el vencimiento. Y que quieres comparar retorno real, no solo tasa nominal. Si todavía no tienes claro eso, la comparación UF/pesos no va a resolver nada.

## Qué cambia entre UF y pesos

La diferencia estructural es simple:

- **DAP en pesos:** si la tasa es fija, puedes calcular el monto bruto al vencimiento desde el inicio.
- **DAP en UF:** el retorno se compone de dos partes: aplica la tasa pactada al capital en UF y convierte el saldo a pesos con la UF final, que puede subir o bajar.

La UF distribuye geométricamente la variación del IPC del mes anterior entre el día 10 y el 9 siguiente. Puede bajar, subir o mantenerse. Para un depósito en UF necesitas sus valores en las dos fechas de conversión pactadas. La inflación que uses para medir poder adquisitivo puede ser distinta de esa variación.

## Matriz de decisión

| Pregunta                                           | Pesos a tasa fija                       | UF a tasa fija                          |
| -------------------------------------------------- | --------------------------------------- | --------------------------------------- |
| ¿Conozco el saldo bruto desde el inicio?           | Sí, en pesos                            | En UF. En pesos depende del valor final |
| ¿Cuándo supera a la otra oferta?                   | Con una variación de UF menor al umbral | Con una variación mayor al umbral       |
| ¿Qué mínimo rige para pagar intereses y reajustes? | 7 días si no es reajustable             | 90 días si se reajusta por UF o IVP     |

La CMF exceptúa del mínimo de 90 días los sistemas de reajuste distintos de UF o IVP. Es una regla sobre el plazo de pago de intereses y reajustes. No garantiza que exista una oferta por ese plazo ni que puedas retirar antes.

## Cómo decidir paso a paso

1. Fija el mismo vencimiento y capital inicial. Si una oferta vence antes, necesitarías conocer las condiciones de reinversión para compararlas sin supuestos.
2. Pide la convención de la tasa, la base de días y el monto al vencimiento. Si la tasa anual en forma decimal es r y la fracción de año es f, el factor simple es **1 + r × f**. Con tasa efectiva anual y equivalencia compuesta es **(1 + r) elevado a f**. A 180/365, un 8% simple rinde 3,9452% y uno efectivo, 3,8683%. Comprueba cuál usó la institución.
3. Calcula el **reajuste de equilibrio = factor en pesos ÷ factor en UF − 1**. El factor en UF incluye solo el interés pactado en esa unidad. La fórmula sale de igualar el saldo en pesos con el saldo reajustado. Si ambos factores son iguales, el umbral es cero.
4. Prueba valores de UF por encima y por debajo del umbral. Para valorar poder de compra, compara ambos saldos con la misma inflación del período.

### Ejemplo completo: $1.000.000 por 180 días

Supón tasas anuales simples de 8% en pesos y 2% en UF, sin capitalización intermedia ni impuestos. Usa f = 180/365 y redondea solo al final al peso más cercano. En estos dos escenarios hipotéticos, la inflación del período y la variación de la UF son idénticas e iguales a la tasa anual supuesta multiplicada por f. En la práctica pueden diferir por el desfase del reajuste.

En pesos obtienes $1.000.000 × (1 + 0,08 × f) = **$1.039.452**. Para obtener el rendimiento real divide el saldo por el capital inicial y por (1 + inflación del período), y resta 1.

- **Con 4% anual supuesto**, en UF recibes $1.000.000 × (1 + 0,02 × f) × (1 + 0,04 × f) = **$1.029.784**. En términos reales, pesos rinde 1,93% y UF 0,99%.
- **Con 8% anual supuesto**, en UF recibes $1.000.000 × (1 + 0,02 × f) × (1 + 0,08 × f) = **$1.049.704**. UF rinde 0,99% real. En pesos el rendimiento iguala la inflación y el retorno real bruto es **0%**.

Comprueba la base de días de tu oferta antes de reproducir estos ejemplos.

## Liquidez y tributación

Si necesitarás el dinero antes del vencimiento, comprueba la cláusula de rescate antes de contratar. Por ejemplo, [BancoEstado](https://nwm.bancoestado.cl/content/bancoestado-public/cl/es/home/home/productos-/ahorro-e-inversiones-/deposito-a-plazo--bancoestado-persona.html) indica que no permite el retiro anticipado en ese producto. No extrapoles esa condición a otro contrato.

**Resumen orientativo para personas naturales en Chile.** El SII explica para el [año tributario 2026](https://www.sii.cl/preguntas_frecuentes/declaracion_renta/001_140_2738.htm) que los intereses del depósito se consideran para el Impuesto Global Complementario. Según el [artículo 57 de la Ley sobre Impuesto a la Renta](https://www.bcn.cl/leychile/navegar?idNorma=6368), las rentas del artículo 20 N.º 2 están exentas de ese impuesto si juntas no superan 20 UTM de diciembre y las demás rentas del contribuyente corresponden únicamente al artículo 22 o al 42 N.º 1, o a ambos. No hay un límite separado por banco. Superar el umbral excluye esa exención específica, sin determinar por sí solo cuánto pagas.

Compara el certificado tributario y las instrucciones del SII del año que te corresponde. No apliques automáticamente una FAQ del año tributario 2026 a un vencimiento posterior. Los saldos del ejemplo no descuentan impuestos ni costos. El rendimiento real calculado con inflación tampoco equivale a la base tributaria.

## Errores frecuentes

1. **Comparar solo la tasa anual sin ajustar por el plazo real** del depósito.
2. **Ignorar el efecto de la inflación esperada** en el resultado real final.
3. **Contar con los intereses de un depósito en UF antes de 90 días**.
4. **Dejarse llevar por la oferta "de moda"** sin mirar el vencimiento ni las condiciones de rescate.
5. **Confundir tasa nominal alta con mejor retorno real:** en inflación alta, la tasa nominal puede no compensar.
6. **No considerar la tributación** de las rentas al momento de elegir, lo que cambia el resultado neto al declarar renta.

## Preguntas frecuentes

<details>
<summary>¿La UF siempre le gana a los pesos?</summary>

No. Depende del plazo, la tasa real pactada y la trayectoria de inflación durante ese período.

</details>

<details>
<summary>¿Pesos significa menos riesgo?</summary>

Cambia el tipo de riesgo. Hay menos complejidad de cálculo, pero mayor exposición a que la inflación erosione el valor real de lo que recibiste.

</details>

<details>
<summary>¿Puedo rescatar un DAP antes del vencimiento?</summary>

Planifica mantenerlo hasta el vencimiento. Antes de contratar, comprueba si la institución ofrece alguna opción de salida anticipada y sus condiciones.

</details>

<details>
<summary>¿Cuál es el plazo mínimo en un DAP reajustable?</summary>

Para el pago de intereses y reajustes en UF o IVP, 90 días. La CMF exceptúa otros sistemas de reajuste.

</details>

<details>
<summary>¿Cómo comparo dos tasas con plazos distintos?</summary>

Llévalas a una misma base temporal y calcula el resultado estimado para el mismo horizonte.

</details>

## Siguiente lectura

Si quieres integrar esta decisión en una estrategia más amplia de instrumentos y costos, vuelve a la guía general: [Ahorro e inversión en Chile: instrumentos, costos e impuestos (guía 2026)](/posts/ahorro-e-inversion-en-chile-instrumentos-costos-impuestos-2026/).

## Fuentes y referencias primarias

- Banco Central, valor diario de la UF: https://si3.bcentral.cl/Indicadoressiete/secure/Indicadoresdiarios.aspx
- Banco Central, metodología oficial de la UF (mecanismo de reajuste): https://si3.bcentral.cl/estadisticas/Principal1/Metodologias/EMF/UF.pdf
- CMF Educa, Depósitos a plazo (definiciones y plazos mínimos): <https://www.cmfchile.cl/educa/621/w3-article-27170.html>
- SII FAQ, obligación de declarar rentas de inversiones (año tributario 2026): https://www.sii.cl/preguntas_frecuentes/declaracion_renta/001_140_0597.htm

## Información de vigencia

- Última revisión normativa registrada el 3 de agosto de 2026.
- Puede quedar desactualizado cuando: cambios en metodología oficial de UF, modificaciones regulatorias de DAP o cambios en criterios tributarios aplicables.
