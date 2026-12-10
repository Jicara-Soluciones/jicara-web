# AGENTS.md — Jícara / The Good Cup™ website

Read this before changing anything. It is the handoff for any person or AI agent working on the site.

## What this is

Marketing site for **Jícara Soluciones Sostenibles**, the Costa Rica distributor of **The Good Cup™** (a paper cup with an integrated lid, no plastic). Static site, no build step, no framework. Hosted on **GitHub Pages** at **https://jicarasoluciones.com** (custom domain set by the `CNAME` file).

Contact: info@jicarasoluciones.com · WhatsApp +506 8704-2226 / +506 8816-4656 · Instagram @jicarasoluciones

## Files

```
index.html        Inicio   (scroll-to-close cup animation, Jícara style)
productos.html    Productos (The Good Cup™ style)
impacto.html      Impacto   (The Good Cup™ style)
nosotros.html     Nosotros  (Jícara style)
contacto.html     Contacto  (Jícara style, form)
404.html          Not-found page (uses absolute /assets paths on purpose)
assets/css/site.css   All styles. Header comment explains the design system.
assets/js/site.js     All behaviour: scroll animation, tap-to-close, carousel, size toggle, plastic slider, form.
assets/fonts/         axehandel.woff2 (The Good Cup™ display font)
assets/anim/          Cup stills a01–a12 ("THE GOOD CUP - animated N"); 4, 5 and 10 are not used
assets/cups/          Size line-up, white-*/kraft-* (4, 8, 12, 16, 22 oz), hero-12oz
assets/photos/        In-use photos (carousel on Productos, Inicio, Contacto)
assets/awards/ assets/certs/ assets/impacto/ assets/brand/
assets/og.jpg         Link-preview image (WhatsApp, social)
CNAME, robots.txt, sitemap.xml, .nojekyll
```

**The HTML files are the source of truth.** Header, footer and bottom tab bar are copied into each page: a change there (email, menu label, phone) must be made in all six HTML files.

## Design rules (agreed with Julian — keep them)

- **Jícara pages** (Inicio, Nosotros, Contacto, header, footer): black `#111` on white, greys only, Helvetica Neue. **No red anywhere.**
- **The Good Cup™ pages** (Productos, Impacto, inside `<div class="tgc">`): **teal and its hues only — no pink and no white backgrounds.** Section classes: `t-base #008EA6`, `t-dark #00697B`, `t-deep #004A57` (white text), `t-light #99D2DB`, `t-pale #CCE8ED` (dark teal text). Alternate light and dark sections.
- **AxeHandel** (`.disp`, `.num`) for TGC headings and big numbers (kg, %, "~30 % de ahorro en espacio"). Body text Helvetica Neue.
- TGC logo is white. Award logos in full colour. Certification logos float free (no circles): white on dark teal (Impacto), original teal on light teal (Productos).
- **Every visible "The Good Cup" is written "The Good Cup™".** Not needed inside alt text or meta descriptions.
- Spanish (Costa Rica, voseo: "Contanos", "Tocá", "Sumá") is the default language. Percentages are written with a space: "30 %".
- Mobile (≤760px): fixed bottom tab bar, stacked sections. Test at 390px wide.

## Numbers used on the site (sources: industry averages, 12 oz cups)

- Plastic: 3.5 g per lid + 0.825 g coating = **4.325 g per cup** → 1M = 4,325 kg; 5M = 21,625; 10M = 43,250; 25M = 108,125; 50M = 216,250. Constant `G_PER_CUP` in site.js.
- Space per 1M cups: cups 8.6 CBM + lids 5 CBM = **13.6 CBM** vs The Good Cup™ **9.6 CBM** → ~30 %.
- Sizes: 4, 8, 12, 16, 22, 32 oz (120–950 ml, approximate). 32 oz has no photo, so it is not in the line-up; it is mentioned in a note and offered in the form.

## Contact form

`contacto.html` → `<form data-form data-endpoint="...">`. Put the Formspree endpoint (`https://formspree.io/f/XXXXXXX`) in `data-endpoint`. Empty = the form shows a "not connected" message and sends nothing. Submissions go to info@jicarasoluciones.com.

## How to edit and deploy

1. Edit the HTML/CSS/JS directly (github.com pencil icon, or a local clone with GitHub Desktop).
2. Commit to `main`. GitHub Pages republishes in about a minute.
3. Check desktop and a 390px-wide phone view before committing layout changes.

GitHub Pages settings: Source = Deploy from branch, `main`, `/ (root)`. Custom domain `jicarasoluciones.com`, Enforce HTTPS on.
DNS: apex A records 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153; `www` CNAME → `<github-account>.github.io`.

## Where the original assets live

Google Drive, shared drive **00_WEBSITE / 01. Website Assets** (Jícara account). Originals are never edited; the files here are web-optimised copies (WebP). To add an image: export WebP, max ~1600 px, put it under `assets/`.

## Pending (as of December 2026)

- Jícara logo (header currently uses the "JÍCARA" wordmark) and favicon
- Photo of a jícara fruit for Nosotros (currently a line drawing placeholder)
- 32 oz cup photo; custom-branded cup examples; client logos for "Familia Jícara" (currently a "Unite a la familia" button)
- English version under `/en/` (the EN switch in the header is greyed out)
- Web licences for Helvetica Neue and AxeHandel (site uses system Helvetica and the AxeHandel file for now)
- Privacy notice, analytics, names of the "marcas líderes" (on hold)
- Benefit descriptions and the 3 closing-step texts were drafted by Claude; Julian edited some — confirm the rest

## Decisions log

- 2026-12: Static HTML on GitHub Pages chosen over Webflow/Framer for design freedom; domain already owned.
- 2026-12: Inicio animation uses the 9 "animated" stills, stepped, not the 90-frame stop-motion (looked unnatural). Closes in ~1 screen of scrolling.
- 2026-12: Productos/Impacto use teal hues only; pink dropped as a background.
- 2026-12: "Familia Jícara" is a join button until there are clients.
- 2026-12: Impacto cost-savings block ("Un ahorro de hasta…") and lid-type picker removed; the section shows only the space-saving comparison.
