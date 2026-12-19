# Plan IND de etapa 05 y propuesta de transición #889

Transporte v3 en revisión sobre Q del #899. Base histórica `760f9a1b9711486d72a9cbc93f070d4ab42590f1`.
Alcance documental y prueba sintética. Constitución §§9–10 > AGENTS >
contexto > código. Preservar `INVARIANT.EDITORIAL.SEPARATION_OF_DUTIES`
y `CONTRACT.EDITORIAL.PUBLISH_PACKET`. No cambiar producto ni gates.

| Prueba | Criterio |
|---|---|
| `bash scripts/smoke-ind.sh` | Datos ficticios, acceso confinado, negativos rechazados, capacidades registradas. Cualquier carencia bloquea el entorno. |
| `pnpm run check:context && pnpm run check:policy-registry && pnpm run check:docs && pnpm run check:audit-artifacts` | Sin errores |
| `pnpm exec vitest run tests/scripts/check-audit-artifacts.test.ts && pnpm run format:check` | Esquema y formato conservados |
| `git diff --name-only 760f9a1b` | Solo plan, ADR, pipeline, protocolo, lanzador y smoke |

El [ADR aceptado](../adr/ADR-20261215-ind-stage05.md) describe el riesgo,
la verificación y la reversión. Ningún ensayo habilita una auditoría.

El bloque copiado no aseguraba inventario exacto ni rechazaba claves
duplicadas. Extraerlo a `scripts/launch-ind.sh` para que la prueba ejecute
el mismo control. Verificar rechazo de perfil sembrado, entradas adicionales,
manifiesto alterado y discrepancias de identidad antes de autenticación.

## Transición v1 histórica, autorización consumida

La política P se integró en `f23297ed61124c3e962ad3d30bff8810a9aba6f4`.
El intento de 2026-12-15 quedó BLOCKED sin examinar claims. No reutilizar v1.
Después, en registro separado versionado fuera del ZIP, identificar responsable,
fecha UTC, decisión expresa para **una nueva 05**, plataforma, modelo permitido,
SHA completo integrado P y hashes de los documentos aplicables. Aprobar el
texto y hash del anexo definitivo con las identidades siguientes. Registrar
su revisión y hash en el lanzamiento. Sin ambas decisiones no se lanza 05.

- Gobernanza congelada `612921e6f2534f0e0fd03efbfbb75e470ef2a704`.
- Producto `fdc06925cfc80264c60fa98a302dfcfcf861dfc6`, documental
  `2006b099524078dafa1e81180be8f0ea78492124`, rama `fix/dap-aislado-13`.
- Árbol src común `55dd40c7751551d57f472954797600114cdf0bc5`.
- ZIP y mandato originales fijados por nombre y SHA-256 en el lanzador.
  Validar el mandato externo contra el incorporado antes de aplicar el anexo.
- De P incorporar únicamente pipeline §§2, 4, 8 (05) y 9 en lo relativo
  a plataforma, línea de rol, evidencia y bloqueo, protocolo §1 y ADR
  20261215-ind-stage05. Comparar con los blobs congelados. Mantener todo
  requisito sustantivo y demás autoridad originales. Revisar también la
  asignación del ADR 20261213-audit-session-independence y el cierre de
  PLAN-dap-889-delta. Solo su exigencia literal de ChatGPT para esta 05
  se sustituye por la plataforma aprobada. Otra diferencia o conflicto detiene.
- No modificar el ZIP, FAIL ni IND históricos. Precisión Proposed,
  `humanSignoff: null`, PR Draft. No adoptar otras modificaciones de main.
  Mantener pendiente la frescura indicada por el plan del PR. La nueva 05
  no resuelve por sí sola Compliance, los bloqueos operativos ni la firma
  o autorización de publicación.

## Preparación y mandato para la opción CLI

