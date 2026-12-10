# Evidencia de la resolución de causa raíz (fase 1)

Extractos primarios añadidos para completar el modelo normativo. No se modificó
ninguna evidencia histórica.

| Archivo | Fuente primaria | Uso |
|---|---|---|
| `sources/dictamen-25245-2006.txt` | SUSESO, Dictamen 25245-2006 | Base de cálculo de la primera licencia en series continuadas (CC-03/C9-01) |
| `sources/dictamen-131921-2022.txt` | SUSESO, Dictamen 131921-2022 | Base de la primera licencia y reajuste anual (CC-03/C9-01) |
| `sources/ds3-art47.txt` | D.S. 3/1984, art. 47 | Reclamo Isapre por monto inferior y plazo de 15 días hábiles (CC-14/C8-02) |
| `sources/suseso-ciclo-reclamo.txt` | SUSESO, El ciclo de vida del reclamo | Primera instancia Fonasa (COMPIN/CCAF) e Isapre (COMPIN) en cálculo (CC-14/C8-02) |
| `sources/compendio-l3t1-8-residual.txt` | Compendio L.III T.I §8, párrafo residual | Discrepancia documentada con la Circular 3.917/2026 (CC-10/C8-06) |
| `sources/dfl44-art18.txt` | D.F.L. 44/1978, art. 18 | Reajuste anual de subsidios (CC-03/C9-01) |
| `sources/suseso-sil.txt` | SUSESO, Guía de la Seguridad Social — SIL de origen común | Cobertura, continuidad, divisor 30 y base de independientes (CC-01/CC-02/CC-03) |
| `sources/sp-comisiones-2026.txt` | Superintendencia de Pensiones, comisiones AFP | Comisión AFP Uno 0,46% y rango por AFP (CC-13) |
| `sources/sii-iusc-2026.txt` | SII, Impuesto Único de Segunda Categoría 2026 | Tramo exento del ejemplo (CC-13) |
| `sources/superdesalud-7.txt` | Superintendencia de Salud, cotización legal | 7% de salud y tope de 90 UF (CC-13) |
| `sources/afc-cotizaciones.txt` | AFC, cotizaciones | 0,6% del trabajador, tope 135,2 UF y 11 años (CC-04/CC-13) |

Verificación: `cd evidence/remediation8 && sha256sum -c SHA256SUMS.txt`.

La salida reproducible del ejemplo está en `recalculate-example.py` y `recalculate-example.out.txt`; usa `Decimal` y redondeo `ROUND_HALF_UP` al peso. No se modificó ninguna evidencia histórica.
