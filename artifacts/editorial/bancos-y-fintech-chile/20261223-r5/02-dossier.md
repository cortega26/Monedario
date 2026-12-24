# Dossier · R5 · remediación del 05 de R4

Base: ae8eb655b5bc1c9d509256f0227bb6a620408b74. Dictamen previo: 05, sesión
0c7eb835-7dc8-47cc-86ee-b0fc7bcfc073, FAIL (paquete SHA256SUMS ef67fd06…).
Autor de R5: Claude Code, excluido de 05 y 06. Consulta: 2026-12-23. Corte
editorial sin cambios (2026-12-17). Los extractos son del operador y deben
contrastarse con la fuente.

| Defecto | Extracto | Fuente |
|---|---|---|
| D16 | «Personas con nombres/apellidos con caracteres especiales no reconocidos por el Servicio de Registro Civil e Identificación.» «Personas imposibilitadas de comunicarse y que requieren representación por familiar directo.» «Adultos mayores de 100 años.» | BancoEstado, solicitud (lista desplegada) |
| D17 | «El SFA tendrá un periodo de implementación en dos etapas.» Bancos y emisores de tarjetas: APIs de 5 a 18 meses. Entidades del art. 18, letras (a) a (h): de 20 a 30 meses. | NCG 569, § D, pp. 39-41 |
| D18 | «PROMUEVE LA COMPETENCIA E INCLUSIÓN FINANCIERA A TRAVÉS DE LA INNOVACIÓN Y TECNOLOGÍA EN LA PRESTACIÓN DE SERVICIOS FINANCIEROS, LEY FINTEC» | BCN, encabezado |
| D19 | «1,9% del monto de cada transacción … mínimo de US$0,5 en compras internacionales por internet desde Chile, y las compras o retiros de efectivo desde el extranjero.» «UF 0.05 + IVA … duplicado de cartola … sucursales BancoEstado o BancoEstado Express.» | BancoEstado, CuentaRUT (tarifas y pregunta frecuente) |
| D20 | «$300 por transacción. En giros en Cajeros Automáticos de otros Bancos.» | BancoEstado, CuentaRUT |
| D25 | Art. 5, inciso segundo, n.º 3, 5 y 7: incluyen a «los bancos». | BCN, art. 5 |

## Otros cambios

- D21: se retiran el límite de depósitos y la mención a Maestro, sin fuente.
- D22: se retira la entrada de correcciones sobre errores de borradores no publicados.
- D23: fecha de verificación 2026-12-23 tras cotejar la ficha con los arts. 5, 7,
  23 y primero transitorio; aviso de que el sistema aún no opera; fecha en UTC.
- D24: tabla de hechos en tests/fintech-remediacion.test.ts. Las 14 mutaciones
  del auditor anterior se detectan con ese archivo.
- R01: se retiran el CVE y las páginas del Diario Oficial del texto.
- Se retiró en R4 la apertura desde el extranjero sin aviso; ahora consta en la
  corrección del 17 de diciembre.

## Discrepancia entre páginas de BancoEstado

La ficha del producto y la ayuda para menores listan tres casos de sucursal
propios de menores. La página de solicitud agrega tres casos sin distinguir edad.
El candidato los presenta por separado.

## No respaldado o pendiente

- Producción sirve la versión anterior hasta el despliegue (D9).
- Las fuentes de BancoEstado dependen de capturas del operador (D15).
