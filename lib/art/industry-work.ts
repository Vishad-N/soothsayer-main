/*
 * A diagram for each area under "What we work on", drawing the mechanism its paragraph describes.
 * Boxes are 420 x 320 on a dark panel. No words and no figures, so nothing here can be read as client data.
 */
import { generator } from "../random";
import { appear, box, CYAN, DEEP, delay, drawn, DUSK, HAIR, ICE, line, n, PANEL, SKY, WHITE } from "./industry-hero";

const dot = (x: number, y: number, r: number, fill: string, extra = "") => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${fill}" ${extra}/>`;
const ring = (x: number, y: number, r: number, stroke: string, width = 1.5, extra = "") => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="none" stroke="${stroke}" stroke-width="${width}" ${extra}/>`;
const ping = (x: number, y: number, r: number, stroke: string = CYAN, at = 0) => ring(x, y, r, stroke, 1.4, `class="ha-ping ha-loop" ${delay(at)}`);
const flow = (d: string, stroke: string = CYAN, width = 2.2) => line(d, stroke, width, 'class="ha-flow ha-loop" stroke-dasharray="5 11"');
const tick = (x: number, y: number, ink: string = DEEP) => line(`M${x - 4.5} ${y} l3.4 3.4 l6 -6.8`, ink, 2.2);
const flag = (x: number, y: number, r = 11) => `${dot(x, y, r, WHITE)}${line(`M${x} ${y - 5} v5.5 M${x} ${y + 5} v.2`, DEEP, 2.6)}${ping(x, y, r, WHITE, 0.5)}`;
const page = (x: number, y: number, w: number, h: number, rows: number, stroke: string = HAIR) =>
  box(x, y, w, h, PANEL, `stroke="${stroke}"`) + line(Array.from({ length: rows }, (_, i) => `M${x + 10} ${y + 14 + i * 12} H${x + w - 10 - ((i * 17) % 28)}`).join(" "), DUSK, 3);

export type Motif =
  | "limit" | "converge" | "inspect" | "asset" | "simulate" | "answer" | "grid" | "structure" | "market" | "multiples"
  | "rebalance" | "cluster" | "fulfil" | "drivers" | "match" | "due" | "cycle" | "score" | "dedupe" | "split" | "gauge"
  | "extract" | "collusion" | "assistant" | "log" | "trajectory" | "queue" | "condition" | "capture" | "commit";

const ART: Record<Motif, () => string> = {
  /* a reading forecast to cross its limit, with the warning ahead of it */
  limit() {
    const r = generator("w-limit"), o: string[] = [`<rect x="24" y="40" width="372" height="62" rx="8" fill="${WHITE}" opacity=".05"/>`, line("M24 102 H396", ICE, 1.6, 'stroke-dasharray="3 7"')];
    for (let i = 1; i < 5; i++) o.push(line(`M24 ${60 + i * 52} H396`, HAIR, 1));
    const past = Array.from({ length: 22 }, (_, i) => `${24 + i * 9} ${n(244 - i * 4 + Math.sin(i / 1.7) * 12 + r.uniform(-4, 4))}`);
    const [x, y] = past[past.length - 1].split(" ").map(Number);
    o.push(drawn(`M${past.join(" L")}`, WHITE, 2.6, 0.1), appear(1.2, `<path d="M${x} ${y} C 260 ${y - 30}, 320 90, 396 54 L396 130 C 320 150, 262 ${y}, ${x} ${y}Z" fill="${CYAN}" opacity=".16"/>`));
    o.push(flow(`M${x} ${y} C 262 ${y - 22}, 296 124, 330 102 S 380 74, 396 68`, CYAN, 3), line(`M${x} 40 V280`, CYAN, 1.4), dot(x, y, 6.5, CYAN), appear(1.8, flag(330, 102)));
    o.push(line(`M${x + 8} 266 H322 M${x + 8} 258 v16 M322 258 v16`, ICE, 1.6));
    return o.join("");
  },
  /* the same part under several codes, folded into one recommendation */
  converge() {
    const o: string[] = [];
    for (let i = 0; i < 5; i++) {
      const y = 32 + i * 56, same = i === 1 || i === 3;
      o.push(box(26, y, 92, 38, PANEL, `stroke="${same ? CYAN : HAIR}"`), ring(46, y + 19, 8, same ? CYAN : DUSK, 2.4), line(`M62 ${y + 14} H104 M62 ${y + 25} H90`, same ? ICE : DUSK, 3));
      o.push(drawn(`M118 ${y + 19} C 168 ${y + 19}, 162 160, 204 160`, same ? CYAN : SKY, same ? 2.4 : 1.4, 0.2 + i * 0.14), flow(`M118 ${y + 19} C 168 ${y + 19}, 162 160, 204 160`));
    }
    o.push(ring(228, 160, 25, ICE, 1.6, 'stroke-dasharray="4 5" class="iv-spin ha-loop" style="transform-origin:228px 160px"'), dot(228, 160, 9, CYAN), flow("M254 160 H282"));
    o.push(box(282, 92, 114, 136, "rgba(0,180,216,.15)", `stroke="${CYAN}"`));
    [0, 1, 2, 3].forEach((i) => o.push(appear(1.2 + i * 0.25, `${dot(304, 118 + i * 28, 8, CYAN)}${tick(304, 118 + i * 28)}${line(`M320 ${118 + i * 28} H${356 + ((i * 23) % 28)}`, ICE, 4)}`)));
    return o.join("");
  },
  /* parts passing a camera: one fails, and the cause is traced upstream */
  inspect() {
    const o: string[] = [line("M20 216 H400", ICE, 2.4), flow("M20 232 H400", DUSK, 4)];
    [42, 124, 288, 358].forEach((x) => o.push(box(x - 24, 168, 48, 48, PANEL, `stroke="${ICE}" stroke-opacity=".6"`), ring(x, 192, 11, SKY, 2), appear(0.8, `${dot(x + 24, 168, 9, CYAN)}${tick(x + 24, 168)}`)));
    o.push(box(182, 168, 48, 48, "rgba(255,255,255,.1)", `stroke="${WHITE}"`), line("M192 180 l13 12 l-8 8 l17 9", WHITE, 2.4));
    o.push(box(178, 44, 56, 32, PANEL, `stroke="${ICE}"`), ring(206, 60, 9, WHITE, 2), `<path class="iv-flicker ha-loop" d="M206 76 L172 164 H240Z" fill="${CYAN}" opacity=".22"/>`);
    o.push(appear(1.5, `${line("M206 220 C 206 292, 80 292, 80 252", WHITE, 1.8, 'stroke-dasharray="4 6"')}${line("M72 264 L80 250 L88 264", WHITE, 2)}${box(48, 112, 64, 34, "rgba(0,180,216,.18)", `stroke="${CYAN}"`)}${line("M60 129 H100", CYAN, 4)}`), ping(206, 192, 30, WHITE, 1.8));
    return o.join("");
  },
  /* a machine watched, its condition drifting, and the spare ready for it */
  asset() {
    const o: string[] = [];
    o.push(ring(112, 130, 66, ICE, 2), ring(112, 130, 48, HAIR, 1.2), `<g class="iv-spin ha-loop" style="transform-origin:112px 130px">${Array.from({ length: 6 }, (_, i) => { const a = (i * Math.PI) / 3; return line(`M112 130 Q ${n(112 + 30 * Math.cos(a + 0.5))} ${n(130 + 30 * Math.sin(a + 0.5))} ${n(112 + 48 * Math.cos(a))} ${n(130 + 48 * Math.sin(a))}`, CYAN, 4); }).join("")}</g>`, dot(112, 130, 10, WHITE));
    for (const [x, y] of [[112, 64], [178, 130], [66, 177]] as const) o.push(dot(x, y, 6, CYAN), ping(x, y, 6, CYAN, x / 100));
    o.push(box(216, 44, 182, 128, PANEL, `stroke="${HAIR}"`), line("M228 92 H386", ICE, 1.4, 'stroke-dasharray="3 6"'), drawn("M228 146 L246 142 L262 148 L278 136 L292 140 L308 124", WHITE, 2.4, 0.3), flow("M308 124 C 330 108, 350 88, 384 70", CYAN, 3), appear(1.4, flag(346, 92, 9)));
    o.push(flow("M346 172 V212", SKY), box(298, 212, 96, 62, "rgba(0,180,216,.16)", `stroke="${CYAN}"`), line("M316 240 l14 -12 h26 l14 12 l-14 14 h-26Z", WHITE, 2), appear(1.8, `${dot(394, 212, 10, CYAN)}${tick(394, 212)}`));
    o.push(line("M26 252 H258", HAIR, 1), flow("M26 252 H258", DUSK, 3));
    return o.join("");
  },
  /* many designs predicted, and only a few sent on to a full simulation */
  simulate() {
    const o: string[] = [], run = new Set([9, 23, 38]);
    for (let i = 0; i < 48; i++) {
      const x = 28 + (i % 6) * 34, y = 32 + Math.floor(i / 6) * 34;
      o.push(box(x, y, 24, 24, run.has(i) ? CYAN : PANEL, `stroke="${run.has(i) ? WHITE : HAIR}" class="ha-in" ${delay(0.1 + (i % 6) * 0.08 + Math.floor(i / 6) * 0.05)}`));
    }
    o.push(`<rect class="iv-sweep ha-loop" x="24" y="26" width="3" height="276" rx="1.5" fill="${ICE}"/>`, flow("M236 160 H270"));
    [["#fff", 96], [CYAN, 70], [CYAN, 112], [SKY, 44], [SKY, 58]].forEach(([c, w], i) => o.push(line(`M276 ${92 + i * 34} H396`, HAIR, 12), `<rect class="ha-widen" ${delay(1.2 + i * 0.16)} x="276" y="${86 + i * 34}" width="${w}" height="12" rx="6" fill="${c}"/>`));
    o.push(appear(2.1, `${line("M276 66 H396", ICE, 1.4, 'stroke-dasharray="3 5"')}${dot(396, 66, 5, WHITE)}`));
    return o.join("");
  },
  /* a question answered from the documents, with the passage it came from */
  answer() {
    const o: string[] = [];
    [[24, 46], [42, 92], [60, 138]].forEach(([x, y], i) => o.push(appear(0.2 + i * 0.2, box(x, y, 118, 138, "#0A2A40", `stroke="${ICE}" stroke-opacity=".5"`) + line(Array.from({ length: 8 }, (_, k) => `M${x + 14} ${y + 20 + k * 14} H${x + 102 - ((k * 19) % 34)}`).join(" "), DUSK, 3))));
    o.push(`<rect class="iv-flicker ha-loop" x="72" y="194" width="94" height="30" rx="5" fill="${CYAN}" opacity=".32"/>`);
    o.push(box(226, 36, 170, 46, "rgba(74,165,204,.2)", `stroke="${SKY}"`), line("M244 54 H368 M244 66 H330", ICE, 3.5));
    o.push(box(226, 112, 170, 150, "rgba(0,180,216,.14)", `stroke="${CYAN}"`));
    [136, 154, 172, 190].forEach((y, i) => o.push(`<rect class="ha-widen" ${delay(1 + i * 0.22)} x="244" y="${y}" width="${[134, 118, 130, 84][i]}" height="6" rx="3" fill="${WHITE}" opacity=".85"/>`));
    o.push(appear(2, box(244, 216, 70, 26, CYAN) + line("M256 229 H300", DEEP, 4)), drawn("M244 229 C 214 229, 206 209, 168 209", WHITE, 1.8, 2.2), ping(168, 209, 7, WHITE, 2.4));
    return o.join("");
  },
  /* a network carrying more than before, screened for the few points to look at */
  grid() {
    const o: string[] = [], r = generator("w-grid");
    const pts = Array.from({ length: 20 }, (_, i) => [46 + (i % 5) * 82 + r.uniform(-18, 18), 46 + Math.floor(i / 5) * 76 + r.uniform(-18, 18)]);
    const links: [number, number][] = [];
    pts.forEach((_, i) => { if (i % 5 < 4) links.push([i, i + 1]); if (i < 15) links.push([i, i + 5]); if (i % 5 < 4 && i < 15 && i % 3 === 0) links.push([i, i + 6]); });
    links.forEach(([a, b], i) => {
      const d = `M${n(pts[a][0])} ${n(pts[a][1])} L${n(pts[b][0])} ${n(pts[b][1])}`;
      o.push(line(d, SKY, 1.3, 'opacity=".55"'));
      if (i % 4 === 0) o.push(flow(d, CYAN, 2.4));
    });
    pts.forEach(([x, y], i) => o.push(dot(x, y, i % 6 === 0 ? 7 : 4.5, i % 6 === 0 ? ICE : DUSK, `stroke="${DEEP}" stroke-width="2"`)));
    for (const [i, at] of [[7, 1.2], [18, 1.6]] as const) o.push(appear(at, flag(pts[i][0], pts[i][1], 10)));
    return o.join("");
  },
  /* free-text notes turned into structured records */
  structure() {
    const r = generator("w-struct"), o: string[] = [];
    for (let i = 0; i < 4; i++) {
      const x = 22 + (i % 2) * 16, y = 26 + i * 70;
      o.push(box(x, y, 132, 56, PANEL, `stroke="${HAIR}"`));
      for (let k = 0; k < 3; k++) o.push(line(`M${x + 12} ${y + 15 + k * 13} H${x + 50 + r.int(0, 66)}`, k === i % 3 ? CYAN : DUSK, 3));
      o.push(flow(`M${x + 132} ${y + 28} C 200 ${y + 28}, 190 160, 222 160`, SKY, 1.6));
    }
    o.push(dot(222, 160, 8, CYAN), ping(222, 160, 12, CYAN, 0.4), box(244, 52, 156, 216, PANEL, `stroke="${ICE}" stroke-opacity=".55"`), `<rect x="256" y="66" width="132" height="14" rx="4" fill="${ICE}" opacity=".5"/>`);
    for (let row = 0; row < 7; row++) for (let c = 0; c < 3; c++) o.push(`<rect class="ha-in" ${delay(0.7 + row * 0.18 + c * 0.06)} x="${256 + c * 46}" y="${94 + row * 24}" width="40" height="13" rx="4" fill="${c === 0 ? CYAN : c === 1 ? SKY : DUSK}"/>`);
    return o.join("");
  },
  /* prices moving, with the range a buyer can plan against */
  market() {
    const r = generator("w-market"), o: string[] = [];
    for (let i = 0; i < 5; i++) o.push(line(`M24 ${56 + i * 54} H396`, HAIR, 1));
    let v = 196;
    for (let i = 0; i < 17; i++) {
      const open = v; v = Math.max(120, Math.min(236, v + r.uniform(-30, 22)));
      const x = 32 + i * 13, c = v < open ? CYAN : DUSK;
      o.push(line(`M${x} ${n(Math.min(open, v) - r.uniform(6, 16))} V${n(Math.max(open, v) + r.uniform(6, 16))}`, c, 1.4), `<rect class="ha-in" ${delay(i * 0.05)} x="${x - 4}" y="${n(Math.min(open, v))}" width="8" height="${n(Math.max(5, Math.abs(open - v)))}" rx="2" fill="${c}"/>`);
    }
    o.push(line("M256 36 V280", ICE, 1.4, 'stroke-dasharray="3 5"'), appear(1.1, `<path d="M256 ${n(v)} C 300 ${n(v - 40)}, 350 66, 396 54 L396 216 C 350 196, 300 ${n(v + 14)}, 256 ${n(v)}Z" fill="${CYAN}" opacity=".15"/>`), flow(`M256 ${n(v)} C 300 ${n(v - 20)}, 346 130, 396 124`, CYAN, 3.2));
    o.push(appear(1.8, `${dot(318, 150, 8, WHITE)}${ping(318, 150, 8, WHITE, 0.4)}`));
    return o.join("");
  },
  /* a forecast for every item at every location, not one for the total */
  multiples() {
    const r = generator("w-multiples"), o: string[] = [];
    for (let row = 0; row < 3; row++) for (let c = 0; c < 4; c++) {
      const x = 22 + c * 96, y = 28 + row * 92, k = row * 4 + c;
      o.push(box(x, y, 86, 78, PANEL, `stroke="${HAIR}"`));
      const trend = r.uniform(-1.6, 2.2), wavy = r.uniform(5, 13), turn = r.uniform(0, 6);
      const at = (i: number) => `${x + 8 + i * 7} ${n(y + 42 - trend * (i - 5) * 2 + Math.sin(i / 1.4 + turn) * wavy)}`;
      o.push(drawn(`M${[0, 1, 2, 3, 4, 5, 6].map(at).join(" L")}`, WHITE, 1.8, 0.1 + k * 0.07), drawn(`M${[6, 7, 8, 9, 10].map(at).join(" L")}`, CYAN, 2.4, 0.9 + k * 0.07), line(`M${x + 50} ${y + 10} V${y + 68}`, HAIR, 1, 'stroke-dasharray="2 4"'));
    }
    o.push(box(114, 120, 86, 78, "none", `stroke="${CYAN}" class="iv-hop ha-loop"`));
    return o.join("");
  },
  /* stock moved from where it sits to where it will sell */
  rebalance() {
    const o: string[] = [];
    const now = [150, 48, 124, 36, 96], need = [86, 104, 88, 96, 80];
    now.forEach((h, i) => {
      const x = 38 + i * 74, over = h > need[i];
      o.push(box(x, 76, 48, 168, PANEL, `stroke="${HAIR}"`), `<rect class="ha-grow" ${delay(0.2 + i * 0.1)} x="${x + 8}" y="${236 - h}" width="32" height="${h}" rx="5" fill="${over ? SKY : DUSK}"/>`);
      o.push(line(`M${x - 4} ${236 - need[i]} H${x + 52}`, WHITE, 2.2, 'stroke-dasharray="5 4"'), line(`M${x + 6} 272 H${x + 42} M${x + 10} 272 v-12 l14 -9 l14 9 v12`, ICE, 1.8));
    });
    for (const [a, b, top, at] of [[0, 1, 34, 0.9], [2, 3, 34, 1.3], [0, 3, 14, 1.7]] as const) {
      const d = `M${62 + a * 74} 72 C ${62 + a * 74} ${top - 8}, ${62 + b * 74} ${top - 8}, ${62 + b * 74} 72`;
      o.push(drawn(d, CYAN, 2, at), flow(d, WHITE, 2), appear(at + 0.6, line(`M${55 + b * 74} 62 L${62 + b * 74} 73 L${69 + b * 74} 62`, CYAN, 2.2)));
    }
    return o.join("");
  },
  /* customers scored on what they do now, falling into groups */
  cluster() {
    const r = generator("w-cluster"), o: string[] = [];
    for (let i = 0; i < 4; i++) o.push(line(`M24 ${66 + i * 62} H396`, HAIR, 1), line(`M${88 + i * 82} 28 V292`, HAIR, 1));
    for (const [cx, cy, c, count] of [[114, 102, CYAN, 20], [296, 112, ICE, 16], [208, 232, SKY, 18], [350, 238, WHITE, 6]] as const) {
      o.push(appear(1.2, `<ellipse cx="${cx}" cy="${cy}" rx="${count * 2.6 + 18}" ry="${count * 2 + 16}" fill="${c}" opacity=".08"/>`), ring(cx, cy, count * 2 + 24, c, 1, 'stroke-dasharray="3 7" opacity=".8" class="iv-spin ha-loop" style="transform-origin:' + cx + "px " + cy + 'px"'));
      for (let i = 0; i < count; i++) {
        const a = r.uniform(0, 6.28), d = Math.sqrt(r.uniform(0, 1)) * (count * 1.9 + 8);
        o.push(dot(cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.8, r.uniform(2.8, 4.8), c, `class="ha-in" ${delay(0.2 + r.uniform(0, 0.9))}`));
      }
    }
    o.push(ping(350, 238, 30, WHITE, 1));
    return o.join("");
  },
  /* each online order sent from the right store or warehouse, and staff set against demand through the day */
  fulfil() {
    const o: string[] = [];
    const sites: [number, number, boolean][] = [[196, 24, false], [196, 108, true], [320, 66, false]];
    o.push(box(24, 66, 78, 68, PANEL, `stroke="${ICE}" stroke-opacity=".6"`), line("M42 86 h7 l7 24 h24 l6 -17 H54 M60 122 h.1 M78 122 h.1", WHITE, 2.6));
    sites.forEach(([x, y, chosen], i) => {
      const d = `M102 100 C 150 100, 150 ${y + 28}, ${x} ${y + 28}`;
      o.push(chosen ? `${drawn(d, CYAN, 3, 0.4)}${flow(d, WHITE, 2)}` : i === 0 ? line(d, DUSK, 1.8, 'stroke-dasharray="4 7"') : line("M254 136 C 292 136, 292 94, 320 94", DUSK, 1.8, 'stroke-dasharray="4 7"'));
      o.push(box(x, y, 58, 56, PANEL, `stroke="${chosen ? CYAN : HAIR}"`), line(i === 2 ? `M${x + 10} ${y + 46} V${y + 18} H${x + 48} V${y + 46} M${x + 20} ${y + 46} v-14 h18 v14` : `M${x + 12} ${y + 46} v-22 l17 -12 l17 12 v22 M${x + 23} ${y + 46} v-12 h12 v12`, chosen ? WHITE : ICE, 2));
    });
    o.push(appear(1.2, `${dot(254, 108, 12, CYAN)}${tick(254, 108)}`), ping(254, 108, 12, CYAN, 1.8));
    o.push(line("M24 292 H396", ICE, 1.6));
    const demand = [24, 36, 58, 84, 70, 52, 66, 92, 60, 30];
    demand.forEach((h, i) => o.push(`<rect class="ha-grow" ${delay(0.5 + i * 0.07)} x="${32 + i * 36}" y="${292 - h}" width="26" height="${h}" rx="4" fill="${DUSK}"/>`));
    const staff = `M${demand.map((h, i) => `${32 + i * 36} ${292 - h - 8} H${58 + i * 36}`).join(" L")}`;
    o.push(drawn(staff, CYAN, 3, 1.4));
    return o.join("");
  },
  /* outside drivers feeding the forecast of each unit */
  drivers() {
    const o: string[] = [];
    for (let i = 0; i < 5; i++) {
      const y = 30 + i * 56;
      const spark = Array.from({ length: 9 }, (_, k) => `${34 + k * 8} ${n(y + 20 + Math.sin(k * (0.7 + i * 0.2) + i) * 10)}`).join(" L");
      o.push(box(24, y, 86, 40, PANEL, `stroke="${HAIR}"`), line(`M${spark}`, [ICE, CYAN, SKY, WHITE, DUSK][i], 1.8), flow(`M110 ${y + 20} C 156 ${y + 20}, 150 162, 186 162`, SKY, 1.5));
    }
    o.push(ring(206, 162, 20, CYAN, 2), ring(206, 162, 30, CYAN, 1, 'stroke-dasharray="3 6" class="iv-spin ha-loop" style="transform-origin:206px 162px"'), dot(206, 162, 7, WHITE), flow("M236 162 H250"));
    for (let u = 0; u < 3; u++) {
      const y = 38 + u * 92;
      o.push(box(250, y, 148, 72, PANEL, `stroke="${ICE}" stroke-opacity=".45"`), drawn(`M262 ${y + 52} l20 -8 l20 5 l20 -17`, WHITE, 2.2, 0.8 + u * 0.3));
      o.push(appear(1.6 + u * 0.3, `<path d="M322 ${y + 32} L386 ${y + 8} L386 ${y + 46}Z" fill="${CYAN}" opacity=".18"/>`), flow(`M322 ${y + 32} L386 ${y + 24 + u * 4}`, CYAN, 2.6));
    }
    return o.join("");
  },
  /* documents matched to their records on arrival; only the disagreement waits */
  match() {
    const o: string[] = [];
    for (let i = 0; i < 5; i++) {
      const y = 24 + i * 56, odd = i === 3;
      o.push(page(24, y, 104, 44, 3, odd ? WHITE : HAIR), page(292, y, 104, 44, 3));
      if (odd) o.push(line(`M128 ${y + 22} H188`, WHITE, 2, 'stroke-dasharray="4 5"'), appear(2, flag(210, y + 22)));
      else o.push(drawn(`M128 ${y + 22} H292`, CYAN, 2.4, 0.3 + i * 0.3), flow(`M128 ${y + 22} H292`, WHITE, 2), appear(0.8 + i * 0.3, `${dot(210, y + 22, 12, CYAN)}${tick(210, y + 22)}`));
    }
    return o.join("");
  },
  /* invoices on a timeline, with the ones likely to run late marked before they are due */
  due() {
    const o: string[] = [line("M24 250 H396", ICE, 2)];
    for (let x = 24; x <= 396; x += 31) o.push(line(`M${x} 250 v9`, HAIR, 2));
    o.push(line("M148 36 V266", CYAN, 1.6), dot(148, 36, 6, CYAN), line("M296 36 V266", ICE, 1.4, 'stroke-dasharray="3 6"'));
    [[62, 196, 0], [112, 142, 0], [188, 98, 1], [226, 180, 0], [264, 130, 1], [330, 78, 0], [360, 184, 1]].forEach(([x, y, late], i) => {
      o.push(line(`M${x} ${y + 15} V250`, HAIR, 1.2), `<g class="ha-in" ${delay(0.2 + i * 0.15)}>${box(x - 19, y - 15, 38, 30, late ? "rgba(255,255,255,.12)" : PANEL, `stroke="${late ? WHITE : SKY}"`)}${line(`M${x - 10} ${y - 4} H${x + 10} M${x - 10} ${y + 5} H${x + 3}`, late ? WHITE : DUSK, 3)}</g>`);
      if (late) o.push(appear(1.5 + i * 0.12, `${line(`M${x + 21} ${y} H${x + 54}`, WHITE, 1.8, 'stroke-dasharray="3 4"')}${line(`M${x + 48} ${y - 6} L${x + 56} ${y} L${x + 48} ${y + 6}`, WHITE, 2)}`), ping(x, y, 20, WHITE, i * 0.2));
    });
    o.push(flow("M24 282 H396", DUSK, 3));
    return o.join("");
  },
  /* a monthly event turned into a loop that keeps running */
  cycle() {
    const o: string[] = [], cx = 210, cy = 160, R = 108;
    o.push(ring(cx, cy, R, HAIR, 14), ring(cx, cy, R, CYAN, 3, `stroke-dasharray="150 20" class="iv-spin ha-loop" style="transform-origin:${cx}px ${cy}px"`), ring(cx, cy, 66, ICE, 1, 'stroke-dasharray="3 7" opacity=".7"'));
    ([[0, "M-9 -5 H9 M-9 2 H9 M-9 9 H3"], [1, "M-10 0 H-3 M3 0 H10 M-3 -7 V7 M3 -7 V7"], [2, "M-9 7 V-1 M0 7 V-9 M9 7 V-4"], [3, "M-8 0 l5 5 l11 -11"]] as const).forEach(([k, icon]) => {
      const a = -Math.PI / 2 + (k * Math.PI) / 2, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
      o.push(appear(0.3 + k * 0.35, `${dot(x, y, 24, DEEP, `stroke="${CYAN}" stroke-width="2"`)}<path d="${icon}" transform="translate(${n(x)} ${n(y)})" fill="none" stroke="${WHITE}" stroke-width="2.4" stroke-linecap="round"/>`), ping(x, y, 24, CYAN, k * 0.75));
    });
    for (let i = 0; i < 5; i++) o.push(`<rect class="ha-grow" ${delay(1.4 + i * 0.14)} x="${cx - 34 + i * 15}" y="${cy + 24 - [20, 34, 26, 44, 52][i]}" width="10" height="${[20, 34, 26, 44, 52][i]}" rx="3" fill="${i === 4 ? CYAN : SKY}"/>`);
    return o.join("");
  },
  /* every transaction scored, not a sample, and the reason attached to each flag */
  score() {
    const o: string[] = [], risky = new Set([17, 58, 94]);
    for (let i = 0; i < 120; i++) {
      const col = i % 12, row = Math.floor(i / 12), x = 30 + col * 20, y = 40 + row * 26;
      o.push(dot(x, y, risky.has(i) ? 7 : 3.8, risky.has(i) ? WHITE : DUSK, `class="ha-in" ${delay(0.1 + col * 0.1)}`));
      if (risky.has(i)) o.push(ping(x, y, 8, WHITE, col * 0.2));
    }
    o.push(`<rect class="iv-sweep ha-loop" x="26" y="26" width="3" height="266" rx="1.5" fill="${CYAN}"/>`);
    [[17, 52], [58, 142], [94, 232]].forEach(([i, y], k) => {
      const x = 30 + (i % 12) * 20, from = 40 + Math.floor(i / 12) * 26;
      o.push(drawn(`M${x + 9} ${from} C 270 ${from}, 262 ${y + 24}, 292 ${y + 24}`, WHITE, 1.3, 1.4 + k * 0.25), appear(1.9 + k * 0.25, `${box(292, y, 108, 48, "rgba(0,180,216,.14)", `stroke="${CYAN}"`)}${line(`M306 ${y + 18} H384 M306 ${y + 31} H${352 + k * 8}`, ICE, 3.5)}`));
    });
    return o.join("");
  },
  /* one supplier under several names, cleaned into a classified record */
  dedupe() {
    const o: string[] = [];
    const groups = [[34, CYAN], [130, ICE], [226, SKY]] as const;
    groups.forEach(([y, c], g) => {
      [0, 1, 2].forEach((i) => o.push(box(24 + ((i * 34 + g * 12) % 52), y + i * 26, 96, 20, PANEL, `stroke="${c}" stroke-opacity=".6"`), line(`M${36 + ((i * 34 + g * 12) % 52)} ${y + i * 26 + 10} h${52 + ((i + g) % 3) * 10}`, DUSK, 3)));
      o.push(drawn(`M178 ${y + 36} C 220 ${y + 36}, 226 ${y + 36}, 262 ${y + 36}`, c, 2.2, 0.4 + g * 0.35), flow(`M178 ${y + 36} H262`, WHITE, 1.8));
      o.push(appear(1.1 + g * 0.35, `${box(262, y + 12, 134, 48, "rgba(0,180,216,.14)", `stroke="${c}"`)}${dot(286, y + 36, 9, c)}${tick(286, y + 36)}${line(`M304 ${y + 29} H378 M304 ${y + 43} H352`, ICE, 3.5)}`));
    });
    return o.join("");
  },
  /* routine volume clears on its own; the rest goes to a person */
  split() {
    const o: string[] = [];
    for (let i = 0; i < 18; i++) o.push(dot(30 + (i % 3) * 16, 100 + Math.floor(i / 3) * 24, 4.2, i % 6 === 4 ? WHITE : SKY, `class="ha-in" ${delay(i * 0.05)}`));
    o.push(flow("M82 160 H132"), box(132, 122, 76, 76, "rgba(0,180,216,.18)", `stroke="${CYAN}"`), line("M150 146 H190 M150 160 H190 M150 174 H176", WHITE, 3), ping(170, 160, 30, CYAN, 0.8));
    o.push(line("M208 146 C 256 146, 254 76, 304 76", CYAN, 16, 'opacity=".22"'), flow("M208 146 C 256 146, 254 76, 304 76", CYAN, 6));
    for (let i = 0; i < 12; i++) o.push(`${dot(316 + (i % 4) * 26, 50 + Math.floor(i / 4) * 26, 9.5, CYAN, `class="ha-in" ${delay(0.9 + i * 0.07)}`)}${appear(0.95 + i * 0.07, tick(316 + (i % 4) * 26, 50 + Math.floor(i / 4) * 26))}`);
    o.push(line("M208 176 C 256 176, 254 246, 304 246", WHITE, 2, 'stroke-dasharray="4 6"'), dot(344, 246, 38, PANEL, `stroke="${WHITE}"`), dot(344, 234, 11, WHITE), line("M322 268 a22 20 0 0 1 44 0", WHITE, 3), ping(344, 246, 38, WHITE, 1.6));
    return o.join("");
  },
  /* a bundle of documents read whole, and a number put beside the judgment */
  gauge() {
    const o: string[] = [];
    for (let i = 3; i >= 0; i--) o.push(appear(0.2 + (3 - i) * 0.18, page(28 + i * 15, 56 + i * 20, 116, 150, 9, "rgba(170,222,239,.45)").replace(PANEL, "#0A2A40")));
    o.push(`<rect class="iv-scan ha-loop" x="34" y="66" width="104" height="3" rx="1.5" fill="${CYAN}"/>`, flow("M200 164 H236"));
    const arc = (from: number, to: number, c: string, extra = "") => { const p = (a: number) => `${n(318 + 76 * Math.cos(a))} ${n(190 + 76 * Math.sin(a))}`; return line(`M${p(from)} A76 76 0 0 1 ${p(to)}`, c, 16, extra); };
    o.push(arc(Math.PI, Math.PI * 1.32, SKY, 'opacity=".45"'), arc(Math.PI * 1.35, Math.PI * 1.66, ICE, 'opacity=".45"'), arc(Math.PI * 1.69, Math.PI * 2, WHITE, 'opacity=".35"'));
    o.push(`<g class="iv-needle ha-loop" style="transform-origin:318px 190px">${line("M318 190 L350 138", CYAN, 4)}</g>`, dot(318, 190, 10, WHITE), line("M256 232 H380 M276 250 H360", DUSK, 4));
    return o.join("");
  },
  /* fields lifted from a varied layout into one file, then cross-checked */
  extract() {
    const o: string[] = [box(24, 34, 160, 252, "#0A2A40", `stroke="${ICE}" stroke-opacity=".5"`), line("M42 58 H120 M42 74 H96", DUSK, 4), line("M42 250 H166 M42 266 H132", DUSK, 3)];
    ([[44, 96, 84], [96, 134, 68], [44, 172, 104], [70, 210, 90]] as const).forEach(([x, y, w], i) => {
      const odd = i === 2, ty = 72 + i * 56;
      o.push(box(x, y, w, 22, odd ? "rgba(255,255,255,.14)" : "rgba(0,180,216,.2)", `stroke="${odd ? WHITE : CYAN}" class="ha-in" ${delay(0.3 + i * 0.25)}`), line(`M${x + 10} ${y + 11} H${x + w - 10}`, ICE, 3));
      o.push(drawn(`M${x + w} ${y + 11} C 214 ${y + 11}, 206 ${ty + 20}, 240 ${ty + 20}`, odd ? WHITE : CYAN, 1.8, 0.6 + i * 0.25));
      o.push(box(240, ty, 156, 40, PANEL, `stroke="${odd ? WHITE : HAIR}"`), line(`M256 ${ty + 20} H${324 + ((i * 29) % 34)}`, odd ? WHITE : SKY, 4));
      o.push(appear(1.2 + i * 0.25, odd ? flag(374, ty + 20, 10) : `${dot(374, ty + 20, 10, CYAN)}${tick(374, ty + 20)}`));
    });
    o.push(`<rect class="iv-scan ha-loop" x="30" y="48" width="148" height="3" rx="1.5" fill="${WHITE}" opacity=".7"/>`);
    return o.join("");
  },
  /* a ring that no single file shows, found across claims, providers and repairers */
  collusion() {
    const r = generator("w-collusion"), o: string[] = [];
    const knot: [number, number][] = [[248, 108], [318, 150], [296, 232], [218, 214], [200, 152]];
    for (let i = 0; i < 30; i++) {
      const x = r.uniform(28, i < 20 ? 190 : 396), y = r.uniform(30, 290);
      const to = [r.uniform(28, 396), r.uniform(30, 290)];
      o.push(line(`M${n(x)} ${n(y)} L${n(x + (to[0] - x) * 0.4)} ${n(y + (to[1] - y) * 0.4)}`, DUSK, 1, 'opacity=".6"'), dot(x, y, r.uniform(3, 5), DUSK));
    }
    knot.forEach(([x, y], i) => knot.slice(i + 1).forEach(([a, b], k) => o.push(drawn(`M${x} ${y} L${a} ${b}`, CYAN, 1.7, 0.7 + i * 0.2 + k * 0.08))));
    knot.forEach(([x, y], i) => o.push(i % 2 ? box(x - 11, y - 11, 22, 22, DEEP, `stroke="${WHITE}" stroke-width="2.4"`) : dot(x, y, 12, DEEP, `stroke="${WHITE}" stroke-width="2.4"`), dot(x, y, 4.5, CYAN), ping(x, y, 12, CYAN, i * 0.4)));
    o.push(appear(1.9, ring(260, 172, 96, WHITE, 1.5, 'stroke-dasharray="5 7" class="iv-spin ha-loop" style="transform-origin:260px 172px"')));
    return o.join("");
  },
  /* separate systems joined into one answer with its source */
  assistant() {
    const o: string[] = [];
    [44, 134, 224].forEach((y, i) => {
      o.push(box(24, y, 92, 56, PANEL, `stroke="${[CYAN, ICE, SKY][i]}"`), `<path d="M40 ${y + 20} c0 -7 28 -7 28 0 v18 c0 7 -28 7 -28 0Z M40 ${y + 20} c0 7 28 7 28 0" fill="none" stroke="${WHITE}" stroke-width="1.8"/>`, line(`M80 ${y + 22} H102 M80 ${y + 34} H94`, DUSK, 3.5));
      o.push(drawn(`M116 ${y + 28} C 166 ${y + 28}, 158 162, 196 162`, [CYAN, ICE, SKY][i], 2, 0.2 + i * 0.25), flow(`M116 ${y + 28} C 166 ${y + 28}, 158 162, 196 162`, WHITE, 1.8));
    });
    o.push(dot(210, 162, 15, CYAN), ping(210, 162, 20, CYAN, 0.6), flow("M228 162 H250"));
    o.push(box(250, 66, 146, 194, "rgba(0,180,216,.13)", `stroke="${CYAN}"`), box(264, 80, 92, 34, "rgba(74,165,204,.3)"), line("M276 97 H342", ICE, 3.5));
    [138, 155, 172, 189].forEach((y, i) => o.push(`<rect class="ha-widen" ${delay(1.1 + i * 0.22)} x="264" y="${y}" width="${[116, 104, 118, 70][i]}" height="6" rx="3" fill="${WHITE}" opacity=".85"/>`));
    o.push(appear(2.1, box(264, 214, 62, 24, CYAN) + line("M276 226 H314", DEEP, 4)));
    return o.join("");
  },
  /* timestamped entries read back as who did what, and the one that does not fit */
  log() {
    const o: string[] = [];
    for (let i = 0; i < 7; i++) {
      const y = 32 + i * 39, odd = i === 4;
      o.push(box(24, y, 184, 28, odd ? "rgba(255,255,255,.12)" : PANEL, `stroke="${odd ? WHITE : HAIR}"`), dot(40, y + 14, 5.5, odd ? WHITE : [CYAN, SKY, ICE][i % 3]), line(`M54 ${y + 14} H${108 + ((i * 41) % 60)}`, DUSK, 4), line(`M178 ${y + 14} H196`, ICE, 3));
    }
    o.push(`<rect class="iv-fall ha-loop" x="24" y="32" width="184" height="28" rx="10" fill="${CYAN}" opacity=".16"/>`, flow("M208 124 H238"));
    o.push(box(238, 40, 160, 150, PANEL, `stroke="${ICE}" stroke-opacity=".45"`));
    [96, 68, 118, 82].forEach((w, i) => o.push(dot(256, 70 + i * 32, 6, DUSK), `<rect class="ha-widen" ${delay(0.8 + i * 0.2)} x="270" y="${64 + i * 32}" width="${w}" height="12" rx="6" fill="${CYAN}"/>`));
    o.push(appear(1.9, `${box(238, 206, 160, 72, "rgba(255,255,255,.08)", `stroke="${WHITE}"`)}${flag(266, 242)}${line("M290 234 H378 M290 252 H348", ICE, 3.5)}`), drawn("M208 202 C 224 202, 224 242, 238 242", WHITE, 1.6, 1.6));
    return o.join("");
  },
  /* early response narrows the range of how long care will run */
  trajectory() {
    const o: string[] = [line("M36 28 V276 H398", ICE, 1.6)];
    o.push(`<path d="M36 252 C 140 190, 260 96, 398 36 L398 210 C 270 234, 150 250, 36 252Z" fill="${DUSK}" opacity=".16"/>`, appear(1.2, `<path d="M158 188 C 236 146, 310 118, 398 100 L398 164 C 306 170, 232 182, 158 188Z" fill="${CYAN}" opacity=".26"/>`));
    o.push(drawn("M36 252 C 70 250, 86 224, 108 228 S 138 194, 158 188", WHITE, 3, 0.2), flow("M158 188 C 236 164, 310 138, 398 132", CYAN, 3.2));
    [[36, 252], [66, 242], [92, 227], [124, 214], [158, 188]].forEach(([x, y], i) => o.push(dot(x, y, 5.5, WHITE, `class="ha-in" ${delay(0.3 + i * 0.18)}`)));
    o.push(line("M158 36 V276", CYAN, 1.5, 'stroke-dasharray="3 6"'), line("M158 188 C 214 202, 250 232, 290 244", DUSK, 2.2, 'stroke-dasharray="4 6"'), appear(1.8, flag(302, 246, 10)));
    for (let x = 36; x <= 398; x += 30) o.push(line(`M${x} 276 v8`, x <= 158 ? CYAN : HAIR, 3));
    return o.join("");
  },
  /* assets worked in order of their actual condition, where a calendar would have taken them in turn */
  condition() {
    const o: string[] = [];
    for (let i = 0; i < 12; i++) o.push(box(26 + (i % 6) * 62, 24 + Math.floor(i / 6) * 34, 52, 26, PANEL, `stroke="${HAIR}"`), dot(36 + (i % 6) * 62, 37 + Math.floor(i / 6) * 34, 3.4, DUSK));
    o.push(`<rect class="iv-sweep ha-loop" x="24" y="20" width="3" height="68" rx="1.5" fill="${DUSK}"/>`);
    o.push(line("M26 112 H394", HAIR, 1), line("M26 176 H394", WHITE, 1.4, 'stroke-dasharray="4 6"'));
    [0.82, 0.74, 0.31, 0.68, 0.9, 0.24, 0.6, 0.47].forEach((health, i) => {
      const x = 34 + i * 46, low = health < 0.4, h = health * 150;
      o.push(box(x, 134, 28, 152, PANEL, `stroke="${low ? WHITE : HAIR}"`), `<rect class="ha-grow" ${delay(0.2 + i * 0.1)} x="${x + 5}" y="${n(282 - h)}" width="18" height="${n(h)}" rx="4" fill="${low ? WHITE : health > 0.65 ? CYAN : SKY}"/>`);
      if (low) o.push(appear(1.4 + i * 0.1, flag(x + 14, 128, 10)));
    });
    return o.join("");
  },
  /* what experienced people know, drawn into one store that answers with its source */
  capture() {
    const o: string[] = [];
    [[56, 62], [56, 160], [56, 258]].forEach(([x, y], i) => {
      o.push(dot(x, y, 26, PANEL, `stroke="${ICE}" stroke-opacity=".7" class="iv-flicker ha-loop" ${delay(i * 0.7)}`), dot(x, y - 7, 8, ICE), line(`M${x - 15} ${y + 17} a15 13 0 0 1 30 0`, ICE, 3));
      o.push(drawn(`M${x + 28} ${y} C 136 ${y}, 130 160, 176 160`, SKY, 1.6, 0.2 + i * 0.3), flow(`M${x + 28} ${y} C 136 ${y}, 130 160, 176 160`, CYAN, 2.4));
    });
    for (let i = 4; i >= 0; i--) o.push(appear(0.9 + (4 - i) * 0.16, `<path d="M178 ${126 + i * 18} v16 c0 14 76 14 76 0 v-16" fill="#0A2A40" stroke="${CYAN}" stroke-width="1.6"/><ellipse cx="216" cy="${126 + i * 18}" rx="38" ry="10" fill="#12445F" stroke="${CYAN}" stroke-width="1.6"/>`));
    o.push(flow("M256 160 H286"), box(286, 52, 112, 42, "rgba(74,165,204,.2)", `stroke="${SKY}"`), line("M300 68 H382 M300 80 H356", ICE, 3.5));
    o.push(box(286, 114, 112, 122, "rgba(0,180,216,.14)", `stroke="${CYAN}"`));
    [134, 151, 168].forEach((y, i) => o.push(`<rect class="ha-widen" ${delay(1.8 + i * 0.2)} x="300" y="${y}" width="${[84, 70, 80][i]}" height="6" rx="3" fill="${WHITE}" opacity=".85"/>`));
    o.push(appear(2.5, box(300, 194, 52, 22, CYAN) + line("M310 205 H342", DEEP, 4)), drawn("M326 218 C 326 282, 250 286, 222 222", WHITE, 1.6, 2.6), ping(222, 222, 6, WHITE, 2.8));
    return o.join("");
  },
  /* supplier lead times side by side: which orders to commit early and which to keep open */
  commit() {
    const o: string[] = [line("M24 288 H396", ICE, 1.6)];
    for (let x = 24; x <= 396; x += 37) o.push(line(`M${x} 36 V288`, HAIR, 1));
    ([[40, 216, true], [150, 96, false], [62, 250, true], [188, 122, false], [86, 168, true], [224, 88, false]] as const).forEach(([x, w, early], i) => {
      const y = 48 + i * 40;
      o.push(early
        ? `<rect class="ha-widen" ${delay(0.2 + i * 0.16)} x="${x}" y="${y}" width="${w}" height="22" rx="11" fill="${CYAN}"/>${dot(x + 11, y + 11, 6, WHITE)}${appear(1.4 + i * 0.1, tick(x + w - 14, y + 11))}`
        : appear(0.2 + i * 0.16, `${box(x, y, w, 22, "rgba(170,222,239,.08)", `stroke="${ICE}" stroke-dasharray="4 4"`)}${flow(`M${x + 10} ${y + 11} H${x + w - 10}`, ICE, 2)}`));
      o.push(dot(x + w + 12, y + 11, 4.5, early ? WHITE : DUSK));
    });
    o.push(line("M172 22 V296", WHITE, 1.8), dot(172, 22, 6, WHITE), ping(172, 22, 6, WHITE, 0.4));
    return o.join("");
  },
  /* confident cases approve themselves, so attention goes to the uncertain ones */
  queue() {
    const o: string[] = [];
    [0.96, 0.92, 0.88, 0.84, 0.46, 0.34].forEach((v, i) => {
      const y = 30 + i * 44, sure = v > 0.7;
      o.push(box(24, y, 80, 30, PANEL, `stroke="${sure ? HAIR : WHITE}"`), line(`M38 ${y + 15} H${74 + ((i * 13) % 18)}`, DUSK, 4));
      o.push(line(`M122 ${y + 15} H306`, HAIR, 12), `<rect class="ha-widen" ${delay(0.3 + i * 0.16)} x="122" y="${y + 9}" width="${n(184 * v)}" height="12" rx="6" fill="${sure ? CYAN : WHITE}"/>`);
      o.push(appear(1.2 + i * 0.16, sure ? `${dot(366, y + 15, 12, CYAN)}${tick(366, y + 15)}` : `${dot(366, y + 15, 12, PANEL, `stroke="${WHITE}" stroke-width="2"`)}${dot(366, y + 11, 3.6, WHITE)}${line(`M359 ${y + 22} a7 6.5 0 0 1 14 0`, WHITE, 1.8)}`));
      if (!sure) o.push(ping(366, y + 15, 12, WHITE, i * 0.3));
    });
    o.push(line("M251 18 V292", ICE, 1.5, 'stroke-dasharray="4 5"'));
    return o.join("");
  },
};

/* which mechanism each area describes, by page and theme */
const AREAS: Record<string, Motif> = {
  "manufacturing/The process": "limit", "manufacturing/What you buy": "converge", "manufacturing/The product": "inspect",
  "manufacturing/The equipment": "asset", "manufacturing/The design": "simulate", "manufacturing/What the plant knows": "answer",
  "energy/The network": "grid", "energy/The asset": "condition", "energy/The field": "structure", "energy/The market": "market", "energy/The knowledge": "capture",
  "retail/The forecast": "multiples", "retail/The inventory": "rebalance", "retail/The customer": "cluster",
  "retail/The store and the channel": "fulfil", "retail/What you buy": "commit",
  "finance/The plan": "drivers", "finance/The ledger": "match", "finance/The cash": "due", "finance/The close": "cycle", "finance/The exposure": "score", "finance/The spend": "dedupe",
  "insurance/The claim": "split", "insurance/The submission": "gauge", "insurance/The evidence": "extract", "insurance/The pattern": "collusion", "insurance/The conversation": "assistant",
  "healthcare/The record": "log", "healthcare/The course of care": "trajectory", "healthcare/The back office": "queue",
};

export const motifMarkup = (motif: Motif) => ART[motif]();
/** The diagram for a work area, or nothing for a theme added later without one. */
export const areaMarkup = (slug: string, theme: string) => {
  const motif = AREAS[`${slug}/${theme}`];
  return motif ? ART[motif]() : "";
};
export const AREA_KEYS = Object.keys(AREAS);
