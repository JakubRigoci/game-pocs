# Nasadenie na Cloudflare Pages

Celý tento priečinok je statický web (rozcestník + 4 hry), takže na Cloudflare
netreba žiadny build krok — stačí ho nahrať. Súbor `_headers` pridá na
Cloudflare `noindex` hlavičku (rovnakú funkciu ako meta tag na rozcestníku).

Jediné, čo musíš spraviť ty (účet a prihlásenie nemôže spraviť Claude):

## Možnosť A — napojenie na GitHub repo (odporúčané, bez CLI)

1. Zaregistruj sa / prihlás na https://dash.cloudflare.com
2. **Workers & Pages → Create → Pages → Connect to Git**
3. Vyber repo `JakubRigoci/game-pocs` (Cloudflare si vypýta GitHub autorizáciu)
4. Nastavenia buildu nechaj prázdne:
   - Framework preset: **None**
   - Build command: *(prázdne)*
   - Build output directory: `/`
5. **Save and Deploy**

Výsledok: web beží na `https://game-pocs.pages.dev` a **každý push do repa
(t. j. každé spustenie `./deploy.sh`) sa automaticky nasadí aj na Cloudflare** —
netreba nič navyše.

## Možnosť B — priamy upload cez CLI (bez väzby na GitHub)

1. Zaregistruj sa / prihlás na https://dash.cloudflare.com
2. Jednorazovo: `npx wrangler login` (otvorí prehliadač)
3. Potom vždy: `./deploy-cloudflare.sh`
   (zbuilduje kino + dunu, prekopíruje disty a nahrá čistý obsah priečinka
   bez gitu a skriptov do Pages projektu `game-pocs`)

## Poznámky

- Limit Cloudflare Pages je 25 MB na súbor — najväčší náš je ~6 MB (duna-rt), OK.
- GitHub Pages verzia (`https://jakubrigoci.github.io/game-pocs/`) beží ďalej
  nezávisle; Cloudflare je len ďalšie miesto, kde ten istý obsah žije.
- `.nojekyll` a `deploy.sh` sa Cloudflare netýkajú (možnosť B ich ani nenahráva).
