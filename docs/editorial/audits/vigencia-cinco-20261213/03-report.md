# Revisión matemática · 13 de diciembre

**CONDITIONAL en los cinco expedientes.** Producto 4cb7757dddf3ab6caaf034c0018c83d80057c989 sobre ee247c0d. Véanse los archivos 05 de cada paquete. Los cinco borradores se corresponden con el producto. APV usa otra sintaxis Markdown equivalente para cuatro saltos de línea. El auditor recibió los borradores, sin acceso al checkout.

| Caso | Filas | OK en el alcance matemático | Sin verificar | Pendiente destacado |
|---|---|---|---|---|
| IPC | 17 | 7 | 10 | Probar diciembre sin comparar una expresión consigo misma |
| APV | 19 | 1 | 18 | Tramos, topes, valorización de aportes y comparación con motor |
| Arriendo | 13 | 6 | 7 | Usar dos ventanas con distinta composición |
| Depósito | 11 | 6 | 5 | Distinguir tasas simples de efectivas |
| UF | 22 | 11 | 11 | Serie oficial y distinción entre conversión actual e histórica |

## Evidencia

Claude generó el cálculo en una sesión sin edición. El coordinador ejecutó el programa y otra sesión de Claude recibió los mismos expedientes, programa y salida para emitir el dictamen. Desde este directorio, ejecutar `python3 -I evidence/calc.py.txt | cmp - evidence/math.txt`. En Python 3.13.12 se reprodujeron exactamente los bytes. Se observaron 34 comparaciones sin divergencias. Hay más de una comparación por fila en algunos casos. No equiparar OK con verificación normativa. Los estados de 02-result.json son los del auditor, sin elevarlos por controles posteriores.

El coordinador agregó después del envío de los paquetes los siguientes resultados. Quedan para contraste independiente. No se alteraron los defectos.

- evidence/calculators.txt recoge entradas y salidas Chromium locales con red externa bloqueada. DAP 1.000.000, 180 días y 8 % dio 1.039.452. Arriendo de 12 UF entre 38.500 y 40.425 dio 23.100 de diferencia. IPC 5,8 % sobre 480.000 dio 507.840. Conversor histórico del 3 de agosto de 2026 mostró 40.844,79. La conversión de 12 UF en el resultado principal usa el valor actual. APV y actualizador IPC son pruebas funcionales con datos de ejemplo, sin equivalencia acreditada con topes o índices ficticios del artículo.
- evidence/surfaces.txt enumera por slug controles fallidos, enlaces de herramientas y tipos de JSON-LD. Se comprobaron canonical, H1 único, headline, título y URL en llms-full, presencia de alt, rutas de calculadoras y ausencia de noindex. No certifica igualdad semántica de todo el texto.
- evidence/axe.txt recoge cinco páginas por dos anchos en Chromium. Axe con etiquetas WCAG 2 A, AA, 2.1 A, AA y 2.2 AA no detectó infracciones ni hubo desborde horizontal. Contraste de color indeterminado en gradientes, imágenes y solapamientos. Pendiente revisión manual.
- evidence/sources.sha256 identifica las extracciones del paquete de contraste normativo. Las extracciones no sustituyen la fuente oficial ni prueban vigencia.

El bloqueo se mantiene hasta corregir y reauditar en otro ciclo. No se modifica fecha normativa ni se solicita firma.
