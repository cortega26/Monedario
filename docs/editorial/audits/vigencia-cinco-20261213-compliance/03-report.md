# Contraste normativo independiente

Producto 4cb7757dddf3ab6caaf034c0018c83d80057c989. Se usó una sesión nueva de Claude con la norma, el brief, el dossier, el borrador y el informe 05 de cada paquete. La revisión exploratoria previa había sido CONDITIONAL en los cinco por limitaciones de lectura. No se usó como aprobación. En la revisión posterior se aportaron extractos de esas fuentes. El dictamen por artículo figura en su 06-compliance.md y las afirmaciones y defectos en 02-result.json. No hay firma ni renovación de vigencia.

| Artículo | Dictamen | Defectos del informe |
|---|---|---|
| deposito-a-plazo-uf-vs-pesos | FAIL | 6 |
| que-es-el-apv | CONDITIONAL | 5 |
| que-es-el-ipc-chile-como-se-calcula | CONDITIONAL | 4 |
| que-es-la-uf | CONDITIONAL | 4 |
| reajuste-arriendo-uf-ipc-chile | CONDITIONAL | 6 |

## Procedencia de extractos

Véase ../vigencia-cinco-20261213/evidence/sources.sha256. Para BCN se usó node scripts/bcn-cite.mjs con idNorma y --art según nombre de archivo, salvo 6368 artículo 42 bis y 7147 artículos 20 L y 20 O, extraídos con --idParte 8656197, 8674934 y 8674937 respectivamente. La consulta latest del 13 de diciembre no asegura identidad con otras versiones. Se usó pdftotext -layout para el documento UF del BCCh, pp. 89–91 de la metodología del INE, p. 16 de la Circular 51 y pp. 30–31 de la guía SII. No se publican los textos completos.

Revisar cada defecto antes de otro ciclo. Las observaciones del auditor sobre fuentes no leídas o inferencias no constituyen hechos acreditados. No modificar las puertas del paquete.

## Límites del dictamen

Se conserva la clasificación que devolvió el auditor. Su criterio abreviado por severidad no reemplaza el protocolo editorial. Los cinco casos permanecen bloqueados, incluso cuando el auditor consideró resuelta alguna observación del 05. La revisión posterior debe aplicar el criterio completo, comprobar la ponderación y distinguir antigüedad total de días de retraso. No adoptar como dato verificado la expresión del informe sobre 132 días de atraso. El vencimiento registrado es 2026-09-02.

Son 20 observaciones de producto y cinco de paquete. Los informes de cálculo y Compliance tienen cobertura distinta y defectos potencialmente coincidentes. No sumar ambos como problemas únicos. Las pruebas de navegador y la salida del cálculo se adjuntan en la carpeta de la revisión matemática para el próximo contraste. La sesión de Compliance no tuvo esas salidas crudas ni acceso al motor o al build.
