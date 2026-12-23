# Bancos y fintech en Chile · R4

Status: BLOCKED

Sin firma humana ni autorización de publicación. Base: 20261222-1045-remediacion.
Los dictámenes previos se conservan. Autor de R4: Claude Code (sesión del
2026-12-23), excluido de 05 y 06.

## Autorización adoptada

Decisión del propietario del 2026-12-22, «Autorización por alcance» de
docs/adr/ADR-20261217-stage05-functional-eligibility.md (integrada en 4a1ffd7e).
Cubre correcciones, pruebas, fuentes y expedientes de #902 y los ciclos 05 y 06.
No concede firma, integración ni publicación.

## Cambios respecto de c5266453

| Cambio | Hallazgo | Comprobación |
|---|---|---|
| Se retira el aviso de cobro de $300 por transferir | D1, D14 | capturas BE02, BE05, BE09; tests/fintech-remediacion.test.ts |
| Se retira el aviso de precios $3.900 y $4.900 | D1, D14 | capturas BE03, BE04, BE08; mismo test |
| La nota de revisión parcial declara el 23-12; validAsOf sin cambios | D13 | artículo y 01-brief.yaml |
| Título y fuentes de la corrección de exenciones | D13 | src/data/correcciones.json |

## Triaje para el revisor

Propuestas del autor, sin valor de dictamen.

- D1 y D14: las fuentes cargan en Chrome con interfaz, no en clientes automatizados.
- D8: la cita «Cédula de Identidad Nacional vigente» aparece en la captura BE02.
- D9: producción sirve la versión anterior porque este candidato no se publicó.
  Comprobarlo después del despliegue.
- D15: abierto.

## Pendiente

05 independiente, 06 independiente, decisión de vigencia y firma humana.
