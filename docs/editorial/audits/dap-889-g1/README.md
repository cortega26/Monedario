# #889 · Guarda determinista G1

Entrega de implementación pendiente de reauditoría de etapa 05. Se conserva el FAIL histórico. Sin firma humana, aceptación de ADR ni autorización de publicación.

El cambio en tests/static-analysis/dap-no-retention-surfaces.test.ts exige exactamente una entrada por ID y compara fixed con una referencia literal completa mediante toStrictEqual. La referencia se transcribió del texto contrastado. Cualquier modificación de esa afirmación requiere revisión explícita del texto y del literal. La prueba detecta diferencias, no establece la validez tributaria de una redacción futura. El resto de las guardas permanece intacto.

| Entrada en copia desechable | Antes | Después |
| --- | --- | --- |
| Original | verde | verde |
| Cada una de tres contradicciones en fixed[0] y en una nueva posición | 6 verdes indebidos | 6 rojos |
| Duplicado y división en dos elementos con igual texto concatenado | 2 verdes indebidos | 2 rojos |
| Sustitución, eliminación, falta de fixed, ID ausente o repetido | 5 rojos | 5 rojos |

La referencia tiene un elemento. No existe una permutación distinta de un singleton. La igualdad estricta de arrays compara longitud, posición y texto. La división reproduce el defecto de perder los límites de los elementos. El archivo anterior contenía dos pruebas C8/17, una para el registro y otra para el predicado retirado. La nueva usa una sola aserción de contenido sobre el registro, además de comprobar cardinalidad. Los mutantes ejecutan toda la suite del archivo en Vitest y verifican cuál prueba falló.

## Reproducción y control de cambio

Desde la raíz de cada checkout con dependencias instaladas, ejecutar el mismo scripts/mutate.py del envío con python3 y argumento before en b52e2f06 o after en e637e10f. Los JSONL de evidence contienen los resultados. Las salidas se contrastan con el control del mismo checkout. Ejecutar pnpm exec vitest run TermDeposit dap-no-retention, pnpm run test, pnpm run check:ci y pnpm run build. No se requieren cambios en src. La matriz impact.json conserva los enunciados sin heredar dictámenes. Los blobs consignados son los de la implementación inalterada.

P1 se corrige en el nuevo ZIP excluyendo SHA256SUMS de su propio listado y entregando el hash exterior por separado. P2 se corrige aquí y en evidence/surfaces.json. El RSS incluye las descripciones y enlaces de las dos guías. No reproduce la explicación fiscal completa. llms-full.txt sí incluye el texto. El archivo histórico permanece intacto.

Riesgo residual bajo para el sitio. Una edición editorial legítima bloqueará la prueba hasta revisar la referencia. Revertir únicamente el commit de prueba restaura los falsos verdes de G1. No se modifica ninguna URL ni el contenido desplegable.
