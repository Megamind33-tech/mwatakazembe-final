import {
  calendar,
  developmentHighlights,
  heroSlides,
  kingdomFigures,
  newsItems,
  promoTiles,
  siteMeta
} from "./kingdom-data.js";
import { icon } from "./icons.js";
import { getCreditById } from "./image-credits.js";
import { supportingVideos } from "./kazembe-supporting-media.js";
import { esc } from "./ui-helpers.js";
import { sponsors } from "./umutomboko-data.js";

const EMBLEMS = ["identity-flag", "identity-coat-of-arms"];

/** Picture for a news item: a photograph fills the frame, an emblem sits inside it. */
export function newsPicture(item, { small = false } = {}) {
  const credit = getCreditById(item.imageCreditId);
  if (!credit) return "";
  return `<span class="news-media ${EMBLEMS.includes(item.imageCreditId) ? "is-emblem" : ""}"><img src="${esc((small && item.thumb) || credit.src)}" alt="" loading="lazy"></span>`;
}

const SPONSOR_GAP = 50;
const SPONSOR_RUNS = 6;

/** The main sponsor, standing still above the moving row. */
function mainSponsor({ name, logo, ground }) {
  const face = logo
    ? `<img src="${esc(logo)}" alt="${esc(name)}"${ground ? ` class="has-ground" style="background:${esc(ground)}"` : ""}>`
    : `<strong>${esc(name)}</strong>`;
  return `<p class="main-sponsor"><span>Main sponsor</span>${face}</p>`;
}

/**
 * The sponsors' logos in one row that drifts to the right without end. The row
 * holds the list several times over and moves by exactly one list, so the join
 * is never seen. Only the first list is read out or reached by keyboard.
 */
export function sponsorsBlock() {
  const length = sponsors.list.reduce((sum, s) => sum + s.width + SPONSOR_GAP, 0);
  const run = (copy) =>
    sponsors.list
      .map(({ name, logo, ground, url, width }) => {
        const face = logo ? `<img src="${esc(logo)}" alt="${esc(name)}">` : `<span class="sponsor-name">${esc(name)}</span>`;
        const attrs = `class="sponsor-logo${ground ? " has-ground" : ""}" style="width:${width}px${ground ? `;background:${esc(ground)}` : ""}"`;
        return `<li>${url ? `<a ${attrs} href="${esc(url)}" target="_blank" rel="noreferrer" title="${esc(name)}"${copy ? ' tabindex="-1"' : ""}>${face}</a>` : `<span ${attrs}>${face}</span>`}</li>`;
      })
      .join("");
  return `
    ${mainSponsor(sponsors.main)}
    <div class="marquee" style="--run:${length};--gap:${SPONSOR_GAP}px">
      <div class="marquee-track">
        ${Array.from({ length: SPONSOR_RUNS }, (_, copy) => `<ul class="marquee-run"${copy ? ' aria-hidden="true"' : ""}>${run(copy)}</ul>`).join("")}
      </div>
    </div>
  `;
}

function headRow(label, title, link) {
  return `
    <header class="head-row" data-reveal>
      <div>
        ${label ? `<p class="eyebrow">${esc(label)}</p>` : ""}
        <h2>${esc(title)}</h2>
      </div>
      ${link ? `<a class="link-arrow" href="${esc(link.href)}">${esc(link.label)}</a>` : ""}
    </header>
  `;
}

function heroHtml() {
  const slides = heroSlides
    .map((s, i) => {
      const credit = getCreditById(s.imageCreditId);
      return `
      <article class="hero-slide ${i === 0 ? "is-active" : ""}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${heroSlides.length}" ${i === 0 ? "" : "inert"}>
        <div class="hero-text">
          <p class="eyebrow">${esc(s.label)}</p>
          <h2 class="hero-title">${esc(s.title)}</h2>
          <p class="hero-copy">${esc(s.text)}</p>
          <a class="btn btn-primary" href="${esc(s.href)}" aria-label="See more: ${esc(s.title)}">See more</a>
        </div>
        <div class="hero-media">
          <img ${i === 0 ? 'fetchpriority="high" src' : "data-src"}="${esc(s.image || credit.src)}" alt="${esc(credit.altText)}"${s.focus ? ` style="object-position:${esc(s.focus)}"` : ""}>
        </div>
      </article>
    `;
    })
    .join("");

  return `
    <div class="hero-slider" data-hero-slider aria-roledescription="carousel" aria-label="The Kingdom in pictures">
      <div class="hero-slides">${slides}</div>
      <div class="hero-arrows">
        <button type="button" class="round-btn" data-slide="prev" aria-label="Previous slide">${icon("left")}</button>
        <button type="button" class="round-btn" data-slide="next" aria-label="Next slide">${icon("right")}</button>
      </div>
    </div>
  `;
}

function latestRow(item) {
  return `
    <a class="latest-row" href="${esc(item.href || "#newsroom")}">
      ${newsPicture(item, { small: true })}
      <span class="latest-text">
        <span class="news-meta"><strong>${esc(item.category)}</strong> <span>${esc(item.date)}</span></span>
        <span class="latest-title">${esc(item.title)}</span>
      </span>
    </a>
  `;
}

