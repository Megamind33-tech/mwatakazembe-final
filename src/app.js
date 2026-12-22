import {
  baluunda,
  bashafumu,
  impembwe,
  utumbolo,
  builtHeritage,
  calendar,
  developmentPillars,
  waterProjects,
  governanceStructure,
  seniorChiefSeats,
  subChiefs,
  historyChapters,
  mwataCabinet,
  spiritualSystem,
  kingdomSections,
  kings,
  mbereshi,
  mutombokoFeature,
  mwataProfile,
  navigation,
  newsItems,
  publications,
  royalHousehold,
  siteMeta,
  socialLinks,
  supportNav,
  symbolsOfAuthority,
  utilityLinks,
  ceremonySteps
} from "./kingdom-data.js";
import { clansIntroduction } from "./clans-data.js";
import { getCreditById, galleryCategories, imageCredits } from "./image-credits.js";
import { supportingVideos } from "./kazembe-supporting-media.js";
import { creditsPageHtml } from "./credits-page.js";
import { bindHeroSlider } from "./hero-slider.js";
import { icon } from "./icons.js";
import { bindPageControls } from "./interactions.js";
import { markSwipeTracks } from "./mobile-editorial.js";
import { pageMeta, pagePath, pageUrl } from "./page-meta.js";
import { initPageMotion } from "./motion.js";
import { filterBar, glanceSectionHtml, lineageSectionHtml, pageHero } from "./page-parts.js";
import { homePageHtml, newsPicture, sponsorTile } from "./render-home.js";
import { initSiteSearch } from "./site-search.js";
import { esc, sectionHead } from "./ui-helpers.js";
import { arena, bearers, sponsors, umutomboko2026 } from "./umutomboko-data.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

// The arms of the Kingdom stand in wherever a portrait is owed but not yet
// supplied — as they already do for the unphotographed Mwatas of the ruler line.
const KINGDOM_ARMS = "assets/images/kazembe/identity/coat-of-arms.webp";

function cardImage(creditId) {
  const item = getCreditById(creditId);
  return item ? `<div class="card-media"><img src="${esc(item.src)}" alt="${esc(item.altText)}" loading="lazy"></div>` : "";
}

function readMore(href, label = "Read more") {
  return `<a class="link-arrow" href="${esc(href)}">${esc(label)}</a>`;
}

function creditFigureCard(id) {
  return captionedPlate(id, getCreditById(id)?.title);
}

/** A picture that opens in the viewer. */
function galleryTile(item) {
  return `
    <button type="button" class="gallery-item" data-category="${esc(item.category)}" data-lightbox="${esc(item.id)}" aria-label="Open ${esc(item.title)}">
      <div class="gallery-item-media"><img src="${esc(item.src)}" alt="${esc(item.altText)}" loading="lazy"></div>
      <span class="gallery-item-title">${esc(item.title)}</span>
    </button>
  `;
}

const galleryTiles = (ids) => ids.map(getCreditById).filter(Boolean).map(galleryTile).join("");

// The gallery holds every picture on the site. Lives on the
// Heritage & Culture page; the lightbox is bound globally in interactions.js.
function heritageGalleryHtml() {
  const filters = galleryCategories
    .map((c) => `<button type="button" class="gallery-filter ${c.id === "all" ? "active" : ""}" data-filter="${esc(c.id)}">${esc(c.label)}</button>`)
    .join("");

  const items = imageCredits.map(galleryTile).join("");

  return `
    <section class="subsection section-gallery" id="kingdom-gallery">
      ${sectionHead("Pictures", "Gallery")}
      <p class="section-deck">Press a picture to see it larger.</p>
      <div class="filter-row" id="gallery-filters">${filters}</div>
      <div class="gallery-grid premium-gallery" id="gallery-grid">${items}</div>
    </section>
  `;
}

function contactLines() {
  return [
    siteMeta.phone && `<a href="tel:${esc(siteMeta.phone.replace(/[^+\d]/g, ""))}">${esc(siteMeta.phone)}</a>`,
    siteMeta.email && `<a href="mailto:${esc(siteMeta.email)}">${esc(siteMeta.email)}</a>`
  ].filter(Boolean);
}

function socialIcons() {
  return socialLinks
    .filter((s) => s.url)
    .map((s) => `<a class="social-link" href="${esc(s.url)}" target="_blank" rel="noreferrer" aria-label="${esc(s.label)}">${icon(s.id)}</a>`)
    .join("");
}

function renderUtilityBar() {
  $("#utility-bar").innerHTML = `
    <div class="container utility-inner">
      <div class="utility-left">
        ${contactLines().join("")}
        ${utilityLinks.map((l) => `<a href="${esc(l.href)}">${esc(l.label)}</a>`).join("")}
      </div>
      <div class="utility-right">
        <div class="utility-pill nav-item">
          <button type="button" class="nav-toggle" aria-expanded="false" aria-controls="pill-menu">${icon("gift")} ${esc(supportNav.label)} ${icon("chevron")}</button>
          <div class="nav-dropdown" id="pill-menu">${supportNav.children.map((c) => `<a href="${esc(c.href)}">${esc(c.label)}</a>`).join("")}</div>
        </div>
        ${socialIcons()}
      </div>
    </div>
  `;
}

// One list, three places: the bar opens each group as a dropdown, the phone
// menu and the footer open it as a fold.
function menuItems(items, prefix, className) {
  return items
    .map(
      (item) => `
      <li class="${className}">
        <a href="${esc(item.href)}" data-nav="${esc(item.id)}">${esc(item.label)}</a>
        ${
          item.children
            ? `<button type="button" class="nav-toggle" aria-expanded="false" aria-controls="${prefix}-${esc(item.id)}" aria-label="${esc(item.label)} sections">${icon("chevron")}</button>
               <div class="nav-dropdown" id="${prefix}-${esc(item.id)}">${item.children.map((c) => `<a href="${esc(c.href)}">${esc(c.label)}</a>`).join("")}</div>`
            : ""
        }
      </li>
    `
    )
    .join("");
}

function addressBlock() {
  return `
    <address>
      <p>Office of the Mwata Kazembe<br>${esc(siteMeta.location)}</p>
      ${contactLines().map((line) => `<p>${line}</p>`).join("")}
      <p><a href="#contact">Official contact</a></p>
    </address>
  `;
}

function renderNav() {
  $("#primary-nav").innerHTML = `<ul>${menuItems(navigation, "bar", "nav-item")}</ul>`;
  $("#mobile-nav").innerHTML = `<ul class="fold-menu">${menuItems([...navigation, supportNav], "menu", "fold-item")}</ul>${addressBlock()}`;
}

function renderFooter() {
  $("#site-footer").innerHTML = `
    <div class="container footer-inner">
      <div class="footer-brand">
        <a class="footer-identity" href="#home">
          <img src="assets/images/kazembe/identity/flag.webp" alt="" width="124" height="93" loading="lazy">
          <strong>Mwata Kazembe Kingdom</strong>
        </a>
        <p>${esc(siteMeta.openingStatement)}</p>
      </div>
      <nav class="footer-nav" aria-label="Footer"><ul class="fold-menu">${menuItems([...navigation, supportNav], "foot", "fold-item")}</ul></nav>
      <div class="footer-contact">
        ${addressBlock()}
        <div class="footer-social">${socialIcons()}</div>
      </div>
      <div class="footer-bottom">
        <span>© ${new Date().getFullYear()} Mwata Kazembe Kingdom</span>
        <a href="#credits">Credits</a>
        <button type="button" id="back-to-top" class="back-to-top">To top ${icon("up")}</button>
      </div>
    </div>
  `;
}

