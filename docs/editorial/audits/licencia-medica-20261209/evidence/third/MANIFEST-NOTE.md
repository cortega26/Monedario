# Nota sobre el manifiesto de evidencia (`evidence/third`)

- `02-sources-sha256.txt`: manifiesto **histórico original**, conservado sin cambios. Incluye archivos retirados después.
- `02-sources-sha256.present.txt`: manifiesto de los 43 archivos **presentes** en este árbol. Validar con: `cd evidence/third/sources && sha256sum -c ../02-sources-sha256.present.txt` (debe dar 0 fallos).
- Los `.html`, el PDF y las fuentes legales de más de 400 kB ausentes se retiraron **antes de commitear** la evidencia (CodeQL y tamaño); **no están en el historial de git**: solo conservan valor los hashes del manifiesto original como registro de lo que el auditor leyó. Los textos extraídos (`.txt`) sí están y coinciden.
- Detalle completo y verificación de recuperabilidad: `../remediation6/manifest-integrity.md`.
