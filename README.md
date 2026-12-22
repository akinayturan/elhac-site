# elhac.com — rekonstruierte Website

Statische Neurekonstruktion des ehemaligen Auftritts von **elhac.com**
(„El HAC – Tattoo Artist"), basierend auf:

- dem lokalen Original-Datenbestand (`elhac.com/` Bild-Backup)
- rekonstruierten Inhalten aus dem Internet Archive (web.archive.org, 2013–2017)

## Tech-Stack

- Pure HTML / CSS / JavaScript (kein Framework, kein Build-Schritt)
- Google Fonts (Cinzel, Cormorant Garamond, Inter)
- Deployment: Vercel (static), `vercel.json` mit Cache-Headern für `/assets`

## Struktur

```
elhac-site/
├── index.html      # Single Page: Hero, News, Bio, Honey, No 99, Drinks,
│                   # Candle, Cover, Hotel, Tattoos, Team, Kontakt
├── styles.css      # Dark/Gold Theme (Honeyskull-Branding)
├── script.js       # Nav, Scroll-Reveal, Hero-Slider, Lightbox, Mailto-Form
├── vercel.json
└── assets/img/     # Original-Bilder aus dem Backup (umbenannt, ohne Leerzeichen)
```

## Lokal öffnen

Einfach `index.html` im Browser öffnen oder:

```bash
npx serve .
```

## Deployen (Vercel)

```bash
npx vercel --prod
```

## Hinweise / Bekannte Lücken

- Die Original-Team-Fotos und Tattoo-Galerie-Bilder waren nicht im Backup enthalten;
  das Team wird nur namentlich dargestellt.
- Die Hotel-Seite (Bodrum) zeigte im Archiv nur einen Buchungsformular-Baum ohne
  eigene Fotos; Preise und Kontaktdaten wurden aus dem Archivtext übernommen.
- Der Bestelldialog des Honigs war ein Joomla-Formular; hier durch ein Mailto-Formular ersetzt.
- E-Mail-Adresse `office@elhac.com` im Formular ist ein Platzhalter.
