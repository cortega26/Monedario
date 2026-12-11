# Licencias de datos de terceros vs. licencia del contenido editorial

Última revisión: 2026-12-09. Esto es un registro operativo, **no asesoría legal**.
Los textos originales de cada fuente prevalecen.

## 1. Contenido editorial propio de Monedario

Artículos, guías, glosario y textos educativos: **CC BY-NC 4.0** (`LICENSE-CONTENT.md`).
Código: AGPL-3.0 (`LICENSE.md`). Esta licencia **no** se extiende a los datos de
terceros de la sección 2 y **no se modifica** por este documento.

## 2. Datos de terceros (cada uno bajo sus propias condiciones)

| Fuente | Datos | Condiciones (verificadas 2026-12-09) | Atribución exigida | Estado de redistribución | ¿En la API pública? |
|---|---|---|---|---|---|
| Banco Central de Chile (BDE/SiETE) | UF, dólar observado, **UTM** (serie `F073.UTR.PRE.Z.M`), IPC (empalme) | [Términos API BDE](https://si3.bcentral.cl/estadisticas/Principal1/Web_Services/terminos_condiciones.html): consultar, reproducir, difundir, publicar o adaptar mencionando que es propiedad del Banco; la adaptación es responsabilidad de quien la realiza; límite 5 series/s por cuenta | «Fuente: Banco Central de Chile (propiedad del Banco)»; indicar que Monedario formatea y calcula variaciones | **Acreditada** (con atribución) | Sí (UF, dólar, UTM) |
| SII | Ninguno publicado (UTM ya no se toma de su sitio; la tabla UF solo se usa para verificación manual) | [Condiciones del sitio](https://www.sii.cl/sobre_el_sii/terminos_sitio_web.html): reproducción citando la fuente; uso personal y no comercial; prohíbe ceder, circular, retransmitir o distribuir | Mencionar al SII | **No acreditada** para retransmisión | No |
| INE | IPC (variación mensual) | [Términos y licencia de datos abiertos](https://www.ine.gob.cl/terminos-de-uso-y-licencia-de-datos-abiertos): CC BY-SA 4.0 | Reconocer autoría, enlazar la licencia, indicar cambios; CompartirIgual para adaptaciones de material protegido | Acreditada bajo CC BY-SA (alcance sobre cifras estadísticas: ver nota) | No |
| mindicador.cl | Respaldo de UF, dólar, IPC; única fuente de la TMC | No se encontraron términos publicados; sitio inaccesible durante la revisión | — | **No acreditada** | **No** (UF, UTM y dólar ya no usan mindicador.cl); solo respaldo de IPC y fuente de la TMC, que no se exponen en la API |
| Ley / Diario Oficial | IMM (constante gestionada) | Normas legales | Citar la norma | Pública | No |

**Nota INE (CC BY-SA):** la licencia cubre derechos sobre material protegido. Una
cifra estadística puntual suele no estar protegida; la cláusula CompartirIgual
afectaría a adaptaciones de material protegido del INE (textos, tablas, gráficos).
Lectura operativa, sin jurisprudencia verificada: mantener atribución y no copiar
material del INE. Revisión jurídica puntual pendiente.

## 3. Reglas operativas

1. No se publica (API, snapshot, páginas) un dato de un proveedor con redistribución **no acreditada**. Si el proveedor acreditado falla se conserva el último valor de procedencia acreditada (carry-forward) o se rechaza la publicación (fail-closed). Aplica a UTM, UF y dólar. Ver `ADR-20261209-utm-bcch-primary`.
2. Todo nuevo proveedor se registra aquí con URL de términos, atribución y estado antes de usarse.
3. La procedencia de cada valor es trazable en `economic-parameters.snapshot.json` (`provenance`), sin credenciales.
