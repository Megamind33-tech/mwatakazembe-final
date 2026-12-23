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
| `src/umutomboko-data.js` | Umutomboko 2026 pictures, the Abena Mumba, the arena, and the sponsors (`sponsors.main` is the main sponsor; add others to `sponsors.list` with a logo and its `width`; the moving row on the home, Umutomboko and Support pages follows) |
| `src/image-credits.js` | Every picture: file, caption, credit, alt text |
| `src/credits-page.js` | The Credits page: sources, books, photographers, films. The only place that shows credits and source links |
| `src/data.js` | Verified rulers, ceremony steps, routes, sources, calendar |
| `src/theme.css` | Shell (top bar, menus, footer), home page, shared cards, buttons, motion. Loads after `styles.css` |
| `src/styles.css` | Colour, type and spacing tokens; layouts particular to one section |
| `src/royal.css` | The royal parts: first screen, gold frames, the Hall of the Mwatas, and the border. Loads after `theme.css` |
| `src/render-home.js`, `src/hero-slider.js` | Home page sections and the slides |
| `src/page-parts.js` | Parts shared by inner pages: title band, filter bar, Kingdom at a Glance, gold frame, the Hall of the Mwatas |
| `src/icons.js` | Line icons, used as `icon("name")` |
| `src/site-search.js` | Search panel; indexes the data files as the visitor types |
| `tools/build-patterns.mjs` | Draws `assets/patterns/*.svg` (page ground, cloth, rosette, frieze, and the border of axe, sword and mukonso) from the motifs of the arms and flag |
| `src/mobile-editorial.js` | Mobile swipe track hints |
| `src/motion.js` | Scroll reveals, picture drift, contents-list marker, compact top bar. No libraries |
| `src/vendor/`, `src/interaction-dna.*` | Not loaded by any page |

### Gotchas

- Sections render on first visit only (`ensureRendered` in `app.js`); do not assume another section's DOM exists.
- Author links as `#section`; `useRealLinks` publishes them as `/page#section`. Old `/#section` links are forwarded.
- `python3 -m http.server` does not resolve clean addresses on refresh; open `/mutomboko.html` locally.
- Must be served over HTTP (`file://` breaks ES modules).
- Real pictures only. Nothing from `assets/generated/` is shown on the site.
- No credits, source lines, or outside links under stories and pictures. They belong on the Credits page, which builds itself from the data files.
- Captions say who, where, or what is happening. They never describe what a person is wearing or how they look; that belongs in `altText` only, for readers who cannot see the picture.
- Do not add filler: no invented items, prices, offices, statements, or statistics. Leave a section out until there is something real to put in it.
- Our people came from the Lunda Empire of His Imperial Majesty Mwat Yamvu, in what was Katanga (DRC). Never write that they came from Kola, whatever a source says.
- Names come from the Kingdom. If a person in a picture is not named, ask; do not guess.
- Removed addresses (`/museum`, `/store`, `/membership`) are forwarded in `vercel.json`; removed sections in `MOVED_ANCHORS` (`app.js`).
- Phone, email and social links have empty slots in `siteMeta` and `socialLinks` (`kingdom-data.js`). Fill in the value and the line or icon appears in the header, footer and Contact page.
- Titles of long pages are listed under "On this page" by `addContents` in `app.js`; a new `.subsection` with an id and a heading joins the list by itself.
- The Mwata's portrait in the governance chart must stay larger than any officer's card.
- Home page tiles, slides and news use small copies in `assets/images/kazembe/home/` (`image`, `thumb`), so the page opens on a slow phone line; opening slides load their pictures one ahead.
- The ceremony is written **Umutomboko**; "Mutomboko" stays only in the titles of books and reports, and in addresses.
- The head of every page is the flag: blue band, white band, red band (`.site-header`, `.utility-bar`). Keep all three, in that order, on every screen; a line of the red stays when the page is scrolled.
- The first screen of the home page holds the Mwata and nothing else. Home order: the Mwata, welcome and Umutomboko, the chiefs, then news, development, figures, sponsors.
- The Hall of the Mwatas takes portraits from `assets/images/kazembe/hall/mwata-N.webp` (3:4); add the number to `HALL_PORTRAITS` in `page-parts.js`. Without one the royal arms stand in. The line under each name is `note` in `data.js`. Senior Chiefs on the home page: `homeChiefs` in `kingdom-data.js`.
- `h1`, `h2` and frame titles use `--font-display` (Cinzel); all reading text uses `--font-sans`.
- News is headed "From the Palace"; links that open a section say "Enter".
- Google Fonts from CDN; degrades to system fonts offline.