function renderHome() {
  const page = $("#page-home");
  page.innerHTML = homePageHtml();
  bindHeroSlider(page);
}
function renderMwata() {
  const symbols = symbolsOfAuthority
    .map(
      (s) => `
      <article class="symbol-card">
        ${cardImage(s.imageCreditId)}
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.description)}</p>
      </article>
    `
    )
    .join("");

  $("#page-mwata").innerHTML = `
    ${pageHero({
      eyebrow: "The Mwata",
      title: "Office of the Mwata Kazembe",
      deck: "The reigning Mwata, the palace, the dress of the dance, and the Mwatas who came before.",
      crumb: "The Mwata"
    })}
    <div class="container page-body">
      <section class="subsection" id="mwata-office">
        ${sectionHead("The Royal Seat", "His Royal Highness Mwata Kazembe")}
        <h3>${esc(mwataProfile.title)}, ${esc(mwataProfile.name)}</h3>
        <p><strong>Reign:</strong> ${esc(mwataProfile.reign)}</p>
        <p>${esc(mwataProfile.role)}</p>
        <ul>${mwataProfile.biography.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
      </section>
      ${lineageSectionHtml()}
      <section class="subsection" id="mwata-continuity">
        ${sectionHead("Portraits", "Photographs of Past Mwatas")}
        <p class="section-deck">Photographs exist from Mwata Kazembe X onward. The first nine Mwatas reigned before cameras reached the Luapula. We are still looking for a portrait of Mwata Kazembe XVIII.</p>
        <div class="media-figure-grid">
          ${creditFigureCard("archive-mwata-x-kanyembo-ntemena")}
          ${creditFigureCard("archive-mwata-xi-kapakata")}
          ${creditFigureCard("archive-mwata-xii-chinyanta-kasasa")}
          ${creditFigureCard("archive-mwata-xiii-chinkonkole")}
          ${creditFigureCard("archive-mwata-xiv-shadreck-statue")}
          ${creditFigureCard("archive-mwata-shadreck-and-brother")}
          ${creditFigureCard("archive-mwata-xv-brown-ngombe")}
          ${creditFigureCard("archive-mwata-xvi-kanyembo-kapema")}
          ${creditFigureCard("archive-mwata-xvii-1961")}
          ${creditFigureCard("archive-mwata-xvii-statue")}
        </div>
      </section>
      <section class="subsection" id="mwata-unnamed">
        ${sectionHead("Help us", "Do You Know These Mwatas?")}
        <p class="section-deck">These photographs came to us without names. If you know who is in one of them, please tell the Royal Protocol Office.</p>
        <div class="media-figure-grid">
          ${["archive-past-mwata-1", "archive-past-mwata-2", "archive-past-mwata-3", "mwata-beaded-crown", "archive-royal-ceremony-colonial"].map((id) => captionedPlate(id, "")).join("")}
        </div>
      </section>
      <section class="subsection" id="mwata-palace">
        ${sectionHead("Ichota", "The Palace")}
        <p>The palace, Ichota, stands at Mwansabombwe. In its grounds is Nakabutula, the sacred hut the Mwata enters on the morning of Umutomboko, and by its west gate stand the miyombo trees where chiefs are installed.</p>
        <p>Nobody wears a hat in the palace grounds, and nobody smokes there. To greet the Mwata, clap your hands three times.</p>
      </section>
      <section class="subsection" id="mwata-symbols">
        ${sectionHead("Regalia", "Symbols of Authority")}
        <figure class="identity-figure credited-figure">
          <div class="figure-media"><img src="${esc(getCreditById("identity-flag").src)}" alt="${esc(getCreditById("identity-flag").altText)}" loading="lazy"></div>
          <figcaption class="figure-credit"><span class="image-credit">The flag of the Kingdom shows the crossed axe and sword, the red feathered crown (ingala), and the royal litter on royal blue, above a red, white, and red band.</span></figcaption>
        </figure>
        <div class="symbol-grid">${symbols}</div>
      </section>
    </div>
  `;
}

function renderClans() {
  // The clans on record are those of the officers whose clan the Kingdom has given us.
  const seats = [...baluunda.members, ...spiritualSystem.highPriests].filter((m) => m.clan);
  const cards = [...new Set(seats.map((m) => m.clan))]
    .map((clan) => {
      const holders = seats.filter((m) => m.clan === clan);
      const shown = holders.find((m) => m.image || portraitFor(m.name)) || holders[0];
      return photoCard({
        src: shown.image || portraitFor(shown.name) || KINGDOM_ARMS,
        alt: shown.name,
        title: clan,
        body: `
          <dl class="card-facts">
            <div><dt>Emblem</dt><dd>${esc(shown.emblem)}</dd></div>
            <div><dt>${holders.length > 1 ? "Seats" : "Seat"}</dt><dd>${holders.map((m) => esc(m.name)).join("<br>")}</dd></div>
          </dl>
        `
      });
    })
    .join("");

  $("#page-clans").innerHTML = `
    ${pageHero({ eyebrow: "Clans & People", title: clansIntroduction.title, deck: clansIntroduction.deck, crumb: "Clans" })}
    <div class="container page-body">
      <section class="subsection" id="clans-roles">
        ${sectionHead("Family, marriage, and office", "How a Clan Works")}
        ${clansIntroduction.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
      </section>
      <section class="subsection" id="clans-list">
        ${sectionHead("The officers and their clans", "Clans of the High Court and the High Priests")}
        <div class="photo-grid">${cards}</div>
        <p>If your clan holds a seat and is missing here, please tell the Royal Protocol Office. <a href="#contact">Official contact</a></p>
      </section>
    </div>
  `;
}

