# Nota sobre el manifiesto de evidencia (`evidence/third`)

- `02-sources-sha256.txt`: manifiesto **histórico original**, conservado sin cambios. Incluye archivos retirados después.
- `02-sources-sha256.present.txt`: manifiesto de los 43 archivos **presentes** en este árbol. Validar con: `cd evidence/third/sources && sha256sum -c ../02-sources-sha256.present.txt` (debe dar 0 fallos).
- `02-sources-sha256.recoverable.txt`: 15 de los 37 archivos ausentes tienen **contenido idéntico** a un blob de `delta` recuperable desde el commit `47aa5012` (13 `.html` y 2 `.xml`). La ruta original no está en el historial, pero el contenido sí es verificable por SHA-256.
- Los 22 ausentes restantes no tienen coincidencia de contenido en `delta`; para ellos solo conserva valor el hash del manifiesto original como registro de lo que el auditor leyó.
- Detalle completo y verificación ejecutable: `../remediation6/manifest-integrity.md` y `../remediation6/verify-evidence.py`.
