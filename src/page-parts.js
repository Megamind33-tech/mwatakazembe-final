import { kings, kingdomGlance, royalMap } from "./kingdom-data.js";
import { icon } from "./icons.js";
import { creditCaption, getCreditById } from "./image-credits.js";
import { enrichKings } from "./ruler-profiles.js";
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
          <div class="figure-media has-hover-credit">
            <img src="${esc(flag?.src || "assets/images/kazembe/identity/flag.webp")}" alt="${esc(flag?.altText || "Flag of the Mwata Kazembe Kingdom")}" loading="lazy" data-credit-id="identity-flag">
            <span class="hover-credit">${esc(flag?.creditLine || "")}</span>
          </div>
          <figcaption class="figure-credit"><span class="image-credit">The flag of the Mwata Kazembe Kingdom. It carries the crossed axe and sword, the feathered crown, and the royal litter of the Lunda-Kazembe state.</span></figcaption>
        </figure>
        <figure class="credited-figure glance-map" id="kingdom-map-ref">
          <div class="figure-media has-hover-credit">
            <img src="${esc(map?.src || royalMap.image)}" alt="${esc(map?.altText || "Kazembe Kingdom map")}" loading="lazy" data-credit-id="places-kingdom-map-2007">
            <span class="hover-credit">${esc(map?.creditLine || "")}</span>
          </div>
          ${creditCaption("places-kingdom-map-2007")}
        </figure>
      </div>
    </section>
  `;
}

// Every Mwata from I to the reigning XIX, each opening a profile panel.
export function lineageSectionHtml() {
  const rail = enrichKings(kings)
    .map((k) => {
      const uncertain = ["uncertain", "contested", "verification"].some((word) => k.confidence.includes(word));
      return `
      <button type="button" class="lineage-rail-item ${k.id === 19 ? "is-current" : ""} ${uncertain ? "is-uncertain" : ""}"
        data-king-id="${k.id}"
        data-king-title="${esc(k.title)}"
        data-king-name="${esc(k.name)}"
        data-king-reign="${esc(k.reign)}"
        data-king-note="${esc(k.note)}">
        <span class="lineage-rail-num">${String(k.id).padStart(2, "0")}</span>
        <span class="lineage-rail-title">${esc(k.title)}</span>
        <span class="lineage-rail-name">${esc(k.name)}</span>
        <span class="lineage-rail-reign">${esc(k.reign)}</span>
      </button>
    `;
    })
    .join("");
  return `
    <section class="subsection section-lineage" id="mwata-lineage">
      ${sectionHead("Continuity of Kingship", "From the Founder to the Reigning Mwata")}
      <p class="section-deck">Nineteen recorded rulers from Mwata Kazembe I to Mwata Kazembe XIX. Select a ruler to see the reign dates, historical role, and source notes.</p>
      <div class="lineage-shell">
        <div class="lineage-rail swipe-track" data-swipe="lineage" aria-label="Mwata Kazembe rulers">${rail}</div>
        <aside class="lineage-detail" id="lineage-detail" aria-live="polite">
          <p class="lineage-detail-placeholder">Select a ruler to open the profile.</p>
        </aside>
      </div>
      <p class="section-cta">
        <a class="link-arrow" href="#early-mwatas">Early Mwata profiles</a>
        <a class="link-arrow" href="#kingdom-timeline">The full ruler line</a>
      </p>
    </section>
  `;
}