function councilChartHtml() {
  const byTier = (t) => governanceStructure.filter((n) => n.tier === t);
  // The chart is where the Royal Council, Senior Chiefs, Traditional Court, and
  // Headmen are stated, so its nodes carry the gov-* anchors the navigation and
  // the home leadership cards link to.
  // Every station of the chart carries a medallion, the way an executive chart
  // carries the face of each office: a photograph where the officeholder has
  // been photographed, and the arms of the Kingdom where one is still to be
  // supplied — the same stand-in the ruler line uses for unphotographed
  // Mwatas. Medallions are held well under the Mwata's portrait at the apex.
  // An office carries a round seal; a person carries a portrait frame, holding
  // the arms until a photograph is supplied. The two shapes keep a body of the
  // Kingdom legible from an officeholder at a glance.
  const medallion = (image, alt, kind = "office") =>
    image
      ? `<div class="chart-medallion"><img src="${esc(image)}" alt="${esc(alt)}" loading="lazy"></div>`
      : `<div class="chart-medallion chart-medallion-arms ${kind === "office" ? "chart-medallion-seal" : ""}">
           <img src="${esc(KINGDOM_ARMS)}" alt="Arms of the Mwata Kazembe, standing for ${esc(alt)}" loading="lazy">
         </div>`;

  const node = (n, extraClass = "") => `
    <article class="chart-node node-${esc(n.id)} ${extraClass}" id="gov-${esc(n.id)}" data-chart-node>
      ${medallion(n.image, n.title)}
      <h3>${esc(n.title)}</h3>
      <p>${esc(n.description)}</p>
    </article>
  `;

  const portrait = getCreditById("hero-home-portrait");
  const root = `
    <article class="chart-node node-root chart-apex" data-chart-node>
      <div class="chart-apex-portrait">
        <img src="${esc(portrait?.src || mwataProfile.image)}" alt="His Royal Highness ${esc(mwataProfile.title)}, ${esc(mwataProfile.name)}" loading="lazy">
      </div>
      <span class="chart-node-tier">Supreme Authority</span>
      <h3>${esc(mwataProfile.title)}</h3>
      <p class="chart-apex-name">${esc(mwataProfile.name)}</p>
      <p>Every council, court, and office of the Kingdom holds its authority from the throne.</p>
    </article>
  `;
  const seats = seniorChiefSeats
    .map(
      (s) => `
      <article class="chart-seat ${s.pending ? "is-pending" : ""}" data-chart-seat id="seat-${esc(s.id)}">
        ${medallion(s.image, s.title, "person")}
        <h4>${esc(s.title)}</h4>
        <p>${esc(s.area)}</p>
      </article>
    `
    )
    .join("");

  const rail = `<div class="chart-rail" data-chart-rail aria-hidden="true"></div>`;

  // One tier to a line, in order of rank, so nothing appears equal to
  // something it stands under. The three Senior Chief seats hang from the
  // Senior Chiefs tier that names them.
  const tiers = [...new Set(governanceStructure.map((n) => n.tier))]
    .filter((t) => t > 1)
    .sort((a, b) => a - b);

  const levels = tiers
    .map((t) => {
      const rank = t === 2 ? "node-branch" : t <= 4 ? "node-tier3" : "";
      const nodes = byTier(t).map((n) => node(n, rank)).join("");
      const carriesChiefs = byTier(t).some((n) => n.id === "chiefs");
      return `
        ${rail}
        <div class="chart-level chart-level-tier${t}">${nodes}</div>
        ${
          carriesChiefs
            ? `<div class="chart-seats-wrap">
                 <p class="chart-seats-label">Senior Chiefs, children of the Mwata</p>
                 <div class="chart-seats">${seats}</div>
               </div>`
            : ""
        }
      `;
    })
    .join("");

  return `
    <section class="subsection council-chart-section" id="council-chart">
      ${sectionHead("Lines of Authority", "The Governance Structure", "The Mwata stands at the head of the Kingdom. Below him come the Royal Council, the judges of Baluunda, the Senior Chiefs, Bashafumu, the Sub Chiefs, and then the headmen and offices that serve the people.")}
      <div class="council-chart" data-council-chart>
        <div class="chart-level chart-level-root">${root}</div>
        ${levels}
      </div>
    </section>
  `;
}

