# Cierre editorial por alcance · PR #923

Objetivo: eliminar reintentos sin cambios y autorizaciones duplicadas, conservando el control independiente y la firma humana.

1. Alinear las instrucciones, el pipeline, el protocolo y el ADR con un presupuesto por alcance y una revisión diferencial trazable.
2. Distinguir cambios documentales y regresiones de producto en los controles de integración. Mantener bloqueantes las comprobaciones de seguridad y los requisitos de publicación.
3. Contrastar los casos de aceptación y revisar los controles del commit en GitHub. Revertir el PR completo si se pierde trazabilidad.

Fuera de alcance: editar, auditar, integrar o publicar los candidatos #889 y #902 dentro de este PR.

## Registro de ejecución

- 2026-12-22 · Decisión del propietario en la sesión del #923. Base `bf69488cd80ca04929835660e9f65d2fb04bcf5c`. Se sustituyó el límite por SHA por alcance trazable, presupuesto y parada sin progreso. Las decisiones de publicación quedan reservadas al propietario.
- Casos de aceptación: una fuente nueva permite revisión independiente, un cambio de UUID por sí solo no. Una corrección trazable mantiene el alcance y un cambio ajeno exige separarlo o solicitar ampliación. El fallo de seguridad bloquea siempre.
- Validación local sobre copia parcial: contexto, estructura documental, registro de políticas y diferencial. Para el resultado remoto de formato, documentación, seguridad e integración consultar el historial del [PR #923](https://github.com/cortega26/Monedario/pull/923). La vigencia comienza al integrarse.
