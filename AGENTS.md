# AGENTS.md

## Cursor Cloud specific instructions

### Overview

Official digital home of the **Mwata Kazembe Kingdom** — a static institutional site (vanilla HTML, CSS, ES modules). No package manager, build step, backend, or database.

### Running the dev server

Serve the repo root over HTTP (ES module imports require it):

```
python3 -m http.server 8080 --directory /workspace
```

Open `http://localhost:8080/` in a browser.

### Lint / Test / Build

- **Lint**: No project linter configured.
- **Tests**: None.
- **Build**: None at deploy time. `index.html` and the per-section HTML files (`mutomboko.html`, `governance.html`, …) are generated and committed: edit `index.html` or `src/page-meta.js`, then run `node tools/build-pages.mjs`. Never edit a section file by hand.

### Key files

| File | Purpose |
|---|---|
| `index.html` | Shell: header, page containers, footer mount points |
| `src/page-meta.js` | Address, title and description of every page; `SITE_URL` (change here if the domain changes) |
| `tools/build-pages.mjs` | Generates section HTML files, `sitemap.xml`, `robots.txt` |
| `vercel.json` | Clean addresses (`/mutomboko` serves `mutomboko.html`) |
| `src/app.js` | Navigation, page routing, UI rendering |
| `src/kingdom-data.js` | IA, copy, governance/home content; imports verified history from `data.js` |
| `src/data.js` | Verified rulers, ceremony steps, routes, sources, calendar |
| `src/styles.css` | Institutional design system |
| `src/mobile-editorial.js` | Mobile swipe track hints |
| `src/motion.js` | GSAP motion layer: page transitions, hero entrances, parallax, scroll reveals |
| `src/vendor/gsap.min.js` | GSAP 3.12.5 core |
| `src/vendor/ScrollTrigger.min.js` | GSAP ScrollTrigger plugin (scroll-driven motion) |

### Gotchas

- Sections render on first visit only (`ensureRendered` in `app.js`); do not assume another section's DOM exists.
- Author links as `#section`; `useRealLinks` publishes them as `/page#section`. Old `/#section` links are forwarded.
- `python3 -m http.server` does not resolve clean addresses on refresh; open `/mutomboko.html` locally.
- Must be served over HTTP (`file://` breaks ES modules).
- Placeholder copy is marked **content required** where official kingdom text is not yet supplied.
- Real images: `assets/images/` only for heroes; avoid `assets/generated/` on the public face except where clearly labeled.
- Google Fonts from CDN; degrades to system fonts offline.
