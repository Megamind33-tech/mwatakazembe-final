// Draws the Kingdom's pattern art into assets/patterns/. Every motif is taken
// from the arms, the flag, and the beaded crown: the lozenge, chevron, ring and
// river of the shield, the crossed axe and sword, the feathered crown, and the
// beaded rosette. Run after changing a motif:
//   node tools/build-patterns.mjs
import { mkdirSync, writeFileSync } from "node:fs";

const out = new URL("../assets/patterns/", import.meta.url);
mkdirSync(out, { recursive: true });

let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const n = (v) => Math.round(v * 10) / 10;
const TAU = Math.PI * 2;

// A hand-drawn line: the edge is broken into short lengths, each a little off true.
function line(points, { wobble = 0, closed = false } = {}) {
  const pts = closed ? [...points, points[0]] : points;
  const steps = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, ay] = pts[i];
    const [bx, by] = pts[i + 1];
    const parts = wobble ? Math.max(2, Math.round(Math.hypot(bx - ax, by - ay) / 16)) : 1;
    for (let k = 0; k < parts; k++) {
      const j = k === 0 ? 0 : wobble;
      steps.push([ax + ((bx - ax) * k) / parts + (rnd() - 0.5) * j, ay + ((by - ay) * k) / parts + (rnd() - 0.5) * j]);
    }
  }
  if (!closed) steps.push(pts[pts.length - 1]);
  return `<path d="M${steps.map(([x, y]) => `${n(x)} ${n(y)}`).join("L")}${closed ? "Z" : ""}"/>`;
}
const dot = (x, y, r) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="currentColor" stroke="none"/>`;
const ring = (x, y, r) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const at = (x, y, rot, body, s = 1) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(rot)}) scale(${s})">${body}</g>`;
const poly = (cx, cy, r, count, turn = 0) =>
  Array.from({ length: count }, (_, i) => {
    const a = turn + (i / count) * TAU;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  });

const lozenge = (w, h, wobble) => line([[0, -h], [w, 0], [0, h], [-w, 0]], { closed: true, wobble });

const motifs = {
  lozenges: (w) => lozenge(52, 66, w) + lozenge(34, 44, w) + lozenge(16, 22, w) + dot(0, 0, 4),
  chevrons: (w) => [-30, -6, 18].map((y) => line([[-40, y], [0, y + 30], [40, y]], { wobble: w })).join("") + dot(0, -36, 5),
  ringed: () => ring(0, 0, 46) + ring(0, 0, 28) + dot(0, 0, 7) + poly(0, 0, 60, 14).map(([x, y]) => dot(x, y, 3.4)).join(""),
  river: () =>
    [-24, -4, 16]
      .map((y) => `<path d="M-64 ${y}q16 -16 32 0t32 0t32 0t32 0"/>`)
      .join(""),
  beadwork: (w) =>
    line([[-66, -20], [66, -20]], { wobble: w }) +
    line([[-66, 20], [66, 20]], { wobble: w }) +
    [-44, 0, 44].map((x) => line([[x - 18, -14], [x + 18, 14]], { wobble: w }) + line([[x - 18, 14], [x + 18, -14]], { wobble: w })).join("") +
    [-22, 22].map((x) => dot(x, 0, 4)).join(""),
  axe: (w) =>
    line([[-6, 70], [6, -56]], { wobble: w }) +
    line([[6, 70], [17, -54]], { wobble: w }) +
    `<path d="M4 -50C-22 -60 -44 -58 -58 -40C-60 -22 -54 -6 -44 4C-34 -14 -16 -22 6 -22"/>` +
    line([[-8, 40], [10, 34]], { wobble: 0 }) + line([[-8, 50], [10, 44]], { wobble: 0 }),
  sword: (w) =>
    line([[-9, 26], [-11, -52], [0, -74], [11, -52], [9, 26]], { wobble: w }) +
    line([[0, 18], [0, -48]], { wobble: w }) +
    line([[-24, 28], [24, 28]], { wobble: w }) +
    line([[-6, 30], [-6, 58]], {}) + line([[6, 30], [6, 58]], {}) + ring(0, 65, 7),
  // The feathered headdress: a beaded band under a fan of plumes.
  crown: () =>
    `<path d="M-54 40Q0 18 54 40L50 20Q0 -2 -50 20Z"/>` +
    [-32, -11, 11, 32].map((x) => dot(x, 21 + Math.abs(x) * 0.2, 3.2)).join("") +
    [-64, -43, -21, 0, 21, 43, 64].map((a) => at(0, 48, a, `<path d="M0 -48C-13 -66 -11 -90 0 -108C11 -90 13 -66 0 -48Z"/>`)).join(""),
  whisk: () =>
    `<path d="M-4 72V18M6 72V18"/><path d="M-10 18H12V6H-10Z"/>` +
    [-26, -14, -2, 12, 26].map((x) => `<path d="M${n(x / 6)} 6C${n(x * 0.3)} -20 ${n(x * 1.5)} -34 ${n(x * 1.25)} -66"/>`).join(""),
  drum: (w) =>
    line([[-52, -30], [52, -30], [38, 34], [-38, 34]], { closed: true, wobble: w }) +
    line([[-24, -14], [24, -14]], { wobble: 0 }) + line([[-24, -6], [24, -6]], { wobble: 0 }) +
    [-18, 0, 18].map((x) => at(x, 14, 0, lozenge(7, 9, 0))).join("")
};

