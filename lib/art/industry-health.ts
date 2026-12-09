/*
 * The icon set shared by the extended industry pages, and the healthcare drawings for their added sections (see `extended` in lib/industry-copy.ts). No words inside
 * any SVG, and the only figure drawn is the 85% the copy states, to scale. The "ha-" and "iv-" classes in
 * industry.css replay the build-up; the markup alone is the finished picture.
 */
import { appear, box, CYAN, DEEP, delay, drawn, DUSK, HAIR, ICE, line, n, PANEL, SKY, WHITE } from "./industry-hero";

const dot = (x: number, y: number, r: number, fill: string, extra = "") => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${fill}" ${extra}/>`;
const ring = (x: number, y: number, r: number, stroke: string, width = 1.5, extra = "") => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="none" stroke="${stroke}" stroke-width="${width}" ${extra}/>`;
const flow = (d: string, stroke: string = CYAN, width = 2) => line(d, stroke, width, 'class="ha-flow ha-loop" stroke-dasharray="5 11"');
const ping = (x: number, y: number, r: number, at = 0) => ring(x, y, r, CYAN, 1.4, `class="ha-ping ha-loop" ${delay(at)}`);
const tick = (x: number, y: number, ink: string = DEEP) => line(`M${x - 4.5} ${y} l3.4 3.4 l6 -6.8`, ink, 2.2);
const person = (x: number, y: number, ink: string = ICE) => ring(x, y - 9, 7, ink, 2.2) + line(`M${x - 13} ${y + 15} c0 -18 26 -18 26 0`, ink, 2.2);
const svg = (box_: string, body: string) => `<svg viewBox="${box_}">${body}</svg>`;

/* ---------- built to reach production: one drawing per card, then the band ---------- */

/* five systems, each left where it is, joined at one point inside a privacy boundary */
function manySystems() {
  const o: string[] = [];
  const nodes: [number, number, string][] = [
    [34, 28, "M-9 -7 H9 M-9 0 H9 M-9 7 H3"],
    [34, 104, "M0 -9 a9 9 0 1 0 .1 0 M0 -4 V1 L4 3"],
    [34, 180, "M-9 -7 H9 V9 H-9Z M-9 -2 H9 M-4 -10 V-5 M4 -10 V-5"],
    [316, 58, "M-8 -9 H8 V9 H-8Z M-3 -3 H3 M0 -6 V0 M-4 4 H4"],
    [316, 148, "M-9 -4 L0 -9 L9 -4 V6 L0 11 L-9 6Z M-9 -4 L0 1 L9 -4 M0 1 V11"],
  ];
  nodes.forEach(([x, y, glyph], i) => {
    const from = x < 160 ? x + 24 : x - 24, bend = x < 160 ? 118 : 250;
    const path = `M${from} ${y} C ${bend} ${y}, ${bend} 104, ${x < 160 ? 152 : 218} 104`;
    o.push(drawn(path, SKY, 1.6, 0.2 + i * 0.14), flow(path));
    o.push(box(x - 22, y - 22, 44, 44, PANEL, `stroke="${HAIR}"`), `<g transform="translate(${x} ${y})">${line(glyph, ICE, 1.8)}</g>`);
  });
  o.push(ring(185, 104, 48, ICE, 1.4, 'stroke-dasharray="3 7" class="iv-spin ha-loop" style="transform-origin:185px 104px"'));
  o.push(ring(185, 104, 33, CYAN, 2), dot(185, 104, 25, "rgba(0,180,216,.18)"));
  o.push(line("M174 101 H196 V119 H174Z M178 101 V95 a7 7 0 0 1 14 0 V101", WHITE, 2.2), dot(185, 110, 2.6, WHITE), ping(185, 104, 33, 1.4));
  return o.join("");
}

/* every item ends in one of three named places: cleared, flagged with its reason, or with a person */
function exceptions() {
  const o: string[] = [];
  for (let i = 0; i < 4; i++) o.push(box(16 + i * 2, 62 + i * 24, 52, 14, PANEL, `stroke="${HAIR}"`), dot(28 + i * 2, 69 + i * 24, 3, DUSK));
  const ys = [38, 104, 170];
  ys.forEach((y, i) => {
    const path = `M82 104 C 140 104, 140 ${y}, 200 ${y}`;
    o.push(drawn(path, i === 0 ? CYAN : SKY, 2, 0.2 + i * 0.2), flow(path, i === 1 ? WHITE : CYAN));
    o.push(box(214, y - 25, 130, 50, PANEL, `stroke="${i === 1 ? WHITE : HAIR}"`));
  });
  o.push(ring(150, 104, 10, ICE, 2), dot(150, 104, 3.5, CYAN));
  o.push(appear(1.1, `${dot(238, 38, 12, CYAN)}${tick(238, 38)}${line("M262 38 H318", DUSK, 4)}`));
  o.push(appear(1.35, `${dot(238, 104, 12, WHITE)}${line("M238 98 v7 M238 110 v.2", DEEP, 2.8)}${line("M262 97 H326 M262 111 H304", ICE, 3.5)}`), ping(238, 104, 12, 1.6));
  o.push(appear(1.6, `${person(238, 170, WHITE)}${line("M262 170 H312", DUSK, 4)}`));
  return o.join("");
}

/* the rules shift, the model is brought back inside its band, and the work can be handed across */
function ownership() {
  const o: string[] = [`<rect x="16" y="52" width="338" height="48" rx="8" fill="${CYAN}" opacity=".13"/>`];
  o.push(line("M16 52 H354 M16 100 H354", HAIR, 1.2, 'stroke-dasharray="3 6"'));
  o.push(drawn("M16 78 C 40 66, 60 90, 86 76 S 128 70, 140 82", WHITE, 2.6, 0.1), drawn("M140 82 C 160 98, 168 128, 188 128", SKY, 2.6, 0.7), flow("M188 128 C 214 128, 214 76, 244 76 S 322 82, 354 70", CYAN, 3));
  o.push(line("M140 30 V138", ICE, 1.4, 'stroke-dasharray="3 5"'), dot(140, 82, 5.5, WHITE));
  o.push(appear(1.3, `${dot(188, 128, 13, CYAN)}${line("M182 126 a6.500 6.500 0 1 1 2 6 M182 126 l-1 -6 M182 126 l6 -1", DEEP, 2)}`), ping(188, 128, 13, 1.8));
  o.push(person(62, 176, CYAN), person(280, 176), person(316, 176));
  o.push(line("M90 178 H252", HAIR, 1.4), flow("M90 178 H252"));
  o.push(appear(1.7, `${box(152, 160, 38, 36, DEEP, `stroke="${CYAN}"`)}${line("M166 171 l-7 7 l7 7 M176 171 l7 7 l-7 7", WHITE, 2)}`));
  return o.join("");
}

const production: readonly string[] = [manySystems, exceptions, ownership].map((draw) => svg("0 0 370 208", draw()));

/* components already built, sliding into the new system: only one place is still to be made */
const band = (() => {
  const o: string[] = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
    const x = 12 + c * 50, y = 12 + r * 40, fresh = r === 2 && c === 3;
    if (fresh) o.push(box(x, y, 42, 32, "none", `stroke="${WHITE}" stroke-dasharray="4 4"`), ping(x + 21, y + 16, 8));
    else o.push(`<g class="ha-in" ${delay(0.15 + (r * 4 + c) * 0.09)}>${box(x, y, 42, 32, (r + c) % 3 === 0 ? CYAN : "rgba(170,222,239,.2)", `stroke="${HAIR}"`)}${line(`M${x + 11} ${y + 16} H${x + 31}`, (r + c) % 3 === 0 ? DEEP : ICE, 3)}</g>`);
  }
  return svg("0 0 214 136", o.join(""));
})();

/* ---------- the results band in the hero ---------- */
const results: readonly string[] = [
  /* a ring filled to 85% */
  svg("0 0 64 64", ring(32, 32, 25, "rgba(170,222,239,.2)", 8) + `<circle class="iv-ring" cx="32" cy="32" r="25" fill="none" stroke="${CYAN}" stroke-width="8" pathLength="100" stroke-dasharray="85 100" transform="rotate(-90 32 32)"/>`),
  /* every access passes the screen; one is held with its reason */
  svg("0 0 64 64", Array.from({ length: 16 }, (_, i) => {
    const x = 8 + (i % 4) * 16, y = 8 + Math.floor(i / 4) * 16;
    return i === 6 ? dot(x, y, 6, WHITE) + ping(x, y, 6) : dot(x, y, 4, CYAN, `class="ha-in" ${delay(0.2 + i * 0.05)}`);
  }).join("")),
  /* each repetition of a movement, each one scored */
  svg("0 0 64 64", drawn("M4 46 C 9 46, 9 24, 14 24 S 19 46, 24 46 S 29 24, 34 24 S 39 46, 44 46 S 49 24, 54 24 S 59 46, 62 46", SKY, 2.6, 0.2) +
    [14, 34, 54].map((x, i) => dot(x, 12, 7, CYAN, `class="ha-in" ${delay(0.7 + i * 0.25)}`) + line(`M${x - 3.2} 12 l2.4 2.4 l4.2 -4.8`, DEEP, 1.8)).join("")),
];

/* ---------- line icons, 24 x 24, in the text colour ---------- */
const icon = (d: string) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;

const PATHS = {
  pulse: "M2 12h4l2.5-6 4 13 3-9 1.5 2h5",
  shield: "M12 3l8 3v5c0 5-3.4 8.5-8 10-4.6-1.5-8-5-8-10V6z M8.5 12l2.4 2.4 4.6-4.8",
  course: "M3 20h18 M4 17c3 0 4-9 8-9s3-3 8-4 M4 17h.01 M12 8h.01 M20 4h.01",
  motion: "M13 4.5a1.8 1.8 0 1 0 .1 0 M12 8l-1 6 4 3 1 5 M11 14l-3 7 M12 9l4 3 3-1 M11.500 9L8 11l-1 3",
  code: "M6 3h9l4 4v14H6z M15 3v4h4 M10 12l-2 2.500 2 2.500 M14 12l2 2.500-2 2.500",
  supply: "M3 8l9-5 9 5v8l-9 5-9-5z M3 8l9 5 9-5 M12 13v8 M7.500 5.500l9 5",
  access: "M4 6h16v15H4z M4 10h16 M8 3v5 M16 3v5 M9 15l2.200 2.200 4-4",
  staff: "M9 11a3.500 3.500 0 1 0-.1 0 M3 20c0-7 12-7 12 0 M16 5a3 3 0 0 1 0 6 M18 14.500c2 .8 3 2.600 3 5.500",
  assistant: "M4 5h16v11H10l-5 4v-4H4z M8 9h8 M8 12.500h5",
  link: "M9 15l6-6 M10.500 6.500l2-2a4.200 4.200 0 0 1 6 6l-2 2 M13.500 17.500l-2 2a4.200 4.200 0 0 1-6-6l2-2",
  database: "M5 6c0-4 14-4 14 0s-14 4-14 0v12c0 4 14 4 14 0V6 M5 12c0 4 14 4 14 0",
  cloud: "M7 18a4.500 4.500 0 1 1 .8-8.900A5.500 5.500 0 0 1 18.500 11a3.500 3.500 0 0 1-.5 7z",
  inbox: "M4 13l2.500-8h11L20 13v6H4z M4 13h5l1 2.500h4l1-2.500h5",
  doc: "M6 3h9l4 4v14H6z M15 3v4h4 M9 12h7 M9 16h7",
  chart: "M4 20h16 M7 17v-5 M12 17V6 M17 17v-8",
  lock: "M6 11h12v10H6z M8.500 11V8a3.500 3.500 0 0 1 7 0v3 M12 15v2",
  ledger: "M4 5c3-1.500 5-1.500 8 0 3-1.500 5-1.500 8 0v14c-3-1.500-5-1.500-8 0-3-1.500-5-1.500-8 0z M12 5v14",
  bank: "M3 9l9-5 9 5z M6 11v7 M10 11v7 M14 11v7 M18 11v7 M3 20h18",
  sync: "M5 9a7.500 7.500 0 0 1 13-2l2 2 M20 4v5h-5 M19 15a7.500 7.500 0 0 1-13 2l-2-2 M4 20v-5h5",
  clock: "M12 3a9 9 0 1 0 .1 0 M12 7v5l3.500 2",
  cash: "M3 7h18v10H3z M12 9.500a2.500 2.500 0 1 0 .1 0 M6 10v4 M18 10v4",
  scan: "M4 8V4h4 M16 4h4v4 M20 16v4h-4 M8 20H4v-4 M7 12h10",
  car: "M3 16v-4l2.500-5h13L21 12v4z M3 12h18 M6 16v3 M18 16v3 M7 14h.01 M17 14h.01",
  search: "M10.500 4a6.500 6.500 0 1 0 .1 0 M15.500 15.500L21 21 M8 10.500h5",
  headset: "M4 15v-3a8 8 0 0 1 16 0v3 M4 14h3v6H4z M17 14h3v6h-3z",
  recover: "M4 12a8 8 0 1 1 3 6.200 M4 20v-5h5 M12 8v8 M14.500 9.500c-3-2-6 2 0 2.500s2 4.500-2.500 2.500",
  tag: "M3 12V4h8l10 10-8 8z M7.500 8.500h.01",
  cart: "M3 4h3l3 11h10l2-8H7 M10 20h.01 M18 20h.01",
  gear: "M12 5.500a6.500 6.500 0 1 0 .1 0 M12 9.500a2.500 2.500 0 1 0 .1 0 M12 2.500v3 M12 18.500v3 M2.500 12h3 M18.500 12h3 M5.300 5.300l2.100 2.100 M16.600 16.600l2.100 2.100 M18.700 5.300l-2.100 2.100 M7.400 16.600l-2.100 2.100",
  flask: "M9 3h6 M10 3v6L4.500 19a1.500 1.500 0 0 0 1.300 2h12.400a1.500 1.500 0 0 0 1.300-2L14 9V3 M7.500 15h9",
  wrench: "M14.700 6.300a1 1 0 0 0 0 1.400l1.600 1.600a1 1 0 0 0 1.400 0l3.770-3.770a6 6 0 0 1-7.940 7.940l-6.910 6.910a2.120 2.120 0 0 1-3-3l6.910-6.910a6 6 0 0 1 7.940-7.940z",
  drafting: "M4 20L13 4l3 1.700L7 21.700z M13.500 4.500l3 1.700 M10 14l2.500 1.400 M18 14h3 M18 18h3",
  store: "M4 10l2-6h12l2 6 M4 10h16 M5 10v10h14V10 M10 20v-6h4v6",
} as const;

export type IconName = keyof typeof PATHS;
export const iconMarkup = (name: IconName) => icon(PATHS[name]);

/** The systems diagram's four columns are the same on every industry. */
export const COLUMN_ICONS: readonly IconName[] = ["database", "link", "cloud", "inbox"];

/** What one industry draws in its added sections. Lists are in the order the copy gives them. */
export interface ExtendedArt {
  production: readonly string[];
  band: string;
  results: readonly string[];
  segmentIcons: readonly IconName[];
  /** Empty where the page has no directory. */
  directoryIcons: readonly IconName[];
  /** Predict, Optimize, See, Read, Act, Answer. */
  aiIcons: readonly IconName[];
}

export const HEALTH_ART: ExtendedArt = {
  production,
  band,
  results,
  segmentIcons: ["pulse", "shield", "course", "motion", "code", "supply", "access", "staff"],
  directoryIcons: ["pulse", "course", "shield", "link", "code", "supply", "staff", "doc", "cloud"],
  aiIcons: ["course", "chart", "motion", "doc", "link", "assistant"],
};