function baluundaSectionHtml() {
  const initials = (name) =>
    name
      .replace(/^Kapa\s+/i, "")
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => w[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

  const cards = baluunda.members
    .map((m, i) => {
      // The seat number recorded for the office, not the card's position, so
      // the roster stays truthful if a seat is ever added or set aside.
      const seatNo = m.seat ?? i + 1;
      const media = m.image
        ? `<div class="baluunda-media">
             <img src="${esc(m.image)}" alt="${esc(m.name)}, ${esc(m.role)}, Muluunda of the Kazembe High Court" loading="lazy">
             <span class="baluunda-seat">Seat ${seatNo}</span>
           </div>`
        : `<div class="baluunda-media baluunda-media-pending">
             <span class="baluunda-monogram" aria-hidden="true">${esc(initials(m.name))}</span>
             <span class="baluunda-seat">Seat ${seatNo}</span>
           </div>`;
      const clan = m.clan
        ? `<p class="baluunda-clan"><span class="baluunda-clan-name">${esc(m.clan)}</span>${
            m.emblem ? `<span class="baluunda-emblem">${esc(m.emblem)}</span>` : ""
          }</p>`
        : "";
      return `
      <article class="baluunda-card ${m.image ? "" : "is-pending"}">
        ${media}
        <div class="baluunda-body">
          <h3>${esc(m.name)}</h3>
          <p class="baluunda-role">${esc(m.role)}</p>
          ${clan}
          ${alsoServesIn(m.name, "in Baluunda")}
        </div>
      </article>
    `;
    })
    .join("");

  return `
    <section class="subsection baluunda-section" id="baluunda">
      ${sectionHead("The High Court of the Kingdom", "The Judges of Baluunda")}
      <p class="section-deck">${esc(baluunda.intro)}</p>
      <p class="section-deck">${esc(baluunda.inheritance)}</p>
      <div class="baluunda-grid">${cards}</div>
      <p class="editorial-note">${esc(baluunda.note)}</p>
    </section>
  `;
}

function subChiefsSectionHtml() {
  const initials = (name) =>
    name
      .replace(/^Kapa\s+/i, "")
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => w[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

  const cards = subChiefs.members
    .map((m) => {
      const media = m.image
        ? `<div class="baluunda-media">
             <img src="${esc(m.image)}" alt="${esc(m.name)}, Sub Chief of the Kazembe Kingdom" loading="lazy">
           </div>`
        : `<div class="baluunda-media baluunda-media-pending">
             <span class="baluunda-monogram" aria-hidden="true">${esc(initials(m.name))}</span>
           </div>`;
      return `
      <article class="baluunda-card ${m.image ? "" : "is-pending"}">
        ${media}
        <div class="baluunda-body">
          <h3>${esc(m.name)}</h3>
          <p class="baluunda-role">Sub Chief</p>
          ${alsoServesIn(m.name, "among the Sub Chiefs")}
        </div>
      </article>
    `;
    })
    .join("");

  return `
    <section class="subsection subchiefs-section" id="sub-chiefs">
      ${sectionHead("Territorial Authority", "Our Sub Chiefs")}
      <p class="section-deck">${esc(subChiefs.intro)}</p>
      <div class="baluunda-grid">${cards}</div>
    </section>
  `;
}

// Several officeholders hold more than one seat — Kapa Kasumpa sits in the
// Baluunda and is also named among Bashafumu and the Cabinet, for
// instance. The portrait is filed once, under Baluunda or Sub Chiefs, so
// every later mention of the same person looks it up here rather than falling
// back to a name-only card.
const rosterKey = (name) =>
  name
    .replace(/^(Kapa|Sub Chief|Senior Chief|Kazembe)\s+/i, "")
    .toLowerCase()
    .replace(/[^a-z\s]/g, "")
    .trim();

const portraitIndex = (() => {
  const byName = new Map();
  const byFirstWord = new Map();
  [...baluunda.members, ...subChiefs.members]
    .filter((m) => m.image)
    .forEach((m) => {
      const key = rosterKey(m.name);
      if (!byName.has(key)) byName.set(key, m.image);
      const first = key.split(/\s+/)[0];
      // Only single-holder first names are usable: "Mwine" belongs to two
      // seats, so it must never resolve to one of them.
      byFirstWord.set(first, byFirstWord.has(first) ? null : m.image);
    });
  return { byName, byFirstWord };
})();

function portraitFor(name) {
  const key = rosterKey(name);
  return portraitIndex.byName.get(key) || portraitIndex.byFirstWord.get(key) || undefined;
}

// Several of our officeholders hold more than one office: Kapa Kasumpa sits in
// Baluunda, is a Shafumu, and sits in the Cabinet. Their cards would otherwise
// look like the same card printed twice, so each one names the other bodies
// the officeholder serves in.
const membershipIndex = (() => {
  const index = new Map();
  const firstWords = new Map();
  const add = (name, body) => {
    const key = rosterKey(name);
    if (!index.has(key)) index.set(key, new Set());
    index.get(key).add(body);
    // "Kapa Chilembi" in the Cabinet and "Kapa Chilembi Mwewa" in Baluunda are
    // one man. A first name resolves only where it belongs to one officeholder.
    const first = key.split(/\s+/)[0];
    if (firstWords.has(first) && firstWords.get(first) !== key) firstWords.set(first, null);
    else if (!firstWords.has(first)) firstWords.set(first, key);
  };
  baluunda.members.forEach((m) => add(m.name, "in Baluunda"));
  add(mwataCabinet.chair.name, "in the Cabinet");
  mwataCabinet.members.forEach((n) => add(n, "in the Cabinet"));
  bashafumu.members.forEach((n) => add(n, "among Bashafumu"));
  subChiefs.members.forEach((m) => add(m.name, "among the Sub Chiefs"));
  royalHousehold.members.forEach((m) => add(m.name, "in the Royal Household"));
  spiritualSystem.highPriests.forEach((m) => add(m.name, "among the High Priests"));
  spiritualSystem.headmen.forEach((m) => add(m.name, "among the Senior Headmen"));
  return { index, firstWords };
})();

function alsoServesIn(name, thisBody) {
  const key = rosterKey(name);
  const bodies = new Set(membershipIndex.index.get(key) || []);
  const alias = membershipIndex.firstWords.get(key.split(/\s+/)[0]);
  if (alias && alias !== key) (membershipIndex.index.get(alias) || []).forEach((b) => bodies.add(b));
  const others = [...bodies].filter((b) => b !== thisBody);
  if (!others.length) return "";
  const list =
    others.length === 1
      ? others[0]
      : others.slice(0, -1).join(", ") + " and " + others[others.length - 1];
  return `<p class="roster-also">Also serves ${esc(list)}.</p>`;
}

// A roster card matching Baluunda / Sub Chiefs style. Shows a portrait
// when one is supplied, otherwise a monogram placeholder. `note` carries the
// longer duty text used for the officers of the spiritual system.
function rosterCard(name, role, image, note, also = "") {
  const initials = name
    .replace(/^(Kapa|Sub Chief|Senior Chief)\s+/i, "")
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const media = image
    ? `<div class="baluunda-media"><img src="${esc(image)}" alt="${esc(name)}" loading="lazy"></div>`
    : `<div class="baluunda-media baluunda-media-pending"><span class="baluunda-monogram" aria-hidden="true">${esc(initials)}</span></div>`;
  return `
      <article class="baluunda-card ${image ? "" : "is-pending"}">
        ${media}
        <div class="baluunda-body">
          <h3>${esc(name)}</h3>
          ${role ? `<p class="baluunda-role">${esc(role)}</p>` : ""}
          ${note ? `<p class="baluunda-note">${esc(note)}</p>` : ""}
          ${also}
        </div>
      </article>
    `;
}

function mwataCabinetSectionHtml() {
  const c = mwataCabinet.chair;
  const cards = mwataCabinet.members
    .map((n) => rosterCard(n, "Member of the Cabinet", portraitFor(n), "", alsoServesIn(n, "in the Cabinet")))
    .join("");
  return `
    <section class="subsection cabinet-section" id="mwata-cabinet">
      ${sectionHead("The Mwata's Council", "The Mwata's Cabinet")}
      <p class="section-deck">${esc(mwataCabinet.intro)}</p>
      <p class="cabinet-members-label">Chair of the Cabinet</p>
      <div class="baluunda-grid baluunda-grid-lead">${rosterCard(c.name, c.role, portraitFor(c.name), "", alsoServesIn(c.name, "in the Cabinet"))}</div>
      <p class="cabinet-members-label">Members of the Cabinet</p>
      <div class="baluunda-grid">${cards}</div>
    </section>
  `;
}

// A credited plate: the registry supplies file, alt text, and credit line; the
// caption is the one given by the Office of the Mwata.
function captionedPlate(creditId, caption) {
  const item = getCreditById(creditId);
  if (!item) return "";
  return `
      <figure class="credited-figure media-figure">
        <div class="figure-media"><img src="${esc(item.src)}" alt="${esc(item.altText)}" loading="lazy"></div>
        ${caption ? `<figcaption class="figure-credit"><span class="image-credit">${esc(caption)}</span></figcaption>` : ""}
      </figure>
    `;
}

/** A card led by a photograph. */
function photoCard({ id = "", src, alt, title, body }) {
  return `
    <article class="photo-card"${id ? ` id="${esc(id)}"` : ""}>
      <div class="photo-card-media"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy"></div>
      <div class="photo-card-body">
        <h3>${esc(title)}</h3>
        ${body}
      </div>
    </article>
  `;
}

/** A section told in a few paragraphs with captioned pictures below. */
function storySectionHtml(id, story) {
  return `
    <section class="subsection" id="${esc(id)}">
      ${sectionHead(story.eyebrow, story.title)}
      ${story.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
      <div class="media-figure-grid">${story.figures.map((f) => captionedPlate(f.creditId, f.caption)).join("")}</div>
    </section>
  `;
}

/** A sacred place: what it is, what is done there, and its pictures. */
function sacredPlaceHtml(id, place) {
  return `
    <section class="subsection" id="${esc(id)}">
      ${sectionHead(place.eyebrow, place.title)}
      <p class="section-deck">${esc(place.intro)}</p>
      <div class="impembwe-body">${place.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
      <div class="media-figure-grid">${place.figures.map((f) => captionedPlate(f.creditId, f.caption)).join("")}</div>
      <p class="section-cta"><a class="link-arrow" href="#mutomboko-2026">Pictures from Umutomboko 2026</a></p>
    </section>
  `;
}

function royalHouseholdSectionHtml() {
  const cards = royalHousehold.members
    .map((m) => rosterCard(m.name, m.role, m.image || portraitFor(m.name), "", alsoServesIn(m.name, "in the Royal Household")))
    .join("");
  return `
    <section class="subsection household-section" id="royal-household">
      ${sectionHead("The palace", "Officers of the Palace")}
      <p class="section-deck">${esc(royalHousehold.intro)}</p>
      <div class="baluunda-grid baluunda-row swipe-track" data-swipe="The Royal Household">${cards}</div>
    </section>
  `;
}

function spiritualSystemSectionHtml() {
  const priests = spiritualSystem.highPriests
    .map((m) => rosterCard(m.name, m.role, portraitFor(m.name), m.note, alsoServesIn(m.name, "among the High Priests")))
    .join("");
  const headmen = spiritualSystem.headmen
    .map((m) => rosterCard(m.name, m.role, portraitFor(m.name), "", alsoServesIn(m.name, "among the Senior Headmen")))
    .join("");

  // Documentary plates of Ba Kashikayi. The registry supplies the file,
  // alt text, and credit line; the caption is the one given by the Office.
  const figures = (spiritualSystem.figures || [])
    .map((f) => captionedPlate(f.creditId, f.caption))
    .join("");

  return `
    <section class="subsection spiritual-section" id="spiritual-system">
      ${sectionHead("Faith and the Ancestors", "The Spiritual System of the Kingdom")}
      <p class="section-deck">${esc(spiritualSystem.intro)}</p>
      <p class="cabinet-members-label">High Priests of the Throne</p>
      <div class="baluunda-grid baluunda-row swipe-track" data-swipe="High Priests of the Throne">${priests}</div>
      <p class="cabinet-members-label">Senior Headmen and Traditional Councillors</p>
      <div class="baluunda-grid baluunda-row swipe-track" data-swipe="Senior Headmen and Traditional Councillors">${headmen}</div>
      ${figures ? `<p class="cabinet-members-label">Ba Kashikayi at Mpembwe</p><div class="media-figure-grid">${figures}</div>` : ""}
    </section>
  `;
}

function bashafumuSectionHtml() {
  const cards = bashafumu.members.map((n) => rosterCard(n, "Shafumu", portraitFor(n), "", alsoServesIn(n, "among Bashafumu"))).join("");
  return `
    <section class="subsection bashafumu-section" id="bashafumu">
      ${sectionHead("Traditional Office", "Bashafumu, Titled Holders of Office")}
      <p class="section-deck">${esc(bashafumu.intro)}</p>
      <div class="baluunda-grid">${cards}</div>
    </section>
  `;
}

function renderGovernance() {
  $("#page-governance").innerHTML = `
    ${pageHero({
      eyebrow: "Governance",
      title: "The Government of the Kingdom",
      deck: "Our Mwata presides over two councils: Baluunda, which is our High Court, and the Council of Chiefs. These are the people who serve on them.",
      crumb: "Governance"
    })}
    <div class="container page-body">
      ${councilChartHtml()}
      ${royalHouseholdSectionHtml()}
      ${mwataCabinetSectionHtml()}
      ${baluundaSectionHtml()}
      ${bashafumuSectionHtml()}
      ${subChiefsSectionHtml()}
      ${spiritualSystemSectionHtml()}
    </div>
  `;
}

function builtHeritageHtml() {
  const intro = builtHeritage.intro.map((p) => `<p class="section-deck">${esc(p)}</p>`).join("");
  const monument = builtHeritage.monument
    ? `
      <figure class="built-monument">
        <div class="built-monument-media">
          <img src="${esc(builtHeritage.monument.src)}" alt="${esc(builtHeritage.monument.caption)}" loading="lazy">
        </div>
        <figcaption>${esc(builtHeritage.monument.caption)}</figcaption>
      </figure>
    `
    : "";
  const items = builtHeritage.items
    .map(
      (it) => `
      <figure class="built-card">
        <div class="built-card-media">
          <img src="${esc(it.src)}" alt="${esc(it.caption)}" loading="lazy">
          <span class="built-card-group">${esc(it.group)}</span>
        </div>
        <figcaption>${esc(it.caption)}</figcaption>
      </figure>
    `
    )
    .join("");

  return `
    <section class="subsection built-heritage-section" id="kingdom-built-heritage">
      ${sectionHead("Buildings", "Former Courts and Traditional Houses")}
      ${intro}
      ${monument}
      <div class="built-grid">${items}</div>
    </section>
  `;
}

function renderKingdom() {
  const chapters = historyChapters
    .map(
      (ch) => `
      <article class="history-chapter">
        <span class="chapter-marker">${esc(ch.marker)}</span>
        <h3>${esc(ch.title)}</h3>
        <p>${esc(ch.summary)}</p>
      </article>
    `
    )
    .join("");

  // The history of the Kingdom is set out in full, not folded into accordions:
  // an institutional record is read, not clicked open a line at a time.
  const sections = kingdomSections
    .map(
      (s) => `
      <section class="subsection history-section" id="${esc(s.id)}">
        ${sectionHead(s.eyebrow || "The record", s.title, s.deck || "")}
        <div class="impembwe-body">${s.paragraphs.map((para) => `<p>${esc(para)}</p>`).join("")}</div>
      </section>
    `
    )
    .join("");

  $("#page-kingdom").innerHTML = `
    ${pageHero({
      eyebrow: "Heritage & Culture",
      title: "Our Heritage and Culture",
      deck: "How we came to the Luapula, our sacred places, the old buildings, and the picture gallery.",
      crumb: "Heritage"
    })}
    <div class="container page-body">
      ${glanceSectionHtml()}
      <section class="subsection" id="kingdom-chapters">
        ${sectionHead("State formation", "The Lunda-Kazembe Story")}
        <div class="history-grid">${chapters}</div>
      </section>
      ${sections}
      ${sacredPlaceHtml("impembwe", impembwe)}
      ${sacredPlaceHtml("utumbolo", utumbolo)}
      ${builtHeritageHtml()}
      ${storySectionHtml("kingdom-mbereshi", mbereshi)}
      ${heritageGalleryHtml()}
    </div>
  `;
}

function mutombokoMediaBlock() {
  return supportingVideos("mutomboko")
    .map(
      (v) => `
      <figure class="media-video">
        <div class="video-embed" data-embed="${esc(v.embedUrl)}" data-title="${esc(v.title)}">
          <button class="video-embed-play" type="button" aria-label="Load and play: ${esc(v.title)}">
            <span class="video-embed-icon" aria-hidden="true">▶</span>
            <span class="video-embed-label">Play video</span>
          </button>
        </div>
      </figure>
    `
    )
    .join("");
}

function renderMutomboko() {
  const program = ceremonySteps
    .map(
      (step) => `
      <article class="ceremony-step">
        <span class="step-day">${esc(step.day)}</span>
        <h3>${esc(step.label)}: ${esc(step.title)}</h3>
        <p class="step-location">${esc(step.location)}</p>
        <p>${esc(step.summary)}</p>
      </article>
    `
    )
    .join("");

  const gallery = galleryTiles(mutombokoFeature.gallery);

  const pictures2026 = umutomboko2026.groups
    .map(
      (g) => `
      <h3 class="gallery-group">${esc(g.label)}</h3>
      <p>${esc(g.text)}</p>
      <div class="gallery-grid premium-gallery swipe-track" data-swipe="gallery">${galleryTiles(g.imageCreditIds)}</div>
    `
    )
    .join("");

  $("#page-mutomboko").innerHTML = `
    ${pageHero({
      eyebrow: "State Ceremony",
      title: "Umutomboko, the Dance of Conquest",
      deck: "Held at Mwansabombwe on the last weekend of July.",
      crumb: "Umutomboko"
    })}
    <div class="container page-body">
      <section class="subsection" id="mutomboko-meaning">
        ${sectionHead("The dance", "What Umutomboko Means")}
        <p>${esc(mutombokoFeature.meaning)}</p>
        <p>${esc(mutombokoFeature.why)}</p>
      </section>
      <section class="subsection" id="mutomboko-2026">
        ${sectionHead("The latest ceremony", "Umutomboko 2026 in Pictures")}
        <p class="section-deck">${esc(umutomboko2026.intro)}</p>
        ${pictures2026}
      </section>
      <section class="subsection" id="mutomboko-program">
        ${sectionHead("Two days in July", "Ceremony Stages")}
        <div class="ceremony-program">${program}</div>
      </section>
      ${storySectionHtml("mutomboko-bearers", bearers)}
      ${storySectionHtml("mutomboko-arena", arena)}
      <section class="subsection" id="mutomboko-gallery">
        ${sectionHead("Earlier years", "Past Ceremonies")}
        <div class="gallery-grid premium-gallery swipe-track" data-swipe="gallery">${gallery}</div>
        ${mutombokoMediaBlock()}
      </section>
      <section class="subsection" id="mutomboko-sponsors">
        ${sectionHead("With thanks", "Our Sponsors")}
        <p class="section-deck">${esc(sponsors.intro)}</p>
        <ul class="sponsor-wall">${sponsors.list.map((s) => `<li>${sponsorTile(s)}</li>`).join("")}</ul>
        <p>${esc(sponsors.arenaNote)}</p>
        <p>${esc(sponsors.invitation)} <a href="#contact">Official contact</a></p>
      </section>
      <section class="subsection" id="mutomboko-visitor">
        ${sectionHead("Before you travel", "Visitor Guidance")}
        <p><strong>Location:</strong> ${esc(calendar.location)}</p>
        <p><strong>When:</strong> ${esc(calendar.annualPattern)}</p>
        <p><strong>Expected next:</strong> ${esc(calendar.nextExpected)}. Please confirm the dates with the Royal Protocol Office before you travel.</p>
      </section>
      <section class="subsection" id="mutomboko-protocol">
        ${sectionHead("Dress and Conduct", "Protocol and Dress Guidance")}
        <p>${esc(mutombokoFeature.protocolNote)}</p>
      </section>
    </div>
  `;
}

function renderDevelopment() {
  const cards = developmentPillars.map((d) => photoCard({ ...d, body: `<p>${esc(d.summary)}</p>` })).join("");

  $("#page-development").innerHTML = `
    ${pageHero({ eyebrow: "Kingdom Development", title: "Development", deck: "Water for the royal seat, farming and fishing, visitors, schools, and the care of our old places.", crumb: "Development" })}
    <div class="container page-body">
      <section class="subsection water-section" id="dev-water">
        ${sectionHead(waterProjects.eyebrow, waterProjects.title)}
        ${waterProjects.paragraphs.map((para) => `<p>${esc(para)}</p>`).join("")}
        <div class="media-figure-grid">${waterProjects.figures.map((f) => captionedPlate(f.creditId, f.caption)).join("")}</div>
      </section>
      <section class="subsection" id="dev-agriculture">
        ${sectionHead("The river and the land", "Farming and Fishing")}
        <p>Cassava, millet, and maize grow on the flood soils of the Luapula. The river, the Mofwe lagoon, and Lake Mweru give us fish to eat and to sell.</p>
      </section>
      <section class="subsection" id="dev-work">
        ${sectionHead("", "Visitors, Old Places, and Schools")}
        <div class="photo-grid">${cards}</div>
      </section>
    </div>
  `;
}

function renderNewsroom() {
  const filters = ["all", ...new Set(newsItems.map((n) => n.category))]
    .map((c) => ({ id: c, label: c === "all" ? "All" : c, count: c === "all" ? newsItems.length : newsItems.filter((n) => n.category === c).length }));

  const items = newsItems
    .map(
      (n) => `
      <article class="news-card" data-category="${esc(n.category)}">
        ${newsPicture(n)}
        <div class="news-card-body">
          <span class="news-meta"><strong>${esc(n.category)}</strong> <span>${esc(n.date)}</span></span>
          <h3>${esc(n.title)}</h3>
          <p>${esc(n.excerpt)}</p>
          ${n.href && !n.href.startsWith("#news") ? readMore(n.href, "Read more") : ""}
        </div>
      </article>
    `
    )
    .join("");

  const pubs = publications
    .map(
      (p) => `
      <article class="publication-card">
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.author)}</p>
        <p>${esc(p.note)}</p>
        ${p.url ? `<a class="link-arrow" href="${esc(p.url)}" target="_blank" rel="noreferrer">${esc(p.action)}</a>` : ""}
      </article>
    `
    )
    .join("");

  $("#page-newsroom").innerHTML = `
    ${pageHero({
      title: "The Latest",
      deck: "News from Mwansabombwe, and books about the Kingdom.",
      crumb: "Newsroom"
    })}
    <div class="container page-body">
      ${filterBar({ searchId: "news-search", searchLabel: "Search the news", filterId: "news-filters", filters, active: "all", noun: "story" })}
      <div class="news-grid" id="news-grid">${items}</div>
      <section class="subsection" id="publications">
        ${sectionHead("To read", "Books and Reports about the Kingdom")}
        <div class="publication-grid">${pubs}</div>
      </section>
    </div>
  `;
}

function renderContact() {
  $("#page-contact").innerHTML = `
    ${pageHero({ title: "Contact", deck: "How to reach the royal seat.", crumb: "Contact" })}
    <div class="container page-body">
      <section class="contact-panel">
        <h2>Royal Protocol Office</h2>
        <p class="contact-location">Office of the Mwata Kazembe<br>${esc(siteMeta.location)}</p>
        ${contactLines().map((line) => `<p class="contact-direct">${line}</p>`).join("")}
        <p>Write to this office about Umutomboko, sponsorship, visits to the palace, press passes, and corrections to anything on this website.</p>
        <p class="section-cta">
          <a class="btn btn-primary" href="https://www.google.com/maps/search/?api=1&amp;query=Mwansabombwe%2C%20Luapula%20Province%2C%20Zambia" target="_blank" rel="noreferrer">See the map</a>
          <a class="link-arrow" href="#mutomboko-visitor">Visiting for Umutomboko</a>
        </p>
      </section>
    </div>
  `;
}

// --- Museum, Store, Donations, Membership Page Renderers ---

function renderDonations() {
  $("#page-donations").innerHTML = `
    ${pageHero({ title: "Support the Kingdom", deck: "Three ways to help.", crumb: "Support" })}
    <div class="container page-body">
      <section class="subsection" id="donations-sponsor">
        ${sectionHead("For companies", "Sponsor Umutomboko")}
        <p>${esc(sponsors.intro)}</p>
        <ul class="sponsor-wall">${sponsors.list.map((s) => `<li>${sponsorTile(s)}</li>`).join("")}</ul>
      </section>
      <section class="subsection" id="donations-give">
        ${sectionHead("For everyone", "Give to the Kingdom")}
        <p>Gifts are received by the Royal Protocol Office at Mwansabombwe. We do not collect money through this website, and we will never ask here for your card number, your PIN, or your mobile money details.</p>
      </section>
      <section class="subsection" id="donations-photographs">
        ${sectionHead("For families", "Share a Photograph")}
        <p>Old photographs of the Mwatas and of Umutomboko are still in family albums. We are looking for a portrait of Mwata Kazembe XVIII, and for the names of the Mwatas in <a href="#mwata-unnamed">these photographs</a>.</p>
        <p class="section-cta"><a class="btn btn-primary" href="#contact">Contact the Royal Protocol Office</a></p>
      </section>
    </div>
  `;
}

function renderCredits() {
  $("#page-credits").innerHTML = creditsPageHtml();
}


const HOME_ANCHORS = new Set(["official-notices", "kingdom-figures", "kingdom-pathways", "royal-news", "home-development", "home-sponsors"]);

// Sections that moved or were folded into another, so links shared earlier still arrive.
const MOVED_ANCHORS = {
  "mutomboko-feature": "mutomboko",
  "mutomboko-journey": "mutomboko-program",
  "mutomboko-past": "mutomboko-gallery",
  "support-kingdom": "donations",
  store: "donations",
  membership: "donations",
  "heritage-hub": "kingdom",
  "early-mwatas": "mwata-lineage",
  "kingdom-timeline": "mwata-lineage",
  "mwata-past": "mwata-lineage",
  "mwata-household": "royal-household",
  "gov-household": "royal-household",
  "royal-family": "royal-household",
  museum: "mwata-symbols",
  chiefs: "gov-chiefs",
  council: "gov-council",
  agencies: "council-chart",
  protocol: "council-chart",
  "gov-offices": "council-chart",
  "gov-admin": "council-chart",
  "gov-land": "council-chart",
  "gov-protocol": "council-chart",
  "gov-development": "council-chart",
  "clans-register": "clans-list",
  "clans-verify": "clans-list",
  "dev-fisheries": "dev-agriculture",
  "dev-business": "dev-agriculture",
  "dev-youth": "dev-education",
  "dev-land": "development",
  "development-public": "development",
  "home-agencies": "home",
  gallery: "kingdom-gallery",
  archive: "publications"
};

const GOVERNANCE_ANCHORS = new Set(["baluunda", "council-chart", "mwata-cabinet", "bashafumu", "sub-chiefs", "spiritual-system", "royal-household"]);

function pageFromHash(hash) {
  if (!hash || hash === "home") return "home";
  if (MOVED_ANCHORS[hash]) return pageFromHash(MOVED_ANCHORS[hash]);
  // Explicit home-section anchors win over the broad prefix checks below
  // (e.g. #kingdom-figures is a home section, not the Heritage page).
  if (HOME_ANCHORS.has(hash)) return "home";
  if (hash.startsWith("clans")) return "clans";
  // Roster sections of the governance page. Without these, #spiritual-system
  // and #sub-chiefs fall through to the home page, and #mwata-cabinet is
  // caught by the Mwata rule below, so a link to a roster opens the wrong page.
  if (GOVERNANCE_ANCHORS.has(hash) || hash.startsWith("gov")) return "governance";
  if (hash.startsWith("mwata")) return "mwata";
  if (hash.startsWith("kingdom") || hash === "impembwe" || hash === "utumbolo") return "kingdom";
  if (hash.startsWith("mutomboko")) return "mutomboko";
  if (hash.startsWith("dev")) return "development";
  if (hash.startsWith("news") || hash === "publications") return "newsroom";
  if (hash === "contact") return "contact";
  if (hash.startsWith("donations")) return "donations";
  if (hash.startsWith("credits")) return "credits";

  const top = hash.split("-")[0];
  return navigation.some((n) => n.id === top) ? top : "home";
}

const pageRenderers = {
  home: renderHome,
  mwata: renderMwata,
  clans: renderClans,
  governance: renderGovernance,
  kingdom: renderKingdom,
  mutomboko: renderMutomboko,
  development: renderDevelopment,
  newsroom: renderNewsroom,
  contact: renderContact,
  donations: renderDonations,
  credits: renderCredits
};

const renderedPages = new Set();

// Long reading pages carry a contents list beside the text. The Mwata's page
// also carries His portrait, set across the title band.
const CONTENTS_PAGES = new Set(["mwata", "clans", "governance", "kingdom", "mutomboko"]);

function addContents(root, pageId) {
  const body = $(".page-body", root);
  const links = $$(":scope > .subsection[id]", body)
    .map((section) => ({ id: section.id, label: $("h2", section)?.textContent.trim() }))
    .filter((l) => l.label);
  const portrait = getCreditById("hero-home-portrait");
  const layout = document.createElement("div");
  layout.className = "container page-layout";
  layout.innerHTML = `
    <aside class="page-side">
      ${
        pageId === "mwata"
          ? `<figure class="side-portrait"><img src="${esc(portrait.src)}" alt="${esc(portrait.altText)}"><figcaption>${esc(portrait.title)}</figcaption></figure>`
          : ""
      }
      <nav class="page-toc" aria-label="On this page">
        <p>On this page</p>
        <ul>${links.map((l) => `<li><a href="#${esc(l.id)}">${esc(l.label)}</a></li>`).join("")}</ul>
      </nav>
    </aside>
  `;
  body.before(layout);
  body.classList.remove("container");
  layout.append(body);
  root.classList.toggle("has-portrait", pageId === "mwata");
}

// Sections are rendered on first visit, so each address carries only its own
// content rather than a hidden copy of the whole site.
function ensureRendered(pageId) {
  if (renderedPages.has(pageId)) return;
  renderedPages.add(pageId);
  pageRenderers[pageId]();
  const root = $(`#page-${pageId}`);
  if (CONTENTS_PAGES.has(pageId)) addContents(root, pageId);
  useRealLinks(root);
  if (pageId === "newsroom") bindNewsFilters();
  bindPageControls();
  markSwipeTracks();
}

// Content is authored with "#section" links; publish them as real addresses so
// they can be crawled, shared, and opened in a new tab.
function useRealLinks(root) {
  $$('a[href^="#"]', root).forEach((a) => {
    const hash = a.getAttribute("href").slice(1);
    if (!hash || hash === "main" || a.closest("#home-section-nav")) return;
    a.setAttribute("href", urlForHash(hash));
  });
}

function urlForHash(hash) {
  const target = MOVED_ANCHORS[hash] || hash;
  const pageId = pageFromHash(target);
  return pagePath(pageId) + (target && target !== pageId ? `#${target}` : "");
}

/** Page id for a site path, or null when the path is not one of our pages. */
function pageFromPath(pathname) {
  const name = pathname.replace(/^\/|\/$/g, "").replace(/\.html$/, "");
  if (name === "" || name === "index") return "home";
  return Object.hasOwn(pageMeta, name) ? name : null;
}

function updateHead(pageId) {
  const { title, description } = pageMeta[pageId];
  document.title = title;
  $('meta[name="description"]')?.setAttribute("content", description);
  $('link[rel="canonical"]')?.setAttribute("href", pageUrl(pageId));
}

function showPage(pageId) {
  ensureRendered(pageId);
  updateHead(pageId);
  $$(".page").forEach((p) => p.classList.toggle("active", p.dataset.page === pageId));
  $$("[data-nav]").forEach((el) => el.classList.toggle("is-active", el.dataset.nav === pageId));
  document.body.dataset.page = pageId;
  closeMobileDrawer();
  // Instant jump: the page fade covers the swap. Both the inline override and
  // behavior:"instant" are needed to beat the global `scroll-behavior: smooth`.
  const rootStyle = document.documentElement.style;
  const prevScrollBehavior = rootStyle.scrollBehavior;
  rootStyle.scrollBehavior = "auto";
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  rootStyle.scrollBehavior = prevScrollBehavior;
  initPageMotion($(`#page-${pageId}`));
}

let stopAnchorScroll = () => {};

// Lazy images above the target load during the scroll and push it down, so
// realign once the scroll comes to rest, until the position holds. Any scroll
// input from the visitor takes over.
function scrollToAnchor(hash) {
  stopAnchorScroll();
  let timer = 0;
  const inputs = ["wheel", "touchstart", "keydown", "pointerdown"];
  const stop = () => {
    clearInterval(timer);
    inputs.forEach((type) => window.removeEventListener(type, stop));
  };
  stopAnchorScroll = stop;

  requestAnimationFrame(() => {
    let el = document.getElementById(hash);
    if (!el) return;
    if (el.matches(".lineage-rail-item")) {
      // A link to one Mwata opens his profile in the royal line.
      el.click();
      el.parentElement.scrollLeft = el.offsetLeft - el.parentElement.offsetLeft;
      el = $("#mwata-lineage");
    }
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    inputs.forEach((type) => window.addEventListener(type, stop, { passive: true }));

    const deadline = Date.now() + 6000;
    let lastY = -1;
    let steady = 0;
    timer = setInterval(() => {
      if (Date.now() > deadline || steady >= 4) return stop();
      const y = window.scrollY;
      if (y === lastY) {
        el.scrollIntoView({ behavior: "instant", block: "start" });
        steady = Math.abs(window.scrollY - y) < 2 ? steady + 1 : 0;
      }
      lastY = window.scrollY;
    }, 150);
  });
}

let currentPage = null;

function openPage(pageId, hash) {
  stopAnchorScroll();
  const hasAnchor = Boolean(hash) && hash !== pageId;
  // Moving between anchors of the open page only scrolls.
  if (pageId !== currentPage || !hasAnchor) {
    currentPage = pageId;
    showPage(pageId);
  } else {
    closeMobileDrawer();
  }
  if (hasAnchor) scrollToAnchor(hash);
}

function resolvePageFromLocation() {
  let hash = location.hash.slice(1);
  let pageId = pageFromPath(location.pathname) || "home";
  // Links shared before each section had its own address (/#mutomboko), or
  // before a section moved (/kingdom#mwata-3)
  const moved = MOVED_ANCHORS[hash] || /^mwata-\d+$/.test(hash) || pageId === "home";
  if (hash && moved && pageFromHash(hash) !== "home") {
    pageId = pageFromHash(hash);
    history.replaceState(null, "", urlForHash(hash));
    hash = location.hash.slice(1);
  }
  openPage(pageId, hash);
}

function setMenu(open) {
  document.documentElement.classList.toggle("menu-open", open);
  const drawer = $("#mobile-drawer");
  drawer.inert = !open;
  const toggle = $("#menu-toggle");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

const closeMobileDrawer = () => setMenu(false);

/** Opens one group of a menu and closes its neighbours. */
function setGroup(item, open) {
  if (open) $$(":scope > .is-open", item.parentElement).forEach((other) => other !== item && setGroup(other, false));
  item.classList.toggle("is-open", open);
  $(".nav-toggle", item).setAttribute("aria-expanded", String(open));
}

const closeDropdowns = (except = null) =>
  $$(".site-top .nav-item.is-open").forEach((item) => item !== except && setGroup(item, false));

function bindNewsFilters() {
  const grid = $("#news-grid");
  if (!grid) return;
  const cards = $$(".news-card", grid);
  const search = $("#news-search");

  function applyFilters() {
    const q = (search?.value || "").toLowerCase();
    const active = $(".filter-btn.active", $("#news-filters"))?.dataset.filter || "all";
    let shown = 0;
    // The lead story stands large only while the list is unfiltered.
    grid.classList.toggle("has-lead", active === "all" && !q);
    cards.forEach((card) => {
      const cat = card.dataset.category;
      const text = card.textContent.toLowerCase();
      const matchCat = active === "all" || cat === active;
      const matchQ = !q || text.includes(q);
      card.hidden = !(matchCat && matchQ);
      shown += card.hidden ? 0 : 1;
    });
    $(".filter-total").textContent = `${shown} ${shown === 1 ? "story" : "stories"}`;
  }

  $$(".filter-btn", $("#news-filters")).forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".filter-btn", $("#news-filters")).forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
      applyFilters();
    });
  });
  search?.addEventListener("input", applyFilters);
  applyFilters();
}

