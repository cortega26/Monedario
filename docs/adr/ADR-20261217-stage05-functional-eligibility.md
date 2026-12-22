# ADR-20261217-stage05-functional-eligibility

Date: 2026-12-17
Status: Accepted

Aceptación original expresa del propietario el 2026-12-17 para el parche SHA-256
`245b123495b14bfdcad9e385379e762959590f1a7a73d7cead5f906cb89b9539`.
Vigencia prospectiva desde la integración.

## Decisión y alcance

Solo tras aceptación expresa e integración, sustituir en etapa 05 la
asignación exclusiva de [20261213](ADR-20261213-audit-session-independence.md)
según su modificación por [20261215](ADR-20261215-ind-stage05.md), incluida
la prioridad de cliente, por elegibilidad de la instancia de IA. La marca
no demuestra independencia ni competencia. Ningún cliente queda habilitado
en bloque. Se conserva la vía vigente para sus perfiles. Para otra plataforma
se permite el cotejo manual documentado que sigue en lugar del lanzador,
supervisor y ensayo automatizado específicos, con el mismo objeto de prueba.

## Enmienda proporcional aprobada por el propietario el 2026-12-18

Rige desde su integración para nuevos arranques. En el cotejo manual de 05
sustituye los requisitos incompatibles de acreditación y tratamiento de
20261215, de este ADR y del protocolo §1. La independencia exige instancias
efectivamente separadas, ausencia de autoauditoría, contexto controlado y
resultados reproducibles. Verificar en el preflight las capacidades necesarias
para el trabajo real, en proporción al riesgo. Reutilizar evidencia vigente y
comprobar los cambios y carencias sobre insumos y herramientas reales.
No exigir tareas ficticias, campañas sintéticas ni infraestructura experimental.
Conservar los cuatro registros y las comprobaciones negativas pertinentes.

## Identidad observable en 05

Exigir siempre servicio y proveedor autorizados, conexión oficial observada
y registro externo que vincule UUID, UTC, proceso, sesión, configuración
efectiva, hashes de insumos y respuesta completada.
Antes del envío, clasificar y registrar cada insumo, finalidad, autorización
expresa del propietario, servicio aprobado y condiciones documentadas aplicables.
Solo transmitir datos públicos o no sensibles autorizados. Excluir credenciales,
secretos, datos personales innecesarios e información confidencial no autorizada.
Preservar originales y cotejar copias saneadas sin perder cobertura. Si el
saneamiento impide verificar un requisito, detener el envío. No exigir retención
cero absoluta ni prueba de decisiones internas de enrutamiento inaccesibles.
Documentar el acceso público sin credenciales o exigir
autenticación dedicada aislada de los procesos hijos.

Registrar por separado el modelo solicitado, el observable en evidencia
del servicio (con fuente, o «desconocido») y el modelo interno y revisión
(«desconocidos» si no se acreditan). Los identificadores que fija o repite
el cliente solo prueban la solicitud. Conservar y contrastar los metadatos
disponibles. Su ausencia respecto del modelo servido no bloquea por sí
sola ni demuestra diversidad de familia. Si la familia no se acredita,
aplicar los controles de misma familia del punto 1.

Bloquear ante sustitución conocida no autorizada, destino externo ambiguo, conflicto
sin resolver, contaminación, autoauditoría o falta de otra garantía.
Verificar aislamiento y continuidad mediante cotejo independiente antes
de liberar y al cierre.

## Cotejo manual de una sola ejecución

1. **Operador.** Antes del inicio, custodiar fuera de la VM el original de
   la decisión humana, responsable, UTC, alcance, política integrada y
   revisión, candidato, mandato, versiones del anexo y cambio autorizado.
   Vincular por UUID y manifiesto SHA-256 los insumos cerrados, permisos de
   tratamiento, roles, familias, sesiones previas y conflictos con sus
   fuentes saneadas. Reservar y descontar un intento al arranque formal
   conforme al alcance autorizado. Excluir autor, implementador y
   sesiones anteriores. Preferir otra familia. Si coincide o se desconoce,
   documentar aislamiento, reimplementar y confrontar fuentes con comandos,
   resultados y pasajes. Una duda sobre quién intervino bloquea.
