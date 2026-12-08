# A-s-Contractor-Services

Website for A's Contractor Services — a static, single-page site (no build step).

## Files

- `index.html` — page content
- `styles.css` — design
- `script.js` — menu, quote form, config wiring
- `config.js` — **phone, email, Facebook link, service area, hours, photos, reviews**

## Before going live

1. Have the owner confirm the details in `config.js` (hours, licensing line, service area), then set `isPreview: false`. Set `logoSrc` to the owner-approved logo file.
2. Optional: add project photos to `images/` and list them under `gallery`; add real customer reviews under `reviews`. Those sections stay hidden while empty.
3. Review the service lists and FAQ answers in `index.html` with the owner.

## Preview locally

Open `index.html` in a browser, or run `python3 -m http.server` and visit http://localhost:8000.

## Hosting

Any static host works (GitHub Pages, Netlify, Cloudflare Pages). The quote form opens the visitor's email app with the request pre-filled, so no server is needed.