// The same marks reduced to a few heavy strokes, for use at a large size.
const cuts = {
  ringed: () => ring(0, 0, 54) + dot(0, 0, 19),
  river: () => [-30, 4, 38].map((y) => `<path d="M-84 ${y}q21 -24 42 0t42 0t42 0t42 0"/>`).join(""),
  lozenges: () => lozenge(66, 84, 0) + lozenge(24, 31, 0),
  chevrons: () => [-46, -4, 38].map((y) => line([[-46, y], [0, y + 34], [46, y]])).join(""),
  zigzag: () => line([[-96, 22], [-64, -22], [-32, 22], [0, -22], [32, 22], [64, -22], [96, 22]]) + [-64, 0, 64].map((x) => dot(x, 34, 9)).join(""),
  plume: () => [-60, -30, 0, 30, 60].map((a) => at(0, 70, a, `<path d="M0 -52C-17 -78 -13 -112 0 -132C13 -112 17 -78 0 -52Z"/>`)).join("") + `<path d="M-58 62Q0 34 58 62"/>`
};

const svg = (w, h, attrs, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" ${attrs}>${body}</svg>\n`;
const save = (name, text) => writeFileSync(new URL(name, out), text);

// Lays motifs on a loose grid and repeats the ones that cross an edge, so the
// tile joins itself on every side.
function tile(size, height, cols, rows, scale, wobble, names, set = motifs) {
  let body = "";
  const cw = size / cols;
  const ch = height / rows;
  let i = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++, i++) {
      const x = (c + 0.5 + (r % 2 ? 0.25 : -0.25)) * cw + (rnd() - 0.5) * cw * 0.12;
      const y = (r + 0.5) * ch + (rnd() - 0.5) * ch * 0.16;
      const rot = (rnd() - 0.5) * 50;
      const art = set[names[i % names.length]](wobble);
      for (const dx of [-size, 0, size]) {
        for (const dy of [-height, 0, height]) {
          const reach = 135 * scale;
          if (x + dx > -reach && x + dx < size + reach && y + dy > -reach && y + dy < height + reach) body += at(x + dx, y + dy, rot, art, scale);
        }
      }
    }
  }
  return body;
}

// Page ground: faint line drawings behind every page.
save(
  "ground.svg",
  svg(900, 900, 'color="#1a2a80" stroke-width="5" opacity=".045"',
    tile(900, 900, 6, 6, 0.98, 2.4, ["lozenges", "axe", "ringed", "river", "crown", "chevrons", "beadwork", "sword", "drum", "whisk", "ringed"]))
);

// Cloth: the same marks cut large and heavy, for the blue bar and the footer.
seed = 11;
save(
  "cloth.svg",
  svg(1200, 300, 'color="#fff" stroke-width="13" opacity=".16"',
    tile(1200, 300, 6, 2, 1.02, 0, ["ringed", "river", "lozenges", "zigzag", "plume", "chevrons", "river"], cuts))
);

// The beaded rosette of the crown.
const spokes = (count, r1, r2, half) =>
  Array.from({ length: count }, (_, i) => {
    const a = (i / count) * TAU;
    const p = (r, t) => [500 + Math.cos(a + t) * r, 500 + Math.sin(a + t) * r];
    return line([p(r1, -half), p(r2, 0), p(r1, half)]);
  }).join("");
const lozengeRing = (count, r, w, h) =>
  Array.from({ length: count }, (_, i) => {
    const a = (i / count) * 360;
    const [x, y] = [500 + Math.cos((a * Math.PI) / 180) * r, 500 + Math.sin((a * Math.PI) / 180) * r];
    return at(x, y, a + 90, lozenge(w, h, 0) + dot(0, 0, 3.5));
  }).join("");
