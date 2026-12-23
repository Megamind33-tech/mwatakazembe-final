import { kings, kingdomGlance } from "./kingdom-data.js";
import { icon } from "./icons.js";
import { getCreditById } from "./image-credits.js";
import { esc, sectionHead } from "./ui-helpers.js";

/** Blue title band and breadcrumb that open every inner page. */
export function pageHero({ eyebrow = "", title, deck = "", crumb, parent = null }) {
  return `
    <div class="page-hero">
      <span class="page-hero-art" aria-hidden="true"></span>
      <div class="container page-hero-content">
        ${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ""}
        <h1>${esc(title)}</h1>
        ${deck ? `<p class="page-hero-deck">${esc(deck)}</p>` : ""}
      </div>
    </div>
    <nav class="container crumbs" aria-label="Breadcrumb">
      <a href="#home">Home</a>
      ${parent ? `<a href="${esc(parent.href)}">${esc(parent.label)}</a>` : ""}
      <span aria-current="page">${esc(crumb)}</span>
    </nav>
  `;
}

/** Search box, filter chips and running count above a listing. */
export function filterBar({ searchId, searchLabel, filterId, filters, active, noun }) {
  return `
    <div class="filter-bar" data-noun="${esc(noun)}">
      <label class="filter-search">
        ${icon("search")}
        <span class="visually-hidden">${esc(searchLabel)}</span>
        <input id="${esc(searchId)}" type="search" placeholder="${esc(searchLabel)}">
      </label>
      <div class="filter-row" id="${esc(filterId)}">
        ${filters
          .map((f) => `<button type="button" class="filter-btn ${f.id === active ? "active" : ""}" aria-pressed="${f.id === active}" data-filter="${esc(f.id)}">${esc(f.label)} <span class="filter-count">${f.count}</span></button>`)
          .join("")}
      </div>
      <p class="filter-total" role="status"></p>
    </div>
  `;
}

export function glanceSectionHtml() {
  const map = getCreditById("places-kingdom-map-2007");
  const flag = getCreditById("identity-flag");
  const facts = kingdomGlance.map((f) => `<div class="fact-cell"><span class="fact-label">${esc(f.label)}</span><strong>${esc(f.value)}</strong></div>`).join("");
  return `
    <section class="subsection section-glance" id="kingdom-glance">
      ${sectionHead("The Royal Seat at Mwansabombwe", "Kingdom at a Glance")}
      <div class="facts-strip">${facts}</div>
      <div class="glance-media">
        <figure class="credited-figure glance-flag">
          <div class="figure-media"><img src="${esc(flag.src)}" alt="${esc(flag.altText)}" loading="lazy"></div>
          <figcaption class="figure-credit"><span class="image-credit">The flag of the Kingdom: the royal crown above the crossed axe and sword.</span></figcaption>
        </figure>
        <figure class="credited-figure glance-map" id="kingdom-map-ref">
          <div class="figure-media"><img src="${esc(map.src)}" alt="${esc(map.altText)}" loading="lazy"></div>
          <figcaption class="figure-credit"><span class="image-credit">The Kingdom and its old trade routes.</span></figcaption>
        </figure>
      </div>
    </section>
  `;
}

export const KINGDOM_ARMS = "assets/images/kazembe/identity/coat-of-arms-small.webp";

/** A gold frame. Where there is no picture, the royal arms stand in. */
export function royalFrame({ image, alt }) {
  return `<span class="royal-frame ${image ? "" : "is-arms"}"><img src="${esc(image || KINGDOM_ARMS)}" alt="${esc(image ? alt : "The royal arms")}" loading="lazy"></span>`;
}

// A portrait hangs in assets/images/kazembe/hall/ for each of these Mwatas. The
// first nine reigned before cameras reached the Luapula, and no portrait of
// Mwata Kazembe XVIII has been supplied.
const HALL_PORTRAITS = new Set([10, 11, 12, 13, 14, 15, 16, 17, 19]);

/** Every Mwata from the founder to the one who reigns, in order down one hall. */
export function hallSectionHtml() {
  const bays = kings
    .map(
      (k) => `
      <button type="button" class="hall-bay ${k.id === kings.length ? "is-reigning" : ""}" id="mwata-${k.id}" data-king-id="${k.id}" aria-controls="hall-story">
        ${royalFrame({ image: HALL_PORTRAITS.has(k.id) && `assets/images/kazembe/hall/mwata-${k.id}.webp`, alt: `${k.title}, ${k.name}` })}
        <span class="hall-title">${esc(k.title)}</span>
        <span class="hall-name">${esc(k.name)}</span>
        <span class="hall-reign">${esc(k.reign.replaceAll("-", "–"))}</span>
        <span class="hall-deed">${esc(k.note)}</span>
      </button>
    `
    )
    .join("");
  return `
    <section class="hall" id="mwata-lineage">
      <span class="regalia" aria-hidden="true"></span>
      <div class="container hall-head" data-reveal>
        <div>
          <p class="eyebrow">The royal line</p>
          <h2>The Hall of the Mwatas</h2>
          <p>Walk from the founder to the Mwata who reigns today. Press a frame to read his story. Where no portrait exists, the royal arms stand in.</p>
        </div>
        <div class="hall-arrows">
          <button type="button" class="round-btn" data-walk="-1" aria-label="Earlier Mwatas">${icon("left")}</button>
          <button type="button" class="round-btn" data-walk="1" aria-label="Later Mwatas">${icon("right")}</button>
        </div>
      </div>
      <div class="hall-walk" role="group" aria-label="The Mwatas in order">${bays}</div>
      <div class="container"><article class="hall-story" id="hall-story" aria-live="polite"></article></div>
      <span class="regalia" aria-hidden="true"></span>
    </section>
  `;
}
