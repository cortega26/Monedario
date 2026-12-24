# ADR-20261217-stage05-functional-eligibility

Date: 2026-12-17
Status: Accepted
Modificado por: [ADR-20261223-revision-unica-correcciones](ADR-20261223-revision-unica-correcciones.md) para correcciones de contenido publicado.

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
   fuentes saneadas. Registrar el arranque formal y el consumo real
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

Desde la integración de #923 rige la decisión del propietario del 2026-12-22.
Sustituye prospectivamente el máximo de tres intentos de la decisión del
2026-12-20. Conservar íntegros los registros, consumos y dictámenes previos.
No hay cupos por SHA ni reinicios de presupuesto al cambiar de revisión.

La autorización de cierre comprende las correcciones, pruebas, fuentes y
expedientes de #902 (`320a2fff6e235d67460ca8527b8b2ae3993ff9cd`) y
#889 (`2006b099524078dafa1e81180be8f0ea78492124`), sus revisiones derivadas
y los ciclos de 05 y 06 bajo estas reglas. Documentar la adopción en cada
expediente. No concede firma, integración de producto ni publicación.

Para cada revisión congelar el SHA completo, comparar con la anterior y
con la base autorizada, y vincular cada cambio a un hallazgo y sus pruebas.
Una corrección dentro de ese alcance conserva la autorización aunque cambie
el SHA. Si se pierde la trazabilidad, separar el cambio ajeno o solicitar
decisión sobre la ampliación. En otros expedientes aplicar este procedimiento
solo dentro de su propia autorización. Respetar límites expresos más estrictos.

En 05 mantener OpenCode Go D con DeepSeek V4.1 Flash o Claude Code nativo A
directamente ante limitaciones de seguridad, disponibilidad, compatibilidad
o capacidad de D. En 06 usar otra instancia independiente de Claude Code.
Solo suscripciones existentes, sin excedentes facturables, servicios nuevos
ni infraestructura IND adicional. Conservar aislamiento y tratamiento de datos.
Verificar disponibilidad y límites antes de cada arranque. Si no se puede
garantizar el tope de gasto, detenerse. Ninguna repetición autoriza pagos.

Cada nueva ejecución formal de 05 exige VM, UUID, sesión, registro y cotejo
nuevos. En ambas etapas conservar el consumo, los parciales y la causa de
cierre. Excluir conversaciones y razonamientos privados. No reanudar sesiones
cerradas ni recalificar resultados históricos.

## Ejecución instrumental separada en 05 y 06

Para las dos bases y sus revisiones derivadas autorizadas,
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

## Cierre y criterios de parada

1. Preparar en lote las fuentes, correcciones y entregas pendientes según
   el pipeline §9. Verificar las capacidades conocidas antes del arranque.
   Dentro de una sesión activa, atender las solicitudes del auditor antes
   del cierre siempre que sea posible. Registrar también lo no entregado.
2. Ante un bloqueo operativo sin dictamen, esperar la recuperación de cuota
   o demostrar la corrección de la causa antes de iniciar otra ejecución.
   Un cambio de UUID, de fecha o de SHA por sí solo no justifica repetir.
3. Tras FAIL o CONDITIONAL, permitir otra revisión independiente cuando
   cambie materialmente el producto o la evidencia relevante. Aplicar la
   revisión diferencial del protocolo §1, sin heredar el veredicto. Si una
   corrección de 06 afecta al producto, volver a 05 antes de repetir 06.
4. Detener los reintentos si se repite la misma causa sin progreso verificable,
   faltan pruebas materiales conocidas, se agota el presupuesto o se alcanza
   una decisión reservada al propietario. Conservar el último dictamen.
   Continuar el trabajo independiente y agrupar las decisiones restantes.
   Tras PASS de 05 avanzar a 06. Tras PASS de 06 esperar la firma humana.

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
