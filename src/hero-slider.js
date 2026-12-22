// Cross-fading opening slides: seven seconds each, moved by the arrows, a swipe,
// or the arrow keys. Rests while the visitor is reading, and never runs by
// itself for visitors who prefer reduced motion.
const INTERVAL = 7000;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

export function bindHeroSlider(root) {
  const slider = root.querySelector("[data-hero-slider]");
  if (!slider) return;
  const slides = [...slider.querySelectorAll(".hero-slide")];
  const prev = slider.querySelector('[data-slide="prev"]');
  const next = slider.querySelector('[data-slide="next"]');
  let current = 0;
  let timer = 0;
  let held = false;

  // Pictures come one slide ahead of the visitor, to spare mobile data.
  function fetchPicture(index) {
    const img = slides[index]?.querySelector("img[data-src]");
    if (!img) return;
    img.src = img.dataset.src;
    img.removeAttribute("data-src");
  }

  function show(index) {
    current = Math.max(0, Math.min(slides.length - 1, index));
    fetchPicture(current);
    if (document.readyState === "complete") fetchPicture(current + 1);
    else window.addEventListener("load", () => fetchPicture(current + 1), { once: true });
    slides.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === current);
      slide.classList.toggle("is-before", i < current);
      slide.inert = i !== current;
    });
    prev.setAttribute("aria-disabled", String(current === 0));
    next.setAttribute("aria-disabled", String(current === slides.length - 1));
  }

  function rest() {
    clearInterval(timer);
    timer = 0;
  }

  function run() {
    rest();
    if (reduceMotion.matches || held) return;
    timer = setInterval(() => {
      if (document.hidden || !slider.offsetParent) return;
      show(current === slides.length - 1 ? 0 : current + 1);
    }, INTERVAL);
  }

  function move(step) {
    show(current + step);
    run();
  }

  prev.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));
  slider.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") move(-1);
    if (e.key === "ArrowRight") move(1);
  });
  const hold = (on) => () => {
    held = on;
    if (on) rest();
    else run();
  };
  slider.addEventListener("mouseenter", hold(true));
  slider.addEventListener("mouseleave", hold(false));
  slider.addEventListener("focusin", (e) => e.target.matches(":focus-visible") && hold(true)());
  slider.addEventListener("focusout", hold(false));

  let startX = 0;
  let startY = 0;
  slider.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });
  slider.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) move(dx < 0 ? 1 : -1);
  }, { passive: true });

  show(0);
  run();
}
