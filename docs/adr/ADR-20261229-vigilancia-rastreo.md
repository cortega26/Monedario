# ADR-20261229-vigilancia-rastreo

Date: 2026-12-29
Status: Proposed

## Context

El timer de escritorio depende del equipo local. El volumen total puede ocultar la ausencia de un buscador. En una muestra de 24 horas con actividad, Googlebot apareció en 15 intervalos horarios y Bingbot en 24.

## Decision

Ejecutar el mismo monitor horario en GitHub Actions al minuto 23, desde main y con lectura de contenidos. Se consulta Cloudflare con el token analítico ya disponible. Mantener el timer local y las pruebas públicas. La clasificación exige la categoría verificada y una coincidencia del agente. La API devuelve recuentos agregados. La ventana de dos horas cubre errores generales. Las ventanas iniciales de silencio son 12 horas para Googlebot y 6 para Bingbot. Revisarlas tras dos semanas observadas.

## Consequences

Hasta 24 ejecuciones programadas adicionales al día. Un fallo queda visible en Actions con salida 1 para incidentes y 2 para fallos de telemetría. Las notificaciones de GitHub dependen de las preferencias del usuario. El job no envía mensajes ni abre issues. Los registros son públicos. No registrar secretos, agentes completos o rutas de visitantes.

El calendario puede retrasarse. Si el runner vuelve a depender del escritorio se pierde la independencia. Ninguna de las sondas garantiza por sí sola detectar la interrupción del programador de Actions.

## Alternatives considered

Un segundo servidor exigiría administrar otro entorno de credenciales. No se modifica el Worker de despliegue ni la política de acceso del sitio.

## Verification

Validar con pytest, Ruff, la prueba de portabilidad y la primera ejecución programada en main. Comprobar la última ejecución con `gh run list -w crawler-health.yml -L 3`. Para revertir el segundo observador, retirar el workflow y conservar el timer local.
