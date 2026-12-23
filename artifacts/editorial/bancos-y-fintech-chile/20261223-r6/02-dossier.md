# Dossier · R6 · remediación del 05 diferencial de R5

Base: 998f1924357f5dca63ece7132e9c875da526bbab. Dictamen previo: 05, sesión
122f0a8a-4e79-41df-b096-ab12a7d4ae81, FAIL (paquete SHA256SUMS 172c6e29…).
Autor de R6: Claude Code, excluido de 05 y 06. Corte editorial sin cambios
(2026-12-17). El cuerpo del artículo principal no cambia respecto de R5; los
extractos y la custodia de R5 (../20261223-r5/02-dossier.md) siguen vigentes.

| Defecto | Cambio | Fuente |
|---|---|---|
| D27 | La guía «cómo elegir inversión» exige inscripción y autorización, declara que hay entidades exentas y remite a comprobar el servicio. | BCN, art. 5 inciso 2 n.º 5 y art. 7; CMF Educa, asesores de inversión |
| D28 | updatedDate 2026-12-23 en las guías de migrantes, fondo de emergencia e inversión. | — |
| D29 | Se retira la frase sobre la entrega de la tarjeta solo en territorio nacional. | Sin fuente |
| R01 | La corrección de la ficha 21.521 ya no enlaza el Diario Oficial. | BCN |
| D24 | Fotografía del texto congelado para verificación en tests/__snapshots__/fintech-texto-congelado.snap: cualquier cambio en los tramos cubiertos hace fallar la prueba. | — |

## Fuente del cambio de D27

Art. 5, inciso segundo, n.º 5: «En el caso del servicio de asesoría de inversión,
los intermediarios de valores de la ley N°18.045, las administradoras generales
de fondos y administradores de carteras de la ley N°20.712, los bancos, las
compañías de seguros y reaseguros, y los corredores de productos de la ley
N° 19.220.»

## Otros cambios del barrido por tema

- Glosario: se retira «generalmente tiene comisiones mensuales», sin fuente.
- Hub de bancos y fintech: se retira «la cuenta vista más usada del país».
- Fondo de emergencia: la fuente oficial de BancoEstado pasa de la portada a la
  página de la CuentaRUT con tarifas.
- Registro de correcciones actualizado para lo que estaba publicado.

## Alcance de la comprobación de pruebas

Sobre tests/fintech-remediacion.test.ts se detectan los 30 mutantes del auditor
de R5 (M30 con el patrón corregido) y 6 mutantes nuevos sobre las superficies de
R6. La fotografía cubre archivos completos (artículo, migrantes, fondo, glosario,
ficha y hub) y tramos (inversión y entradas de corrección); no cubre el resto del
sitio. Congelar un texto no certifica que sea veraz.

## Corrección adicional de pruebas

La ronda de 05 con UUID 95c4e8e9-c6d0-43e2-a9b2-727a9e765ac9 se interrumpió sin
dictamen por el límite de uso. Sus comprobaciones instrumentales mostraron que una
frase añadida fuera de los dos párrafos congelados de la guía de inversión no hacía
fallar la prueba y que, fuera de CI, una foto borrada se regeneraba. Se congela la
guía completa y la prueba exige que la foto exista. No cambia texto publicado. Donde
arriba se dice que de inversión se cubren solo tramos, ahora se cubre el archivo
completo.

## No respaldado o pendiente

- Producción sirve la versión anterior hasta el despliegue (D9).
- D15: el propietario guardó copias propias de las ocho páginas de BancoEstado y
  una captura de la lista de sucursal (evidence/fuentes-bancoestado.json). El
  duplicado de cartola (UF 0,05 + IVA) depende solo de la captura del operador.
