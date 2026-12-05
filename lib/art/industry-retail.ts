/*
 * Drawings for the retail page's added sections (see `extended` in lib/industry-copy.ts). No words inside any
 * SVG. The figures drawn are the ones the results band states, to scale: 100 against 140, a thousand dots for
 * a thousand stores, one against two. The "ha-" and "iv-" classes in industry.css replay the build-up.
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
/* a carton seen from the front */
const carton = (x: number, y: number) => box(x - 30, y - 22, 60, 46, DEEP, `stroke="${CYAN}"`) + line(`M${x - 30} ${y - 8} H${x + 30} M${x - 8} ${y - 22} V${y - 8} M${x + 8} ${y - 22} V${y - 8}`, ICE, 2);

/* point of sale, online shop, merchandising, loyalty and warehouse, each left where it is, joined into one picture */
function manySystems() {
  const o: string[] = [];
  const nodes: [number, number, string][] = [
    [34, 28, "M-9 -9 H9 V3 H-9Z M-5 3 V9 M5 3 V9 M-9 9 H9"],
    [34, 104, "M-10 -8 h4 l3 11 h10 l3 -8 H-4 M-1 8 h.1 M6 8 h.1"],
    [34, 180, "M-9 0 V-9 H0 L9 0 L0 9Z M-4 -4 h.1"],
    [336, 58, "M0 7 C-14 -2 -7 -13 0 -5 C7 -13 14 -2 0 7Z"],
    [336, 148, "M-10 8 V-3 L0 -9 L10 -3 V8 M-4 8 V1 H4 V8"],
  ];
  nodes.forEach(([x, y, glyph], i) => {
    const from = x < 160 ? x + 24 : x - 24, to = x < 160 ? 155 : 215;
    const path = `M${from} ${y} C ${x < 160 ? 112 : 258} ${y}, ${x < 160 ? 108 : 262} 104, ${to} 104`;
    o.push(drawn(path, SKY, 1.6, 0.2 + i * 0.14), flow(path));
    o.push(box(x - 22, y - 22, 44, 44, PANEL, `stroke="${HAIR}"`), `<g transform="translate(${x} ${y})">${line(glyph, ICE, 1.8)}</g>`);
  });
  o.push(carton(185, 104), ping(185, 104, 46, 1.4));
  return o.join("");
}

/* every forecast ends accepted, adjusted with its reason, or with a planner */
function exceptions() {
  const o: string[] = [];
  for (let i = 0; i < 4; i++) o.push(box(16 + i * 3, 60 + i * 24, 52, 16, PANEL, `stroke="${HAIR}"`), line(`M${24 + i * 3} ${68 + i * 24} h${[30, 22, 36, 26][i]}`, DUSK, 3));
  [38, 104, 170].forEach((y, i) => {
    const path = `M82 104 C 140 104, 140 ${y}, 200 ${y}`;
    o.push(drawn(path, i === 0 ? CYAN : SKY, 2, 0.2 + i * 0.2), flow(path, i === 1 ? WHITE : CYAN));
    o.push(box(214, y - 25, 136, 50, PANEL, `stroke="${i === 1 ? WHITE : HAIR}"`));
  });
  o.push(appear(1.1, `${dot(238, 38, 12, CYAN)}${tick(238, 38)}${line("M262 38 H324", DUSK, 4)}`));
  o.push(appear(1.35, `${line("M229 112 H247 M233 112 V100 M243 112 V94 M229 98 l4 -4 l4 4", WHITE, 2.4)}${line("M262 97 H332 M262 111 H308", ICE, 3.5)}`), ping(238, 104, 16, 1.6));
  o.push(appear(1.6, `${person(238, 170, WHITE)}${line("M262 170 H318", DUSK, 4)}`));
  return o.join("");
}