function bindNavigation() {
  document.addEventListener("click", (e) => {
    // A chevron opens its group without leaving the page.
    const toggle = e.target.closest(".nav-toggle");
    const group = toggle?.parentElement;
    closeDropdowns(group);
    if (group) {
      setGroup(group, !group.classList.contains("is-open"));
      return;
    }

    const link = e.target.closest("a[href]");
    if (!link || link.target || link.hasAttribute("download")) return;
    // Leave "open in new tab" and similar to the browser.
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    const raw = link.getAttribute("href");
    if (raw === "#main") return;
    const url = new URL(raw.startsWith("#") ? urlForHash(raw.slice(1)) : link.href, location.href);
    const pageId = url.origin === location.origin ? pageFromPath(url.pathname) : null;
    if (!pageId) return;
    e.preventDefault();
    if (url.href !== location.href) history.pushState(null, "", url.pathname + url.search + url.hash);
    openPage(pageId, url.hash.slice(1));
  });

  // popstate also fires for #anchor changes on the open page.
  window.addEventListener("popstate", resolvePageFromLocation);

  $("#menu-toggle").addEventListener("click", () => setMenu(!document.documentElement.classList.contains("menu-open")));
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const open = $(".site-top .nav-item.is-open");
    if (open) {
      setGroup(open, false);
      $(".nav-toggle", open).focus();
    } else if (document.documentElement.classList.contains("menu-open")) {
      closeMobileDrawer();
      $("#menu-toggle").focus();
    }
  });
}

