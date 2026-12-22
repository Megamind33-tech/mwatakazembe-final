// Site search: a panel over the page that finds sections, Mwatas, offices,
// notices and records from the site's own data as the visitor types.
import {
  archiveRecords,
  baluunda,
  bashafumu,
  ceremonySteps,
  kingdomAgencies,
  kingdomSections,
  kings,
  mbereshi,
  mwataCabinet,
  museumItems,
  navigation,
  newsItems,
  publications,
  seniorChiefSeats,
  storeProducts,
  subChiefs,
  supportNav
} from "./kingdom-data.js";
import { icon } from "./icons.js";
import { arena, bearers, sponsors } from "./umutomboko-data.js";
import { esc } from "./ui-helpers.js";

const QUICK_LINKS = [
  { label: "Office of the Mwata", href: "#mwata-office" },
  { label: "Umutomboko", href: "#mutomboko" },
  { label: "Our History", href: "#kingdom-chapters" },
  { label: "The Governance Structure", href: "#council-chart" },
  { label: "Royal Museum", href: "#museum" },
  { label: "Gallery", href: "#kingdom-gallery" },
  { label: "Newsroom", href: "#newsroom" }
];

const plain = (text) => String(text || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f'’‘]/g, "");

function buildIndex() {
  const rows = [];
  const add = (title, kind, href, more = "") => title && rows.push({ title, kind, href, words: plain(`${title} ${kind} ${more}`), name: plain(title) });

  [...navigation, supportNav].forEach((item) => {
    add(item.label, "Page", item.href);
    (item.children || []).forEach((c) => add(c.label, item.label, c.href));
  });
  add("Royal Museum", "Page", "#museum", "regalia artefacts");
  [bearers, arena].forEach((s, i) => add(s.title, "Umutomboko", ["#mutomboko-bearers", "#mutomboko-arena"][i], s.paragraphs.join(" ")));
  sponsors.list.forEach((s) => add(s.name, "Sponsor", "#mutomboko-sponsors"));
  add(mbereshi.title, "Heritage", "#kingdom-mbereshi", mbereshi.paragraphs.join(" "));
  kings.forEach((k) => add(`${k.title}, ${k.name}`, "Mwata", k.id <= 10 ? `#mwata-${k.id}` : "#kingdom-timeline", `${k.reign} ${k.note}`));
  kingdomSections.forEach((s) => add(s.title, "History", `#${s.id}`, `${s.deck} ${s.paragraphs.join(" ")}`));
  ceremonySteps.forEach((s) => add(s.title, "Umutomboko", "#mutomboko-program", `${s.label} ${s.summary}`));
  kingdomAgencies.forEach((a) => add(a.title, "Kingdom agency", "#agencies", a.function));
  newsItems.forEach((n) => add(n.title, n.category, n.href || "#newsroom", n.excerpt));
  publications.forEach((p) => add(p.title, "Publication", "#publications", p.note));
  archiveRecords.forEach((a) => add(a.title, "Archive", "#archive", a.note));
  museumItems.forEach((m) => add(m.title, "Royal Museum", "#museum", m.description));
  storeProducts.forEach((p) => add(p.title, "Heritage store", "#store", p.description));
  const roster = (list, kind, href) => (list || []).forEach((m) => add(typeof m === "string" ? m : m.name || m.title, kind, href, [m.role, m.title, m.clan, m.note, m.area].filter(Boolean).join(" ")));
  roster(baluunda.members, "Judge of Baluunda", "#baluunda");
  roster(seniorChiefSeats, "Senior Chief", "#gov-chiefs");
  roster(subChiefs.members, "Sub Chief", "#sub-chiefs");
  roster(bashafumu.members, "Bashafumu", "#bashafumu");
  roster(mwataCabinet.members, "The Mwata's Cabinet", "#mwata-cabinet");

  const seen = new Set();
  return rows.filter((r) => {
    const key = `${r.name}|${r.href}`;
    return seen.has(key) ? false : seen.add(key);
  });
}

function find(index, query) {
  const words = plain(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const score = (row) => {
    let total = 0;
    for (const w of words) {
      if (!row.words.includes(w)) return 0;
      total += row.name.startsWith(w) ? 6 : row.name.includes(` ${w}`) ? 4 : row.name.includes(w) ? 3 : 1;
    }
    return total + (row.kind === "Page" ? 2 : 0);
  };
  return index
    .map((row) => ({ row, score: score(row) }))
    .filter((r) => r.score)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.row);
}

export function initSiteSearch({ openers, publishLinks }) {
  const dialog = document.createElement("dialog");
  dialog.className = "search-panel";
  dialog.setAttribute("aria-label", "Search the site");
  dialog.innerHTML = `
    <div class="search-sheet">
      <button type="button" class="search-close" aria-label="Close search">${icon("close")}</button>
      <form class="search-form" role="search">
        <label class="search-field">
          ${icon("search")}
          <span class="visually-hidden">Search the site</span>
          <input type="search" placeholder="Search Mwatas, offices, notices, history…" autocomplete="off">
        </label>
        <button type="submit" class="btn btn-gold">Search</button>
      </form>
      <div class="search-quick">
        <p>Quick links</p>
        <div>${QUICK_LINKS.map((l) => `<a href="${l.href}">${esc(l.label)}</a>`).join("")}</div>
      </div>
      <div class="search-results" aria-live="polite"></div>
    </div>
  `;
  document.body.appendChild(dialog);
  publishLinks(dialog);

  const input = dialog.querySelector("input");
  const results = dialog.querySelector(".search-results");
  const quick = dialog.querySelector(".search-quick");
  let index = null;

  function update() {
    index ||= buildIndex();
    const query = input.value.trim();
    const found = find(index, query);
    quick.hidden = Boolean(query);
    results.innerHTML = !query
      ? ""
      : found.length
        ? `<p class="search-count">${found.length} ${found.length === 1 ? "result" : "results"}</p><ul>${found
            .slice(0, 12)
            .map((r) => `<li><a href="${esc(r.href)}"><span>${esc(r.kind)}</span><strong>${esc(r.title)}</strong></a></li>`)
            .join("")}</ul>`
        : `<p class="search-count">Nothing found for “${esc(query)}”. Try a shorter word, or a Mwata's name.</p>`;
    publishLinks(results);
  }

  function open() {
    dialog.showModal();
    input.focus();
  }

  openers.forEach((btn) => btn?.addEventListener("click", open));
  input.addEventListener("input", update);
  dialog.querySelector("form").addEventListener("submit", (e) => {
    e.preventDefault();
    update();
    results.querySelector("a")?.focus();
  });
  dialog.querySelector(".search-close").addEventListener("click", () => dialog.close());
  // A press on the darkened page lands on the dialog itself. A result or quick
  // link is opened by the page router, so the panel only has to step aside.
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog || e.target.closest("a")) dialog.close();
  });
  dialog.addEventListener("close", () => {
    input.value = "";
    update();
  });
}
