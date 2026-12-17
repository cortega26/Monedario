# ADR-20261217-stage05-functional-eligibility

Date: 2026-12-17
Status: Accepted

Aceptación expresa del propietario el 2026-12-17 para el parche SHA-256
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

La capacidad se demuestra mediante una tarea ficticia reproducible con
entrada protegida, cálculo independiente, contraejemplo y salida comprobada
externamente, más pruebas de herramientas. Se permite completar la
acreditación del perfil en el propio preflight, antes de dar acceso a
claims, sin repetir una prueba sintética equivalente. La prueba mínima
aislada nunca otorga READY. Se mantienen los cuatro registros, las pruebas
negativas y el umbral de identidad de 20261215. Si el servicio público
no usa credenciales, documentar ese hecho y exigir conexión oficial observada,
modelo y proveedor efectivos en metadatos de respuesta correlacionados
con la sesión y el proceso. Si exige acceso, usar autenticación dedicada
aislada de los hijos. Bloquear toda sustitución o ruta ambigua.

## Cotejo manual de una sola ejecución

1. **Operador.** Antes del inicio, custodiar fuera de la VM el original de
   la decisión humana, responsable, UTC, alcance, política integrada y
   revisión, candidato, mandato, versiones del anexo y cambio autorizado.
   Vincular por UUID y manifiesto SHA-256 los insumos cerrados, permisos de
   tratamiento, roles, familias, sesiones previas y conflictos con sus
   fuentes saneadas. Reservar el uso único y consumirlo al primer arranque
   formal. Nunca reusar autorizaciones. Excluir autor, implementador y
   sesiones anteriores. Preferir otra familia. Si coincide o se desconoce,
   documentar aislamiento, reimplementar y confrontar fuentes con comandos,
   resultados y pasajes. Una identidad material sin resolver bloquea.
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
   con la custodia externa y el resultado sintético. Solo con READY explícito
   del auditor y cotejo favorable registrar liberación UTC para esa sesión.
   Ante ausencia o contradicción, BLOCKED según [protocolo §1](../editorial/AI_AUDIT_PROTOCOL.md),
   sin veredicto previo a la auditoría. Al cierre comprobar continuidad,
   respuesta completa, salidas estabilizadas, manifiesto y extracción limpia.
   Preservar fuera de la VM antes de destruirla y rechazar uso formal si
   falla la cadena, sin borrar hallazgos. Referenciar desde 05, 03 y 07.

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
