# Foco estratégico 2027-H1: consolidación utility-led y distribución estacional

**Estado:** `CONSOLIDACIÓN UTILITY-LED + DISTRIBUCIÓN ESTACIONAL (2027-H1)`  
**Vigencia:** 2026-12-26 a 2027-05-15 (cierre post-Operación Renta AT2027)  
**Reemplaza a:** `docs/governance/STRATEGIC_FOCUS_2026Q3.md` (revisión ejecutada el 2026-12-25)  
**Autoridad operativa:** este documento implementa el criterio obligatorio de `docs/development/CRITERIO_VIABILIDAD.md`; no altera la Constitución ni los invariantes.

## Resumen de la revisión 2026-12-25 (evidencia W32–W50)

La revisión se realizó sobre 19 semanas de exports locales (`2026-W32` a `2026-W50`), excluyendo `W50–W51` de la línea base por contaminación del incidente de bloqueo 403 de Cloudflare Bot Management (2026-12-09 → 2026-12-19, mitigado en PR `#907`):

- **Mix orgánico real (`W42–W49`, 8 semanas limpias):** 95,6% de los clics GSC provienen de calculadoras (4.922 clics / 2,08M impresiones), 3,2% de artículos (163 clics) y 0% de `/privado/`.
- **Completitud vs. siguiente paso:** `calculator_complete / calculator_start` alcanzó 85,8% global (98% en `conversor-utm` y `conversor-uf`). Sin embargo, `conversor-utm` registró **0% de siguiente paso (`0/331`)**; en contraste, el **clúster tributario-laboral** (`impuesto-segunda-categoria`, `seguro-cesantia`, `operacion-renta`, `apv`, `boleta-honorarios-liquido`) sí genera continuidad medible (**5,6%–8,7% CTR**).
- **Fricciones concretas detectadas:** `prepago-credito` muestra 40% de completitud (`82/207`) y `comisiones-afp` 14% de activación (`10/70` `start/view`).
- **Monetización:** se aprueba **Opción A** en `docs/adr/ADR-20261102-monetization-promise.md` (mantener apoyo voluntario post-resultado + compartir sin cambiar la promesa pública ni implementar afiliados, sponsors, publicidad ni producto Pro).

## Decisión para 2027-H1

Hasta la revisión del **2027-05-15**, Monedario consolida la utilidad existente y prioriza **retención en loops de decisión, corrección de fricciones reales y distribución externa con artefactos reproducibles**, sin expandir el inventario de URLs indexables ni capturar datos financieros personales.

1. **Superficie foco principal:** clúster tributario-laboral (`boleta-honorarios-liquido` en enero 2027 al 16%, `operacion-renta` AT2027 entre febrero y abril, `sueldo-liquido`, `impuesto-segunda-categoria`, `apv` y `seguro-cesantia`). `conversor-utm` y `conversor-uf` pasan a mantenimiento + seguimiento de los experimentos GEO ya integrados (`#908–#909`).
2. **Distribución y autoridad externa dentro del foco:** se autorizan piezas externas reproducibles (comunidades chilenas, LinkedIn y prensa .cl) enlazando a calculadoras existentes con escenarios `#m=`, sin crear URLs nuevas ni SEO programático.
3. **Prioridades técnicas acotadas:**
   - **P0 (operativo):** confirmar recuperación post-403 en GSC (`W52–W02`, retorno a ≥ 172/186 URLs indexadas) y despachar el ticket pendiente a Cloudflare.
   - **P1 (fricción UX):** diagnosticar y corregir el abandono en `prepago-credito` (40% completitud) y la baja activación en `comisiones-afp` (14% `start/view`).
   - **P2 (temporada tributaria):** actualizar `operacion-renta` a **AT2027** (año comercial 2026: retención 15,25%, UTA dic-2026, UF dic-2026, tope 90 UF) antes del pico de abril.

### Fuera de foco (mantienen `HALT` / `BLOCKED_PENDING_EVIDENCE`)

No se crearán URLs indexables nuevas, clusters, calculadoras, artículos, leyes, entradas de glosario, SEO programático, API pública con registro, afiliación, publicidad/AdSense, patrocinios, cuentas de usuario, alertas con correo ni producto Pro/B2B sin una excepción aprobada en `docs/governance/url-freeze-exceptions.json` y evidencia previa. `/privado/` continúa como MVP experimental local-first sin objetivo de monetización ni expansión en esta ventana.

## Gate de excepción (URL freeze)

Se mantiene sin cambios `check:indexable-url-freeze`. Toda URL indexable nueva exige una entrada completa y vigente con decisión `APPROVED` en `docs/governance/url-freeze-exceptions.json` y preserva `URL.PUBLIC.NO_POST_ID`.

## Umbrales declarados para la revisión del 2027-05-15

| Métrica | Baseline limpio (`W42–W49`) | Umbral objetivo (`2027-H1`) |
| --- | --- | --- |
| Indexación GSC (URL Inspection) | 172/186 (pre-403) | ≥ 172/186 sostenido en `W02–W19` |
| Clics GSC fuera de `conversor-utm` y `conversor-uf` | ~320 clics/sem | ≥ 500 clics/sem promedio en pico marzo–abril |
| `next_step_click` en clúster tributario-laboral | ~90 / 8 sem (5,6%–8,7% CTR) | ≥ 6% CTR sostenido y ≥ 150 clics / 8 sem |
| `calculator_complete / start` en `prepago-credito` | 40% | ≥ 65% |
| `calculator_start / view` en `comisiones-afp` | 14% | ≥ 40% |
| Compartir resultado (`share` / `#m=`) | 4 / 8 sem (desplegado 2026-12-25) | ≥ 50 / 8 sem |
| Dedicación del responsable | 3–5 h/semana | ≤ 5 h/semana sostenidas |

## Registro del Gate de sostenibilidad (2026-12-25)

Aprobado por el responsable (Carlos Ortega) el **2026-12-25**:

- **Dedicación objetivo y techo sostenible:** 3–5 h/semana (techo máximo ≤ 5 h/semana tras el sprint de diciembre `#942–#978`).
- **Costo operativo mensual exclusivo:** bajo — solo dominio `.cl` (~USD 1–2/mes equivalente) + Cloudflare Pages/Workers Free + GitHub.
- **Carga / agotamiento actual:** media — sostenible bajando el ritmo tras el cierre de diciembre.
- **Calidad e integridad:** PASS — auditoría independiente de las 22 calculadoras cerrada, 2.721 tests automatizados y registro público de correcciones vigente.
- **Veredicto:** **SOSTENIBLE con ingreso $0.** Autoriza perseverar, aprender y distribuir sin fabricar monetización prematura.

Una expansión al cierre del `2027-05-15` requiere evidencia reproducible, umbral declarado antes de medir y capacidad de mantenimiento dentro del techo de ≤ 5 h/semana. Si los datos son insuficientes o no comparables, la decisión de expansión es `HALT`.
