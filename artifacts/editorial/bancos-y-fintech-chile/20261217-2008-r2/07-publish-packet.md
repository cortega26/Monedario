# Bancos y fintech en Chile · PR 902 · R2

Status: BLOCKED — pending independent reviews

HOLD. No publicar ni integrar. El último veredicto sigue siendo FAIL 6,98/10 del expediente 20261217-1922-vigencia sobre ac354c0b548714ae123ff1ec0e5a5fea9a068851. Informe 06 intacto, SHA-256 ef34f314300e2ef1fe7daaa7e37c23cc3c4a16760596f54d62b969bad07348ea. Este expediente no lo sustituye ni declara resueltos los hallazgos. Ver matriz.md para D1–D17.

## Candidato vigente del 18 de diciembre de 2026

HOLD. Revisar exclusivamente 4d7a0b5aaba735c9e699f1b5887b608857d3527f.
El SHA anterior y su preflight se conservan como antecedentes. El artículo
y 04 coinciden byte por byte. SHA-256 de ambos
de9b2c46b3e70d20833e062c0ddae3438eafa8d54e92401738ff9291646ce3aa.
El hilo de coordinación R2 corrigió tres apariciones de dos enlaces CMF
(F2 y F4) tras los 404 de CI. Sustituir %3A por dos puntos en el artículo
de 7bedf8be reproduce exactamente el nuevo archivo. Se sincronizaron
02, sources.yaml, 04 y los registros de portada. Sin cambios en correcciones.
El segundo comando histórico de abajo, sustituyendo 7a9f3acd por 4d7a0b5a,
produce 87bfe01101a1ead85ad8f5a17338ab75d20e4ef9948e003455bbf4af6753c2d9.

Coordinación de recuperación, Codex de OpenAI, hilo
01a28977-6528-7cd2-90e1-290bed3c3c1f, revisión interna desconocida.
Excluir también esta sesión de 05 y 06. Contraste web parcial de F2, F4–7,
F10, F15 y F17. Persiste la contradicción de F5 sobre transferencias que
el texto explica con F6. La búsqueda en F12 y F13 no recuperó los pasajes
legales en esta ejecución. Exigir originales verificables al revisor.

- C. En clon aislado pasaron pnpm vitest run (2359 pruebas y una omitida),
  EDITORIAL_ENFORCE=1 pnpm run check (54 publicados, stale=0, drift=0,
  missingValidAsOf=0) y check:routes (54 sin cambios). Persisten los dos
  avisos editoriales indicados abajo. Se preservó el expediente histórico.
- B. D1–D17 pendientes de contraste según matriz.md. 05 aplicable y sin
  iniciar. Usar evidence/preflight-05-4d7a0b5a.json y verificar desde la raíz
  con sha256sum -c artifacts/editorial/bancos-y-fintech-chile/20261217-2008-r2/evidence/entradas-4d7a0b5a.sha256.
  El extracto de corrección corresponde a corrections[0] del candidato.
  Repetir las pruebas de capacidad de Claude Code antes de 06 con 05 disponible.
- A. Se mantiene la reserva de decisión humana. Ante cualquier cambio de
  producto, mantener HOLD y congelar de nuevo antes de las revisiones.

## Antecedente del 17 de diciembre de 2026

Candidato 7a9f3acdbe6d18160945f2a8c6ba1c9d3b74de1b. Artículo y 04 idénticos, SHA-256 41c2829a20269fd5219d7f2001beadfc94d16a34cdff634e572c88dcdd7b24f0. No modificar durante la revisión. Cualquier cambio de producto exige otro SHA y validación del diferencial. Se conserva el owner, sin nueva ruta ni benchmark. Riesgo principal de desactualización comercial y regulatoria. Si se descarta R2, mantener el PR bloqueado y conservar ambos expedientes. No restaurar como aprobado el texto anterior.

Desde la raíz, comparar publicación base, candidato rechazado y R2. El último comando debe dar 3cd5a5ef2cad8c532ee0459155fbe10427f5c036c6b81682d957fec6cb6198ff.

~~~sh
git diff 4f7957ca 7a9f3acd -- src/data/blog/bancos-y-fintech-chile.md src/data/correcciones.json
git diff --binary ac354c0b 7a9f3acd -- src/data/blog/bancos-y-fintech-chile.md src/data/correcciones.json | sha256sum
~~~

## Responsabilidad y evidencia

