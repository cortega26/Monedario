---
title: "UF en simple: qué es, cómo se reajusta y cómo te afecta"
seoTitle: "Qué Es la UF: Guía Simple | Monedario"
author: "Equipo Monedario"
pubDate: 2026-02-24T12:00:00Z
updatedDate: 2026-12-13T16:09:56Z
slug: que-es-la-uf
featured: false
lang: es-CL
draft: false
tags:
  - uf
  - inflacion
  - ipc
  - arriendos
  - creditos
category: general
cluster: uf-costo-de-vida
topicRole: owner
canonicalTopic: uf-reajustes-costo-de-vida
description: "Qué es la Unidad de Fomento (UF), cómo se calcula, cómo varía y cómo impacta tu arriendo, dividendo y deudas en Chile."
heroImage: /images/hero/que-es-la-uf.avif
volatileData:
  - id: "economic.uf.value"
    sync: reference
  - id: "economic.ipc.monthly_variation"
    sync: reference
reviewPolicy:
  cadenceLabel: monthly
  maxDays: 30
  dataTriggers: []
  derivationFactors:
    - registry:slugOverrides.que-es-la-uf
  computedAt: "2026-05-06"
articleLead:
  answer: "La UF es una unidad de cuenta que el Banco Central reajusta a diario según el IPC. Si debes una cantidad fija de UF, su equivalente en pesos puede subir, bajar o mantenerse."
  nextStepHref: "/calculadoras/conversor-uf/"
  nextStepLabel: "Convierte UF a pesos"
  validAsOf: 2026-12-23
  officialSources:
    - label: "Banco Central de Chile — Valor diario de la UF"
      href: "https://si3.bcentral.cl/Indicadoressiete/secure/Indicadoresdiarios.aspx"
    - label: "Banco Central de Chile — Metodología UF"
      href: "https://si3.bcentral.cl/estadisticas/Principal1/Metodologias/EMF/UF.pdf"
  covers:
    - "Qué es la UF y cómo se determina su valor diario."
    - "Cómo se calcula a partir del IPC."
    - "Dónde se usa: hipotecas, arriendos y contratos."
  limits:
    - "No proyecta el valor futuro de la UF."
    - "La conversión depende de la fecha aplicable."
---

