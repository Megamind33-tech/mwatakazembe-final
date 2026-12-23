import { getCreditById } from "./image-credits.js";
import { kings } from "./kingdom-data.js";
import { enrichKings } from "./ruler-profiles.js";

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

function hallStoryHtml(id) {
  const k = enrichedById.get(id);
  const p = k.profile || {};
  const events = (p.keyEvents || []).map((e) => `<li>${esc(e)}</li>`).join("");
  const line = (label, text) => (text ? `<p><strong>${label}:</strong> ${esc(text)}</p>` : "");
  return `
    <header>
      <span class="hall-reign">${esc(k.reign.replaceAll("-", "–"))}</span>
      <h3>${esc(k.title)}</h3>
      <p class="hall-name">${esc(k.name)}</p>
    </header>
    <div>
      <p class="hall-role">${esc(p.historicalRole || k.note)}</p>
      ${events ? `<ul>${events}</ul>` : ""}
      ${line("Governance", p.governance)}
      ${line("Trade and diplomacy", p.warsDiplomacyTrade)}
      ${line("Culture", p.culturalNote)}
    </div>
  `;
}

// The hall is walked by swipe, by the two arrows, or by keyboard from frame to
// frame. Pressing a frame sets out that Mwata's story beneath.
function bindHall() {
  const walk = $(".hall-walk");
  const story = $("#hall-story");
  const bays = $$(".hall-bay", walk);

  const open = (bay) => {
    bays.forEach((b) => {
      b.classList.toggle("is-open", b === bay);
      b.setAttribute("aria-pressed", String(b === bay));
    });
    story.innerHTML = hallStoryHtml(Number(bay.dataset.kingId));
  };
  bays.forEach((bay) =>
    bay.addEventListener("click", (e) => {
      open(bay);
      // Bring the story into view for the visitor who pressed the frame, not
      // for a link that opened it on arrival.
      if (e.isTrusted) story.scrollIntoView({ block: "nearest", behavior: reduceMotion.matches ? "auto" : "smooth" });
    })
  );
  open(bays[0]);

  const arrows = $$("[data-walk]", walk.parentElement);
  const step = () => bays[1].offsetLeft - bays[0].offsetLeft;
  const mark = () => {
    arrows[0].setAttribute("aria-disabled", String(walk.scrollLeft < 8));
    arrows[1].setAttribute("aria-disabled", String(walk.scrollLeft > walk.scrollWidth - walk.clientWidth - 8));
  };
  arrows.forEach((arrow) =>
    arrow.addEventListener("click", () =>
      walk.scrollBy({
        left: Number(arrow.dataset.walk) * step() * Math.max(1, Math.floor(walk.clientWidth / step()) - 1),
        behavior: reduceMotion.matches ? "auto" : "smooth"
      })
    )
  );
  walk.addEventListener("scroll", mark, { passive: true });
  mark();

  // Hang the next portraits before the visitor reaches them.
  const ahead = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.querySelector("img").loading = "eager";
        ahead.unobserve(entry.target);
      }),
    { root: walk, rootMargin: "0px 120% 0px 0px" }
  );
  bays.forEach((bay) => ahead.observe(bay));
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

// "Facts & Figures" counters: numbers count up from zero when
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
      { threshold: 0.15 }
    );
    observer.observe(group);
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
  bindOnce("#hall-story", bindHall);
  bindOnce("#history-detail", bindHistoryChapters);
  bindOnce("#home-section-nav", initHomeSectionNav);
  initCountUp();
}
