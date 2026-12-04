/*
 * Drawings for the insurance page's added sections (see `extended` in lib/industry-copy.ts). No words inside any
 * SVG. The figures drawn are the ones the results band states, to scale: under 2 in 100 (one square part
 * filled, of a hundred), 96 of a ring, and a bar 60% shorter by time. The "ha-" and "iv-" classes in
 * industry.css replay the build-up.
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
/* the file a decision rests on: a tabbed folder */
const folder = (x: number, y: number) => line(`M${x - 42} ${y - 30} h28 l8 10 h48 v54 h-84Z`, CYAN, 2, `style="fill:${DEEP}"`) +
  line(`M${x - 28} ${y - 4} H${x + 26} M${x - 28} ${y + 10} H${x + 14} M${x - 28} ${y + 22} H${x + 22}`, ICE, 3);

/* policy, claims, documents, rating and contact center, new and decades old, feeding one file */
function manySystems() {
  const o: string[] = [];
  const nodes: [number, number, string][] = [
    [34, 28, "M0 -10 L9 -6 V2 C9 7 4 9 0 11 C-4 9 -9 7 -9 2 V-6Z"],
    [34, 104, "M-10 -8 H10 V8 H-10Z M-10 -2 H10 M-10 3 H10 M-6 -5 h.1"],
    [34, 180, "M-7 -10 H3 L8 -5 V10 H-7Z M-3 0 H4 M-3 5 H4"],
    [336, 58, "M-9 -9 H9 V9 H-9Z M-5 -4 H5 M-5 1 h.1 M0 1 h.1 M5 1 h.1 M-5 5 h.1 M0 5 h.1 M5 5 h.1"],
    [336, 148, "M-9 4 V0 a9 9 0 0 1 18 0 V4 M-9 2 h4 v7 h-4Z M5 2 h4 v7 h-4Z"],
  ];
  nodes.forEach(([x, y, glyph], i) => {
    const from = x < 160 ? x + 24 : x - 24, to = x < 160 ? 141 : 229;
    const path = `M${from} ${y} C ${x < 160 ? 110 : 260} ${y}, ${x < 160 ? 108 : 262} 106, ${to} 106`;
    o.push(drawn(path, SKY, 1.6, 0.2 + i * 0.14), flow(path));
    o.push(box(x - 22, y - 22, 44, 44, PANEL, `stroke="${HAIR}"`), `<g transform="translate(${x} ${y})">${line(glyph, ICE, 1.8)}</g>`);
  });
  o.push(folder(185, 104), ping(185, 106, 52, 1.4));
  return o.join("");
}

/* each file ends up cleared, flagged with its reason, or on an adjuster's desk */
function exceptions() {
  const o: string[] = [];
  for (let i = 0; i < 4; i++) o.push(line(`M${18 + i * 4} ${58 + i * 26} h16 l5 5 h25 v15 h-46Z`, DUSK, 1.8));
  [38, 104, 170].forEach((y, i) => {
    const path = `M88 104 C 142 104, 142 ${y}, 200 ${y}`;
    o.push(drawn(path, i === 0 ? CYAN : SKY, 2, 0.2 + i * 0.2), flow(path, i === 1 ? WHITE : CYAN));
    o.push(box(214, y - 25, 136, 50, PANEL, `stroke="${i === 1 ? WHITE : HAIR}"`));
  });
  o.push(appear(1.1, `${dot(238, 38, 12, CYAN)}${tick(238, 38)}${line("M262 38 H324", DUSK, 4)}`));
  o.push(appear(1.35, `${line("M231 117 V92 H250 L245 99 L250 106 H231", WHITE, 2.4)}${line("M264 97 H332 M264 111 H308", ICE, 3.5)}`), ping(238, 104, 16, 1.6));
  o.push(appear(1.6, `${person(238, 170, WHITE)}${line("M262 170 H318", DUSK, 4)}`));
  return o.join("");
}

