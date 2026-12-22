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
| `src/umutomboko-data.js` | Umutomboko 2026 pictures, the Abena Mumba, the arena, and the sponsors (add a sponsor to `sponsors.list`) |
| `src/image-credits.js` | Every picture: file, caption, credit, alt text |
| `src/data.js` | Verified rulers, ceremony steps, routes, sources, calendar |
| `src/theme.css` | Shell (top bar, menus, footer), home page, shared cards, buttons, motion. Loads after `styles.css` |
| `src/styles.css` | Colour, type and spacing tokens; layouts particular to one section |
| `src/render-home.js`, `src/hero-slider.js` | Home page sections and the opening slides |
| `src/page-parts.js` | Parts shared by inner pages: title band, filter bar, Kingdom at a Glance, ruler rail |
| `src/icons.js` | Line icons, used as `icon("name")` |
| `src/site-search.js` | Search panel; indexes the data files as the visitor types |
| `tools/build-patterns.mjs` | Draws `assets/patterns/*.svg` (page ground, cloth, rosette, frieze) from the motifs of the arms and flag |
| `src/mobile-editorial.js` | Mobile swipe track hints |
| `src/motion.js` | Scroll reveals, picture drift, contents-list marker, compact top bar. No libraries |
| `src/vendor/`, `src/interaction-dna.*` | Not loaded by any page |

### Gotchas

- Sections render on first visit only (`ensureRendered` in `app.js`); do not assume another section's DOM exists.
- Author links as `#section`; `useRealLinks` publishes them as `/page#section`. Old `/#section` links are forwarded.
- `python3 -m http.server` does not resolve clean addresses on refresh; open `/mutomboko.html` locally.
- Must be served over HTTP (`file://` breaks ES modules).
- Placeholder copy is marked **content required** where official kingdom text is not yet supplied.
- Real images: `assets/images/` only for heroes; avoid `assets/generated/` on the public face except where clearly labeled.
- Phone, email and social links have empty slots in `siteMeta` and `socialLinks` (`kingdom-data.js`). Fill in the value and the line or icon appears in the header, footer and Contact page.
- Titles of long pages are listed under "On this page" by `addContents` in `app.js`; a new `.subsection` with an id and a heading joins the list by itself.
- The Mwata's portrait in the governance chart must stay larger than any officer's card.
- Home page tiles use small copies in `assets/images/kazembe/home/`; opening slides load their pictures one ahead.
- The ceremony is written **Umutomboko**; "Mutomboko" stays only in the titles of books and reports, and in addresses.
- Google Fonts from CDN; degrades to system fonts offline.