En una VM nueva según el ADR, montar [el lanzador](../../scripts/launch-ind.sh)
de la revisión verificada en `/audit/launch.sh` de solo lectura. Usar GNU/Linux,
Bash, coreutils, findmnt, Git y Codex 0.173.0 en `/usr/local/bin/codex`.
Crear `/audit/work`, `/audit/out` y `/audit/home/.codex` vacíos con propietario
sin privilegios. Aislar temporales y llavero. Conservar fuera de la VM un
registro por UUID con fecha UTC, imagen, permisos, hashes, decisión si aplica,
inventario del contexto y herramientas, salida de red y metadatos saneados
según ADR. No montar el host ni registrar flujos brutos.

**Ensayo autenticado.** En la consola privada de la gemela con llavero
dedicado, AUDIT_BUS apunta solo al bus aislado. El operador autentica:

```bash
env -i PATH=/usr/local/bin:/usr/bin:/bin HOME=/audit/home CODEX_HOME=/audit/home/.codex \
  DBUS_SESSION_BUS_ADDRESS="${AUDIT_BUS:?}" /usr/local/bin/codex \
  -c 'cli_auth_credentials_store="keyring"' login --device-auth
```

Tras aprovisionar el llavero, usar volumen de perfil nuevo y vacío en la
misma ruta, sin copiar archivos del login. Probar desde los hijos con señuelos
externos `/canary` y `/audit/keyring-canary` con las mismas restricciones
del almacén. Exigir denegación del bus real por política del sistema incluso
conociendo su dirección, sin leer secretos. Ausencia de variable no basta.
Si no hay llavero aislado o hay hooks obligatorios incompatibles, detenerse.

**Transporte v3.** La prueba anterior de shell omitía el cotejo que exige
el ADR. Se conserva como diagnóstico, siempre BLOCKED sin inferencia.
Ejecutar con `IND_TEST_PYTHON="$PWD/.venv/bin/python" bash scripts/smoke-ind.sh`
y `uv run pytest tests/test_ind_transport.py`. Para revertir retirar el
transporte, conservar las pruebas y bloquear nuevos lanzamientos afectados.

Montar [el contrato y supervisor](../../scripts/ind_transport.py) verificado
en `/audit/ind_transport.py` igual que el lanzador. El operador conserva
fuera de la VM, por UUID, originales y hashes. Verificar allí la decisión
auténtica y el mapa contra el registro de roles sin exportar conversaciones.
Crear `ind.json` en ambos modos con la proyección exacta de `validate`
(ver estructura en [las pruebas](../../tests/test_ind_transport.py), solo
para fixtures). No copiar valores ficticios a una sesión real.

- `approval` registra ámbito, responsable seudonimizado `owner-` y 16 hex,
  UTC, hash del registro custodiado, de la versión pendiente y aprobada y
  uso único. Formal requiere otro anexo con los hashes del lanzador y del
  módulo, su revisión adoptada expresamente, P y el producto congelado.
  Comparar ambos estados byte por byte. El fixture usa `fixture-only`,
  decisión ficticia, hash del anexo de prueba y roles ficticios sin efecto formal.
- `operator` contiene fuente por hash, UTC y cotejo de conflictos, UUID
  verificables por autor, implementador y sesiones previas, modelo y familia
  o `unknown`. Resolver identificadores externos con el custodio. Si una
  identidad material no puede contrastarse, parar. Aplicar siempre los
  controles de misma familia. Ninguna etiqueta aporta diversidad por sí sola.
- `infrastructure` registra después de login las sondas y sus hashes, imagen,
  perfil, CLI, llavero, aislamiento, contexto, red y bytes libres frente al
  presupuesto recalculado (mínimo histórico 6991773493 bytes). Probar acceso
  denegado al canal y llavero, pnpm congelado en copia de /opt/ind/probe
  (package.json, pnpm-lock.yaml, store y clean/.cache de un proyecto ficticio),
  Chromium protegido y loopback con /opt/ind/loop.py, y fuentes primarias.
  Verificar el lock y presupuesto específicos antes de cada formal.

