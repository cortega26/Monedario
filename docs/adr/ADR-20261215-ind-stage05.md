# ADR-20261215-ind-stage05

Date: 2026-12-15
Status: Proposed

## Decisión solicitada

Conforme a Constitución §§9–10 y al [orden de autoridad](../governance/AUTHORITY_MODEL.md),
proponemos cambiar únicamente la asignación de 05 del [pipeline §2](../../context/EDITORIAL_AI_PIPELINE.md)
y precisar cómo probarla. Requiere aceptación expresa del propietario e integración.
Hasta entonces solo ChatGPT puede asumir 05. Después podrá hacerlo también
Codex CLI con modelo GPT de OpenAI identificado y los controles siguientes.
No incluye IDE, otros agentes, proveedores compatibles ni delegación.

El [ADR de independencia](ADR-20261213-audit-session-independence.md) exige
instancias distintas y limita la plataforma. ChatGPT sigue siendo la primera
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
   por hash, permite trazabilidad sin ID interno. Si no se expone la revisión
   interna, registrar el identificador público versionado y su evidencia,
   sin inventar builds. Un selector o `-m` solo prueba la solicitud. Exigir
   corroboración del ejecutor o proveedor sobre modelo servido y origen.
4. **Revisor.** Contrastar los tres registros. Adjuntar a `evidence/` una
   copia saneada con comandos, resultados, hashes, fecha, ID y referencias
   desde 05, 03 y posteriormente 07. La infraestructura conserva fuera del
   alcance de escritura del auditor el registro inicial y los hashes finales.
   Excluir secretos, conversaciones y razonamiento privado. Ante contradicción,
   entrada inesperada, ausencia de prueba o incapacidad material, detenerse y
   aplicar protocolo §1. Distinguir impedimento operativo de colisión IND.
   Si aparece contaminación posterior, preservar el trabajo, invalidar su uso
   como prueba de independencia y exigir nueva sesión.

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
  Trabajar desde raíz Git vacía. Inspeccionar configuraciones del paquete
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
  Usa datos sintéticos y dos sondas HTTPS sin conservar cuerpos. Revisar el
  log y el código de salida. Es una prueba de componentes. No ejecutar
  expedientes en esa jaula, que comparte red y herramientas del sistema.
  Repetir en una VM gemela con el mismo perfil CLI autenticado y mandato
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
