# Nasadenie na Cloudflare Pages

Cloudflare Pages je napojené na **privátne repo `netglade/csfd-games`**
(git integrácia): každý push do `main` spustí build a nasadí celý web.

## Nastavenia v Cloudflare dashboarde (Workers Builds)

Nový Cloudflare flow (Workers) nemá „build output directory“ — výstupný
priečinok určuje `wrangler.jsonc` v koreni repa (`assets.directory: ./_site`).
V dashboarde treba len:

| Nastavenie | Hodnota |
| --- | --- |
| Production branch | `main` |
| Build command | `bash build.sh` |
| Deploy command | `npx wrangler deploy` |
| Root directory | `/` (nechať prázdne) |

`build.sh` v koreni repa zbuilduje kinoPoC, dunaPoC a kino-orion (`npm ci`
podľa lockfile-ov) a zloží výsledok do `_site/`: rozcestník + `_headers`
+ single-file hry zo `site/` a `kino/`, `duna/`, `kino-orion/` z buildov.

`site/_headers` nastaví na Cloudflare `X-Robots-Tag: noindex` pre celý web.
Ak treba obmedziť embedovanie, pridaj tam `Content-Security-Policy:
frame-ancestors …`.

## Alternatíva — priamy upload cez CLI (bez git integrácie)

1. Jednorazovo: `npx wrangler login`
2. `./deploy-cloudflare.sh` (builduje a nahrá obsah webDeploy do projektu `game-pocs`)

## Poznámky

- Limit Cloudflare Pages je 25 MB na súbor — najväčší náš je ~6 MB (duna-rt), OK.
- GitHub Pages (`https://jakubrigoci.github.io/game-pocs/`) beží ďalej nezávisle
  cez `./deploy.sh`; zdroj pravdy pre rozcestník a single-file hry je `../site/`.