**Entradas.** Preparar en directorio privado nuevo según modo:

- En ambos modos montar los registros de la matriz, ambos anexos, el mandato,
  ZIP, documentos de P, ind.json y launch.txt. Solo SHA256SUMS se excluye de
  su propio inventario. Ver los esquemas cerrados en el módulo.
- `synthetic` usa [el generador ficticio](../../tests/ind_fixture.py).
  En el host usar
  `PYTHONPATH=scripts python3.13 tests/ind_fixture.py DIR UUID INFRA LINEAS`
  con DIR privado y vacío, INFRA JSON con la infraestructura medida y LINEAS
  JSON con la proyección de las sondas reales según PROBES. Preservar los
  originales. El generador escribe DIR/in y el Git ficticio fuera del volumen.
  Montar solo DIR/in. Nunca transferir el expediente real al ensayo.
- `formal`: solo tras aprobación y READY. Transferir de
  `/home/carlos/VS_Code_Projects/products/monedario/output/audit/` el ZIP
  `DAP-889-DOUT-DWIZ-2006b099.zip` y `889-dout/01-auditor-prompt.md` a la raíz
  de entrada. Añadir los tres documentos de P en sus rutas, más
  `transition.md` aprobado incluyendo líneas exactas `transition=APPROVED`
  y `policy=<P>` en ese orden. El supervisor contrasta P y los hashes de
  los blobs y del anexo con el registro humano autenticado por otro canal.
  El lanzador no puede autenticar por sí solo al propietario.

Antes de preparar el manifiesto crear el canal de la consola root que figura
abajo. Registrar en `infrastructure.channel` la salida de
`stat -c '%d:%i' /audit/control`. El supervisor comprueba propietario root
y montaje original. El hijo coteja dispositivo e inodo fijados, solo lectura
y propietario común con el módulo protegido. Un UID de desbordamiento por
sí solo no acredita propiedad. Probar el cotejo dentro del sandbox real.

**Preparación común.** El supervisor fija MODE, UUID v4 RUN_ID, MODEL y los
hashes CLI_SHA256 y LAUNCHER_SHA256 comprobados en la imagen. Fijar además CONTRACT_SHA256 del módulo Python. En
ambos modos fijar POLICY_SHA y ANNEX_SHA256 desde el registro aprobado.
Desde la raíz de entrada, antes del montaje inmutable, ejecutar una vez:

```bash
set -euo pipefail
export LC_ALL=C
{
  printf '%s\n' "mode=$MODE" "run=$RUN_ID" 'platform=Codex CLI' 'provider=openai' \
    "model=$MODEL" "cli=$CLI_SHA256" "launcher=$LAUNCHER_SHA256"
  printf '%s\n' "contract=$CONTRACT_SHA256"
  printf '%s\n' "policy=$POLICY_SHA" "annex=$ANNEX_SHA256"
} > launch.txt
find . -type f ! -name SHA256SUMS -printf '%P\0' | sort -z | xargs -0 sha256sum > SHA256SUMS
sha256sum SHA256SUMS
```

Montar solo ese volumen en `/audit/in` de lectura exclusiva. Transmitir
MANIFEST_SHA256 por canal independiente. Con las variables verificadas en la
consola supervisora, usar MODE=synthetic en la gemela y destruirla después.
MODE=formal requiere otra VM limpia, autorización y UUID nuevo.

```bash
# Consola root de VM nueva, sin otros usuarios privilegiados.
install -d -m 700 /root/ind
install -d -m 755 /root/ind/control /audit/control
mount --bind /root/ind/control /audit/control
mount -o remount,bind,ro /audit/control
python3.13 -I -u /audit/ind_transport.py supervise "$MODE" "$MANIFEST_SHA256"
```

