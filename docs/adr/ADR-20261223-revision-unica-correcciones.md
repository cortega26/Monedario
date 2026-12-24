# ADR-20261223-revision-unica-correcciones

Date: 2026-12-23
Status: Proposed (rige al integrarse; la integración es la aceptación del propietario)

## Contexto

Las correcciones de contenido ya publicado exigían dos auditorías con VM,
recibos y liberación manual, y cualquier hallazgo abierto obligaba a repetir
todo. En #902 eso produjo varias rondas sin cierre, con hallazgos cada vez más
alejados del cambio.

## Decisión

Para **correcciones de contenido ya publicado**, este ADR reemplaza el
procedimiento de las etapas 05 y 06. No aplica a artículos, guías ni
calculadoras nuevos, ni a cambios de motores de cálculo.

1. **Una revisión independiente** cubre 05 y 06: una sesión nueva de cualquier
   cliente de IA elegible, sobre una copia limpia del repositorio, sin la
   conversación ni el razonamiento del autor. Puede ejecutar sus propias
   comprobaciones. No se exigen VM, recibos, cotejo externo ni liberación.
2. **Alcance:** lo que el PR cambia y los hechos cambiados que se repiten en
   otras páginas.
3. **Bloquean:** datos falsos o cálculos erróneos; fuentes mal atribuidas;
   funciones rotas por el cambio o presentes en una página que el PR corrige; e
   impuestos, plazos, tarifas o tasas que el PR agregue o modifique sin fuente
   primaria.
4. **No bloquean:** lo demás, incluidas las afirmaciones ajenas al cambio y las
   mejoras de redacción o de pruebas. Se registran como observaciones o tareas,
   fuera de `defects`.
5. **Límite:** una revisión y, si hubo bloqueos, una comprobación de las líneas
   corregidas en una sesión que no sea la del autor. Si queda un bloqueo,
   decide el propietario: corregirlo, aceptarlo por escrito en el paquete de
   publicación o retirar el cambio. No se abre otra ronda.
6. **Registro:** un informe `05-math-audit.md` en la carpeta de la ejecución, con
   SHA, sesión, método, comandos, hallazgos y veredicto `PASS` o `FAIL`. Vale
   como evidencia de 05 y de 06.

## Se mantiene

Firma humana, autorización de publicación, `NORMA_YMYL.md`, tests y CI, y que
el autor no se revise a sí mismo. No recalifica dictámenes anteriores ni altera
una auditoría en curso.

## Transición

Aplica desde su integración a las revisiones abiertas de #902, #889, #888 y
#872. En #902, los hallazgos de la última auditoría 05 se clasifican con los
puntos 3 y 4; una sesión independiente comprueba las líneas corregidas y hace
el control de cumplimiento que esa auditoría no cubre.

## Consecuencias

Hay menos garantía de aislamiento, y puede publicarse alguna afirmación sin
fuente que el procedimiento anterior habría bloqueado. A cambio, cada
corrección tiene un final definido.
