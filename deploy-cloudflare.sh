#!/usr/bin/env bash
# Nasadenie na Cloudflare Pages (projekt "game-pocs").
# Predpoklad: Cloudflare účet + jednorazové prihlásenie `npx wrangler login`.
set -euo pipefail
cd "$(dirname "$0")"

echo "== build kino =="
(cd ../kinoPoC && npm run build)
echo "== build duna =="
(cd ../dunaPoC && npm run build)
echo "== build kino-orion =="
(cd ../kino-orion && npm run build -- --base=./)
rm -rf kino duna kino-orion
cp -R ../kinoPoC/dist kino
cp -R ../dunaPoC/dist duna
cp -R ../kino-orion/dist kino-orion

# Čistý staging bez gitu a pomocných súborov
STAGE="$(mktemp -d)"
trap 'rm -rf "$STAGE"' EXIT
rsync -a --exclude '.git' --exclude '.DS_Store' --exclude '.nojekyll' \
  --exclude '*.sh' --exclude '*.md' --exclude '.gitignore' ./ "$STAGE/"

if ! npx --yes wrangler whoami >/dev/null 2>&1; then
  echo "Nie si prihlásený do Cloudflare – spusti najprv: npx wrangler login"
  exit 1
fi

npx --yes wrangler pages deploy "$STAGE" --project-name=game-pocs
echo "Hotovo – nasadené na Cloudflare Pages."