/* a new scheme appears outside the pattern, the model learns it, and the work can be handed across */
function ownership() {
  const o: string[] = [];
  const known: [number, number][] = [[46, 62], [78, 40], [96, 82], [128, 58], [66, 100], [146, 94]];
  known.forEach(([x, y], i) => o.push(i ? line(`M${known[i - 1][0]} ${known[i - 1][1]} L${x} ${y}`, HAIR, 1.4) : "", dot(x, y, 5, DUSK)));
  o.push(ring(98, 70, 62, HAIR, 1.4, 'stroke-dasharray="3 6"'));
  const scheme: [number, number][] = [[250, 44], [296, 62], [268, 94], [322, 102]];
  o.push(appear(0.9, line("M250 44 L296 62 L268 94 L250 44 M296 62 L322 102 L268 94", WHITE, 1.8) + scheme.map(([x, y]) => dot(x, y, 6, WHITE)).join("")));
  o.push(appear(1.5, ring(285, 74, 54, CYAN, 2, 'stroke-dasharray="6 6" class="iv-spin ha-loop" style="transform-origin:285px 74px"')), drawn("M164 70 H222", CYAN, 2.4, 1.2), line("M214 63 l9 7 l-9 7", CYAN, 2.4));
  o.push(person(62, 176, CYAN), person(280, 176), person(316, 176), line("M90 178 H252", HAIR, 1.4), flow("M90 178 H252"));
  o.push(appear(1.9, `${box(152, 160, 38, 36, DEEP, `stroke="${CYAN}"`)}${line("M166 171 l-7 7 l7 7 M176 171 l7 7 l-7 7", WHITE, 2)}`));
  return o.join("");
}

/* three parts already running slot into one file; the fourth is the one still to make */
const band = (() => {
  const o: string[] = [line("M22 24 h60 l12 14 h98 v86 h-170Z", HAIR, 2)];
  [0, 1, 2].forEach((i) => o.push(appear(0.25 + i * 0.3, `${box(34, 46 + i * 25, 146, 19, CYAN)}${line(`M46 ${55.5 + i * 25} H${112 + i * 14}`, DEEP, 3)}`)));
  o.push(box(98, 4, 82, 19, "none", `stroke="${WHITE}" stroke-dasharray="4 4"`), ping(139, 13, 8));
  return svg("0 0 214 136", o.join(""));
})();

const results: readonly string[] = [
  /* a hundred claims; less than two of them go to a person */
  svg("0 0 64 64", Array.from({ length: 100 }, (_, i) =>
    `<rect x="${(i % 10) * 6.4}" y="${n(Math.floor(i / 10) * 6.4)}" width="4.6" height="4.6" rx="1" fill="rgba(170,222,239,.3)"/>`).join("") +
    `<rect x="57.6" y="57.6" width="4.6" height="4.6" rx="1" fill="${WHITE}"/><rect x="51.2" y="57.6" width="3.4" height="4.6" rx="1" fill="${WHITE}"/>` + ping(57, 60, 7)),
  /* a ring filled to 96% */
  svg("0 0 64 64", ring(32, 32, 25, "rgba(170,222,239,.2)", 8) + `<circle class="iv-ring" cx="32" cy="32" r="25" fill="none" stroke="${CYAN}" stroke-width="8" pathLength="100" stroke-dasharray="96 100" transform="rotate(-90 32 32)"/>`),
  /* the time before, and 40% of it now */
  svg("0 0 64 64", line("M2 62 H62", ICE, 1.5) +
    `<rect class="ha-grow" x="9" y="4" width="18" height="56" rx="3" fill="${DUSK}"/><rect class="ha-grow" style="animation-delay:.35s" x="37" y="37.6" width="18" height="22.4" rx="3" fill="${CYAN}"/>`),
];

export const INSURANCE_ART: ExtendedArt = {
  production: [manySystems, exceptions, ownership].map((draw) => svg("0 0 370 208", draw())),
  band,
  results,
  segmentIcons: ["shield", "doc", "scan", "search", "headset", "staff", "recover", "bank"],
  directoryIcons: ["shield", "pulse", "chart", "car", "search", "headset", "doc", "ledger", "cloud"],
  aiIcons: ["course", "chart", "scan", "doc", "link", "assistant"],
};
