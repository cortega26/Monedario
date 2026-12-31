# ADR-20261230 — Procedencia agregada de las calculadoras

Estado propuesto. Aplicar al integrar. Constitución §2 y §6, INVARIANT.PRIVACY.NO_FINANCIAL_EGRESS y ADR-20260628-first-party-analytics.

## Decisión

Solo vista, inicio, finalización y error admiten la dimensión opcional acquisition. El navegador clasifica localmente el host HTTP(S) de referencia frente a listas exactas. Envía search, assistant, internal, other o unknown. Tras navegación interna de Astro la nueva página se clasifica como internal. No se envían dominios, consultas, identificadores ni cifras. Sin almacenamiento ni asociación entre páginas. El campo es declarativo y no acredita usuarios, campañas, tráfico orgánico ni citas de IA. Una referencia ausente puede deberse a restricciones del navegador.

El Worker valida el enum y antepone acquisition=valor a las dimensiones existentes de estos eventos, separado por dos puntos si hay más campos. El signo igual no puede aparecer en los valores históricos de estos cuatro eventos. Se conserva el límite de longitud por segmento y el esquema 2. El informe agrupa por calculadora y procedencia. Las filas antiguas se cuentan como unmeasured, fuera de unknown. El coste es hasta cinco categorías por combinación nueva y la coexistencia de filas históricas durante la transición.

## Activación y reversión

Primero integrar con la emisión apagada. Desplegar el Worker compatible por separado y verificar aceptación de un evento anterior y del nuevo formato en un entorno de prueba. Solo entonces configurar PUBLIC_CALCULATOR_ACQUISITION=true y reconstruir Pages. Comprobar la primera exportación semanal frente a los totales. Para revertir apagar la variable y reconstruir primero. Conservar la lectura de ambos formatos y el Worker compatible mientras queden clientes antiguos en caché.
