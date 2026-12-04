/*
 * Drawings for the finance page's added sections (see `extended` in lib/industry-copy.ts). No words inside any
 * SVG. The figures drawn are the ones the results band states, to scale: 99 of 100, three hours of a
 * twelve-hour dial. The "ha-" and "iv-" classes in industry.css replay the build-up.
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
/* an open ledger: two columns of entries either side of the spine */
const ledger = (x: number, y: number) => box(x - 40, y - 32, 80, 64, DEEP, `stroke="${CYAN}"`) + line(`M${x} ${y - 32} V${y + 32}`, CYAN, 1.5) +
  [-14, 0, 14].map((d) => line(`M${x - 30} ${y + d} H${x - 10} M${x + 10} ${y + d} H${x + 30}`, ICE, 3)).join("");

/* old and new sources, each left where it is, feeding one ledger */
function manySystems() {
  const o: string[] = [];
  const nodes: [number, number, string][] = [
    [34, 28, "M-9 -9 H9 V9 H-9Z M-9 -3 H9 M-9 3 H9"],
    [34, 104, "M-10 -4 L0 -10 L10 -4Z M-7 -1 V7 M0 -1 V7 M7 -1 V7 M-10 9 H10"],
    [34, 180, "M-10 -7 H10 V7 H-10Z M-10 -7 L0 2 L10 -7"],
    [336, 58, "M-9 8 L-3 0 L2 4 L9 -8 M-9 -9 V9 H10"],
    [336, 148, "M-9 -9 H9 V9 H-9Z M-9 -2 H9 M-9 4 H9 M-2 -9 V9"],
  ];
  nodes.forEach(([x, y, glyph], i) => {
    const from = x < 160 ? x + 24 : x - 24, to = x < 160 ? 145 : 225;
    const path = `M${from} ${y} C ${x < 160 ? 112 : 258} ${y}, ${x < 160 ? 108 : 262} 104, ${to} 104`;
    o.push(drawn(path, SKY, 1.6, 0.2 + i * 0.14), flow(path));
    o.push(box(x - 22, y - 22, 44, 44, PANEL, `stroke="${HAIR}"`), `<g transform="translate(${x} ${y})">${line(glyph, ICE, 1.8)}</g>`);
  });
  o.push(ledger(185, 104), ping(185, 104, 46, 1.4));
  return o.join("");
}

/* matched, waiting, or with a person and the reason; the gate before posting stays shut until someone opens it */
function exceptions() {
  const o: string[] = [];
  for (let i = 0; i < 3; i++) o.push(box(14 + i * 6, 70 + i * 18, 46, 40, DEEP, `stroke="${HAIR}"`));
  o.push(line("M36 118 H62 M36 128 H54", DUSK, 3));
  [38, 104, 170].forEach((y, i) => {
    const path = `M78 104 C 126 104, 126 ${y}, 178 ${y}`;
    o.push(drawn(path, i === 0 ? CYAN : SKY, 2, 0.2 + i * 0.2), flow(path, i === 2 ? WHITE : CYAN));
    o.push(box(190, y - 25, 112, 50, PANEL, `stroke="${i === 2 ? WHITE : HAIR}"`));
  });
  o.push(appear(1.1, `${dot(213, 38, 12, CYAN)}${tick(213, 38)}${line("M236 32 H284 M236 44 H284", DUSK, 4)}`));
  o.push(appear(1.35, `${ring(213, 104, 11, ICE, 2)}${line("M213 98 V104 L218 108", ICE, 2)}${line("M236 104 H272", DUSK, 4)}`));
  o.push(appear(1.6, `${person(213, 170, WHITE)}${line("M238 163 H288 M238 177 H268", ICE, 3.5)}`), ping(213, 168, 20, 1.8));
  o.push(line("M302 38 H334 V80", CYAN, 2), flow("M302 38 H334 V80"), box(316, 84, 36, 40, DEEP, `stroke="${WHITE}"`), person(334, 106, WHITE));
  return o.join("");
}