/* season after season the shape of demand changes, the model follows it, and the work can be handed across */
function ownership() {
  const o: string[] = [];
  [0, 1, 2, 3].forEach((season) => {
    const x = 18 + season * 86, heights = [[30, 46, 62, 40], [58, 40, 28, 36], [24, 34, 50, 76], [52, 70, 46, 30]][season];
    o.push(box(x, 18, 76, 100, PANEL, `stroke="${season === 3 ? CYAN : HAIR}"`));
    heights.forEach((h, i) => o.push(`<rect class="ha-grow" ${delay(0.2 + season * 0.25 + i * 0.05)} x="${x + 9 + i * 16}" y="${106 - h}" width="10" height="${h}" rx="3" fill="${DUSK}"/>`));
    o.push(drawn(`M${heights.map((h, i) => `${x + 14 + i * 16} ${100 - h}`).join(" L")}`, season === 3 ? WHITE : CYAN, 2.2, 0.5 + season * 0.35));
  });
  o.push(ping(318, 68, 40, 1.9));
  o.push(person(62, 176, CYAN), person(280, 176), person(316, 176), line("M90 178 H252", HAIR, 1.4), flow("M90 178 H252"));
  o.push(appear(1.8, `${box(152, 160, 38, 36, DEEP, `stroke="${CYAN}"`)}${line("M166 171 l-7 7 l7 7 M176 171 l7 7 l-7 7", WHITE, 2)}`));
  return o.join("");
}

/* cartons already packed go onto the pallet; one space is still to be filled */
const band = (() => {
  const o: string[] = [line("M8 124 H206 M20 124 v8 M107 124 v8 M194 124 v8", ICE, 2)];
  for (let row = 0; row < 3; row++) for (let c = 0; c < 4; c++) {
    const x = 14 + c * 48, y = 86 - row * 38, fresh = row === 2 && c === 3;
    if (fresh) o.push(box(x, y, 42, 32, "none", `stroke="${WHITE}" stroke-dasharray="4 4"`), ping(x + 21, y + 16, 8));
    else o.push(`<g class="ha-in" ${delay(0.15 + (row * 4 + c) * 0.09)}>${box(x, y, 42, 32, (row + c) % 3 === 0 ? CYAN : "rgba(170,222,239,.2)", `stroke="${HAIR}"`)}${line(`M${x + 16} ${y} v10 h10 v-10`, (row + c) % 3 === 0 ? DEEP : ICE, 2)}</g>`);
  }
  return svg("0 0 214 136", o.join(""));
})();

const bar = (x: number, h: number, fill: string, at: number) => `<rect class="ha-grow" ${delay(at)} x="${x}" y="${58 - h}" width="18" height="${h}" rx="3" fill="${fill}"/>`;
const results: readonly string[] = [
  /* accuracy before and after: 100 against 140 */
  svg("0 0 64 64", line("M4 59 H60", HAIR, 1.4) + bar(10, 36, DUSK, 0.2) + bar(36, 50.4, CYAN, 0.5)),
  /* a thousand stores, one dot each: forty across, twenty-five down */
  svg("0 0 64 64", Array.from({ length: 1000 }, (_, i) => dot(1.4 + (i % 40) * 1.57, 12.9 + Math.floor(i / 40) * 1.57, 0.55, CYAN)).join("")),
  /* twice as accurate: one against two */
  svg("0 0 64 64", line("M4 59 H60", HAIR, 1.4) + bar(10, 26, DUSK, 0.2) + bar(36, 52, CYAN, 0.5)),
];

export const RETAIL_ART: ExtendedArt = {
  production: [manySystems, exceptions, ownership].map((draw) => svg("0 0 370 208", draw())),
  band,
  results,
  segmentIcons: ["tag", "supply", "cash", "store", "cart", "sync", "headset", "bank"],
  directoryIcons: ["cart", "tag", "course", "supply", "headset", "staff", "scan", "doc", "cloud"],
  aiIcons: ["course", "chart", "scan", "doc", "link", "assistant"],
};