const beads = (count, r, size) => poly(500, 500, r, count).map(([x, y]) => dot(x, y, size)).join("");
save(
  "rosette.svg",
  svg(1000, 1000, 'color="#d3a13a" stroke-width="5"',
    ring(500, 500, 488) + ring(500, 500, 474) + spokes(48, 414, 466, 0.0655) + ring(500, 500, 408) + beads(72, 392, 4.5) + ring(500, 500, 376) +
    lozengeRing(28, 334, 26, 34) + ring(500, 500, 292) + ring(500, 500, 280) + spokes(32, 226, 272, 0.098) + ring(500, 500, 220) + beads(40, 204, 4.5) + ring(500, 500, 188) +
    lozengeRing(12, 146, 24, 30) + ring(500, 500, 104) + spokes(16, 62, 98, 0.196) + ring(500, 500, 56) + ring(500, 500, 26) + dot(500, 500, 9))
);

// Frieze for the top of the footer: crown, bead, axe crossed with sword, bead.
save(
  "frieze.svg",
  svg(120, 24, 'color="#d3a13a" stroke-width="1.6"',
    at(22, 12, 0, [-52, -26, 0, 26, 52].map((a) => at(0, 6, a, `<path d="M0 -5C-2.4 -8 -1.8 -12 0 -15C1.8 -12 2.4 -8 0 -5Z"/>`)).join("") + `<path d="M-9 8Q0 3 9 8"/>`) +
    at(52, 12, 0, lozenge(6, 7, 0) + dot(0, 0, 1.4)) +
    at(82, 12, 0, line([[-9, 8], [9, -8]]) + line([[-7.5, 3.5], [-4, 8.5]]) + line([[9, 8], [-7, -6]]) + `<path d="M-3.5 -9.5L-10 -4L-9.5 -9.5Z" fill="currentColor"/>`) +
    at(110, 12, 0, lozenge(6, 7, 0) + dot(0, 0, 1.4)))
);

// The royal border: the axe, the sword, and the mukonso the Mwata wears to
// dance, cut solid in gold with a bead between each. It is made to stand on the
// night blue, which shows through as the cut lines. One strip runs across and
// one runs down.
const NIGHT = "#0c1445";
const solid = (d) => `<path d="${d}" fill="currentColor" stroke="none"/>`;
const cut = (d, w = 1.1) => `<path d="${d}" stroke="${NIGHT}" stroke-width="${w}"/>`;
const regalia = {
  axe:
    solid("M-1.500 -13.500L2.200 -14.500L3.200 -4C3.600 4 4 11 6.500 16.500L2.700 18C.4 11 -.2 4 -.6 -4Z") +
    solid("M-2.400 -16L4 -17.200L4.900 -9.400L-1.600 -8.600C-6 -7.600 -9.600 -3.600 -11.400 3.400C-15.600 -2.600 -17 -9.600 -15.400 -17C-11.400 -14.200 -7 -14.400 -2.400 -16Z") +
    cut("M-1.900 -15.800L-1.100 -8.900M-13.700 -13C-14.200 -8.600 -13.400 -4.600 -11.800 -1"),
  sword:
    solid("M0 -19C2.600 -16 3.500 -13.500 3.500 -11L3 5H-3L-3.500 -11C-3.500 -13.500 -2.600 -16 0 -19Z") +
    solid("M-7.500 5.800H7.500V8.200H-7.500ZM-1.700 9H1.700V14.500H-1.700Z") +
    `<circle cx="0" cy="16.600" r="2.700" fill="currentColor" stroke="none"/>` +
    cut("M0 -14V3"),
  mukonso:
    solid("M-8 -16H8V-12H-8Z") +
    solid("M-7.500 -11H7.500C9.500 -3 13 6 18 13.500Q14.500 17.500 11 14.500Q7.500 18.500 3.700 15.300Q0 19 -3.700 15.300Q-7.500 18.500 -11 14.500Q-14.500 17.500 -18 13.500C-13 6 -9.500 -3 -7.500 -11Z") +
    cut("M-4.600 -11C-5.600 -2 -8 7 -11 14.500M-1.500 -11C-1.800 -2 -2.500 7 -3.700 15.300M1.500 -11C1.800 -2 2.500 7 3.700 15.300M4.600 -11C5.600 -2 8 7 11 14.500") +
    cut("M-14.600 8.300Q0 12.600 14.600 8.300", 1.300)
};
const bead = lozenge(5, 6.5, 0) + dot(0, 0, 1.5);
const order = [at(4, 0, 0, regalia.axe), regalia.sword, regalia.mukonso];
save(
  "regalia.svg",
  svg(210, 48, 'color="#d3a13a" stroke-width="1.300"', order.map((art, i) => at(20 + i * 70, 24, 0, art) + at(55 + i * 70, 24, 0, bead)).join(""))
);
save(
  "regalia-down.svg",
  svg(48, 210, 'color="#d3a13a" stroke-width="1.300"', order.map((art, i) => at(24, 20 + i * 70, 0, art) + at(24, 55 + i * 70, 0, bead)).join(""))
);