function asideHtml(news) {
  const video = supportingVideos("mutomboko")[0];
  return `
    <aside class="hero-aside" aria-label="Welcome and notices">
      <section class="welcome-card" data-reveal>
        <span class="welcome-bg" data-parallax><img src="assets/images/kazembe/home/welcome-village.webp" alt=""></span>
        <div class="welcome-body">
          <h1>Welcome to the Mwata Kazembe Kingdom</h1>
          <p>${esc(siteMeta.subheadline)}</p>
          <a class="btn btn-primary" href="#kingdom">Read more</a>
        </div>
      </section>

      <button type="button" class="play-card" data-video="${esc(video.embedUrl)}" data-video-title="${esc(video.title)}" data-reveal>
        <span class="play-label">Umutomboko (State Ceremony)</span>
        <span class="play-title">The Dance of Conquest at Mwansabombwe</span>
        <span class="play-action"><span class="play-ring">${icon("play")}</span> Click to play</span>
      </button>

      <a class="signal-card" id="official-notices" href="#mutomboko-visitor" data-reveal>
        <span class="signal-label">Next ceremony, expected</span>
        <strong>${esc(calendar.nextExpected)}</strong>
        <span class="signal-action"><span class="signal-tag">${icon("calendar")}</span> Visitor guidance</span>
      </a>
      <a class="signal-card" href="#donations" data-reveal>
        <span class="signal-label">Take part</span>
        <strong>Support the Kingdom</strong>
        <span class="signal-action"><span class="signal-tag">${icon("gift")}</span> How to give</span>
      </a>

      <section class="latest-list" data-reveal>
        <header>
          <h2>The Latest</h2>
          <a class="link-arrow" href="#newsroom">All news</a>
        </header>
        ${news.slice(0, 3).map(latestRow).join("")}
      </section>
    </aside>
  `;
}

export function homePageHtml() {
  const news = newsItems.filter((n) => !n.placeholder);

  const tiles = promoTiles
    .map(
      (t) => `
      <a class="promo-tile" href="${esc(t.href)}" data-reveal>
        <img src="${esc(t.image)}" alt="" loading="lazy">
        <span class="promo-body">
          <span class="promo-label">${esc(t.label)}</span>
          <strong>${esc(t.title)}</strong>
          <span class="promo-more">Learn more ${icon("out")}</span>
        </span>
      </a>
    `
    )
    .join("");

  const impact = developmentHighlights
    .map(
      (d) => `
      <article class="album-card" data-reveal>
        <a class="album-media" href="${esc(d.href)}" tabindex="-1" aria-hidden="true"><img src="${esc(d.image)}" alt="${esc(d.alt)}" loading="lazy"></a>
        <h3><a href="${esc(d.href)}">${esc(d.title)}</a></h3>
        <p>${esc(d.text)}</p>
        <span class="link-arrow" aria-hidden="true">View more</span>
      </article>
    `
    )
    .join("");

  const figures = kingdomFigures
    .map(
      (f) => `
      <li class="figure-cell">
        <div class="figure-number">
          ${f.prefix ? `<span class="figure-affix">${esc(f.prefix)}</span>` : ""}
          <span class="figure-value" data-count="${esc(String(f.value))}"${f.noComma ? ' data-no-comma="true"' : ""}>${esc(String(f.value))}</span>
          ${f.suffix ? `<span class="figure-affix">${esc(f.suffix)}</span>` : ""}
        </div>
        <span class="figure-label">${esc(f.label)}</span>
        ${f.note ? `<span class="figure-note">${esc(f.note)}</span>` : ""}
      </li>
    `
    )
    .join("");

  const newsCards = news
    .slice(0, 4)
    .map(
      (n) => `
      <article class="news-tile" data-reveal>
        ${newsPicture(n, { small: true })}
        <span class="news-meta"><strong>${esc(n.category)}</strong> <span>${esc(n.date)}</span></span>
        <h3><a href="${esc(n.href || "#newsroom")}">${esc(n.title)}</a></h3>
        <p>${esc(n.excerpt)}</p>
        <span class="link-arrow" aria-hidden="true">Read the story</span>
      </article>
    `
    )
    .join("");

  return `
    <section class="home-hero container" id="home">
      ${heroHtml()}
      ${asideHtml(news)}
    </section>

    <section class="home-promo container" id="kingdom-pathways" aria-label="Explore the Kingdom">${tiles}</section>

    <section class="home-section home-impact" id="home-development">
      <span class="impact-art" aria-hidden="true"></span>
      <div class="container">
        ${headRow("Our Development", "Building the Kingdom's Communities")}
        <div class="album-grid">${impact}</div>
        <p class="section-cta" data-reveal><a class="btn btn-primary" href="#development">View all</a></p>
      </div>
    </section>

    <section class="home-figures" id="kingdom-figures">
      <span class="figures-bg" data-parallax><img src="assets/images/kazembe/home/figures.webp" alt="" loading="lazy"></span>
      <div class="container">
        ${headRow("Facts and Figures", "The Kingdom in Numbers")}
        <ul class="figures-grid" data-count-up>${figures}</ul>
      </div>
    </section>

    <section class="home-section home-news" id="royal-news">
      <div class="container">
        ${headRow("", "The Latest", { href: "#newsroom", label: "All news" })}
        <div class="news-tiles">${newsCards}</div>
      </div>
    </section>

    <section class="home-section home-sponsors" id="home-sponsors">
      <div class="container">
        <h2>Sponsors of Umutomboko</h2>
      </div>
      ${sponsorsBlock()}
    </section>
  `;
}
