// The Credits page: the one place where sources, photographers and logos are
// named. Stories carry `sourceIds` and pictures carry their credit in
// image-credits.js; both are gathered here.
import { builtHeritage, externalMediaSources, impembwe, kingdomSections, kings, mbereshi, sources, utumbolo } from "./kingdom-data.js";
import { imageCredits } from "./image-credits.js";
import { supportingVideos } from "./kazembe-supporting-media.js";
import { pageHero } from "./page-parts.js";
import { esc, sectionHead } from "./ui-helpers.js";
import { arena, bearers } from "./umutomboko-data.js";

const BOOKS = [
  "Ian Cunnison, History on the Luapula",
  "David M. Gordon, Nachituti's Gift",
  "A. C. P. Gamitto, O Muata Cazembe, on the Portuguese expedition of 1831 to 1832",
  "David Livingstone, Last Journals",
  "Mwata Kazembe XIV, Ifikolwe Fyandi na Bantu Bandi",
  "Mwata Kazembe XVIII and Chileya J. Chiwale, Mutomboko Ceremony and the Lunda-Kazembe Dynasty"
];

const outside = (url, text) => `<a href="${esc(url)}" target="_blank" rel="noreferrer">${esc(text)}</a>`;

/** Every source with a web address, and the stories on this site that use it. */
function sourceRows() {
  const stories = [...kingdomSections, impembwe, utumbolo, mbereshi, bearers, arena, { title: "The line of Mwatas", sourceIds: kings.flatMap((k) => k.sources || []) }];
  return sources
    .map((s) => ({ ...s, usedIn: stories.filter((story) => story.sourceIds?.includes(s.id)).map((story) => story.title) }))
    .filter((s) => s.url && s.usedIn.length)
    .map((s) => `<li>${outside(s.url, s.title)}<span>${esc(s.label)}. Used in: ${esc(s.usedIn.join("; "))}.</span></li>`)
    .join("");
}

/** Pictures gathered under the person or office each one is credited to. */
function photographRows() {
  const groups = new Map();
  imageCredits.forEach((item) => {
    const name = item.photographerOrCredit.replace(/^Photo: /, "");
    groups.set(name, [...(groups.get(name) || []), item]);
  });
  const last = "Photographer not known";
  return [...groups]
    .sort(([a], [b]) => (a === last) - (b === last))
    .map(([name, items]) => {
      const links = [...new Map(items.filter((i) => i.sourceUrl).map((i) => [i.sourceUrl, i.sourceName])).entries()];
      const licences = [...new Set(items.map((i) => i.licenseOrUsageNote).filter((n) => /CC BY|Public domain|©/.test(n)))];
      return `
        <li>
          <strong>${esc(name)}</strong>
          <span>${esc(items.map((i) => i.title).join("; "))}.</span>
          ${licences.map((n) => `<span>${esc(n)}</span>`).join("")}
          ${links.map(([url, label]) => outside(url, label)).join("")}
        </li>
      `;
    })
    .join("");
}

export function creditsPageHtml() {
  const videos = supportingVideos().map((v) => `<li>${outside(v.sourceUrl, v.title)}<span>${esc(v.sourceName)}</span></li>`).join("");
  const elsewhere = externalMediaSources.map((m) => `<li>${outside(m.url, m.title)}<span>${esc(m.publisher)}</span></li>`).join("");
  return `
    ${pageHero({ title: "Credits", deck: "The books, reports, and photographs behind this website.", crumb: "Credits" })}
    <div class="container page-body">
      <section class="subsection" id="credits-sources">
        ${sectionHead("", "Reports and Articles")}
        <ul class="credit-list">${sourceRows()}</ul>
      </section>
      <section class="subsection" id="credits-books">
        ${sectionHead("", "Books")}
        <ul class="credit-list">${BOOKS.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
      </section>
      <section class="subsection" id="credits-photographs">
        ${sectionHead("", "Photographs")}
        <p>If a photograph is yours and your name is missing, please tell the Royal Protocol Office.</p>
        <ul class="credit-list">
          ${photographRows()}
          <li><strong>Office of the Mwata Kazembe</strong><span>Portraits of the officers of the Kingdom, and the ${builtHeritage.items.length + 1} pictures of old buildings and homes.</span></li>
        </ul>
      </section>
      <section class="subsection" id="credits-film">
        ${sectionHead("", "Film and Other Websites")}
        <ul class="credit-list">${videos}${elsewhere}</ul>
      </section>
      <section class="subsection" id="credits-logos">
        ${sectionHead("", "Sponsors' Logos")}
        <p>Each logo belongs to the company that carries it, and is shown here to thank them.</p>
      </section>
    </div>
  `;
}