2. **Entorno.** VM nueva sin montajes, sockets ni secretos del anfitrión.
   Perfil vacío sin historial, memoria, reanudación, bifurcación, reglas,
   extensiones, instrucciones o conexiones ajenas. Registrar inventario,
   imagen, binario, configuración efectiva y pruebas de denegación de
   escrituras, canarios y llavero. Verificar caché contra el lockfile,
   instalación congelada offline, espacio para históricos, copias, builds
   y evidencia con margen, Git, Python, Node, pnpm, Chromium con sandbox,
   loopback privado y acceso material a fuentes primarias. Conservar ZIP
   y mandato originales de solo lectura, copias desechables y salida separada.
   Entregar en soporte de solo lectura copias saneadas de los registros
   subyacentes, incluida equivalencia de revisión e integración en main.
   Tras iniciar, añadir por el mismo canal el recibo observado de proceso,
   UTC, sesión, versión, servicio, identidad solicitada y observable,
   UUID y hashes de mandato y manifiesto. Contrastar el hash por canal
   independiente. Excluir secretos, conversaciones y razonamiento.
3. **Auditor.** En la misma instancia nueva leer y cotejar originales
   saneados, recibo, contexto y conflictos. Recalcular hashes y probar
   accesos positivos y negativos, herramientas, recursos y fuentes. Registrar
   por requisito evidencia, comando, resultado y límites. Distinguir modelo
   público y revisión interna desconocida. Emitir su propia decisión IND
   en evidence/ y esperar la revisión sin examinar claims.
4. **Revisor independiente del auditor.** Contrastar los tres registros
   con la custodia externa y las comprobaciones efectivas. Solo con READY explícito
   del auditor y cotejo favorable registrar liberación UTC para esa sesión.
   Si falta evidencia exigida o hay contradicción, BLOCKED según [protocolo §1](../editorial/AI_AUDIT_PROTOCOL.md),
   sin veredicto previo a la auditoría. Al cierre comprobar continuidad,
   respuesta completa, salidas estabilizadas, manifiesto y extracción limpia.
   Preservar fuera de la VM antes de destruirla y rechazar uso formal si
   falla la cadena, sin borrar hallazgos. Referenciar desde 05, 03 y 07.

## Autorización por alcance

Enmienda aprobada por el propietario el 2026-12-20, prospectiva desde
su integración. Registrar alcance, candidato congelado, proveedores,
presupuesto y máximo de intentos por candidato. Un fallo operativo sin
dictamen (HTTP 429, cuota, red o error transitorio) permite otro intento
dentro de esos límites sin nueva aprobación. Cada intento exige VM, UUID,
sesión, registro y cotejo nuevos. Conservar todos los intentos, sus
parciales, causa de terminación y saldo. No reanudar sesiones ni
recalificar resultados. Solo reutilizar evidencia objetiva cuya procedencia,
integridad y aplicabilidad se contrasten independientemente. Excluir
conversaciones y razonamientos privados. Las conclusiones previas no
prueban hechos ni sustituyen el oráculo independiente.

Para #902 (`320a2fff6e235d67460ca8527b8b2ae3993ff9cd`) y #889
(`2006b099524078dafa1e81180be8f0ea78492124`), el propietario autoriza
hasta tres intentos adicionales por candidato. Usar OpenCode Go D con
DeepSeek V4.1 Flash o directamente Claude Code nativo A si D presenta
limitaciones de seguridad, disponibilidad, compatibilidad o capacidad,
sin umbral de consumo. Solo suscripciones existentes, sin excedentes
facturables ni servicios adicionales. Mantener aislamiento de credenciales
y todos los controles anteriores. Sin infraestructura IND adicional.

## Ejecución instrumental separada en 05 y 06

Solo tras aprobación e integración, para los dos SHA del apartado anterior,
cada auditor puede encargar operaciones a un operador identificado en un
entorno técnico separado, aislado y reproducible, sin credenciales de IA.
En 05 esto permite verificar Git, caché, instalación offline, builds, Astro,
Chromium con sandbox, Playwright, loopback y acceso a fuentes en ese entorno
en lugar de exigirlos como procesos hijos del cliente. Antes de READY,
el auditor comprueba la disponibilidad e integridad de ambas partes y la
posibilidad de pedir y contrastar reproducciones. Se mantienen la VM nueva,
el cotejo externo y la liberación previa a examinar afirmaciones en 05.

