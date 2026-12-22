import { getCreditById } from "./image-credits.js";
import { kings } from "./kingdom-data.js";
import { enrichKings } from "./ruler-profiles.js";
import { sourceCitation } from "./ui-helpers.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const enrichedById = new Map(enrichKings(kings).map((k) => [k.id, k]));

function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function motionEnabled() {
  return Boolean(window.gsap && !reduceMotion.matches);
}

function createLightbox() {
  if ($("#gallery-lightbox")) return;
  const box = document.createElement("div");
  box.id = "gallery-lightbox";
  box.className = "lightbox";
  box.setAttribute("aria-hidden", "true");
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", "Image viewer");
  box.innerHTML = `
    <button type="button" class="lightbox-close" aria-label="Close image viewer">&times;</button>
    <div class="lightbox-inner">
      <figure>
        <img class="lightbox-image" src="" alt="">
        <figcaption class="lightbox-caption">
          <h3 class="lightbox-title"></h3>
          <p class="lightbox-description"></p>
          <p class="lightbox-credit"></p>
          <p class="lightbox-usage"></p>
        </figcaption>
      </figure>
    </div>
  `;
  document.body.appendChild(box);
}

function openLightbox(creditId) {
  const item = getCreditById(creditId);
  const box = $("#gallery-lightbox");
  if (!item || !box) return;
  $(".lightbox-image", box).src = item.src;
  $(".lightbox-image", box).alt = item.altText;
  $(".lightbox-title", box).textContent = item.title;
  $(".lightbox-description", box).textContent = item.description;
  $(".lightbox-credit", box).innerHTML = `${esc(item.creditLine)}${
    item.sourceUrl ? ` · <a href="${esc(item.sourceUrl)}" target="_blank" rel="noreferrer">Source: ${esc(item.sourceName)}</a>` : ""
  }`;
  $(".lightbox-usage", box).textContent = item.licenseOrUsageNote;
  box.classList.add("open");
  box.setAttribute("aria-hidden", "false");
  document.body.classList.add("lightbox-open");
}

function closeLightbox() {
  const box = $("#gallery-lightbox");
  if (!box) return;
  box.classList.remove("open");
  box.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lightbox-open");
}

function bindLightbox() {
  createLightbox();
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-lightbox]");
    if (trigger) {
      e.preventDefault();
      openLightbox(trigger.dataset.lightbox);
      return;
    }
    if (e.target.closest(".lightbox-close") || e.target.classList.contains("lightbox")) {
      closeLightbox();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
}

function bindGalleryFilters() {
  const grid = $("#gallery-grid");
  const filters = $("#gallery-filters");
  if (!grid || !filters) return;
  const cards = $$(".gallery-item", grid);

  function apply(filter) {
    cards.forEach((card) => {
      const cat = card.dataset.category;
      const show =
        filter === "all" ||
        cat === filter ||
        (filter === "people" && (cat === "ceremony" || cat === "mwata"));
      card.hidden = !show;
    });
  }

  $$(".gallery-filter", filters).forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".gallery-filter", filters).forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      apply(btn.dataset.filter);
    });
  });
}

function bindCeremonyJourney() {
  const root = $("#mutomboko-journey");
  if (!root) return;
  const steps = $$(".journey-step", root);
  const panels = $$(".journey-panel", root);
  if (!steps.length) return;

  function activate(id) {
    steps.forEach((s) => s.classList.toggle("active", s.dataset.step === id));
    panels.forEach((p) => p.classList.toggle("active", p.dataset.panel === id));
  }

  steps.forEach((step) => step.addEventListener("click", () => activate(step.dataset.step)));
  activate(steps[0].dataset.step);
}

