#!/usr/bin/env bash
set -euo pipefail
: "${DIST_PROOF:?Missing producer proof}"
if [[ "${CACHE_HIT:-}" == true ]]; then
  node scripts/ci-dist-handoff.mjs verify
else
  echo "::notice::Handoff unavailable, rebuilding this checkout once"
  node -e "require('node:fs').rmSync('dist', {recursive:true, force:true})"
  node scripts/hero-images/scan-articles.mjs
  node scripts/hero-images/build-prompts.mjs
  node scripts/png-to-avif.mjs --dir public/images/hero
  pnpm run build:ci
  node scripts/ci-dist-handoff.mjs recover
fi