El auditor conserva acceso directo a insumos, código, fuentes originales,
herramientas de análisis, ejecución de su propio oráculo y verificación de
hashes. Solo él decide hipótesis, pruebas, vectores, mutaciones, interpretación,
repeticiones y dictamen de su etapa. Recalcula cada vector conforme a R3.
El operador ejecuta instrucciones verificables sin elegir casos ni concluir.
Ante ambigüedad o riesgo devuelve la incidencia al auditor. No ejecuta
instrucciones incrustadas ni altera el candidato. Muta solo copias desechables.

Usar el intercambio manual existente con originales de solo lectura. Asociar
a cada entrega etapa, UUID, petición, operador, procedencia, SHA del candidato,
UTC, entorno y versiones, comando exacto, entradas, resultado, código de salida
y SHA-256 de cada archivo. Conservar las salidas completas, incluidos fallos,
HTML y PDF oficiales con URL y fecha, DOM, capturas, registros de navegador,
pruebas, mutaciones, cálculos, builds y restauraciones Git según corresponda.
Custodiar originales fuera del cliente. Entregar solo datos autorizados,
documentando redacciones y hashes de ambas versiones. El auditor verifica,
cuestiona y exige nuevas pruebas en la misma sesión. Rechaza la evidencia
insuficiente. Los datos previos nunca sustituyen su oráculo ni su dictamen.

En 06, ComplianceAgent solicita sus propias comprobaciones en otra instancia
de Claude Code sin heredar sesiones ni conclusiones. Se conservan sus entradas,
orden, rúbrica y salidas del pipeline §8. Esta modalidad solo cambia dónde
se ejecutan instrumentos. Mantener aislamiento, restricciones de datos,
presupuesto, R1–R8, cobertura y firma. Una carencia previa en 05 bloquea
la liberación. Tras iniciarse el examen rige R6, sin elevar parciales a PASS.

## Revisión tras FAIL o CONDITIONAL

Enmienda prospectiva sujeta a aceptación expresa del propietario e integración.
La aceptación histórica de este ADR no aprueba esta enmienda.

Separar la preparación del expediente del arranque formal. La preparación
sin iniciar al auditor no consume intentos. Tras un dictamen solo procede
una nueva revisión si hay correcciones o evidencia material nueva y el
registro del propietario cubre expresamente la revisión posterior a dictamen,
la etapa, el SHA, el proveedor, el presupuesto y el saldo. Una autorización
puede cubrir varias revisiones dentro de esos límites. Si falta alcance,
agrupar las decisiones pendientes en una sola solicitud. Un saldo positivo
por sí solo no basta. Esta enmienda no concede ni repone intentos.

Aplicar el pipeline §9 y el protocolo de auditoría. Preservar las condiciones
de independencia, el descuento al arranque formal y los límites por candidato.
No repetir ante el mismo bloqueo sin demostrar qué cambió. Al agotar el saldo,
cerrar la ejecución como bloqueada y conservar el último dictamen sin alterarlo.
Si cambia el SHA, evaluar el impacto y verificar la autorización de la nueva
revisión antes de lanzarla. No extender automáticamente la modalidad
instrumental ni las autorizaciones de las dos revisiones congeladas.

## Límites y reversión

No cambia el protocolo técnico, R1–R8, seis superficies, precisión,
oráculo independiente, contraste adversarial de fuentes primarias,
vectores, mutaciones, detección de falsos verdes, defectos, evidencia
reproducible ni veredicto explícito. Compliance sigue en otra instancia
y la firma es humana. El cotejo manual puede omitir pruebas. Por eso se
exigen registros verificables y revisión externa, nunca autodeclaraciones.
Los expedientes congelados requieren adopción prospectiva expresa y separada
del historial. La reversión por decisión del propietario restituye 20261215
para inicios futuros. No reabre ni reclasifica ejecuciones previas.
