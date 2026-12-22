// Page motion: blocks fade in as they are reached, photographs drift behind
// their frames, and the contents list follows the reading position. Everything
// stands fully visible when the visitor prefers reduced motion.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const phone = window.matchMedia("(max-width: 768px)");
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const AUTO_REVEAL = [
  ".page-hero-content",
  ".page-side",
  ".page-body > :not(.subsection)",
  ".page-body > .subsection > *",
  ".chart-node",
  ".page-body > .news-grid > *"
].join(",");

let revealObserver = null;
let parallaxItems = [];
let tocMarks = [];
let queued = false;

function revealBlocks(page) {
  revealObserver?.disconnect();
  const blocks = $$(`[data-reveal],${AUTO_REVEAL}`, page);
  if (reduceMotion.matches) {
    blocks.forEach((el) => el.classList.remove("reveal"));
    return;
  }
  revealObserver = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        revealObserver.unobserve(entry.target);
      }),
    // Everything above the reading line counts, so a jump down the page never
    // leaves blank blocks behind it.
    { rootMargin: "1000000px 0px -8% 0px" }
  );
  blocks.forEach((el) => {
    el.classList.add("reveal");
  });
  const watch = () => blocks.forEach((el) => !el.classList.contains("is-in") && revealObserver.observe(el));
  // Hold the first reveal until the greeting has lifted.
  if (document.querySelector("#splash:not(.splash-hidden)")) window.addEventListener("splash:dismissed", watch, { once: true });
  else watch();
}

// The picture is a fifth taller than its frame and moves half that distance
// either way as the frame crosses the screen.
function drift() {
  const h = window.innerHeight;
  parallaxItems.forEach(({ frame, img }) => {
    const r = frame.getBoundingClientRect();
    if (r.bottom < 0 || r.top > h) return;
    const progress = (r.top + r.height / 2 - h / 2) / (h / 2 + r.height / 2);
    img.style.transform = `translate3d(0, ${(progress * -8).toFixed(2)}%, 0) scale(1.2)`;
  });
}

// The section being read is the last heading above a line a third of the way
// down the screen.
function markContents() {
  if (!tocMarks.length) return;
  const mark = window.innerHeight * 0.36;
  let current = tocMarks[0];
  tocMarks.forEach((m) => {
    if (m.section.getBoundingClientRect().top <= mark) current = m;
  });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = tocMarks[tocMarks.length - 1];
  tocMarks.forEach((m) => {
    m.link.classList.toggle("is-current", m === current);
    if (m === current) m.link.setAttribute("aria-current", "true");
    else m.link.removeAttribute("aria-current");
  });
}

function onScroll() {
  document.getElementById("site-top")?.classList.toggle("is-compact", window.scrollY > 100);
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {
    queued = false;
    drift();
    markContents();
  });
}

window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll);

export function initPageMotion(page) {
  revealBlocks(page);
  parallaxItems =
    reduceMotion.matches || phone.matches
      ? []
      : $$("[data-parallax]", page).map((frame) => ({ frame, img: frame.querySelector("img") }));
  tocMarks = $$(".page-toc a", page)
    .map((link) => ({ link, section: document.getElementById(link.hash.slice(1)) }))
    .filter((m) => m.section);
  onScroll();
}
