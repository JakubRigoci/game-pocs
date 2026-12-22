#!/usr/bin/env bash
# Nasadenie herných PoC na GitHub Pages: rebuild hier so zdrojákmi v ../,
# prekopírovanie dist výstupov, sync rozcestníka a single-file hier zo ../site/
# a push. Spúšťať z priečinka webDeploy: ./deploy.sh
# (Cloudflare Pages sa nasadzuje samo z repa csfd-games cez build.sh.)
set -euo pipefail
cd "$(dirname "$0")"

echo "== build kino =="
(cd ../kinoPoC && npm run build)
echo "== build duna =="
(cd ../dunaPoC && npm run build)

rm -rf kino duna
cp -R ../kinoPoC/dist kino
cp -R ../dunaPoC/dist duna

echo "== build kino-orion =="
(cd ../kino-orion && npm run build -- --base=./)
rm -rf kino-orion
cp -R ../kino-orion/dist kino-orion

# Rozcestník a single-file hry majú zdroj pravdy v ../site/
rm -rf duna-rt kino-mimika
cp ../site/index.html ../site/_headers .
cp -R ../site/duna-rt ../site/kino-mimika .

git add -A
if git diff --cached --quiet; then
  echo "Žiadne zmeny na nasadenie."
  exit 0
fi
git commit -m "Aktualizácia buildov ($(date +%Y-%m-%d))"
git push
echo "Hotovo – o pár minút živé na GitHub Pages."