// Mwatas I to IX (c. 1740 to 1886) reigned before photography reached the
// Luapula, so no portrait of them exists. Rather than stand a generated
// picture in for a real person, their seats show the arms of the Mwata
// Kazembe with an honest note.
const NO_PHOTO_EARLY = "No portrait exists. This Mwata reigned before photography reached the Luapula.";
const lineageImages = {
  1: { noPhoto: true, note: NO_PHOTO_EARLY },
  2: { noPhoto: true, note: NO_PHOTO_EARLY },
  3: { noPhoto: true, note: NO_PHOTO_EARLY },
  4: { noPhoto: true, note: NO_PHOTO_EARLY },
  5: { noPhoto: true, note: NO_PHOTO_EARLY },
  6: { noPhoto: true, note: NO_PHOTO_EARLY },
  7: { noPhoto: true, note: NO_PHOTO_EARLY },
  8: { noPhoto: true, note: NO_PHOTO_EARLY },
  9: { noPhoto: true, note: NO_PHOTO_EARLY },
  10: { src: "assets/images/kazembe/archive/mwata-x-kanyembo-ntemena-1886-1904.jpg", credit: "Mwata Kazembe X, Kanyembo 'Mubanga' Ntemena (1886–1904)" },
  11: { src: "assets/images/kazembe/archive/mwata-xi-muonga-kapakata-1904-1919.jpg", credit: "Mwata Kazembe XI, Muonga Kapakata (1904–1919)" },
  12: { src: "assets/images/kazembe/archive/mwata-xii-chinyanta-kasasa-1919-1936.jpg", credit: "Mwata Kazembe XII, Chinyanta 'Kamima' Kasasa (1919–1936)" },
  13: { src: "assets/images/kazembe/archive/mwata-xiii-chinkonkole-1936-1941.jpg", credit: "Mwata Kazembe XIII, Kanyembo Chibumbu 'Chinkonkole' (1936–1941)" },
  14: { src: "assets/images/kazembe/archive/mwata-xiv-shadreck-nankula-statue.jpg", credit: "Statue of Mwata Kazembe XIV, Shadreck Chinyanta Nankula (1941–1950)" },
  15: { src: "assets/images/kazembe/archive/mwata-xv-brown-ngombe-1950-1957.jpg", credit: "Mwata Kazembe XV, Brown Ngombe (1950–1957)" },
  16: { src: "assets/images/kazembe/archive/mwata-xvi-kanyembo-kapema-1957-1961.jpg", credit: "Mwata Kazembe XVI, Kanyembo Kapema (1957–1961)" },
  17: { src: "assets/images/kazembe/archive/mwata-xvii-1961.jpg", credit: "Mwata Kazembe XVII, Paul Kanyembo Lutaba (1961)" },
  18: { noPhoto: true, note: "Portrait pending from the royal archive." },
  19: { src: "assets/images/kazembe/hero/home-portrait.jpg", credit: "Photo: Office of the Mwata" }
};

function lineageDetailHtml(kingId, btn) {
  const k = enrichedById.get(Number(kingId));
  const imgInfo = lineageImages[Number(kingId)] || { noPhoto: true, note: "No portrait on record." };

  let infoHtml = "";
  if (!k?.profile) {
    infoHtml = `
      <span class="lineage-reign">${esc(btn.dataset.kingReign)}</span>
      <h3>${esc(btn.dataset.kingTitle)}</h3>
      <p><strong>${esc(btn.dataset.kingName)}</strong></p>
      <p>${esc(btn.dataset.kingNote)}</p>
    `;
  } else {
    const p = k.profile;
    const events = (p.keyEvents || []).map((e) => `<li>${esc(e)}</li>`).join("");
    const sourceIds = k.sources || [];
    infoHtml = `
      <span class="lineage-reign">${esc(k.reign)}</span>
      <h3>${esc(k.title)}</h3>
      <p><strong>${esc(k.name)}</strong></p>
      <p class="profile-role"><strong>Historical role:</strong> ${esc(p.historicalRole)}</p>
      ${events ? `<ul class="profile-events">${events}</ul>` : `<p>${esc(k.note)}</p>`}
      ${p.governance ? `<p><strong>Governance:</strong> ${esc(p.governance)}</p>` : ""}
      ${p.warsDiplomacyTrade ? `<p><strong>Trade & diplomacy:</strong> ${esc(p.warsDiplomacyTrade)}</p>` : ""}
      ${p.culturalNote ? `<p><strong>Culture:</strong> ${esc(p.culturalNote)}</p>` : ""}
      <span class="confidence">${esc(k.confidence)}</span>
      ${p.sourceNote ? `<p class="source-note"><em>${esc(p.sourceNote)}</em></p>` : ""}
      ${sourceCitation(sourceIds)}
    `;
  }

  const mediaHtml = imgInfo.noPhoto
    ? `<div class="lineage-detail-media lineage-detail-noportrait">
          <img src="assets/images/kazembe/identity/coat-of-arms.webp" alt="Arms of the Mwata Kazembe" class="lineage-noportrait-crest">
          <span class="lineage-noportrait-tag">No portrait</span>
        </div>
        <span class="lineage-detail-credit">${esc(imgInfo.note || "No portrait on record.")}</span>`
    : `<div class="lineage-detail-media">
          <img src="${esc(imgInfo.src)}" alt="${esc(k ? k.title : "Mwata Kazembe")}" class="lineage-detail-img">
        </div>
        <span class="lineage-detail-credit">${esc(imgInfo.credit)}</span>`;

  return `
    <div class="lineage-detail-grid">
      <div class="lineage-detail-media-wrap">
        ${mediaHtml}
      </div>
      <div class="lineage-detail-info">${infoHtml}</div>
    </div>
  `;
}

