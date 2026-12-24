# #889 · CAT1 y GOV1 · control de cambio

Implementación de pruebas pendiente de reauditoría independiente. Base bd9dc400d035f556f1671ba12660ec006b4a9e1f, producto b64adffa161632454401e2455a0b494bf53c16a3. El expediente externo contiene HEAD, objetos Git, ejecuciones y matriz de impacto. El FAIL anterior permanece intacto. PR Draft. Sin firma ni aceptación del ADR de precisión.

## Alcance y evidencia

- D14 seleccionaba el enlace de interés compuesto. La descripción principal con retención ficticia del 4% pasó las siete pruebas previas y llegó al llms.txt de Astro. Ahora se importa el portafolio, se exige un solo slug, se coteja href y el texto editorial contra literales, y se comprueban por separado las referencias entrantes. Reordenar fichas conserva el resultado.
- La suma de bloques de tres archivos en TermDepositSurfaces permitía perder un resultado de entrada o la tarjeta del hub. Se verifican las tres claves del asistente y la tarjeta por separado. Se conserva la comprobación de lenguaje bruto en enlaces salientes. Layout, JSON-LD, artículo y contenido relacionado se probaron con mutaciones y no requirieron nuevos selectores. G1 conserva su bloque literal.
- En copias aisladas, dos controles verdes y veinte mutantes rechazados por aserción. En G1, control verde y diecinueve rechazos específicos. Reproducción en el ZIP con mutate.py, catalog.sh y g1.py. Ejecutar pnpm exec vitest run TermDeposit dap-no-retention CalculatorPortfolio articleEntryGuides depositScenario calculatorScenarios.
- GOV1. El segundo padre de 8c13e5c7 es 612921e6f2534f0e0fd03efbfbb75e470ef2a704. El paquete debe reconstruir ambas ramas del merge y verificar los documentos comunes. El ADR de precisión aparece después y sigue Proposed.
- No se cambia src, contrato, gobernanza ni dictámenes. Una edición legítima de las frases protegidas exige revisar los literales. Revertir el commit de pruebas restaura los falsos verdes. Conservar el bloqueo hasta revisión independiente.
