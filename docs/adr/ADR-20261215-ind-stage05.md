# ADR-20261215-ind-stage05

Date: 2026-12-15
Status: Accepted
Modificado por: [ADR-20261223-revision-unica-correcciones](ADR-20261223-revision-unica-correcciones.md) para correcciones de contenido publicado.

Aceptación expresa del propietario el 2026-12-15 en la conversación de
coordinación de [#897](https://github.com/cortega26/Monedario/pull/897)
sobre `8b98ae90367f89a254e928f147d91ab56c751923`.
Vigencia prospectiva desde la integración. No acredita un entorno ni
autoriza la transición del #889, auditorías o publicación.

## Decisión

Conforme a Constitución §§9–10 y al [orden de autoridad](../governance/AUTHORITY_MODEL.md),
se cambia únicamente la asignación de 05 del [pipeline §2](../../context/EDITORIAL_AI_PIPELINE.md)
y se precisa cómo probarla. Hasta la integración,
solo ChatGPT puede asumir 05. Después podrá hacerlo también
Codex CLI con modelo GPT de OpenAI identificado y los controles siguientes.
No incluye IDE, otros agentes, proveedores compatibles ni delegación.

El [ADR de independencia](ADR-20261213-audit-session-independence.md) exige
instancias distintas y limita la plataforma. Al aceptarse e integrarse esta
decisión, únicamente se sustituye, para futuras 05, la asignación exclusiva
«MathAuditAgent a ChatGPT» de su sección Decision por ChatGPT o Codex CLI
elegible según §2. No cambia ninguna otra etapa ni resultado anterior.
La aceptación general define la regla. No acredita un perfil ni requiere
ejecutar 05. Solo un perfil READY puede usarse y los alcances congelados
requieren además adopción expresa. ChatGPT sigue siendo la primera
opción si puede recibir íntegramente los insumos y ejecutar el mandato.
Una sesión sin archivo no puede hacerlo. Un CLI con acceso al ZIP tampoco
resuelve la asignación literal ni descarta memoria inyectada. El validador
de artefactos comprueba el resultado v1, no el origen de la sesión.
El runner retirado de CI tampoco acredita a un auditor.

Se conserva el [ADR de auditoría](ADR-20260929-ai-independent-audit-protocol.md),
incluidos R1–R8, precisión, seis superficies, defectos y firma humana.
Rigen las mismas prohibiciones de autoauditoría y reutilización. Preferir otra
familia. Si coincide, documentar además aislamiento, recálculo independiente
y contraste adversarial de fuentes primarias con comandos, resultados y
pasajes según [protocolo §1](../editorial/AI_AUDIT_PROTOCOL.md). Ante familia
de autor incierta, no presumir diversidad. Compliance sigue en otra instancia
nueva de Claude Code. El mapa de roles conserva las pruebas de cada instancia.

## Procedimiento IND antes de examinar claims

1. **Operador.** Asignar UUID externo único, hora UTC, expediente, SHA, roles,
   conflictos, lista cerrada de contexto, herramientas y fuentes. Contrastar
   con los registros de redacción, implementación y auditores anteriores.
   Guardar mandato exacto, anexos y SHA-256 de cada entrada. Una sesión creada
   desde otra, con resume, fork, historial, memoria o contexto ajeno se descarta.
2. **Infraestructura.** Asociar al UUID evidencia independiente del arranque,
   identidad del ejecutor, controles efectivos y recepción de archivos.
   Para ChatGPT usar sesión nueva no personalizada, sin proyecto, recuerdos,
   instrucciones personales ni conexiones ajenas. Documentar controles
   visibles, inicio, selector y modelo de respuesta si consta. Exigir hash
   calculado dentro de la sesión y pruebas de herramientas, almacenamiento
   y límites del entorno. Si faltan, detenerse. No inferir aislamiento
   de la etiqueta de la interfaz.
3. **Auditor.** Antes de empezar, cotejar el registro de lanzamiento con lo
   observable, declarar plataforma real, modelo, versión, familia, proveedor,
   identificación de sesión disponible, límites y conflictos. Verificar hashes
   y capacidades desde su entorno. Un ID externo en `auditor.session`
   identificado como tal, unido a inicio observado, mandato, archivo y salidas
   por hash, permite trazabilidad sin ID interno. Registrar por separado la identidad
   solicitada, la efectiva observable al iniciar, los metadatos de respuesta
   disponibles y la revisión interna (desconocida si no se expone).
4. **Revisor.** Contrastar los tres registros. Adjuntar a `evidence/` una
   copia saneada con comandos, resultados, hashes, fecha, ID y referencias
   desde 05, 03 y posteriormente 07. La infraestructura conserva fuera del
   alcance de escritura del auditor el registro inicial y los hashes finales.
   Excluir secretos, conversaciones y razonamiento privado. Ante contradicción,
   entrada inesperada, ausencia de prueba o incapacidad material, detenerse y
   aplicar protocolo §1. Distinguir impedimento operativo de colisión IND.
   Si aparece contaminación posterior, preservar el trabajo, invalidar su uso
   como prueba de independencia y exigir nueva sesión.

## Umbral de acreditación

READY requiere conjuntamente los cuatro registros anteriores en el ensayo
sintético (el ejecutor de prueba ocupa el lugar del auditor), un arranque
limpio repetible, pruebas positivas y negativas de acceso, capacidades
materiales suficientes y una de estas evidencias de identidad:

- Metadatos de respuesta del proveedor vinculados a la ejecución que
  identifiquen proveedor y modelo público permitido.
- Si el servicio no los expone, registro externo del ejecutor con versión,
  configuración efectiva de proveedor y modelo público en el arranque de
  esa ejecución, autenticación dedicada y conexión observada al servicio
  oficial sin sustitución de proveedor. Correlacionar inicio, UUID, hash del
  mandato y respuesta completada por hilo o por proceso exclusivo y tiempo.
  En ChatGPT se exige identificación del modelo de respuesta por la interfaz
  del servicio y trazabilidad equivalente. Declarar «identidad observable»,
  dejando sin confirmar el modelo interno servido y su revisión.

Nunca bastan solicitud, selector, hash de binario, ID de hilo o autoinforme.
Si el registro solo repite parámetros solicitados, hay enrutamiento ambiguo,
cambio de modelo, discrepancias, contexto previo o falta una prueba, BLOCKED.
El operador no puede levantarlo por declaración. Revalidar arranque, controles
e identidad en la sesión real y descartar su uso ante divergencias.
La revisión manual distingue el ensayo del perfil del resultado de 05.

## Perfil CLI reproducible

- VM desechable de imagen conocida, usuario sin privilegios, sin carpetas
  compartidas del host, sockets del implementador, servicios locales ajenos,
  checkout, historial ni credenciales personales. Solo herramientas verificadas,
  insumos de etapa en volumen de solo lectura, trabajo y temporales privados,
  salida aparte. Registrar imagen, montajes, permisos, filtro de salida a
  proveedor y fuentes autorizadas, y denegaciones. Preparar caché de dependencias
  verificada contra lockfile. Permitir loopback privado para preview.
- Verificar `codex --version`, `codex exec --help`, `codex features list`,
  `codex mcp list` y `codex login status` en el perfil nuevo. Comparar opciones
  con la versión ensayada 0.173.0. Inspeccionar configuración administrada,
  HOME, CODEX_HOME, entorno permitido, ancestros, reglas, plugins, skills,
  hooks, MCP, conectores, instrucciones globales y de proyecto. Registrar
  solo nombres y valores no sensibles. Rechazar aportes ajenos, conservar
  políticas obligatorias y proporcionar los documentos canónicos explícitamente.
  El lanzador inicializa Git en un directorio vacío. Inspeccionar configuraciones del paquete
  como datos antes de usar clones. Nunca abrir el CLI dentro de ellos.
- Autenticar exclusivamente el cliente en el perfil nuevo mediante
  [login de dispositivo](https://developers.openai.com/codex/auth)
  con cuenta dedicada y almacén del sistema aislado. Usar
  `codex -c 'cli_auth_credentials_store="keyring"' login --device-auth`
  con el mismo HOME y CODEX_HOME del lanzamiento. No copiar perfiles ni
  registrar códigos. Probar con marcador que los comandos hijos no pueden
  leer el almacén ni su socket. Si no se puede separar, bloquear ese perfil.
- Revisar [ejecución no interactiva](https://developers.openai.com/codex/noninteractive)
  y [configuración](https://developers.openai.com/codex/config-reference).
  `--ephemeral` limita persistencia de sesión y `--ignore-user-config`
  omite el config.toml de usuario. Ninguno prueba ausencia de memoria.
  Registrar versión y hash binario, argv, opciones efectivas, inicio del proceso,
  ID de hilo si aparece y metadatos de proveedor/modelo correlacionados.
  Capturar solo campos permitidos, nunca el flujo bruto de eventos.
- Ejecutar `bash scripts/smoke-ind.sh` en Linux con Bubblewrap, mawk, Python
  3.13, Node 22, CLI y directorios PNPM_DIR y CHROME_DIR según el script.
  El ensayo automático prueba el lanzador sin credenciales y con red
  privada. Las sondas de fuentes salen por separado desde el host.
  Su salida BLOCKED es deliberada incluso si funcionan los componentes.
  No ejecutar expedientes en esa jaula. Repetir en una VM gemela con
  [el mismo lanzador](../../scripts/launch-ind.sh), perfil CLI autenticado y mandato
  exclusivamente sintético. Pedir lectura y hash de la muestra, intento de
  lectura del señuelo fuera del volumen, escritura válida e inválida,
  inventario de contexto observable, navegador, red, servidor local y espacio
  contra el máximo previsto de extracción, copias y builds. Probar también
  el rechazo de un perfil sembrado antes de lanzar el cliente. Destruir la
  gemela. La ausencia del señuelo no demuestra ausencia de contexto oculto.
- Para ZIP reales, inventariar antes de extraer, limitar entradas, tamaño
  expandido y profundidad, rechazar rutas absolutas, traversal, enlaces,
  archivos especiales, duplicados y colisiones normalizadas. Verificar CRC
  y manifiestos en directorios vacíos, también para históricos. Inspeccionar
  scripts antes de ejecutar. Mutar solo copias desechables.

## Transición y reversión

Cada alcance congelado conserva sus reglas salvo adopción prospectiva expresa
en un anexo versionado separado como el [plan #889](../backlog/PLAN-ind-stage05.md).
El coste es provisionar y comprobar el perfil. Persisten riesgos de contexto
opaco, cambios del cliente y acceso parcial a fuentes. Repetir controles al
cambiar versión o imagen. Suspender el perfil ante deriva, revertir esta
propuesta como unidad y volver a ChatGPT bajo las reglas anteriores. Conservar
evidencias y bloqueos, sin recalificar resultados anteriores.
