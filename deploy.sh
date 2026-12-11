#!/usr/bin/env bash
# Nasadenie herných PoC na GitHub Pages: rebuild oboch hier, prekopírovanie
# dist výstupov a push. Spúšťať z priečinka webDeploy: ./deploy.sh
set -euo pipefail
cd "$(dirname "$0")"

echo "== build kino =="
(cd ../kinoPoC && npm run build)
echo "== build duna =="
(cd ../dunaPoC && npm run build)

rm -rf kino duna
cp -R ../kinoPoC/dist kino
cp -R ../dunaPoC/dist duna

git add -A
if git diff --cached --quiet; then
  echo "Žiadne zmeny na nasadenie."
  exit 0
fi
git commit -m "Aktualizácia buildov ($(date +%Y-%m-%d))"
git push
echo "Hotovo – o pár minút živé na GitHub Pages."
