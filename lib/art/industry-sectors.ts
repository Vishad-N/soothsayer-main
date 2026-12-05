/*
 * One drawing for each sector on the six industry pages, showing what that sector's sentence says we work on.
 * Boxes are 320 x 190 on a dark panel. They hold no words and no figures. The drawing is the finished
 * picture; the "ha-" and "iv-" classes in industry.css only bring it to life.
 */
import { generator } from "../random";
import { appear, box, CYAN, DEEP, delay, drawn, DUSK, HAIR, ICE, line, n, PANEL, SKY, WHITE } from "./industry-hero";

const dot = (x: number, y: number, r: number, fill: string, extra = "") => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${fill}" ${extra}/>`;
const ring = (x: number, y: number, r: number, stroke: string, width = 1.5, extra = "") => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="none" stroke="${stroke}" stroke-width="${width}" ${extra}/>`;
const ping = (x: number, y: number, r: number, stroke = CYAN, at = 0) => ring(x, y, r, stroke, 1.4, `class="ha-ping ha-loop" ${delay(at)}`);
const flow = (d: string, stroke = CYAN, width = 2) => line(d, stroke, width, 'class="ha-flow ha-loop" stroke-dasharray="5 11"');
const ground = line("M16 168 H304", HAIR, 1.5);
const tick = (x: number, y: number, ink = DEEP) => line(`M${x - 4} ${y} l3 3 l5.5 -6`, ink, 2);
/* a warning mark for the one thing that needs attention */
const flag = (x: number, y: number) => `${dot(x, y, 9, WHITE)}${line(`M${x} ${y - 4} v4.5 M${x} ${y + 4.4} v.2`, DEEP, 2.4)}${ping(x, y, 9, WHITE, 0.6)}`;

const ART: Record<string, () => string> = {
  /* ---------- manufacturing ---------- */
  /* furnace, quench tower, compressor and column, joined by one process line */
  Petrochemicals() {
    const o = [ground];
    o.push(box(26, 100, 58, 68, PANEL, `stroke="${ICE}" stroke-opacity=".6"`), line("M40 100 V74 M70 100 V84", ICE, 5, 'opacity=".5"'));
    [38, 55, 72].forEach((x, i) => o.push(`<path class="iv-flicker ha-loop" ${delay(i * 0.35)} d="M${x - 6} 154 q0 -12 6 -19 q6 7 6 19 q-6 6 -12 0Z" fill="${CYAN}"/>`));
    for (const [x, y, w, h] of [[118, 38, 30, 130], [262, 24, 26, 144]] as const) {
      o.push(box(x, y, w, h, PANEL, `stroke="${ICE}" stroke-opacity=".6"`));
      for (let k = 1; k < 7; k++) o.push(line(`M${x + 4} ${y + (h * k) / 7} H${x + w - 4}`, DUSK, 1.5));
    }
    o.push(ring(205, 136, 26, ICE, 1.6), `<g class="iv-spin ha-loop" style="transform-origin:205px 136px">${line("M205 136 V115 M205 136 L223 147 M205 136 L187 147", CYAN, 4)}</g>`, dot(205, 136, 5, WHITE));
    o.push(line("M84 132 H118 M148 74 H205 V110 M231 136 H262 M133 38 V22 H238 V70 H262", SKY, 2.5, 'opacity=".55"'));
    o.push(flow("M84 132 H118"), flow("M148 74 H205 V110"), flow("M231 136 H262"), flow("M133 38 V22 H238 V70 H262"));
    return o.join("");
  },
  /* a car on the rig, with one crack found and boxed */
  Automotive() {
    const o = [ground];
    for (let i = 0; i < 4; i++) o.push(flow(`M12 ${48 + i * 18} C 60 ${44 + i * 14}, 96 ${12 + i * 12}, 168 ${22 + i * 8} S 268 ${52 + i * 10}, 308 ${60 + i * 12}`, DUSK, 1.4));
    o.push(drawn("M42 140 C 40 118, 52 112, 82 108 C 108 82, 132 72, 168 72 C 206 72, 226 88, 244 108 C 270 112, 282 120, 280 140 L 256 140 M 212 140 L 112 140 M 68 140 L 42 140", ICE, 2.5, 0.1));
    o.push(line("M118 106 C 134 90, 148 84, 164 84 V106 Z M176 84 C 196 85, 210 93, 222 106 H176 Z", SKY, 1.6));
    for (const x of [90, 234]) o.push(ring(x, 140, 22, WHITE, 2.5), ring(x, 140, 9, CYAN, 2), `<g class="iv-spin ha-loop" style="transform-origin:${x}px 140px">${line(`M${x - 9} 140 H${x + 9} M${x} 131 V149`, CYAN, 1.5)}</g>`);
    o.push(appear(1.2, `${line("M246 112 h20 v20 h-20 z", WHITE, 1.5)}${line("M251 116 l5 6 l-3 4 l7 3", WHITE, 1.6)}`), ping(256, 122, 12, WHITE, 1.4));
    return o.join("");
  },
  /* a bar passing through the rolls and coming out straight */
  Steel() {
    const o = [ground];
    o.push(line("M16 96 C 36 80, 50 112, 70 96 S 92 84, 104 96", SKY, 9, 'opacity=".75"'), line("M104 96 H304", ICE, 9));
    for (const x of [104, 164, 224]) for (const y of [68, 124]) {
      o.push(ring(x, y, 22, ICE, 2), dot(x, y, 5, CYAN), `<g class="iv-spin ha-loop" style="transform-origin:${x}px ${y}px;animation-direction:${y < 96 ? "normal" : "reverse"}">${line(`M${x} ${y - 17} V${y - 9} M${x} ${y + 9} V${y + 17} M${x - 17} ${y} H${x - 9} M${x + 9} ${y} H${x + 17}`, SKY, 2.5)}</g>`);
    }
    o.push(flow("M16 150 H304", CYAN, 2.5), line("M268 74 V118", WHITE, 1.5, 'stroke-dasharray="3 4"'), appear(1.3, `${dot(268, 62, 9, CYAN)}${tick(268, 62)}`));
    return o.join("");
  },
  /* grades blended into one charge, and a camera watching the moving cable */
  Aluminum() {
    const o: string[] = [];
    [[38, DUSK], [78, ICE], [118, SKY]].forEach(([y, c], i) => {
      o.push(box(18, +y - 12, 44, 24, PANEL, `stroke="${c}"`), ...[0, 1, 2].map((k) => dot(28 + k * 12, +y, 3.4, String(c))));
      o.push(drawn(`M62 ${y} C 96 ${y}, 96 78, 126 78`, String(c), 2, 0.2 + i * 0.2));
    });
    o.push(box(126, 56, 62, 44, "rgba(0,180,216,.18)", `stroke="${CYAN}"`), dot(146, 70, 4, WHITE), dot(160, 82, 4, ICE), dot(172, 68, 4, DUSK), flow("M188 78 H226"));
    for (const r of [34, 25, 16, 7]) o.push(ring(264, 78, r, r % 2 ? SKY : ICE, 3));
    o.push(line("M264 112 C 264 140, 230 146, 200 146 H16", ICE, 5, 'opacity=".5"'), flow("M264 112 C 264 140, 230 146, 200 146 H16", CYAN, 3));
    o.push(box(98, 164, 38, 20, PANEL, `stroke="${WHITE}"`), `<path class="iv-flicker ha-loop" d="M117 164 L104 148 H130Z" fill="${WHITE}" opacity=".35"/>`, ring(117, 174, 5, WHITE, 1.5), ping(117, 146, 8, WHITE, 1));
    return o.join("");
  },

  /* ---------- energy ---------- */
  /* wall thickness read along a pipe, with the thinning point marked for inspection */
  "Oil and gas"() {
    const o: string[] = [];
    o.push(box(14, 66, 292, 58, PANEL, `stroke="${ICE}" stroke-opacity=".65"`));
    for (const x of [52, 136, 268]) o.push(line(`M${x} 62 V128`, ICE, 5, 'opacity=".45"'));
    o.push(line("M18 78 H178 C 194 78, 198 96, 212 96 S 232 78, 248 78 H302", SKY, 2.5), flow("M18 108 H302", CYAN, 3));
    [80, 108, 164, 212, 240].forEach((x, i) => o.push(line(`M${x} 66 V42`, HAIR, 1.2), dot(x, 38, 5, x === 212 ? WHITE : CYAN, `class="ha-in" ${delay(0.3 + i * 0.18)}`)));
    o.push(appear(1.5, flag(212, 18)), line("M22 168 L66 164 L110 160 L154 152 L198 142 L242 150 L296 146", ICE, 1.5, 'stroke-dasharray="3 6" opacity=".7"'));
    return o.join("");
  },
  /* free-text field notes gathering into the places where trouble recurs */
  "Gas and electric utilities"() {
    const r = generator("util-notes"), o: string[] = [];
    for (let i = 0; i < 5; i++) {
      const y = 22 + i * 31;
      o.push(box(14, y, 74, 24, PANEL, `stroke="${HAIR}"`), line(`M22 ${y + 8} H${58 + r.int(0, 22)} M22 ${y + 16} H${40 + r.int(0, 26)}`, DUSK, 3));
      o.push(flow(`M88 ${y + 12} C 124 ${y + 12}, 130 ${i % 2 ? 128 : 62}, 168 ${i % 2 ? 128 : 62}`, SKY, 1.4));
    }
    for (const [cx, cy, count, c] of [[214, 62, 15, CYAN], [248, 134, 8, ICE], [284, 56, 4, DUSK]] as const) {
      o.push(ring(cx, cy, 8 + count * 1.7, c, 1, 'stroke-dasharray="2 5"'));
      for (let i = 0; i < count; i++) o.push(dot(cx + Math.cos(i * 2.4) * Math.sqrt(i) * 6, cy + Math.sin(i * 2.4) * Math.sqrt(i) * 6, 3.4, c, `class="ha-in" ${delay(0.4 + i * 0.06)}`));
    }
    o.push(ping(214, 62, 20, CYAN, 1.2));
    return o.join("");
  },
  /* a grid with the few cases that threaten reliability picked out */
  "Transmission and grid"() {
    const o = [ground];
    for (const x of [54, 160, 266]) o.push(line(`M${x - 24} 168 L${x} 40 L${x + 24} 168 M${x - 17} 132 H${x + 17} M${x - 11} 100 H${x + 11} M${x - 16} 132 L${x + 11} 100 L${x - 6} 70 M${x + 16} 132 L${x - 11} 100 L${x + 6} 70 M${x - 30} 56 H${x + 30} M${x - 24} 74 H${x + 24}`, ICE, 1.7));
    for (const y of [56, 74]) {
      o.push(line(`M-4 ${y + 12} Q 24 ${y + 6}, 24 ${y} M84 ${y} Q 107 ${y + 24}, 130 ${y} M190 ${y} Q 213 ${y + 24}, 236 ${y} M296 ${y} Q 308 ${y + 8}, 324 ${y + 12}`, SKY, 1.6));
      o.push(flow(`M84 ${y} Q 107 ${y + 24}, 130 ${y} M190 ${y} Q 213 ${y + 24}, 236 ${y}`));
    }
    o.push(appear(1.4, flag(160, 24)));
    return o.join("");
  },

  /* ---------- retail ---------- */
  /* fresh shelves, item by item: each kept full against its own level */
  "Grocery and convenience"() {
    const o: string[] = [line("M18 40 L34 22 H196 L212 40", ICE, 2)];
    for (let s = 0; s < 3; s++) {
      const y = 78 + s * 40;
      o.push(line(`M22 ${y} H208`, ICE, 2));
      for (let i = 0; i < 6; i++) {
        const x = 30 + i * 30, low = s === 1 && i === 3;
        o.push(low ? box(x, y - 26, 20, 24, "none", `stroke="${WHITE}" stroke-dasharray="3 4" class="iv-flicker ha-loop"`) : `<circle class="ha-in" ${delay(0.1 + s * 0.2 + i * 0.05)} cx="${x + 10}" cy="${y - 12}" r="${9 + ((i + s) % 3)}" fill="${[CYAN, SKY, ICE][(i + s) % 3]}" opacity=".85"/>`);
      }
    }
    o.push(box(228, 52, 76, 100, PANEL, `stroke="${HAIR}"`), line("M238 118 H294", HAIR, 1.4, 'stroke-dasharray="3 5"'));
    o.push(drawn("M238 76 L252 92 L266 108 L272 112 L272 72 L284 90 L294 104", CYAN, 2.6, 0.5), dot(272, 72, 4.5, WHITE), ping(272, 72, 6, WHITE, 1.4), line("M132 118 C 180 118, 196 72, 228 72", SKY, 1.5), flow("M132 118 C 180 118, 196 72, 228 72"));
    return o.join("");
  },
  /* a rail of the season, bought ahead on a calendar and marked down in good time */
  "Apparel, footwear and specialty"() {
    const o: string[] = [ground, line("M20 46 H178 M30 46 V168 M168 46 V168", ICE, 2)];
    [48, 84, 120].forEach((x, i) => o.push(appear(0.2 + i * 0.2, `${line(`M${x + 14} 46 v10`, ICE, 1.8)}<path d="M${x + 6} 58 q8 7 16 0 l14 9 l-6 12 l-5 -3 v44 h-22 v-44 l-5 3 l-6 -12Z" fill="${[CYAN, DUSK, SKY][i]}"/>`)));
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) o.push(box(204 + c * 26, 30 + r * 24, 20, 18, r === 0 && c === 1 ? CYAN : PANEL, `stroke="${HAIR}"`));
    o.push(ping(240, 39, 9, CYAN, 0.8));
    o.push(drawn("M204 122 H232 V136 H262 V150 H306", WHITE, 2.4, 0.9));
    [232, 262].forEach((x, i) => o.push(appear(1.3 + i * 0.3, `${dot(x, i ? 150 : 136, 5, CYAN)}`)));
    return o.join("");
  },
  /* a long tail of slow items, each placed where it sells and shipped from the right point */
  "Home, furniture and pet"() {
    const o: string[] = [];
    [70, 52, 34, 24, 17, 13, 10, 8, 7, 6].forEach((h, i) => o.push(`<rect class="ha-grow" ${delay(0.1 + i * 0.06)} x="${18 + i * 11}" y="${96 - h}" width="7" height="${h}" rx="2" fill="${i < 3 ? CYAN : DUSK}"/>`));
    o.push(line("M26 160 v-22 q0 -8 8 -8 h46 q8 0 8 8 v22 M20 144 h6 M88 144 h6 M20 144 v20 h74 v-20 M28 164 v6 M86 164 v6", ICE, 2.4));
    o.push(dot(120, 148, 5, ICE), dot(130, 139, 5, ICE), dot(142, 139, 5, ICE), dot(152, 148, 5, ICE), `<ellipse cx="136" cy="157" rx="11" ry="9" fill="${ICE}"/>`);
    const pins: [number, number][] = [[198, 46], [286, 70], [232, 134]];
    o.push(line("M198 46 L286 70 L232 134Z", HAIR, 1.4, 'stroke-dasharray="3 5"'));
    pins.forEach(([x, y], i) => o.push(box(x - 15, y - 13, 30, 26, PANEL, `stroke="${i === 2 ? CYAN : HAIR}"`), line(`M${x - 8} ${y + 6} v-8 l8 -6 l8 6 v8`, WHITE, 1.8)));
    o.push(drawn("M247 134 C 276 134, 290 146, 292 164", CYAN, 2.4, 0.8), flow("M247 134 C 276 134, 290 146, 292 164", WHITE), dot(292, 168, 6, CYAN), ping(292, 168, 6, CYAN, 1.4));
    return o.join("");
  },
  /* an online order filled from a store or a warehouse, and the next likely buy beside it */
  "E-commerce and omnichannel"() {
    const o: string[] = [box(18, 34, 74, 124, PANEL, `stroke="${ICE}" stroke-opacity=".6"`), line("M40 44 H70", ICE, 3)];
    o.push(line("M34 76 h6 l6 24 h26 l6 -17 H44 M50 112 h.1 M70 112 h.1", WHITE, 2.6), box(30, 128, 50, 16, CYAN));
    o.push(box(144, 26, 60, 48, PANEL, `stroke="${CYAN}"`), line("M156 64 v-18 l18 -10 l18 10 v18", WHITE, 2));
    o.push(box(144, 116, 60, 48, PANEL, `stroke="${HAIR}"`), line("M154 156 v-26 h40 v26 M164 156 v-12 h20 v12", ICE, 2));
    o.push(drawn("M92 78 C 118 78, 118 50, 144 50", CYAN, 2.4, 0.3), flow("M92 78 C 118 78, 118 50, 144 50", WHITE), line("M92 114 C 118 114, 118 140, 144 140", DUSK, 1.6, 'stroke-dasharray="3 5"'));
    [0, 1, 2].forEach((i) => o.push(appear(0.9 + i * 0.25, `${box(232, 28 + i * 48, 70, 38, PANEL, `stroke="${i ? HAIR : WHITE}"`)}${dot(250, 47 + i * 48, 8, [CYAN, SKY, DUSK][i])}${line(`M266 ${47 + i * 48} H${292 - i * 8}`, ICE, 3.5)}`)));
    o.push(ping(250, 47, 8, WHITE, 1.8));
    return o.join("");
  },

  /* ---------- finance ---------- */
  /* a forecast that splits into scenarios */
  "Corporate finance and FP&A"() {
    const o = [ground];
    [44, 62, 54, 78, 90].forEach((h, i) => o.push(`<rect class="ha-grow" ${delay(i * 0.1)} x="${24 + i * 30}" y="${168 - h}" width="20" height="${h}" rx="3" fill="${DUSK}"/>`));
    o.push(line("M170 14 V168", HAIR, 1.2, 'stroke-dasharray="3 5"'), appear(1, `<path d="M154 78 C 200 56, 244 26, 306 18 L306 128 C 246 116, 200 92, 154 78Z" fill="${CYAN}" opacity=".13"/>`));
    o.push(drawn("M34 124 L64 106 L94 114 L124 90 L154 78", WHITE, 2.5, 0.2));
    o.push(drawn("M154 78 C 200 62, 244 34, 306 22", ICE, 2, 1.1), flow("M154 78 C 204 74, 250 70, 306 66", CYAN, 3), drawn("M154 78 C 204 88, 250 114, 306 124", SKY, 2, 1.4));
    for (const [y, c] of [[22, ICE], [66, CYAN], [124, SKY]] as const) o.push(dot(306, y, 5, c));
    return o.join("");
  },
  /* documents read as they arrive and matched to their records */
  "Accounting and shared services"() {
    const o: string[] = [];
    for (let i = 0; i < 3; i++) {
      const y = 22 + i * 54;
      o.push(box(18, y, 84, 44, PANEL, `stroke="${ICE}" stroke-opacity=".6"`), line(`M30 ${y + 13} H72 M30 ${y + 23} H88 M30 ${y + 33} H60`, DUSK, 3));
      o.push(box(218, y, 84, 44, PANEL, `stroke="${HAIR}"`), line(`M232 ${y + 15} H288 M232 ${y + 29} H268`, SKY, 4));
      o.push(drawn(`M102 ${y + 22} H218`, CYAN, 2.5, 0.4 + i * 0.4), flow(`M102 ${y + 22} H218`, WHITE, 2), appear(0.9 + i * 0.4, `${dot(160, y + 22, 11, CYAN)}${tick(160, y + 22)}`));
    }
    o.push(`<rect class="iv-scan ha-loop" x="22" y="20" width="76" height="3" rx="1.5" fill="${WHITE}" opacity=".8"/>`);
    return o.join("");
  },
  /* every transaction scored, and the riskiest queued first */
  "Risk, audit and compliance"() {
    const o: string[] = [], risky: Record<number, number> = { 13: 2, 31: 0, 52: 1 };
    for (let i = 0; i < 70; i++) {
      const x = 22 + (i % 10) * 18, y = 30 + Math.floor(i / 10) * 22;
      o.push(i in risky ? `${dot(x, y, 6, WHITE, `class="ha-in" ${delay(0.5 + (i % 10) * 0.12)}`)}${ping(x, y, 7, WHITE, risky[i] * 0.5)}` : dot(x, y, 3.6, DUSK, `class="ha-in" ${delay(0.2 + (i % 10) * 0.12)}`));
    }
    o.push(`<rect class="iv-sweep ha-loop" x="18" y="18" width="3" height="154" rx="1.5" fill="${CYAN}"/>`);
    [76, 58, 40].forEach((w, i) => o.push(box(218, 46 + i * 38, 90, 26, PANEL, `stroke="${i ? HAIR : WHITE}"`), `<rect class="ha-widen" ${delay(1.4 + i * 0.2)} x="226" y="${55 + i * 38}" width="${w}" height="8" rx="4" fill="${i ? CYAN : WHITE}"/>`));
    return o.join("");
  },
  /* each client's own holdings, so each sees something different */
  "Banking and wealth"() {
    const o: string[] = [];
    [[0.5, 0.3], [0.18, 0.52], [0.34, 0.2]].forEach(([a, b], i) => {
      const x = 62 + i * 98, y = 72, around = 2 * Math.PI * 30;
      const arc = (from: number, part: number, c: string) => `<circle cx="${x}" cy="${y}" r="30" fill="none" stroke="${c}" stroke-width="13" stroke-dasharray="${n(part * around - 2)} ${n(around)}" stroke-dashoffset="${n(-from * around)}" transform="rotate(-90 ${x} ${y})"/>`;
      o.push(appear(0.2 + i * 0.3, `${arc(0, a, CYAN)}${arc(a, b, ICE)}${arc(a + b, 1 - a - b, DUSK)}`), dot(x, y, 8, WHITE, 'opacity=".9"'));
      o.push(flow(`M${x} 110 V130`, SKY, 2), box(x - 40, 132, 80, 38, PANEL, `stroke="${[CYAN, ICE, SKY][i]}"`), line(`M${x - 28} 145 H${x + 8 + i * 8} M${x - 28} 157 H${x + 26 - i * 14}`, [CYAN, ICE, SKY][i], 3.5));
    });
    return o.join("");
  },

  /* ---------- insurance ---------- */
  /* routine claims flow straight through while the rest stop for a person */
  "Health and medical benefits"() {
    const o: string[] = [box(18, 56, 62, 78, PANEL, `stroke="${ICE}"`), line("M49 76 V104 M35 90 H63", CYAN, 7), line("M30 118 H68", DUSK, 3)];
    for (const y of [74, 95]) o.push(line(`M80 ${y} C 140 ${y}, 150 52, 210 52 H268`, SKY, 2, 'opacity=".6"'), flow(`M80 ${y} C 140 ${y}, 150 52, 210 52 H268`));
    o.push(dot(286, 52, 17, CYAN), tick(286, 52));
    o.push(line("M80 118 C 140 118, 152 142, 210 142 H264", WHITE, 1.8, 'stroke-dasharray="4 6"'), dot(286, 142, 17, PANEL, `stroke="${WHITE}"`), dot(286, 136, 5, WHITE), line("M276 152 a10 9 0 0 1 20 0", WHITE, 2.5), ping(286, 142, 17, WHITE, 1));
    return o.join("");
  },
  /* evidence in a claim package, with the damaged part checked */
  "Auto and motor"() {
    const o: string[] = [drawn("M36 128 C 36 108, 46 104, 66 102 C 86 80, 104 74, 128 74 C 152 74, 166 88, 180 102 C 200 104, 208 112, 206 128 H188 M148 128 H94 M54 128 H36", ICE, 2.5, 0.1)];
    for (const x of [74, 168]) o.push(ring(x, 128, 18, WHITE, 2.5), dot(x, 128, 5, CYAN));
    o.push(line("M184 94 h30 v30 h-30 z", WHITE, 1.5, 'stroke-dasharray="4 4"'), line("M192 100 l7 9 l-6 5 l10 6", WHITE, 2), ping(199, 109, 18, WHITE, 0.8));
    [34, 78, 122].forEach((y, i) => o.push(flow(`M216 108 C 232 108, 232 ${y + 17}, 248 ${y + 17}`, SKY, 1.6), box(248, y, 58, 36, PANEL, `stroke="${HAIR}"`), line(`M258 ${y + 12} H288 M258 ${y + 23} H276`, DUSK, 3), appear(1.1 + i * 0.35, `${dot(300, y + 2, 8, CYAN)}${tick(300, y + 2)}`)));
    return o.join("");
  },
  /* a building and its certificates, assembled into one view for a decision */
  "Commercial and specialty"() {
    const o: string[] = [line("M22 168 V54 H84 V168 M84 168 V88 H122 V168", ICE, 2.2), ground];
    for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) o.push(`<rect x="${32 + c * 16}" y="${66 + r * 19}" width="9" height="11" rx="1.5" fill="${(r + c) % 4 ? DUSK : CYAN}"/>`);
    for (let i = 2; i >= 0; i--) o.push(`<g class="ha-in" ${delay(0.3 + (2 - i) * 0.25)}>${box(150 + i * 12, 34 + i * 14, 66, 84, "#0A2A40", `stroke="${ICE}" stroke-opacity=".7"`)}${line(`M${162 + i * 12} ${52 + i * 14} H${200 + i * 12} M${162 + i * 12} ${66 + i * 14} H${190 + i * 12}`, DUSK, 3)}</g>`);
    o.push(dot(172, 108, 11, "none", `stroke="${CYAN}" stroke-width="2.5"`), line("M166 118 L163 132 L172 127 L181 132 L178 118", CYAN, 2));
    o.push(flow("M240 100 H264"), dot(286, 100, 20, CYAN), tick(286, 100), ping(286, 100, 20, CYAN, 1.4));
    return o.join("");
  },
  /* quotations in different formats set side by side */
  "Broking and distribution"() {
    const r = generator("broker-quotes"), o: string[] = [];
    for (let c = 0; c < 3; c++) {
      const x = 30 + c * 94, best = c === 1;
      o.push(box(x, best ? 20 : 32, 72, best ? 150 : 132, best ? "rgba(0,180,216,.16)" : PANEL, `stroke="${best ? CYAN : HAIR}"`));
      o.push(box(x + 12, best ? 32 : 44, 48, 10, best ? CYAN : DUSK));
      for (let i = 0; i < 4; i++) {
        const y = (best ? 62 : 70) + i * 24;
        o.push(`<rect class="ha-widen" ${delay(0.3 + c * 0.2 + i * 0.1)} x="${x + 12}" y="${y}" width="${r.int(18, 48)}" height="7" rx="3.5" fill="${best ? ICE : SKY}" opacity=".85"/>`, line(`M${x + 12} ${y + 15} H${x + 60}`, HAIR, 1));
      }
    }
    o.push(appear(1.6, `${dot(160, 20, 11, CYAN)}${tick(160, 20)}`), ping(160, 20, 11, CYAN, 2));
    return o.join("");
  },

  /* ---------- healthcare ---------- */
  /* a hospital, and the record access that does not fit a role */
  "Hospitals and health systems"() {
    const o: string[] = [ground, line("M26 168 V58 H126 V168 M62 168 V140 H90 V168", ICE, 2.2), line("M76 70 V98 M62 84 H90", CYAN, 7)];
    for (const x of [38, 100]) for (const y of [110, 134]) o.push(box(x, y, 14, 14, DUSK));
    for (let i = 0; i < 5; i++) {
      const y = 36 + i * 28, odd = i === 2;
      o.push(dot(168, y, 6, odd ? WHITE : DUSK), line(`M182 ${y} H${226 + ((i * 37) % 56)}`, odd ? WHITE : SKY, 4, `class="ha-widen" ${delay(0.3 + i * 0.18)}`));
    }
    o.push(line("M168 36 V148", HAIR, 1.2), appear(1.5, flag(292, 92)));
    return o.join("");
  },
  /* the course of care, estimated from early sessions */
  "Behavioral health and therapy"() {
    const o = [ground];
    o.push(appear(1, `<path d="M118 112 C 170 78, 226 50, 300 40 L300 92 C 228 96, 170 106, 118 112Z" fill="${CYAN}" opacity=".15"/>`));
    o.push(drawn("M24 156 C 50 150, 62 128, 78 134 S 100 116, 118 112", WHITE, 2.8, 0.2), flow("M118 112 C 170 92, 226 68, 300 62", CYAN, 3));
    [24, 51, 78, 98, 118].forEach((x, i) => o.push(dot(x, [156, 142, 134, 120, 112][i], 5.5, WHITE, `class="ha-in" ${delay(0.2 + i * 0.18)}`)));
    o.push(line("M118 30 V168", ICE, 1.4, 'stroke-dasharray="3 5"'), line("M118 112 C 160 128, 196 150, 232 158", DUSK, 2, 'stroke-dasharray="4 6"'), appear(1.6, flag(244, 158)));
    for (let x = 24; x <= 300; x += 23) o.push(line(`M${x} 168 v6`, x <= 118 ? CYAN : HAIR, 2.5));
    return o.join("");
  },
  /* a movement followed joint by joint and scored */
  "Rehabilitation and home care"() {
    const o: string[] = [ground];
    o.push(ring(94, 42, 15, ICE, 2.4), line("M94 58 L92 108 M92 108 L74 138 L72 166 M92 108 L112 138 L118 166 M93 72 L68 94 L56 122", ICE, 3));
    o.push(`<g class="iv-reach ha-loop" style="transform-origin:93px 72px">${line("M93 72 L128 74 L162 66", CYAN, 3.5)}${dot(128, 74, 4.5, WHITE)}${dot(162, 66, 5.5, WHITE)}</g>`);
    o.push(line("M150 118 A 74 74 0 0 0 150 26", HAIR, 2, 'stroke-dasharray="3 6"'));
    for (const [x, y] of [[93, 72], [92, 108], [68, 94], [56, 122], [74, 138], [112, 138]] as const) o.push(dot(x, y, 4.5, CYAN));
    for (let i = 0; i < 5; i++) o.push(box(208 + i * 20, 158 - (30 + [18, 40, 34, 62, 82][i]), 13, 30 + [18, 40, 34, 62, 82][i], i === 4 ? CYAN : SKY, `class="ha-grow" ${delay(0.5 + i * 0.22)}`));
    o.push(appear(1.9, `${dot(294, 32, 10, CYAN)}${tick(294, 32)}`));
    return o.join("");
  },
};

/** The drawing for a sector, by the name the page gives it. */
export const sectorMarkup = (name: string) => ART[name]?.() ?? "";
export const SECTOR_NAMES = Object.keys(ART);
