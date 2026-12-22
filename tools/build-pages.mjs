// Regenerates index.html's head metadata, one HTML file per section, robots.txt
// and sitemap.xml. Run after editing index.html or src/page-meta.js:
//   node tools/build-pages.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { pageMeta, pageUrl, SITE_URL } from "../src/page-meta.js";

const root = new URL("../", import.meta.url);
const shell = readFileSync(new URL("index.html", root), "utf8");
const esc = (v) => v.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

function replaceOne(html, pattern, value) {
  if ((html.match(new RegExp(pattern, "g")) || []).length !== 1) throw new Error(`Expected one match: ${pattern}`);
  return html.replace(new RegExp(pattern), (_, before, after) => before + value + after);
}

for (const [id, meta] of Object.entries(pageMeta)) {
  const title = esc(meta.title);
  const description = esc(meta.description);
  const url = pageUrl(id);
  let html = shell;
  html = replaceOne(html, "(<title>)[^<]*(</title>)", title);
  html = replaceOne(html, '(<meta name="description" content=")[^"]*(">)', description);
  html = replaceOne(html, '(<link rel="canonical" href=")[^"]*(">)', url);
  html = replaceOne(html, '(<meta property="og:title" content=")[^"]*(">)', title);
  html = replaceOne(html, '(<meta property="og:description" content=")[^"]*(">)', description);
  html = replaceOne(html, '(<meta property="og:url" content=")[^"]*(">)', url);
  html = replaceOne(html, '(<meta property="og:image" content=")[^"]*(">)', `${SITE_URL}assets/images/social-preview.jpg`);
  html = html.replace(/(<section class="page[^"]*?) active"/, '$1"');
  html = replaceOne(html, `(<section class="page[^"]*)(" id="page-${id}")`, " active");
  writeFileSync(new URL(id === "home" ? "index.html" : `${id}.html`, root), html);
}

const urls = [...Object.keys(pageMeta).map(pageUrl), `${SITE_URL}assets/archive/the-lands-of-cazembe-1873.pdf`];
writeFileSync(
  new URL("sitemap.xml", root),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url>\n    <loc>${u}</loc>\n  </url>`)
    .join("\n")}\n</urlset>\n`
);
writeFileSync(new URL("robots.txt", root), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}sitemap.xml\n`);
