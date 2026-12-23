# Contraste de BancoEstado con navegador · 2026-12-23

Recolectado por el autor (rol C). Es una pista para la revisión: cada auditor
debe verificar las fuentes por su cuenta.

## Método

Chrome real, con JavaScript. Las 8 URL `nwm.bancoestado.cl` citadas en la guía
y sus superficies relacionadas cargaron con su contenido. Con `curl` las mismas
URL devuelven HTTP 200, 2488 bytes, título «Página no encontrada»: es el
rechazo de clientes sin navegador, no un enlace roto para quien lee.

## Observado

| Página | Pasaje breve |
|---|---|
| CuentaRUT | «Cédula de Identidad Nacional vigente», desde los 12 años, sin requisitos de renta |
| CuentaRUT | $300 por giro y $100 por consulta en cajeros de otros bancos |
| CuentaRUT | $1.000 por reposición por extravío, robo o hurto (incluye Centros de Tarjetas del Metro) |
| Anuncio del 06/04/2026 | transferencias a otros bancos sin cobro desde el 15/04/2026 |
| Ayuda, activación | no requiere activación, sin cobro automático |
| Ayuda, delivery | $4.900, gratis para tarjetas sin chip |
| Ayuda, reposición | $1.000 presencial, gratis por deterioro, $4.900 por la app |
| Instrucciones de reposición | despacho $4.900 |
| Ayuda y solicitud, menores | vía app o sucursal según el caso |

No aparecen $3.900 en las dos páginas de reposición ni transferencias a $300 en
la página de CuentaRUT. Las revisiones anteriores registraron ambas
contradicciones; el banco las corrigió y la guía dejó de anunciarlas.

## Hallazgos de la revisión 05 anterior

- D1 y D14: las fuentes son accesibles con navegador.
- D8: la cita sí está en la página de CuentaRUT.
- D9: producción sirve la versión previa porque este candidato no se ha
  publicado. Se verifica después del despliegue, no antes.
