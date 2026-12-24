# ADR-20261213-dap-precision

Date: 2026-12-13
Status: Proposed

## Context

MathAudit #889, D1/D2/D4. Constitución §2. La interfaz admite pesos enteros seguros y centésimas porcentuales. El saldo puede exceder Number.MAX_SAFE_INTEGER. La anualización lineal repetía la entrada bajo un nombre de tasa efectiva.

## Decision

Conservar los campos numéricos y las entradas positivas del caso de uso. Para pesos y centésimas representar los importes exactos en unidades de 1/3650000 de peso y redondear al peso al presentar, incluidos escenarios, con diferencias sobre saldos ya presentados. Los campos Number son aproximaciones. El contrato de effectiveAnnualRatePercent cambia explícitamente a la tasa compuesta anual equivalente al factor del período. Para recuperar la cifra lineal anterior usar annualRatePercent.

## Consequences

Solo CalculateTermDeposit.test.ts consumía directamente el campo en código activo. La página usa la tasa simple, la metodología selecciona interés y saldo. Los scripts históricos de auditoría quedan inalterados. El cambio semántico requiere migrar eventuales consumidores externos. No se presupone renovación bancaria.

## Alternatives considered

Un ajuste fijo de coma flotante depende de la escala. Limitar el capital reduciría el dominio. Una dependencia decimal es innecesaria para una escala fija.

## Verification

Vitest de CalculateTermDeposit y TermDepositSurfaces, Chromium y contraste racional del expediente DAP 889.

## Propuesta de cierre N1–N4 (Constitución §§2 y 4)

Caso de uso y vista comparten dominio. Capital entero de 1 a 9007199254740991 CLP, días enteros de 1 a 1095, tasa simple anual de 1 a 5000 puntos básicos. No hay consumidor que requiera el dominio anterior sin límites. Cambio incompatible para llamadas fuera de rango. Number ya convertido no conserva la escritura original. Los consumidores textuales deben pasar por parseDepositField.

Entrada decimal en dígitos ASCII sin agrupación, con punto o coma decimal, signo positivo opcional, espacios exteriores y ceros no significativos permitidos. Se admite omitir la parte entera en fracciones. Se rechazan separador final, signos negativos, exponentes, espacios interiores, valores vacíos o no finitos y todo residuo distinto de cero fuera de escala. Se valida la cadena antes de convertir los dígitos escalados. La restauración debe repetir esa validación sin reutilizar campos ausentes. Los resúmenes históricos son instantáneas, sin migración destructiva.

La fracción exacta se conserva hasta mostrar pesos. El indicador resta saldos visibles enteros BigInt. Igualdad visible implica Sin cambios. Los Number aproximados quedan acotados, positivos y finitos, incluida la TEA equivalente. No usar esos importes para presentar dinero.

Aceptación mediante Vitest determinista, navegador, contraste racional, seis superficies y CI. Riesgos de compatibilidad en clientes externos y formatos antiguos. Revertir el commit de producto en rama aislada y mantener bloqueo si hay regresión. Pendiente de decisión humana y auditoría independiente.

## Escenarios DAP y compatibilidad (P1–P3, propuesta)

Solo DAP activa las opciones tryRestore y currentSummary. Los adaptadores existentes conservan applyInputs. Cada registro con identidad reconocible se presenta desde sus tres cadenas originales, sin claves adicionales ni controles. Si hay incompatibilidad se excluye de la comparación. Se conservan las instantáneas sin migración. Los registros almacenados cuentan para el límite existente incluso si sus datos no son utilizables.

Antes de escribir se valida la terna completa y la presencia de los tres campos. Un rechazo deja los campos y la referencia del diferencial intactos, invalida el resultado guardable y oculta las acciones. Solo el cálculo completado confirma la carga. La proyección de importes usa unidades vigentes sin ejecutar acciones de interfaz. Revertir el cambio conjunto restablecería los riesgos de P1–P3.

## Integridad de escenarios A1–A3 (propuesta, Constitución §§2 y 4)

DAP guarda la representación decimal de los tres números después de validar el texto original. Los enteros seguros y centésimas en este dominio tienen representación decimal reversible sin exponente. No se recortan controles de registros históricos al restaurar.

El panel compartido guarda y elimina contra la lectura de su vista. La identidad debe ser única en la calculadora incluso frente a filas dañadas. ID vacío, colisión, revisión distinta o lectura inválida bloquean la operación. Se conserva el orden de inserción y el séptimo desplaza solo la última fila. Un exceso previo de seis impide agregar. Sin migración ni limpieza automática.

readScenarios es la lectura estricta. listScenarios conserva la vista tolerante para consultas. Las mutaciones conservan su retorno de éxito pero ahora lanzan excepción ante fallo o incertidumbre. Se contrasta el almacén antes de escribir y se exige relectura idéntica para confirmar. Una excepción posterior a setItem no prueba que no se escribió. Revisar la lista antes de reintentar. No hay rollback automático ni exclusión entre pestañas simultáneas en localStorage. Revertir conjuntamente los cambios de código reabre A1–A3 sin migrar datos.
