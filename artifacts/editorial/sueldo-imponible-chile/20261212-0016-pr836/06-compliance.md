# ComplianceAgent — bloqueo de auditoría independiente

**Veredicto: sin veredicto.** No se completó una revisión de cumplimiento y
este archivo no equivale a `PASS`, `CONDITIONAL` ni `FAIL`.

- Rol requerido: ComplianceAgent, Claude Code en sesión nueva de solo lectura,
  independiente del agente DraftAgent.
- Corte y alcance previstos: diff focalizado de #836 sobre
  `f04c9aa6eba3a0883306115d3c61bcb06c871ffc`, artículo completo,
  correcciones y fuentes oficiales vigentes.
- Intento de inicio: `claude --bare --print --no-session-persistence
  --permission-mode plan --permission-prompts none
  --tools Read,Grep,Glob,WebSearch,WebFetch --effort high`.
- Resultado antes de leer o evaluar fuentes: `Not logged in · Please run /login`.
- No se solicitó ni ingresó un código de acceso. No se llamó a otro auditor
  como sustituto, no se modificó `articleLead.validAsOf` y no se marcó ningún
  gate humano.

**Bloqueo:** el pipeline YMYL de alta sensibilidad requiere el informe de
ComplianceAgent antes de cerrar el paquete editorial. La revisión debe
reanudarse en una sesión Claude Code autenticada, fresca y de solo lectura;
primero debe leer fuentes primarias, después emitir un veredicto adversarial y
registrar cualquier límite de verificabilidad individual. Hasta entonces,
HumanEditor carece de esa evidencia y la publicación sigue sin autorizar.