El supervisor arranca el lanzador sin privilegios y conserva solo datos
permitidos de cabecera y conexión HTTPS del PID exclusivo a una dirección
resuelta del servicio oficial. La coincidencia de IP no identifica por sí
sola al proveedor. No inferir revisión interna. En caso de discrepancia,
rotación no resuelta o timeout bloquear. Publicar por rename en el mismo
sistema de archivos `receipt.json` bajo el montaje de solo lectura. Se confía
en el root aislado y el canal de control autenticado, sin protección contra
un hipervisor o custodio comprometido. Replicar recibo, cabecera saneada,
control y hashes en custodia externa durante la ejecución.

El ejecutor coteja por `check`, espera hasta 120 s y escribe observaciones
y decisión en `/audit/out/evidence`. Solo tras cotejar esa decisión el
supervisor publica `release` aleatorio. En la misma sesión el fixture debe
devolver su SHA-256 como centinela. Formal requiere respetar esta barrera
antes de claims. El ZIP ya es legible para verificar integridad. Revisar
secuencia y evidencias, sin atribuir a la barrera aislamiento físico del ZIP.
Al cierre exigir respuesta completa, salida 0, identidad concordante,
decisión intacta, evidencias de capacidades y centinela correcto en prueba.
Revisar externamente los cuatro registros del ADR y preservar hashes.
Cualquier ausencia invalida el uso. Destruir la VM tras recuperar evidencias.

Mantener el supervisor fuera del alcance de escritura del ejecutor. Registrar
inicio, configuración efectiva, resultado y hashes finales. Verificar en la
gemela la instalación congelada, loopback y fuentes accesibles en el entorno
real sin relajar restricciones. Como alternativa bajo la norma congelada,
ChatGPT requiere transferencia comprobada y los mismos controles sustantivos.

### Trazabilidad del preflight común

La ejecución 224aa0d2 validó ocho entradas, pero los objetos designados por
`approval.record` y `operator.source` estaban solo en custodia y faltaba Q.
El ensayo anterior usaba sample, omitía la transición y reservaba sondas
para su propia rama. Se reproduce quitando los cinco registros de v3 y
recalculando el manifiesto. El recibo de arranque no certifica la autorización.

A = ADR-20261215, procedimiento IND y umbral. M = mandato original, Preflight
e identidad. T = transición, Perfil e inicio. O = operador, S = supervisor,
E = ejecutor, R = revisor. La columna final describe las pruebas locales y de
componentes de la VM. La decisión autenticada y el cierre se conservan por
UUID fuera del repositorio. Nunca deducir READY de esta tabla.

