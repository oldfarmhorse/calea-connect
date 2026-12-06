# caleaconnect.eu

Statische website van Calea Connect S.R.L., gehost op GitHub Pages. Geen framework, geen build-stap: wat in de main-branch staat, staat online.

## Mappenstructuur

```
/                         Nederlandse homepage (index.html)
/privacy/                 Privacyverklaring (NL)
/juridisch/               Juridische informatie (NL)
/en/                      Engelse homepage
/en/privacy/              Privacy notice (EN)
/en/legal/                Legal information (EN)
/ro/                      Roemeense homepage
/ro/confidentialitate/    Politica de confidențialitate (RO)
/ro/informatii-legale/    Informații legale (RO)
/404.html                 Foutpagina (GitHub Pages toont die automatisch)
/assets/css/style.css     Alle opmaak (drie kleuren: #FFFFFF, #FF8B20, #052A86)
/assets/js/main.js        Mobiel menu en contactformulier (Formward via fetch)
/assets/fonts/            Cormorant Garamond en Work Sans, woff2, lokaal gehost (SIL OFL)
/assets/img/              Logo (standaard en invers), portret, favicon, deelafbeelding
/favicon.ico
/sitemap.xml, /robots.txt
/CNAME                    Eigen domein voor GitHub Pages — niet verwijderen
/.nojekyll                Zet de Jekyll-verwerking van GitHub Pages uit
```

Elke pagina is een map met een `index.html`, zodat de adressen eindigen op `/`. Alle verwijzingen naar bestanden beginnen met `/` (vanaf de root), zodat ze ook op de 404-pagina werken.

## Lokaal testen

Start een webserver in de root van de repository (niet door `index.html` dubbel te klikken: de paden vanaf `/` werken dan niet):

```
python3 -m http.server 8000
```

Open daarna http://localhost:8000/, http://localhost:8000/en/ en http://localhost:8000/ro/.

Het contactformulier verstuurt ook lokaal echt naar Formward. Dat lukt alleen als `http://localhost:8000` in Formward bij de toegestane websites van het formulier staat; anders weigert Formward de verzending en toont de site de foutmelding. Test met een duidelijk testbericht.

## Publiceren

Commit en push naar de branch `main`:

```
git add -A
git commit -m "Beschrijving van de wijziging"
git push origin main
```

GitHub Pages publiceert binnen een paar minuten. De voortgang staat onder het tabblad **Actions** van de repository.

## HTTPS controleren

1. Ga in de repository naar **Settings → Pages**.
2. Controleer onder **Custom domain** dat het domein uit het CNAME-bestand staat en dat de DNS-controle geslaagd is.
3. Vink **Enforce HTTPS** aan. Is het vakje grijs, wacht dan tot GitHub het certificaat heeft uitgegeven (dat kan tot 24 uur duren na een domeinwijziging) en probeer opnieuw.

## Domein

Het CNAME-bestand bepaalt het hoofddomein. Canonical-tags, hreflang-tags, Open Graph-tags, `sitemap.xml` en `robots.txt` gebruiken hetzelfde domein. Verander je het CNAME-bestand, vervang dan het domein ook in die bestanden, bijvoorbeeld:

```
grep -rl "https://caleaconnect.eu" --include=*.html --include=*.xml --include=*.txt . \
  | xargs sed -i 's#https://caleaconnect.eu#https://www.caleaconnect.eu#g'
```

## Kwaliteitscontrole

Draai Lighthouse (Chrome DevTools → Lighthouse) op de live site, niet op localhost: op localhost faalt de canonical-controle omdat de canonical naar het echte domein wijst.
