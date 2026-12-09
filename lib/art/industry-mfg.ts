/*
 * Drawings for the manufacturing page's added sections (see `extended` in lib/industry-copy.ts). No words inside
 * any SVG. The figures drawn are the ones the results band states, to scale: a warning that runs from four hours
 * to one hour ahead of the deviation, thirteen units for the ~$13M, nine of ten dots confirmed. The "ha-" and
 * "iv-" classes in industry.css replay the build-up; the markup alone is the finished picture.
 */
import { appear, box, CYAN, DEEP, delay, drawn, DUSK, HAIR, ICE, line, n, PANEL, SKY, WHITE } from "./industry-hero";
import type { ExtendedArt } from "./industry-health";

const dot = (x: number, y: number, r: number, fill: string, extra = "") => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${fill}" ${extra}/>`;
const ring = (x: number, y: number, r: number, stroke: string, width = 1.5, extra = "") => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="none" stroke="${stroke}" stroke-width="${width}" ${extra}/>`;
const flow = (d: string, stroke: string = CYAN, width = 2) => line(d, stroke, width, 'class="ha-flow ha-loop" stroke-dasharray="5 11"');
const ping = (x: number, y: number, r: number, at = 0) => ring(x, y, r, CYAN, 1.4, `class="ha-ping ha-loop" ${delay(at)}`);
const tick = (x: number, y: number, ink: string = DEEP) => line(`M${x - 4.5} ${y} l3.4 3.4 l6 -6.8`, ink, 2.2);
const person = (x: number, y: number, ink: string = ICE) => ring(x, y - 9, 7, ink, 2.2) + line(`M${x - 13} ${y + 15} c0 -18 26 -18 26 0`, ink, 2.2);
const svg = (box_: string, body: string) => `<svg viewBox="${box_}">${body}</svg>`;
/* a distillation column with its trays, the plant in one mark */
const tower = (x: number, y: number, h: number, ink: string = ICE, width = 2) =>
  line(`M${x - 7} ${y} V${y - h} a7 7 0 0 1 14 0 V${y} Z`, ink, width) + line(`M${x - 7} ${y - h * 0.62} H${x + 7} M${x - 7} ${y - h * 0.32} H${x + 7}`, ink, width * 0.7);
/* a cog: a ring, eight teeth and a hub */
const cog = (x: number, y: number, r: number, ink: string = WHITE) =>
  ring(x, y, r, ink, 2.2) + dot(x, y, r * 0.32, ink) +
  line(Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return `M${n(x + (r + 1) * Math.cos(a))} ${n(y + (r + 1) * Math.sin(a))} L${n(x + (r + 6) * Math.cos(a))} ${n(y + (r + 6) * Math.sin(a))}`; }).join(" "), ink, 3.4);

/* the DCS, historian, LIMS, ERP and a shared drive, each left where it is, joined into one picture */
function manySystems() {
  const o: string[] = [];
  const nodes: [number, number, string][] = [
    [34, 28, "M-4 9 V-8 H4 V9 M-4 -2 H4 M-4 4 H4 M-8 9 H8"],
    [34, 104, "M-9 8 H9 M-9 8 V-8 M-7 3 L-2 -3 L2 1 L8 -7"],
    [34, 180, "M-3 -9 H3 M-2 -9 V-2 L-8 8 H8 L2 -2 V-9 M-5 3 H5"],
    [336, 58, "M-9 -9 H9 V9 H-9Z M-9 -3 H9 M-9 3 H9 M-3 -9 V9"],
    [336, 148, "M-9 -6 H-2 L0 -3 H9 V8 H-9Z"],
  ];
  nodes.forEach(([x, y, glyph], i) => {
    const from = x < 160 ? x + 24 : x - 24, to = x < 160 ? 150 : 220;
    const path = `M${from} ${y} C ${x < 160 ? 112 : 258} ${y}, ${x < 160 ? 108 : 262} 104, ${to} 104`;
    o.push(drawn(path, SKY, 1.6, 0.2 + i * 0.14), flow(path));
    o.push(box(x - 22, y - 22, 44, 44, PANEL, `stroke="${HAIR}"`), `<g transform="translate(${x} ${y})">${line(glyph, ICE, 1.8)}</g>`);
  });
  o.push(ring(185, 104, 46, ICE, 1.4, 'stroke-dasharray="3 7" class="iv-spin ha-loop" style="transform-origin:185px 104px"'));
  o.push(dot(185, 104, 33, "rgba(0,180,216,.18)"), cog(185, 104, 15), ping(185, 104, 33, 1.4));
  return o.join("");
}

/* every alert, part and purchase ends done, waiting, or with a person and the reason */
function exceptions() {
  const o: string[] = [];
  /* three kinds of item in: a reading, a part, an order */
  o.push(box(14, 52, 56, 22, PANEL, `stroke="${HAIR}"`), line("M22 66 L30 58 L36 64 L46 56 L58 62", DUSK, 2));
  o.push(box(14, 93, 56, 22, PANEL, `stroke="${HAIR}"`), box(26, 99, 32, 10, "none", `stroke="${DUSK}"`));
  o.push(box(14, 134, 56, 22, PANEL, `stroke="${HAIR}"`), line("M24 140 H58 M24 145 H50 M24 150 H44", DUSK, 2.4));
  [38, 104, 170].forEach((y, i) => {
    const path = `M82 104 C 140 104, 140 ${y}, 200 ${y}`;
    o.push(drawn(path, i === 0 ? CYAN : SKY, 2, 0.2 + i * 0.2), flow(path, i === 1 ? WHITE : CYAN));
    o.push(box(214, y - 25, 136, 50, PANEL, `stroke="${i === 1 ? WHITE : HAIR}"`));
  });
  o.push(appear(1.1, `${dot(238, 38, 12, CYAN)}${tick(238, 38)}${line("M262 38 H324", DUSK, 4)}`));
  o.push(appear(1.35, `${ring(238, 104, 12, WHITE, 2.2)}${line("M238 97 V104 L243 107", WHITE, 2.2)}${line("M262 97 H332 M262 111 H308", ICE, 3.5)}`), ping(238, 104, 16, 1.6));
  o.push(appear(1.6, `${person(238, 170, WHITE)}${line("M262 163 H328 M262 177 H302", ICE, 3.5)}`));
  return o.join("");
}

/* the plant changes, the model is tuned back inside its band, and the work can be handed across */
function ownership() {
  const o: string[] = [`<rect x="112" y="46" width="242" height="48" rx="8" fill="${CYAN}" opacity=".13"/>`];
  o.push(line("M112 46 H354 M112 94 H354", HAIR, 1.2, 'stroke-dasharray="3 6"'));
  /* the plant, rebuilt a little each year */
  [[26, 50], [52, 64], [78, 80]].forEach(([x, h], i) => o.push(`<g class="ha-in" ${delay(0.1 + i * 0.3)}>${tower(x, 112, h, i === 2 ? CYAN : ICE)}</g>`));
  o.push(drawn("M112 70 C 134 58, 150 82, 172 68 S 200 80, 214 92", WHITE, 2.6, 0.1), drawn("M214 92 C 228 112, 236 128, 256 128", SKY, 2.6, 0.7), flow("M256 128 C 276 128, 280 74, 302 72 S 336 76, 354 68", CYAN, 3));
  o.push(line("M214 30 V138", ICE, 1.4, 'stroke-dasharray="3 5"'), dot(214, 92, 5.5, WHITE));
  o.push(appear(1.3, `${dot(256, 128, 13, CYAN)}${line("M262 122 a5 5 0 1 1 -7 -1 l-8 8 l3 3 l8 -8", DEEP, 1.8)}`), ping(256, 128, 13, 1.8));
  o.push(person(62, 176, CYAN), person(280, 176), person(316, 176));
  o.push(line("M90 178 H252", HAIR, 1.4), flow("M90 178 H252"));
  o.push(appear(1.7, `${box(152, 160, 38, 36, DEEP, `stroke="${CYAN}"`)}${line("M166 171 l-7 7 l7 7 M176 171 l7 7 l-7 7", WHITE, 2)}`));
  return o.join("");
}

/* components already running, set onto the new line: one place is still to be made */
const band = (() => {
  const o: string[] = [line("M8 124 H206 M20 124 v8 M107 124 v8 M194 124 v8", ICE, 2)];
  for (let row = 0; row < 3; row++) for (let c = 0; c < 4; c++) {
    const x = 14 + c * 48, y = 86 - row * 38, fresh = row === 2 && c === 3, lit = (row + c) % 3 === 0;
    if (fresh) o.push(box(x, y, 42, 32, "none", `stroke="${WHITE}" stroke-dasharray="4 4"`), ping(x + 21, y + 16, 8));
    else o.push(`<g class="ha-in" ${delay(0.15 + (row * 4 + c) * 0.09)}>${box(x, y, 42, 32, lit ? CYAN : "rgba(170,222,239,.2)", `stroke="${HAIR}"`)}${ring(x + 21, y + 16, 7, lit ? DEEP : ICE, 2)}${dot(x + 21, y + 16, 2.2, lit ? DEEP : ICE)}</g>`);
  }
  return svg("0 0 214 136", o.join(""));
})();

const results: readonly string[] = [
  /* the warning runs from four hours to one hour ahead, at 12 units an hour; the deviation is at the right */
  svg("0 0 64 64", line("M8 40 H56", HAIR, 1.4) + [0, 1, 2, 3, 4].map((i) => line(`M${8 + i * 12} 36 v8`, ICE, 1.4)).join("") +
    `<rect class="ha-grow" ${delay(0.3)} x="8" y="22" width="36" height="10" rx="4" fill="${CYAN}"/>` + dot(56, 27, 5, WHITE) + ping(56, 27, 5, 1)),
  /* thirteen units, one for each million saved */
  svg("0 0 64 64", [5, 5, 3].map((count, row) => Array.from({ length: count }, (_, i) => {
    const x = (64 - (count - 1) * 11) / 2 + i * 11, y = 16 + row * 16;
    return dot(x, y, 4.6, CYAN, `class="ha-in" ${delay(0.2 + (row * 5 + i) * 0.06)}`);
  }).join("")).join("")),
  /* nine of ten confirmed; one is still open */
  svg("0 0 64 64", Array.from({ length: 10 }, (_, i) => {
    const x = 10 + (i % 5) * 11, y = 24 + Math.floor(i / 5) * 16;
    return i === 9 ? ring(x, y, 4.2, WHITE, 1.6, 'stroke-dasharray="2 2.500"') : dot(x, y, 4.6, CYAN, `class="ha-in" ${delay(0.2 + i * 0.06)}`);
  }).join("")),
];

export const MFG_ART: ExtendedArt = {
  production: [manySystems, exceptions, ownership].map((draw) => svg("0 0 370 208", draw())),
  band,
  results,
  /* engineering, production, quality, maintenance, procurement, supply chain, sales, finance */
  segmentIcons: ["drafting", "flask", "scan", "wrench", "cart", "supply", "headset", "bank"],
  directoryIcons: [],
  /* Predict, Optimize, See, Read, Act, Answer */
  aiIcons: ["course", "gear", "scan", "doc", "link", "assistant"],
};
