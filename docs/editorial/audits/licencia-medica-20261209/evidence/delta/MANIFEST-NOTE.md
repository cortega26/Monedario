# Nota sobre el manifiesto de evidencia (`evidence/delta`)

- `02-sources-sha256.txt`: manifiesto **histórico original**, conservado sin cambios. Incluye archivos retirados después.
- `02-sources-sha256.present.txt`: manifiesto de los 37 archivos **presentes** en este árbol. Validar con: `cd evidence/delta/sources && sha256sum -c ../02-sources-sha256.present.txt` (debe dar 0 fallos).
- Los 16 `.html` ausentes se retiraron en `6c7d6cf2` (CodeQL marcaba JavaScript de terceros en esas páginas). Los 16 son **recuperables del historial de git** (commit `47aa5012`) y su hash coincide con el manifiesto original: `git show 47aa5012:docs/editorial/audits/licencia-medica-20261209/evidence/delta/sources/<archivo>.html | sha256sum`.
- `02-sources-sha256.recoverable.txt`: los 16 hashes anteriores, en formato verificable por `../remediation6/verify-evidence.py`.
- Detalle completo y verificación de recuperabilidad: `../remediation6/manifest-integrity.md` y `../remediation6/verify-evidence.py`.