/* documents change shape from month to month; the fields are still found; the work can be handed across */
function ownership() {
  const o: string[] = [];
  [0, 1, 2, 3].forEach((i) => {
    const x = 20 + i * 90, w = [60, 52, 66, 56][i], h = [86, 100, 76, 92][i], y = 20 + [8, 0, 14, 4][i];
    o.push(box(x, y, w, h, PANEL, `stroke="${HAIR}"`), line(`M${x + 10} ${y + 14 + i * 5} H${x + w - 12}`, DUSK, 3), line(`M${x + 10} ${y + h - 14} H${x + 30}`, DUSK, 3));
    const fy = y + [40, 58, 30, 48][i];
    o.push(appear(0.4 + i * 0.3, `<rect x="${x + 7}" y="${fy - 9}" width="${w - 14}" height="18" rx="5" fill="rgba(0,180,216,.2)" stroke="${CYAN}" stroke-width="1.5"/>${line(`M${x + 14} ${fy} H${x + w - 16}`, WHITE, 3)}`));
  });
  o.push(line("M16 134 H354", HAIR, 1.2, 'stroke-dasharray="3 6"'));
  o.push(person(62, 176, CYAN), person(280, 176), person(316, 176), line("M90 178 H252", HAIR, 1.4), flow("M90 178 H252"));
  o.push(appear(1.7, `${box(152, 160, 38, 36, DEEP, `stroke="${CYAN}"`)}${line("M166 171 l-7 7 l7 7 M176 171 l7 7 l-7 7", WHITE, 2)}`));
  return o.join("");
}

/* stages already running, dropping into a new line of work: one is left to build */
const band = (() => {
  const o: string[] = [line("M8 96 H206", HAIR, 2), flow("M8 96 H206")];
  [0, 1, 2, 3].forEach((i) => {
    const x = 10 + i * 52, fresh = i === 3;
    if (fresh) o.push(box(x, 74, 40, 44, "none", `stroke="${WHITE}" stroke-dasharray="4 4"`), ping(x + 20, 96, 10));
    else o.push(appear(0.2 + i * 0.25, `${box(x, 74, 40, 44, CYAN)}${line(`M${x + 10} 88 H${x + 30} M${x + 10} 98 H${x + 24} M${x + 10} 108 H${x + 28}`, DEEP, 3)}${line(`M${x + 20} 26 V62 M${x + 14} 55 l6 7 l6 -7`, ICE, 2)}${box(x + 8, 8, 24, 18, PANEL, `stroke="${HAIR}"`)}`));
  });
  return svg("0 0 214 136", o.join(""));
})();

const results: readonly string[] = [
  /* ninety-nine of a hundred squares */
  svg("0 0 64 64", Array.from({ length: 100 }, (_, i) =>
    `<rect x="${(i % 10) * 6.4}" y="${n(Math.floor(i / 10) * 6.4)}" width="4.6" height="4.6" rx="1" fill="${i === 99 ? "rgba(170,222,239,.25)" : CYAN}"/>`).join("")),
  /* three hours on a twelve-hour dial */
  svg("0 0 64 64", ring(32, 32, 28, "rgba(170,222,239,.25)", 3) +
    `<path class="ha-in" d="M32 32 V8 A24 24 0 0 1 56 32Z" fill="${CYAN}"/>` +
    Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return line(`M${n(32 + 22 * Math.cos(a))} ${n(32 + 22 * Math.sin(a))} L${n(32 + 25 * Math.cos(a))} ${n(32 + 25 * Math.sin(a))}`, ICE, 1.6); }).join("") + dot(32, 32, 3, WHITE)),
  /* a forecast that stays inside its band */
  svg("0 0 64 64", `<path d="M3 42 L19 32 L33 35 L48 20 L61 13 V31 L48 38 L33 53 L19 50 L3 60Z" fill="${CYAN}" opacity=".25"/>` +
    drawn("M3 51 L19 41 L33 44 L48 29 L61 22", CYAN, 2.4, 0.2) + [[3, 53], [19, 39], [33, 47], [48, 27], [61, 24]].map(([x, y], i) => dot(x, y, 3, WHITE, `class="ha-in" ${delay(0.6 + i * 0.14)}`)).join("")),
];

export const FINANCE_ART: ExtendedArt = {
  production: [manySystems, exceptions, ownership].map((draw) => svg("0 0 370 208", draw())),
  band,
  results,
  segmentIcons: ["course", "doc", "sync", "clock", "chart", "bank", "shield", "supply"],
  directoryIcons: ["ledger", "supply", "inbox", "chart", "bank", "shield", "cash", "doc", "cloud"],
  aiIcons: ["course", "chart", "scan", "doc", "link", "assistant"],
};