function bindLineageRail() {
  const detail = $("#lineage-detail");
  const items = $$(".lineage-rail-item");
  if (!detail || !items.length) return;

  function show(btn) {
    items.forEach((b) => b.classList.toggle("active", b === btn));
    detail.innerHTML = lineageDetailHtml(btn.dataset.kingId, btn);
    detail.classList.add("has-content");
  }

  items.forEach((btn) => btn.addEventListener("click", () => show(btn)));
  const current = items.find((b) => b.classList.contains("is-current")) || items[0];
  if (current) show(current);
}

function initHomeSectionNav() {
  const nav = $("#home-section-nav");
  if (!nav) return;
  const links = $$(".home-section-link", nav);
  const sections = links.map((link) => document.getElementById(link.getAttribute("href").slice(1))).filter(Boolean);
  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        links.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${id}`));
      });
    },
    { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
  );
  sections.forEach((section) => observer.observe(section));
}

function bindHistoryChapters() {
  const detail = $("#history-detail");
  if (!detail) return;
  $$("[data-history-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      detail.innerHTML = `
        <span class="chapter-marker">${esc(btn.dataset.historyMarker)}</span>
        <h3>${esc(btn.dataset.historyTitle)}</h3>
        <p>${esc(btn.dataset.historySummary)}</p>
        <a class="btn btn-ghost" href="#kingdom" data-nav="kingdom">Full kingdom history</a>
      `;
      detail.classList.add("has-content");
    });
  });
}

function bindTimelineDetail() {
  const panel = $("#timeline-detail");
  if (!panel) return;
  $$(".timeline-entry[data-king-id]").forEach((entry) => {
    entry.addEventListener("click", () => {
      $$(".timeline-entry").forEach((e) => e.classList.remove("selected"));
      entry.classList.add("selected");
      const source = entry.querySelector(".timeline-detail-source");
      panel.innerHTML = source ? source.innerHTML : entry.innerHTML;
      panel.classList.add("open");
    });
  });
}

function initScrollReveal() {
  if (reduceMotion.matches) {
    $$(".reveal-block").forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const activePage = document.querySelector(".page.active") || document;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.06, rootMargin: "0px 0px -30px 0px" }
  );

  // Card grids are handled by initStaggerReveal() (GSAP, per-card). Here we
  // only reveal section heads and larger structural blocks.
  // Section heads are owned by motion.js (GSAP ScrollTrigger reveals).
  const selectors = [
    ".section:not(.royal-hero) .facts-strip",
    ".section:not(.royal-hero) .story-layout",
    ".section:not(.royal-hero) .lineage-shell",
    ".section:not(.royal-hero) .journey-shell",
    ".section:not(.royal-hero) .glance-map",
    ".section:not(.royal-hero) .clan-registry-wrap",
    ".official-notice-strip",
    ".news-ticker",
  ];

  selectors.flatMap((s) => $$(s, activePage)).forEach((el) => {
    if (el.classList.contains("is-visible")) return;
    const rect = el.getBoundingClientRect();
    const inView = rect.top < window.innerHeight && rect.bottom > 0;
    if (inView) return;
    el.classList.add("reveal-block");
    observer.observe(el);
  });
}

const STAGGER_SELECTORS = [
  ".authority-grid",
  ".comm-grid",
  ".pillar-grid",
  ".gov-institution-grid",
  ".agency-grid",
  ".people-grid",
  ".clan-roles-grid",
  ".gallery-grid",
  ".figures-grid",
];

// Buganda-style staggered card reveals: each card in a grid fades and rises in
// sequence as the grid scrolls into view. GSAP only — without it (or under
// reduced motion) cards remain fully visible.
function initStaggerReveal() {
  if (!motionEnabled()) return;
  const active = $(".page.active") || document;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        gsap.to(Array.from(entry.target.children), {
          autoAlpha: 1,
          y: 0,
          duration: 0.5,
          stagger: { amount: 0.5 },
          ease: "power2.out",
          clearProps: "transform,opacity,visibility",
        });
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  STAGGER_SELECTORS.flatMap((s) => $$(s, active)).forEach((grid) => {
    if (grid.dataset.staggerBound === "true") return;
    const cards = Array.from(grid.children);
    if (!cards.length) return;
    grid.dataset.staggerBound = "true";
    const rect = grid.getBoundingClientRect();
    const inView = rect.top < window.innerHeight && rect.bottom > 0;
    if (inView) {
      gsap.from(cards, {
        autoAlpha: 0,
        y: 18,
        duration: 0.5,
        stagger: { amount: 0.5 },
        ease: "power2.out",
        clearProps: "transform,opacity,visibility",
      });
      return;
    }
    gsap.set(cards, { autoAlpha: 0, y: 18 });
    observer.observe(grid);
  });
}

// Buganda-style "Facts & Figures" counters: numbers count up from zero when
// the figures grid scrolls into view.
function initCountUp() {
  const duration = 1800;
  const easeOutQuad = (t) => t * (2 - t);

  $$("[data-count-up]").forEach((group) => {
    if (group.dataset.countBound === "true") return;
    group.dataset.countBound = "true";
    const values = $$(".figure-value[data-count]", group);
    if (!values.length) return;

    const format = (el, n) => (el.dataset.noComma === "true" ? String(n) : n.toLocaleString());

    const run = () => {
      values.forEach((el) => {
        const target = Number(el.dataset.count || "0");
        if (reduceMotion.matches) {
          el.textContent = format(el, target);
          return;
        }
        const start = performance.now();
        const step = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          el.textContent = format(el, Math.floor(easeOutQuad(progress) * target));
          if (progress < 1) requestAnimationFrame(step);
          else el.textContent = format(el, target);
        };
        requestAnimationFrame(step);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          run();
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.4 }
    );
    observer.observe(group);
  });
}

function initImageHoverCredits() {
  $$(".figure-media img, .gallery-item img, .card-media img, .hero-media img").forEach((img) => {
    const creditId = img.dataset.creditId;
    const item = creditId ? getCreditById(creditId) : null;
    if (!item) return;
    const wrap = img.closest(".figure-media, .gallery-item-media, .card-media, .hero-media");
    if (!wrap || wrap.querySelector(".hover-credit")) return;
    wrap.classList.add("has-hover-credit");
    wrap.insertAdjacentHTML("beforeend", `<span class="hover-credit">${esc(item.creditLine)}</span>`);
  });
}

// Runs a binder once per element, however many pages are rendered afterwards.
function bindOnce(sel, bind) {
  const el = $(sel);
  if (!el || el.dataset.controlsBound === "true") return;
  el.dataset.controlsBound = "true";
  bind();
}

let lightboxBound = false;

/** Wire the controls of newly rendered pages. Safe to call after every render. */
export function bindPageControls() {
  if (!lightboxBound) {
    lightboxBound = true;
    bindLightbox();
  }
  bindOnce("#gallery-grid", bindGalleryFilters);
  bindOnce("#mutomboko-journey", bindCeremonyJourney);
  bindOnce("#lineage-detail", bindLineageRail);
  bindOnce("#history-detail", bindHistoryChapters);
  bindOnce("#timeline-detail", bindTimelineDetail);
  bindOnce("#home-section-nav", initHomeSectionNav);
  initCountUp();
  initImageHoverCredits();
}

/** Scroll reveals for the page currently on show. */
export function initInteractions() {
  initScrollReveal();
  initStaggerReveal();
}
