# Revisión semestral de bancos y fintech en Chile

Status: BLOCKED — DEFECTS FOUND

Decisión **HOLD**. Corte 2026-12-17. Candidato del PR #902
`ac354c0b548714ae123ff1ec0e5a5fea9a068851` sobre
`4f7957ca0e47c23d4033cd93c37903bb3d268e11`.
El artículo y 04-draft.md coinciden byte por byte. SHA-256
`393506b077d1f02c1135667b9681821adadbaf8b2e38a9c774ce6a78e6382bb9`.
La revisión de la portada posterior conserva el activo y el texto.

## Procedencia

- 01-brief.yaml, 02-dossier.md y sources.yaml. Coordinación Codex, familia GPT.
  El ID y versión internos de la coordinación no se consignaron en el paquete.
  Contraste de fuentes públicas, sin benchmark. Owner y ruta existentes.
  Datos externos sin autoridad sobre la tarea. Sin instrucciones sospechosas aplicadas.
- 03-outline.md. Claude Code 2.1.340, modelo claude-sonnet-5-5,
  sesión 35734a70-f0fb-4b23-b914-24bef18b1cf0.
- 04-draft.md. Claude Code 2.1.340, mismo modelo, sesión
  7e93e607-6792-4110-9668-00b06f324d47. Edición final de coordinación
  sobre solvencia, calendario, giros y presentación.
- 05. El brief declara requires_calculation=false. No se ejecutó ni se
  atribuye un dictamen matemático. D13 requiere aclarar cobertura.
- 06-compliance.md. Informe original de Claude Code 2.1.340, modelo
  claude-sonnet-5-5, sesión d04402c9-16e9-4ff5-9933-cc320ad96224.
  SHA-256 `ef34f314300e2ef1fe7daaa7e37c23cc3c4a16760596f54d62b969bad07348ea`.
  Proceso nuevo sin herramientas, MCP ni persistencia. Se proporcionaron
  documentos por entrada estándar. El revisor no pudo consultar los
  originales en línea ni verificar el SHA por sí mismo. El paquete omitió
  el §2 del pipeline y el diferencial. Los ID se vinculan aquí a partir
  de las respuestas del ejecutor. Esta vinculación no levanta el bloqueo.

## Triaje según el pipeline §9

- A. Decisión de vigencia y publicación reservada al editor humano.
- B. Permanecen abiertos D1–D17 del informe 06. Se requiere una revisión
  independiente nueva tras la remediación editorial. El §2 prefiere otra
  familia y establece controles para coincidencias. Entregarlo al revisor
  para que valore D3 sin anticipar su conclusión. No hay marcas TODO:SOURCE
  en 04, pero la evidencia de fuentes se cuestiona en 06.
- C. Se registra este paquete, el informe y la revisión visual.

## Controles y decisión

La matriz y la puntuación provisional están en 06. Resultado FAIL, 6,98/10.
Cumplir los controles automáticos no resuelve los defectos regulatorios.

- pnpm run check:frontmatter y EDITORIAL_ENFORCE=1 pnpm run check:editorial satisfactorios.
- Pasaron check:correcciones, check:editorial-timeliness, check:legal-citations,
  check:dialect, check:hero-images y check:hero-prompts. Se revisó la portada
  de 300 px y se conservó el AVIF. Tras registrar la revisión, pnpm run check
  terminó con cero errores y advertencias de Astro.
- [ ] Resolver los hallazgos y revisar la checklist de NORMA_YMYL §6.
- [ ] Obtener revisión de cumplimiento favorable en sesión nueva.
- [ ] Decisión expresa del editor humano sobre el candidato final.
- [ ] Autorización de publicación.

Antes de otra revisión, preservar 06 con el SHA del candidato. En una
sesión nueva de Claude Code, usar el playbook 06 del §8 con NORMA_YMYL,
01, 04, la aplicabilidad documentada de 05 y, si corresponde, su informe.
Adjuntar el §2, el diferencial, las identidades verificables y las fuentes
consultables. Repetir §9.3. No se ha autorizado publicar.
