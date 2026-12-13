# Inventario parcial por despliegue

Alcance de #876. Solo lectura offline. En un entorno con el directorio exacto enviado a Pages, ya cerrado a escrituras y revisado como público, ejecutar desde la raíz del productor con SHA completo y UUID del despliegue acreditados externamente.

```bash
node scripts/build-deployment-manifest.mjs "$SOURCE_SHA" "$DEPLOYMENT_UUID" > "../$DEPLOYMENT_UUID.json"
```

Conservar fuera de dist junto al comprobante del despliegue. La identidad es declarada. El programa valida formato, sin autenticar el vínculo. No usar reconstrucciones ni el alias corto. El inventario de rutas editoriales no cubre assets. El digest de scripts/ci-dist-handoff.mjs identifica un intento de CI y no prueba qué bytes recibió Pages.

Se incluyen archivos regulares ordenados, SHA-256 de bytes, rutas candidatas con index.html normalizado y variante local static-file. Las reglas de _headers conservan orden, nombre y hash de valor para evitar copiar valores. Las redirecciones solo admiten rutas locales simples. No se incluyen cuerpos, comentarios, rutas del host ni variables de entorno. Revisar antes la ausencia de datos sensibles en nombres públicos. Una regla incompatible o enlace simbólico detiene la generación.

## Contraste

`compareObserved(previousBuild, before, nextBuild, after)` en el mismo módulo recibe dos manifiestos y sus dos inventarios efectivos independientes con el formato de scripts/simulate-cache-purge.mjs. Valida SHA e ID y exige al menos una observación por ruta candidata y origen de redirección. Luego delega los inventarios efectivos intactos en el simulador. La cobertura mínima no demuestra exhaustividad. Acreditar aparte estado de producción, códigos, cuerpos, cabeceras, aliases, rutas adicionales y todas las variantes antes de declarar completo un inventario efectivo. Si hay diferencias de normalización, detener el contraste y documentarlas. Nunca cambiar complete del manifiesto. Faltan dos inventarios efectivos acreditados. No habilita purgas.

## TD-0117 sigue abierto

Comparar dos builds aislados con iguales entradas y los hashes por archivo, incluidos ocultos. Ensayar una hora UTC real compartida del inicio del intento para generatedAt, distinta de la fecha de observación de los datos. Probar una versión del service worker derivada de los recursos cacheados y de la lógica de caché sin incluir su propio sello. Verificar cambio al variar un recurso con el mismo commit y actualización desde la versión anterior. Para GraficoHistorico probar ID estable por página e instancia, incluyendo dos gráficos idénticos y sus referencias SVG. Exigir cero diferencias de bytes y pruebas semánticas antes de retirar restituciones. Se mantiene #871.

Reversión mediante revert del candidato. No modifica build, CI, enlaces, contratos públicos ni configuración de Cloudflare.