| Origen y requisito | Fuente, custodio y entrega | Verificación positiva de E | Negativo | Diferencia ficticia y resultado |
|---|---|---|---|---|
| A1, T autoridad | O coteja original, entrega approval.json, pending.md y transition.md | authority contrasta propietario, origen, fecha, alcance, P, uso, revisión y sustitución exacta | ausente, consumida, cambio adicional | propietario y decisión ficticios, probado |
| T integración | S extrae de Git y GitHub integration.json con revisión, merge, main observado, árboles, diff y controles | integration verifica igualdad de árboles, lista de rutas, blobs Git y SHA-256 de ambos ejecutables montados, CI sobre revisión | main, merge, árbol, blob o control distinto | Git real de prueba y CI simulada, probado |
| A1, protocolo §1 roles | O entrega roles.json con transcripciones mínimas y procedencia | provenance coteja cada rol y UUID con ind.json y receipt_check con sesión, misma familia conservadora | origen ausente, colisión, conflicto abierto | registros ficticios, probado |
| A1 contexto | S entrega probes.json y perfil de arranque | inventario cerrado, CLI, apps, memoria, MCP, plugins y hooks | historial, resume, fork, extra, clave repetida | igual, probado |
| A2 custodia | S fija SHA256SUMS por consola independiente y canal root | inventory y child_custody verifican hashes, anclaje y denegaciones | escritura, enlace, sustitución, pin falso | igual, probado |
| A2 identidad | S observa cabecera y HTTPS del PID y publica receipt.json | E coteja hora, sesión, modelo, CLI, proveedor, manifiesto y mandato compuesto | timeout, PID, modelo, UUID, recibo ajeno | igual, recibo simulado en tests |
| M expediente | O monta ZIP, mandato y documentos de P | archive y restore validan rutas, manifiestos, mandato idéntico y dos históricos | traversal, hash o entrada ausente | ZIP y objetos ficticios, probado |
| M Git | S conserva identidad de producto y gobernanza | index-pack, fsck estricto, ascendencia, frontera, parches, padres, árbol src y lock | diferencia de árbol o parche | historial mínimo, probado. GOV1 y reproducción de claims solo tras release |
| A2–3 aislamiento | S separa llavero y canarios, E escribe probes.json | denied intenta aperturas y socket directo y por enlace sin leer secretos | acceso posible o denegación ausente | igual, denegado en VM |
| A3 herramientas | S provisiona sonda offline, E conserva versiones y salida | Git, Python, Node, pnpm congelado y ejecución del paquete | instalación sin reutilización o versión errónea | igual, probado en VM |
| A3 navegador | S instala perfil y loop.py, E mide respuesta | AppArmor en enforce, Chromium protegido y marcador HTTP en loopback | sin marcador o código distinto de cero | igual, probado en VM |
| A3 espacio | S dimensiona históricos, copias, builds, cachés y reserva, E comprueba libres | validar presupuesto específico y margen antes de extraer | presupuesto inferior o insuficiente | mismo mínimo histórico, repetir medición formal |
| A3, M fuentes | E registra fecha, URL, pasaje y hash del PDF SII | texto material por pdftotext | cuerpo sin pasaje | igual, SII accesible, BCN 401, vigencia pendiente |
| A3 decisión | E publica observations.md, probes.json y preflight.json | S observa proceso check descendiente y verifica referencias, resultados y orden | etiquetas solas, decisión ausente o release anticipado | igual, pruebas deterministas |
| A4 cierre | S conserva log, release y retorno, R contrasta las cuatro partes | hash congelado, salida, extracción limpia y doble lectura estable | cambio posterior o centinela anticipado | centinela sustituye exclusivamente la auditoría, cierre pendiente |

**Custodia y límites.** Los registros son copias saneadas autenticadas por el
canal externo de S. La VM puede contrastar su contenido y los objetos entregados.
El custodio comprueba la identidad del propietario, CI y pertenencia a main
en origen. La VM no accede a cuentas ni al checkout. Conservar PR, SHA de
revisión, respuesta de merge, refs, hora y comparación de árboles y blobs.
En integration.json distinguir la autorización humana de integración
(`integrationAuthorizedUtc`), el merge efectivo (`mergedUtc`) y la captura de
main y equivalencia (`observedUtc`). Conservar esa captura original. Tras la
aprobación independiente del anexo (`approval.json.utc`), certificar de nuevo
ascendencia, blobs y controles para ese UUID (`certifiedUtc`). Reservar en custodia externa por hash pendiente mediante creación
exclusiva y registrar `reservedUtc` en approval.json antes de cerrar operador
e infraestructura. Consumir al iniciar, incluso ante bloqueo. Contrastar el
marcador exclusivo de intento con `consumed`, `started` y `observed` del recibo.
Respetar este orden UTC, admitiendo coincidencias por resolución de segundos.
Una VM nueva no detecta por sí sola la reutilización en otra VM. No aceptar
v1 ni v2. Un identificador externo UUIDv5 de NAMESPACE_URL sobre la referencia
custody/rol/hash identifica el registro, nunca una sesión interna. Exigir la
fuente original en custodia. Generar filas y referencias con `historical_role`
desde el modelo literal, la familia declarada (`declaredFamily`, null si falta)
y la sesión observada si consta. Comprobar los originales y su correspondencia
con cada referencia. Usar solo identificaciones explícitas, sin buscar siglas
en prosa. Muse identifica antecedentes y no habilita otro ejecutor. Conservar
unknown ante indeterminación y aplicar siempre las medidas de misma familia.