- R1. Identidades disponibles en 07 histórico. Se desconoce la revisión interna del coordinador anterior. No hay original de Sonnet anterior a la edición en el árbol de ese candidato. No reconstruir como hecho un diferencial no acreditado.
- R2. Coordinación Codex, OpenAI GPT-6, hilo 01a28640-5f49-7a30-871b-6e83952d257a, revisión interna no expuesta. Adaptación 01, contraste web y curl del 02, matriz, registro público, sincronización de portada e índice y validaciones. No hubo una nueva ejecución formal de ResearchAgent ChatGPT. El catálogo de coordinación requiere contraste independiente. En sha256-curl.txt srcN corresponde a FN. Hash de respuesta HTTP útil, no captura de la lectura web de otras URLs.
- 03 y 04. Claude Code 2.1.340, Anthropic claude-sonnet-5-5. Sesiones nuevas sin herramientas, MCP ni persistencia. evidence/claude.json identifica cada solicitud y respuesta por sesión, UUID y SHA-256 de entrada y texto devuelto. Outline produjo 03, draft produjo el texto base, revise y final aportaron sustituciones por línea. La coordinación aplicó las sustituciones, Prettier, separación de párrafos y traslado de la línea de vigencia al comienzo de tarifas. La sesión cve aportó la línea de referencia al Diario Oficial y BCN. Diferencial desde el ensamblado previo al formato (SHA-256 e4c390fe13beb779e5bd3436cb6494c550767e0b1972dc9faf45d99c085419ec) en evidence/delta-04.json. Ninguno de esos actores puede auditar.
- 05 aplicable. El booleano del brief describe ausencia de cálculo de usuario. Hay cómputo de plazos, importes, topes y condiciones que impiden omitir el contraste. Preflight BLOCKED / IND, sin sesión lanzada ni veredicto. Ver evidence/preflight-05.json, mandato-05.md y entradas.sha256. Solo insumos de la guía, con 02-dossier.md como catálogo de investigación. Incluir el primer objeto de corrections de src/data/correcciones.json del SHA indicado. Registrar resultado y evidencias según AI_AUDIT_PROTOCOL antes de 06.
- 06 no iniciada. Pruebas de capacidad de Claude Code 2.1.340 ajenas al rol en evidence/prueba-cap.json y prueba-alt.json. Copia acotada por git archive y commit.raw obtenido con git cat-file commit. Lectura y hashes correctos, acceso parcial a CMF. BancoEstado devolvió 404 también en el [Centro de Ayuda](https://nwm.bancoestado.cl/content/bancoestado-public/cl/es/home/home/centro-de-ayuda/productos/cuentas/cuentarut/-cuales-son-las-transacciones-que-tienen-cobro-en-mi-cuentarut-.html) y el anuncio, BCN quedó en carga. La consulta web de coordinación sí recuperó los pasajes. No equivalen a evidencia primaria íntegra disponible para Claude. Repetir en entorno con acceso efectivo o capturas íntegras verificables. Exigir comprobación del vínculo entre commit, árbol y archivos además de hashes, capacidad de ejecutar controles y acceso al 05. En sesión nueva aplicar §8 con norma, 01, 04 y 05, §2, diferencial y fuentes. Documentar aislamiento, recálculo y desafío primario con comandos, resultados y pasajes si coincide la familia. Repetir §9 tras el dictamen.

## Validación local del candidato

Node 22.24.0, pnpm 11.7.0. pnpm vitest run pasó fuera del sandbox tras EPERM de subprocesos, 233 archivos, 2359 pruebas satisfactorias y una omitida. EDITORIAL_ENFORCE=1 pnpm run check pasó, incluidos frontmatter, correcciones, fuentes, enlaces, portada y prompts con draft false, 54 publicados, stale=0, drift=0, missingValidAsOf=0. Astro check sin errores, avisos ni sugerencias. Advertencias editoriales de esta guía por descripción de 160 caracteres y falta de enlace intraclúster. Portada AVIF existente comprobada a 300 px. pnpm exec astro build generó 334 páginas. check:routes 54 sin cambios. check:rss sin bajas y una alta ajena al cambio frente a la referencia. No acredita vigencia factual, CI remota ni producción.

## Pendientes en orden

- [ ] Acreditar y ejecutar 05. Contrastar que cada valor verificado figure con fuente.
- [ ] Acreditar y ejecutar 06 con checklist §6 y scorecard §7. Resolver hallazgos sin sobrescribir dictámenes.
- [ ] Tras las revisiones técnicas, decisión expresa del HumanEditor sobre la vigencia y el candidato. Revisar entonces computedAt, que alimenta lastReviewed. Cualquier modificación exige revalidación.
- [ ] Firma y autorización de publicación del propietario.
