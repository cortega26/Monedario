# ADR-20261231 — Respaldo de frecuencia del monitor remoto

Date: 2026-12-31
Status: Proposed

## Context

El cron horario de GitHub dejó 8 h 35 min entre dos inicios programados. El cursor limita la pérdida de datos pero no el retraso del aviso. Aplica Constitución §6 y se mantienen los límites de privacidad de ADR-20261229-vigilancia-rastreo.

## Decision

Comprobar desde un timer de usuario separado cada 15 minutos la creación de la última caché crawler-v1- de main. Es una aproximación al fin de la consulta, independiente de cuándo se accedió a la caché. Tras más de 75 minutos sin registro, comprobar el último intento. Solicitar solo crawler-health.yml en main mediante la sesión local de gh. No reutilizar las credenciales de Cloudflare del otro servicio.

Evitar otra solicitud mientras haya una pendiente o un intento en los últimos 30 minutos. Avisar en escritorio por errores de consulta o despacho, por ejecución pendiente más de 30 minutos o por falta de registro tras finalizar, dando cinco minutos desde el inicio para la publicación. El workflow conserva su concurrencia y sus propias alertas por incidentes.

## Consequences

Con el equipo disponible, detectar el retraso normalmente en 75 a 90 minutos más la latencia de systemd y GitHub. La suspensión del equipo, pérdida de autenticación y caídas de GitHub impiden garantizar ese plazo. Una ejecución programada simultánea puede coincidir con el despacho. La expulsión de caché puede causar una ejecución adicional.

## Alternatives considered

Aumentar la frecuencia del mismo cron no cubre la indisponibilidad del programador. Otro servicio remoto exigiría otra credencial. Se conserva la consulta local horaria incluso sin GitHub.

## Verification

Ejecutar las pruebas del apartado 6A. Instalar scripts/crawler_watchdog.py con modo 600 en ~/.local/share/monedario/ y las dos unidades monedario-crawler-watchdog de ops/crawler-health en ~/.config/systemd/user/. Ejecutar systemctl --user daemon-reload y systemctl --user enable --now monedario-crawler-watchdog.timer. Verificar la ejecución en journalctl --user -u monedario-crawler-watchdog.service y contrastar el cursor con gh cache list. Revertir con systemctl --user disable --now monedario-crawler-watchdog.timer. El timer horario original y Actions siguen independientes.
