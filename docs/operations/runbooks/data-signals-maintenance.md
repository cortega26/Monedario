# Data Signals — Runbook de Mantenimiento

Fecha: 2026-04-25

---

## 1. Si el workflow de GHA falla

El workflow `.github/workflows/data-signals.yml` corre los lunes y jueves a las 06:00 UTC y puede fallar por:
- Token expirado o revocado.
- Secret o variable de GitHub Actions faltante (`GOOGLE_APPLICATION_CREDENTIALS_JSON`, `CLOUDFLARE_ANALYTICS_TOKEN`, `CLOUDFLARE_ZONE_ID`, `CLOUDFLARE_ACCOUNT_ID`).
- Cambio de formato en la API de GSC o Cloudflare.
- Quota agotada en GSC.

**Pasos:**

1. Ir a **GitHub → Actions → data-signals** y abrir el run fallido.
2. Expandir el step que falló y leer el mensaje de error completo.
3. Para re-ejecutar manualmente con `workflow_dispatch`:
   ```bash
   gh workflow run data-signals.yml --ref main
   ```
4. Para ver los últimos runs:
   ```bash
   gh run list --workflow=data-signals.yml --limit=10
   ```

---

## 2. Rotación de tokens

Los tokens tienen vida útil de **6 meses**. Fechas de rotación aproximadas:

| Secret | Próxima rotación |
|---|---|
| `GOOGLE_APPLICATION_CREDENTIALS_JSON` | 6 meses desde aprovisionamiento |
| `CLOUDFLARE_ANALYTICS_TOKEN` | 6 meses desde aprovisionamiento |
| `DATA_SIGNALS_PUSH_TOKEN` (secret del Environment `data-signals`) | **Sin expiración** (decisión del owner, 2026-11-25). Rotación preventiva cada 6 meses: revisar hacia ~2027-05-25, o antes ante cualquier sospecha de filtración |

### Renovar `DATA_SIGNALS_PUSH_TOKEN`

`main` exige PR y el `GITHUB_TOKEN` no puede saltarse esa regla, así que el paso "Commit data signals" empuja con un PAT fine-grained del owner (solo `cortega26/Monedario`, permiso **Contents: Read and write**). Si el PAT se revoca o vence, el workflow falla con `GH006` o `Bad credentials` en ese paso, igual que en los runs del 12, 19 y 23 de noviembre de 2026.

El PAT se creó **sin expiración**. Como permite saltarse la protección de `main` (el owner es admin y `enforce_admins` está en false), un token que no caduca amplía la ventana de exposición si se filtra. Controles compensatorios vigentes: permiso único Contents: read/write, un solo repositorio, secret guardado en un Environment restringido a la rama `main`. Por eso se mantiene la rotación preventiva cada 6 meses y se revisa la fecha de último uso del token en <https://github.com/settings/personal-access-tokens>.

1. Crear un PAT nuevo en <https://github.com/settings/personal-access-tokens/new> con los mismos permisos.
2. Guardarlo sin mostrarlo en pantalla:

```bash
read -rs -p "PAT: " T; echo; printf %s "$T" | gh secret set DATA_SIGNALS_PUSH_TOKEN --env data-signals; unset T
```

3. Borrar el PAT anterior en GitHub y lanzar `workflow_dispatch` para comprobar.

El Environment `data-signals` solo admite la rama `main`, de modo que el secret no está disponible para workflows de ramas de PR.

### Cómo actualizar secretos y variables en GHA

```bash
# Service account de GSC: regenerar clave en Google Cloud Console, luego:
gh secret set GOOGLE_APPLICATION_CREDENTIALS_JSON \
  --body "$(cat nueva-service-account-key.json)"

# Token de Cloudflare: crear nuevo en dash.cloudflare.com, luego:
gh secret set CLOUDFLARE_ANALYTICS_TOKEN \
  --body "cftoken_xxxxxxxxxxxxx"

# IDs de Cloudflare: configurar como variables de Actions
gh variable set CLOUDFLARE_ZONE_ID \
  --body "<cloudflare-zone-id>"

gh variable set CLOUDFLARE_ACCOUNT_ID \
  --body "<cloudflare-account-id>"
```

### Verificar que el token nuevo funciona (dry-run)

```bash
# GSC — el helper local carga .env.local/.env sin export manual
pnpm run data-signals:gsc:local -- --week=2026-W16 --dry-run

# Cloudflare — el helper local carga .env.local/.env sin export manual
pnpm run data-signals:cloudflare:local -- --week=2026-W16 --dry-run
```

Los comandos sin sufijo `:local` siguen siendo la opción correcta para CI o para shells donde prefieras exportar las variables explícitamente.

---

## 3. Si hay 0 rows en el RUM (cloudflare rum.json vacío)

**No es un error.** El RUM de Cloudflare requiere visitas reales que activen el beacon. En semanas con tráfico bajo (feriados, semanas sin publicación) puede haber pocas o ninguna fila.

Síntomas normales:
- `{week}-rum.json` con `"data": []`
- El bloque "Performance real" no aparece en el scorecard (porque no hay rows)

Síntoma de error real:
- El script termina con exit code 1 o un error en los logs de GHA

Si hay 0 rows por más de 3 semanas consecutivas, investigar si el beacon de RUM está activo en Cloudflare Dashboard → Web Analytics.

---

## 4. Regenerar una semana específica

Si los archivos de una semana están corruptos o faltan:

```bash
# GSC — semana específica
GOOGLE_APPLICATION_CREDENTIALS_JSON="$(cat .env.local | grep GOOGLE | cut -d= -f2-)" \
  pnpm run data-signals:gsc -- --week=2026-W16

# Cloudflare — semana específica
CLOUDFLARE_ANALYTICS_TOKEN="..." \
  pnpm run data-signals:cloudflare -- --week=2026-W16
```

Para verificar sin escribir archivos, usar `--dry-run`:

```bash
pnpm run data-signals:gsc -- --week=2026-W16 --dry-run
pnpm run data-signals:cloudflare -- --week=2026-W16 --dry-run
```

---

## 5. Rotación trimestral de archivos JSON

Los archivos con más de 90 días se mueven a `output/archive/data-signals/`. Ver `output/operations/data-signals/README.md` para el comando completo.

Ejecutar una vez por trimestre (enero, abril, julio, octubre).


## Revisiones del informe de búsqueda

En Actions → Data Signals, abrir la ejecución de la semana y buscar el artefacto
`search-AAAA-Wnn-<run_id>-<intento>`. Cada captura persistida genera su propio
informe. El resumen del job y `revision.md` identifican el commit posterior al
rebase y la cobertura. Conservar como referencia la última revisión de la semana
con siete días finales en cada ventana comparada. El jueves puede seguir siendo
provisional. No interpretar ausencia de datos como cero.

La retención del artefacto es de 14 días. Para reconstruirlo más tarde, usar un
checkout aislado del SHA indicado y ejecutar los dos comandos del paso
`Rebuild weekly report` con un directorio vacío cuyo nombre sea la semana ISO.
Los datos de entrada se conservan en Git. La fecha de generación cambiará.
Si falla la subida, reintentar solo el job de reconciliación para reutilizar el
mismo SHA. No es necesario repetir las consultas ni reabrir el issue del lunes.