function bindVideoEmbeds() {
  // Click-to-load (lazy) facade: third-party video iframes are only injected on
  // user intent, so hidden pages never load external embeds.
  document.addEventListener("click", (e) => {
    const card = e.target.closest("[data-video]");
    if (card) openVideo(card.dataset.video, card.dataset.videoTitle);
    const trigger = e.target.closest(".video-embed-play");
    if (!trigger) return;
    const wrap = trigger.closest(".video-embed");
    if (!wrap) return;
    const src = wrap.dataset.embed;
    const title = wrap.dataset.title || "Embedded video";
    if (!src) return;
    const autoplaySrc = src + (src.includes("?") ? "&" : "?") + "autoplay=1";
    wrap.innerHTML = `<iframe src="${esc(autoplaySrc)}" title="${esc(title)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
    wrap.classList.add("is-loaded");
  });
}

function openVideo(src, title) {
  const dialog = document.createElement("dialog");
  dialog.className = "video-dialog";
  dialog.setAttribute("aria-label", title);
  dialog.innerHTML = `
    <button type="button" class="video-dialog-close" aria-label="Close video">${icon("close")}</button>
    <iframe src="${esc(src)}?autoplay=1" title="${esc(title)}" allow="autoplay; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>
  `;
  document.body.appendChild(dialog);
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog || e.target.closest(".video-dialog-close")) dialog.close();
  });
  dialog.addEventListener("close", () => dialog.remove());
  dialog.showModal();
}

function init() {
  renderUtilityBar();
  renderNav();
  renderFooter();
  ["#utility-bar", "#site-header", "#mobile-nav", "#site-footer"].forEach((sel) => useRealLinks($(sel)));
  setMenu(false);
  bindNavigation();
  bindVideoEmbeds();
  initSiteSearch({ openers: $$("[data-open-search]"), publishLinks: useRealLinks });
  $("#back-to-top").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  resolvePageFromLocation();
}

init();