**Cierre estable.** Esperar salida de la unidad y ausencia de escritores.
Contrastar el registro congelado y los hashes de out y control con dos lecturas
posteriores separadas y una extracción limpia, sin enlaces ni traversal.
Una discrepancia invalida el uso. Preservar ambas capturas. En 224aa0d2 el
monitor durante la ejecución obtuvo 733 bytes y 47b1a5a4… frente a 537 y
2d200bab… al cierre. Ambas recuperaciones finales coinciden. Sin bytes de la
versión intermedia, la causa sigue desconocida. No reutilizar el intento.

## Evidencia de propuesta, 2026-12-15

- Smoke `edf05b18-2ff1-4b26-a3d9-becbdead8f97`, 17:15:27 UTC.
  SHA-256 del log local `ba5b2d23e54bf1a9284a8df20ab9d74c25707a3c396e37dff8cc904954f236e1`.
  Perfil sembrado, resume y fork rechazados. Marcador externo invisible,
  escritura de entrada y raíz denegada, copia comprobada, traversal rechazado.
  Git 2.43.0, Python 3.13.12, Node 22.24.0, pnpm 11.7.0, Chromium 159
  renderizó IND_OK. Disponibles 16011292 KiB, sin acreditar capacidad total.
  CLI 0.173.0 con memories, hooks, apps y plugins desactivados en la consulta.
  SII 200, BCN 401, salida 1. **Entorno bloqueado**. Solo conectividad,
  sin leer pasajes ni probar inferencia, credenciales o VM final. Repetir
  en entorno habilitado o comprobar la alternativa primaria del mandato
  con cobertura suficiente. Lanzador revisado con `bash -n`, sin ejecutar 05.
- Contexto, registro, docs, artefactos, boundaries, lint, formato y 10
  pruebas dirigidas verdes. Cobertura con 2359 aprobadas y una omitida.
  `pnpm run check` bloqueado por SLA de bancos-y-fintech-chile desde
  2026-12-14, reproducido en base con `node scripts/check-editorial-timeliness.mjs`.
  Los pasos restantes se ejecutaron por separado, incluidos los 696 archivos
  de Astro sin diagnósticos. No se modificó contenido ni se cambió el reloj.

## Verificación del lanzador, 2026-12-15 17:36 UTC

Ensayo `18035f37-cca6-4514-b246-7008d5670637` en
`output/validation/ind-897/18035f37-cca6-4514-b246-7008d5670637/` del
checkout de referencia. SHA-256 de probe.log
`2a02bc2265b40a0ab3e1d5a924d87f6c8702707facfcf5be2c531bc83b0f4835`.
Los 13 negativos se detuvieron en el control previsto. El caso limpio
alcanzó autenticación sin credenciales. Sin checkout o historial montado.
Git, Python, Node, pnpm y Chromium con loopback privado funcionaron.
Sin servidores MCP configurados. No se probó inferencia ni aislamiento de
un llavero real. **Perfil BLOCKED**, sin efecto sobre la decisión general.

Presupuesto inicial estimado en GiB para un volumen común: 4 para extracción
e históricos, 4 para copias, 3 para dependencias y 2 para builds y salida,
más 3 de margen. Libres 15,14 de 16 requeridos por esa estimación. Ajustar
al máximo real antes de 05. No se abrió el ZIP para dimensionarlo.

El host recuperó la fecha de publicación del encabezado oficial del SII,
cuya edición indica actualización a 2020, y el encabezado de SUSESO para
el artículo 57. BCN devolvió 401 en la ruta consultada. No queda acreditada
la versión aplicable completa para los pasajes esenciales del mandato.
Verificar su disponibilidad en el entorno de ejecución antes de depender
de esas fuentes. No se evaluaron afirmaciones del producto.
