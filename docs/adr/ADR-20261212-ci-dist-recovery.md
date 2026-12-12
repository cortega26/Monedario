# Recuperación verificable de dist en CI

Dirección aprobada, implementación en revisión. Constitución §§1, 4 y 5. #1906 perdió la escritura de caché del intento 1. Preservar el hit exacto y reconstruir una vez por consumidor ante pérdida o error de transporte. Se conserva needs y el carácter de cada gate. Solo el transporte tolera errores. El directorio dist deja de ser entrada de la caché general de Astro.

Dos builds locales de 355d332b difirieron solo en generatedAt, versión del service worker e identificador del gradiente UF. Reponer esos tokens del productor durante recuperación y comparar todo el árbol, incluidos ocultos, mediante SHA-256 ligado a SHA, intento, run, Node, configuración, lockfile y snapshot. Un hit corrupto, productor ausente, cambio de día material o rerun parcial con otro intento falla cerrado. Reejecutar el workflow completo. La prueba detecta divergencia accidental, no constituye atestación frente a código hostil del propio PR.

La reconstrucción añade hasta dos builds en misses. Mantener los presupuestos actuales y medirlos. Artifacts compiten por cuota (ADR-20261118), consolidar jobs cambiaría checks y dependencias. Sin nuevos permisos. Aceptación mediante pruebas de integridad, ensayo de hit y miss y checks reales. Revertir este PR devuelve el bloqueo ante miss sin tocar producción.
