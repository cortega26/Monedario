# Stack

Descripcion factual del stack del repositorio para contributors y agentes.

## Runtime principal

- Node 22 (`.nvmrc`)
- pnpm (version exacta en `package.json` -> `packageManager`)
- ESM (`"type": "module"`)

## Frameworks y librerias de aplicacion

Las versiones exactas viven en `package.json`; este documento no las fija para no desalinearse.

- Astro (`astro`)
- React 19 (`react`, `react-dom`)
- MDX (`@astrojs/mdx`)
- RSS (`@astrojs/rss`)
- Sitemap (`@astrojs/sitemap`)
- TailwindCSS 4 (`tailwindcss`, `@tailwindcss/vite`)
- Sharp (`sharp`) para procesamiento de imagenes
- Satori y Resvg (`satori`, `@resvg/resvg-js`) para imagenes OG
- `Date` nativo e `Intl` para fechas

## Tooling de calidad

- TypeScript
- Vitest (con cobertura v8)
- ESLint
- Prettier
- Astro check (`@astrojs/check`)
- Pagefind para busqueda estatica

## Integraciones de build

- Datos economicos: snapshot versionado que refresca a diario el Worker `economic-snapshot-refresh` (BCCh/SiETE como fuente primaria de UF, dolar y UTM; INE para IPC). Mindicador queda como respaldo y como modo `live` opcional del provider
- GitHub Actions (runners GitHub-hosted `ubuntu-24.04`) para CI y jobs programados
- Cloudflare Workers (`workers/`) desplegados con wrangler
- Cloudflare Pages como superficie de publicacion productiva del build estatico generado desde este repositorio

## Convenciones tecnicas visibles

- Alias `@` -> `src/`
- Runner de tests en entorno `node`
- Sitio estatico con validaciones de contenido, rutas, RSS, URLs e imagenes en build/CI

## Evidence

- `package.json`
- `.nvmrc`
- `vitest.config.ts`
- `eslint.config.js`
- `.github/workflows/ci.yml`
- `README.md`
