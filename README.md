# Diotref

Moderni Jekyll site za Diotref - književno prevođenje i pagenorma.

## U izradi

Na `/` je trenutno prikazana stranica **„U izradi“** (`_layouts/construction.html`), a `robots.txt` blokira indeksiranje cijelog sajta. Izvorna početna stranica sačuvana je u `_drafts/index.html`.

Za povratak sadržaja:

1. Zamijenite sadržaj `index.html` sadržajem iz `_drafts/index.html`.
2. Vratite `robots.txt` na `Allow: /` i po želji ponovno dodajte `Sitemap`.
3. Objavite promjene.

## Stranice

- `/` - trenutno „U izradi“; izvorna početna čuva se u `_drafts/index.html`
- `/pagenorma/` - SaaS usluga: upravljanje književnim prijevodima i QA
- `/knjizevno-prevodenje/` - književno prevođenje s engleskog na hrvatski
- `/kontakt/` - kontakt i obrazac koji otvara e-mail aplikaciju
- `/404.html` - stranica za pogreške

## Lokalni razvoj

Potreban je Ruby 3.x i Bundler.

```bash
bundle install
bundle exec jekyll serve
```

Site se otvara na <http://localhost:4000>.

Bez Bundlera, ako je Jekyll instaliran globalno:

```bash
jekyll serve
```

## Objava

Repo je pripremljen za GitHub Pages preko GitHub Actions radnog toka
`.github/workflows/pages.yml`.

1. U GitHub repozitoriju otvorite **Settings → Pages**.
2. Pod **Build and deployment → Source** odaberite **GitHub Actions**.
3. Push na `main` pokreće build i objavu.

Custom domena `diotref.hr` definirana je u `CNAME`.

## Prilagodba

- **Kontakt e-mail:** promijenite `email` u `_config.yml` (trenutno `davor@pagenorma.eu`).
- **Vanjske poveznice:** `pagenorma_url`, `pagenorma_app_url`, `linkedin_url` i `instagram_url` u `_config.yml`.
- **Boje i tipografija:** CSS varijable na početku `assets/css/style.css` (`--teal`, `--paper`, `--ink` itd.).
- **Slike:** `assets/images/` - screenshotovi pagenorme i naslovnice knjiga.

## Struktura

```text
_config.yml
_layouts/default.html
_includes/header.html
_includes/footer.html
index.html
pagenorma.html
knjizevno-prevodenje.html
kontakt.html
404.html
assets/css/style.css
assets/js/site.js
assets/images/
```