**Respuesta rápida.** La UF es un índice de reajustabilidad. Del día 10 al 9 siguiente su valor en pesos incorpora diariamente la variación del IPC del mes anterior. Por eso un pago fijo de 12 UF puede cambiar en pesos. [Fuente y método del Banco Central](https://si3.bcentral.cl/estadisticas/Principal1/Metodologias/EMF/UF.pdf). Referencia de esta guía al 23 de diciembre de 2026. Si quieres ver esta historia ordenada junto con IPC, reajustes y herramientas prácticas, parte por la [guía UF, inflación y costo de vida](/guias/uf-costo-de-vida/). Si quieres ver cómo se conecta con créditos y deudas, también puedes complementar con la [sección Deuda y Crédito](/guias/deuda-credito/).

## Tabla de contenidos

## Qué es la UF

La **Unidad de Fomento (UF)** es un índice de reajustabilidad. El Banco Central de Chile calcula su valor en pesos a partir de la variación mensual del IPC.

El IPC sigue una canasta de referencia. Tu costo de vida puede cambiar a otro ritmo.

> **Fecha de corte del artículo: 2026-12-23.** Los valores de los ejemplos son históricos o hipotéticos.

---

## Cuánto vale la UF hoy

Consulta el valor en pesos y su fecha en el [conversor de UF](/calculadoras/conversor-uf/). El resultado principal usa la fecha que muestra la herramienta. Elegir otra fecha permite comparar la UF histórica con la de referencia, pero no cambia la conversión principal. Para un pago pasado, multiplica la cantidad de UF por el valor histórico de la fecha pactada.

→ [si3.bcentral.cl/Indicadoressiete](https://si3.bcentral.cl/Indicadoressiete/secure/Indicadoresdiarios.aspx)

El [SII también publica la serie diaria de 2026](https://www.sii.cl/valores_y_fechas/uf/uf2026.htm).

---

## Cómo se reajusta la UF

La UF no sube de forma arbitraria. Sigue una regla fija, basada en el **IPC (Índice de Precios al Consumidor)** que mide el INE cada mes.

El mecanismo funciona así:

1. El INE informa cuánto variaron los precios en promedio a más tardar el día 8 del mes siguiente.
2. El Banco Central calcula un factor diario mediante la media geométrica. Si hay 30 días de reajuste y la variación fue 0,5%, el factor es la raíz de orden 30 de 1,005.
3. Ese ajuste diario se aplica **desde el día 10 de un mes hasta el día 9 del mes siguiente**.
4. El Banco Central publica esos valores en el Diario Oficial a más tardar el día 9.

### El desfase que confunde a todos

Si la variación del IPC de enero fuera de 0,5%, el reajuste se distribuiría entre el 10 de febrero y el 9 de marzo. Hasta el 9 de febrero se aplica la variación de diciembre.

Una tasa de inflación más baja puede seguir siendo positiva. En ese caso, la UF aún puede subir.

### ¿Puede la UF bajar?

Sí. Una variación mensual negativa del IPC reduce la UF en el período correspondiente. Con una variación de cero, se mantiene.

Fuente: [Banco Central de Chile — Metodología UF](https://si3.bcentral.cl/estadisticas/Principal1/Metodologias/EMF/UF.pdf)

---

## Cómo te afecta la UF en la vida cotidiana

### Arriendo en UF

Si tu arriendo es de **12 UF mensuales** y la UF vale $40.000, pagas $480.000. Si la UF sube a $41.000, pagas $492.000 — aunque el contrato diga exactamente lo mismo.

El ejemplo supone que el contrato convierte las 12 UF al valor de cada fecha indicada. Revisa la fecha de conversión y las condiciones de tu contrato.

Por eso es importante saber el valor en UF de tu arriendo, no solo el valor en pesos del mes en que firmaste.

Si recién llegaste al país y estás arrendando por primera vez, revisa [cómo ordenar tus finanzas siendo migrante en Chile](/posts/finanzas-para-migrantes-chile/), que cubre el arriendo, la CuentaRUT y el RUT paso a paso.

**Ejemplo paso a paso:**

Supón un valor inicial **hipotético** de $35.000 por UF. El arriendo de 12 UF equivale a **$420.000**.

El [3 de agosto de 2026, según el SII](https://www.sii.cl/valores_y_fechas/uf/uf2026.htm), la UF valía **$40.844,79**. Con ese valor, 12 UF equivalían a **$490.137,48**.

**¿Cómo se calcula el reajuste mes a mes?**

Como ejercicio independiente, aplica una variación hipotética del 0,5% durante un período completo a esa base. Multiplica por 1,005 y redondea solo el resultado final a centavos. No es una proyección.

| Situación      | Valor UF      | Arriendo en pesos |
| -------------- | ------------- | ----------------- |
| Base           | $40.844,79    | $490.137,48       |
| Tras el ajuste | $41.049,01395 | $492.588,17       |
| Diferencia     |               | **+$2.450,69**    |

El valor intermedio conserva cinco decimales para mostrar el cálculo. Para un pago real usa la UF publicada de la fecha aplicable.

### Crédito hipotecario en UF

Si tu dividendo se expresa en UF, multiplica las UF de la cuota por el valor que corresponda según tu contrato. Distingue ese efecto de cualquier cambio en la cantidad de UF que debes pagar.

### Otras deudas en UF

Confirma primero la unidad en que está expresada la deuda. Si necesitas priorizar pagos con datos concretos, parte por revisar tu [Informe de Deudas CMF](/posts/informe-deudas-cmf-vs-dicom/).

---

## Conversor rápido: UF a pesos y pesos a UF

En ambos ejemplos usamos la UF del 3 de agosto de 2026 publicada por el SII.

**Pesos a UF:**
Divide el monto en pesos por el valor de la UF de referencia.
Ejemplo: $1.000.000 ÷ $40.844,79 ≈ **24,48 UF**

**UF a pesos:**
Multiplica la cantidad en UF por el valor de referencia.
Ejemplo: 15 UF × $40.844,79 = **$612.671,85**

---

## La UF y el IPC no son lo mismo

El IPC es un índice. Una variación del 0,5% indica cuánto cambió ese índice entre dos fechas.

La UF tiene un valor en pesos. Por el desfase del reajuste, comparar dos valores de la UF al cierre de meses consecutivos puede dar un porcentaje distinto de la variación mensual del IPC.

Si quieres entender la UTM, revisa [UTM en Chile: qué es y para qué sirve](/posts/utm-chile-que-es-como-funciona/). Si necesitas convertir montos en UTM, usa el [conversor UTM a pesos chilenos](/calculadoras/conversor-utm/).

---

## Preguntas frecuentes

<details>
<summary>¿Quién fija el valor de la UF?</summary>

El Banco Central de Chile, usando la metodología que establece su Compendio de Normas Financieras. No es una decisión discrecional — es una fórmula matemática aplicada al IPC que publica el INE.

</details>

<details>
<summary>¿Por qué el período es del 10 al 9 y no del 1 al 31?</summary>

Ese es el período establecido en el capítulo II.B.3 del Compendio de Normas Financieras, según la metodología del Banco Central. El cálculo usa el IPC del mes anterior al inicio de ese período.

</details>

<details>
<summary>¿La UF es lo mismo en todo Chile?</summary>

Sí. Hay un único valor de UF para todo el país en cada día. No hay UF regional ni sectorial.

</details>

<details>
<summary>¿Puedo pactar cualquier contrato en UF?</summary>

Para créditos de dinero en moneda nacional, el Banco Central describe sistemas autorizados para bancos y cooperativas y menciona también a otros colocadores, como cajas de compensación y aseguradoras. En operaciones de esa clase sin intervención de las entidades señaladas, su ficha indica que las partes pueden acordar libremente la forma de reajuste. Esta distinción se refiere a operaciones de crédito. Para un arriendo, revisa la cláusula de renta y la fecha de conversión pactada.

</details>

<details>
<summary>¿Dónde veo el valor histórico de la UF?</summary>

En el sitio del Banco Central: [si3.bcentral.cl/Siete](https://si3.bcentral.cl/Siete/) — puedes buscar valores diarios desde décadas atrás.

</details>

---

## Resumen: lo que debes recordar

- El Banco Central calcula la UF con la variación mensual del IPC.
- Se actualiza **diariamente**, del 10 de cada mes al 9 del siguiente.
- El ajuste que empieza el 10 corresponde al IPC del mes anterior.
- Para convertir una cuota en UF, usa el valor de la fecha aplicable.
- La UF puede subir, bajar o mantenerse.
- El valor oficial lo publica el Banco Central y es el mismo para todos.

Si necesitas convertir montos al instante, usa el [conversor UF a pesos](/calculadoras/conversor-uf/). Si quieres entender primero cómo se traduce esa indexación en una cláusula de vivienda, revisa [reajuste de arriendo en Chile: UF, IPC y cálculo](/posts/reajuste-arriendo-uf-ipc-chile/). Y para aterrizarlo en números, prueba la [calculadora de reajuste de arriendo](/calculadoras/reajuste-arriendo/).
