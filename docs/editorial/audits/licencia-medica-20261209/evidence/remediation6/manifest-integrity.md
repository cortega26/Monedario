# Integridad de los manifiestos de evidencia (AP-02)

Generado el 2026-12-10 contra el árbol de esta rama. Los manifiestos históricos `02-sources-sha256.txt` se conservan **sin modificar**; este informe y los archivos `02-sources-sha256.present.txt` / `02-sources-sha256.recoverable.txt` permiten validar lo que existe hoy y lo que se recupera por contenido.

Comando único de verificación:

```text
python3 docs/editorial/audits/licencia-medica-20261209/evidence/remediation6/verify-evidence.py
```

Salida adjunta: `verify-evidence.out.txt`.

## evidence/delta

- Manifiesto histórico `02-sources-sha256.txt`: 53 entradas.
- Presentes: **37/37** coinciden (`02-sources-sha256.present.txt`).
- Ausentes: **16** `.html`, todos retirados en `6c7d6cf2`.
- Recuperables: **16/16** desde el commit `47aa5012` con hash idéntico (`02-sources-sha256.recoverable.txt`).

## evidence/third

- Manifiesto histórico `02-sources-sha256.txt`: 80 entradas.
- Presentes: **43/43** coinciden (`02-sources-sha256.present.txt`).
- Ausentes: **37**.
- Recuperables por contenido: **15/15** — 13 `.html` y 2 `.xml` cuyo SHA-256 coincide con un blob de `delta` recuperable desde `47aa5012` (`02-sources-sha256.recoverable.txt`).
- Sin coincidencia de contenido: **22**. No se committearon en su ruta original; solo conserva valor el hash histórico como registro de lo que el auditor leyó.

## evidence/fourth

- Manifiesto histórico `02-sources-sha256.txt`: 64 entradas.
- Presentes: **32/32** coinciden (`02-sources-sha256.present.txt`).
- Ausentes: **32**.
- Recuperables por contenido: **16/16** — 12 `.html` y 4 `.xml` cuyo SHA-256 coincide con un blob de `delta` recuperable desde `47aa5012` (`02-sources-sha256.recoverable.txt`).
- Sin coincidencia de contenido: **16**. No se committearon en su ruta original; solo conserva valor el hash histórico.

## evidence/remediation6 y remediation7

- `remediation6/SHA256SUMS.txt`: **13/13** archivos de `sources/` verificados, incluido `Dictamen-34891-2016.txt` (hash `1a0b6c58…`).
- `remediation7/SHA256SUMS.txt`: **7/7** extractos nuevos verificados (D.F.L. 44 arts. 8, 10 y 14; D.S. 3 art. 19; Ley 19.728 arts. 5–10; topes SP 2026; §8 de la Circular 3.917).
- No hay archivos de `sources/` fuera de los manifiestos.

## Nota de método

La recuperabilidad se comprueba por SHA-256 contra el blob de `47aa5012`, no por nombre. Una ruta ausente en `HEAD` puede tener contenido idéntico en otra ruta histórica; eso es lo que registran los manifiestos `recoverable`. No se alteró ningún manifiesto histórico ni ningún archivo de `sources/`.
