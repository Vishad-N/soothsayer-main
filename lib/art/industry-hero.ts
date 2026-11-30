/* One diagram per industry hero, each drawing the problem its headline names, in a 560 x 440 box on --deep.
   The markup is the finished picture. The "ha-" classes in industry.css only replay how it builds up,
   so it reads correctly with no scripts and with reduced motion. No figures: these are not client data. */
import { generator } from "../random";
import type { SectorKey } from "./industry";

export const SKY = "#4AA5CC", CYAN = "#00B4D8", ICE = "#AADEEF", DUSK = "#6093B1", WHITE = "#FFFFFF", DEEP = "#061F31";
export const HAIR = "rgba(170,222,239,.18)", PANEL = "rgba(152,192,219,.09)";

export const n = (v: number) => v.toFixed(1);
export const delay = (s: number) => `style="animation-delay:${s.toFixed(2)}s"`;
export const text = (x: number, y: number, value: string, fill: string = ICE, anchor: "start" | "middle" | "end" = "start", extra = "") =>
  `<text x="${x}" y="${y}" fill="${fill}" text-anchor="${anchor}" ${extra}>${value}</text>`;
export const box = (x: number, y: number, w: number, h: number, fill: string, extra = "") =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="10" fill="${fill}" ${extra}/>`;
export const line = (d: string, stroke: string, width = 2, extra = "") =>
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
/* a line that draws itself once */
export const drawn = (d: string, stroke: string, width: number, at: number) => line(d, stroke, width, `class="ha-draw" pathLength="1" ${delay(at)}`);
export const appear = (at: number, body: string) => `<g class="ha-in" ${delay(at)}>${body}</g>`;
const chip = (cx: number, y: number, value: string, w: number, fill: string = CYAN, ink: string = DEEP) =>
  `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="30" rx="15" fill="${fill}"/>${text(cx, y + 20, value, ink, "middle")}`;

const ART: Record<SectorKey, () => string> = {
  /* the instrument shows the problem late; the forecast shows it while there is time to act */
  mfg() {
    const r = generator("hero-mfg"), o: string[] = [];
    for (let i = 0; i <= 5; i++) o.push(line(`M20 ${80 + i * 62} H540`, HAIR, 1));
    o.push(text(20, 34, "Process reading", WHITE), line("M20 138 H540", ICE, 1.5, 'stroke-dasharray="3 7"'), text(540, 126, "Limit", ICE, "end"));
    const past: string[] = [];
    for (let x = 20; x <= 280; x += 10) past.push(`${x} ${n(330 - (x - 20) * 0.34 + Math.sin(x / 21) * 14 + r.uniform(-5, 5) * (x < 270 ? 1 : 0))}`);
    const now = +past[past.length - 1].split(" ")[1];
    o.push(drawn(`M${past.join(" L")}`, WHITE, 2.5, 0.1));
    o.push(appear(1.3, `<path d="M280 ${n(now)} C 350 ${n(now - 40)}, 420 110, 540 66 L540 160 C 430 190, 350 ${n(now + 4)}, 280 ${n(now)}Z" fill="${CYAN}" opacity=".16"/>`));
    o.push(line(`M280 ${n(now)} C 340 ${n(now - 30)}, 400 158, 450 134 S 515 100, 540 94`, CYAN, 3, 'class="ha-flow ha-loop" stroke-dasharray="9 7"'));
    o.push(line("M280 80 V390", CYAN, 1.5), `<circle cx="280" cy="${n(now)}" r="7" fill="${CYAN}"/>`, chip(280, 392, "Now", 62));
    o.push(appear(2, `<circle cx="443" cy="138" r="9" fill="none" stroke="${WHITE}" stroke-width="2"/><circle class="ha-ping ha-loop" cx="443" cy="138" r="9" fill="none" stroke="${WHITE}" stroke-width="1.5"/>${line("M443 150 V390", WHITE, 1, 'stroke-dasharray="3 5"')}${text(443, 412, "Forecast crossing", WHITE, "middle")}`));
    o.push(appear(2.5, `${line("M290 360 H433 M290 352 V368 M433 352 V368", ICE, 1.5)}${text(362, 346, "Time to act", ICE, "middle")}`));
    return o.join("");
  },

  /* every case is screened; the engineer's attention goes to the few that matter */
  energy() {
    const o: string[] = [text(20, 34, "Contingency cases", WHITE)];
    const cols = 13, rows = 8, flagged = new Set([17, 44, 58, 83, 96]);
    for (let i = 0; i < cols * rows; i++) {
      const col = i % cols, row = Math.floor(i / cols), x = 20 + col * 40.4, y = 60 + row * 36;
      o.push(box(x, y, 33, 29, PANEL, `stroke="${HAIR}"`));
      if (!flagged.has(i)) o.push(`<circle class="ha-in" cx="${n(x + 16.5)}" cy="${y + 14.5}" r="4" fill="${DUSK}" ${delay(0.2 + col * 0.13)}/>`);
      else o.push(appear(0.5 + col * 0.13, `${box(x, y, 33, 29, CYAN)}<circle cx="${n(x + 16.5)}" cy="${y + 14.5}" r="4.5" fill="${DEEP}"/>`), `<rect class="ha-ping ha-loop" x="${n(x)}" y="${y}" width="33" height="29" rx="10" fill="none" stroke="${CYAN}" stroke-width="1.5" ${delay(2.2 + (i % 5) * 0.3)}/>`);
    }
    o.push(`<rect class="ha-scan ha-loop" x="18" y="52" width="3" height="296" rx="1.5" fill="${ICE}" opacity=".8"/>`);
    o.push(`<circle cx="28" cy="388" r="5" fill="${DUSK}"/>${text(44, 393, "Screened by the model")}`);
    o.push(box(300, 374, 28, 24, CYAN), text(340, 393, "For an engineer", WHITE));
    return o.join("");
  },

  /* a bet on demand: the forecast and its range against last year's plan */
  retail() {
    const r = generator("hero-retail"), o: string[] = [text(20, 34, "Demand, one item at one location", WHITE)];
    for (let i = 0; i <= 4; i++) o.push(line(`M20 ${100 + i * 65} H540`, HAIR, 1));
    const level = (i: number) => 150 + 62 * Math.sin(i / 2.1) + i * 5;
    const mid: string[] = [], plan: string[] = [], top: string[] = [], low: string[] = [];
    for (let i = 0; i < 16; i++) {
      const x = 28 + i * 33, future = i >= 9, h = level(i) + (future ? 0 : r.uniform(-18, 18));
      if (!future) o.push(`<rect class="ha-grow" x="${x}" y="${n(360 - h)}" width="21" height="${n(h)}" rx="3" fill="${DUSK}" ${delay(i * 0.07)}/>`);
      else {
        const spread = 14 + (i - 9) * 8, y = 360 - level(i);
        mid.push(`${x + 10} ${n(y)}`); top.push(`${x + 10} ${n(y - spread)}`); low.unshift(`${x + 10} ${n(y + spread)}`);
      }
      plan.push(`${x + 10} ${n(360 - (150 + 48 * Math.sin((i - 2.4) / 2.1) + i * 1.5))}`);
    }
    o.push(appear(0.9, line(`M${plan.join(" L")}`, ICE, 1.5, 'stroke-dasharray="2 6" opacity=".8"')));
    o.push(appear(1.2, `<path d="M${top.join(" L")} L${low.join(" L")}Z" fill="${CYAN}" opacity=".2"/>`), drawn(`M${mid.join(" L")}`, CYAN, 3, 1.3));
    o.push(line("M320 66 V360", CYAN, 1.5), chip(320, 366, "Now", 62));
    o.push(line("M24 420 H54", CYAN, 3), text(64, 425, "Forecast and range", WHITE), line("M300 420 H330", ICE, 1.5, 'stroke-dasharray="2 6"'), text(340, 425, "Last year's plan"));
    return o.join("");
  },

  /* documents are matched on arrival; only the one that disagrees reaches a person */
  finance() {
    const o: string[] = [text(20, 34, "Arriving", WHITE), text(540, 34, "Ledger", WHITE, "end")];
    const rows = ["Invoice", "Purchase order", "Remittance", "Sales order", "Invoice"];
    rows.forEach((name, i) => {
      const y = 62 + i * 66, odd = i === 3;
      o.push(box(20, y, 190, 48, PANEL, `stroke="${odd ? WHITE : HAIR}"`), text(40, y + 30, name, odd ? WHITE : ICE));
      o.push(box(350, y, 190, 48, PANEL, `stroke="${HAIR}"`), line(`M372 ${y + 18} H480 M372 ${y + 31} H444`, DUSK, 4));
      if (!odd) o.push(drawn(`M210 ${y + 24} C 260 ${y + 24}, 300 ${y + 24}, 350 ${y + 24}`, CYAN, 2.5, 0.35 + i * 0.35), appear(0.9 + i * 0.35, `<circle cx="280" cy="${y + 24}" r="13" fill="${CYAN}"/>${line(`M274 ${y + 24} l4.5 4.5 l8 -9`, DEEP, 2.5)}`));
      else o.push(appear(2, `${line(`M210 ${y + 24} H262`, WHITE, 2, 'stroke-dasharray="4 5"')}<circle cx="280" cy="${y + 24}" r="13" fill="${WHITE}"/>${line(`M280 ${y + 18} v7 M280 ${y + 30} v.5`, DEEP, 2.8)}<circle class="ha-ping ha-loop" cx="280" cy="${y + 24}" r="13" fill="none" stroke="${WHITE}" stroke-width="1.5"/>`));
    });
    o.push(appear(2.5, `${line("M115 308 C 115 420, 190 408, 232 408", WHITE, 1.5, 'stroke-dasharray="3 5"')}${chip(318, 393, "Exception: to a person", 214, WHITE)}`));
    return o.join("");
  },

  /* scattered evidence becomes one file that has been read and cross-checked */
  ins() {
    const o: string[] = [text(20, 34, "As it arrives", WHITE)];
    const parts: [string, number, number, number][] = [["PDF", 22, 66, -5], ["Scan", 54, 144, 4], ["Photograph", 20, 222, -3], ["Free text", 48, 300, 5]];
    parts.forEach(([name, x, y, turn], i) => {
      o.push(`<g transform="rotate(${turn} ${x + 66} ${y + 28})">${box(x, y, 132, 56, PANEL, `stroke="${HAIR}"`)}${text(x + 16, y + 24, name)}${line(`M${x + 16} ${y + 40} H${x + 100}`, DUSK, 4)}</g>`);
      o.push(drawn(`M${x + 140} ${y + 28} C 250 ${y + 28}, 250 205, 300 205`, SKY, 2, 0.2 + i * 0.25));
    });
    o.push(box(300, 66, 240, 292, "rgba(152,192,219,.12)", `stroke="${ICE}" stroke-opacity=".45"`), text(322, 100, "One checked file", WHITE));
    ["Identity", "Dates", "Amounts", "Coverage", "Evidence"].forEach((name, i) => {
      const y = 126 + i * 44, odd = i === 2;
      o.push(line(`M322 ${y + 24} H518`, HAIR, 1));
      o.push(appear(1.3 + i * 0.22, `${text(322, y + 12, name, odd ? WHITE : ICE)}<circle cx="508" cy="${y + 7}" r="10" fill="${odd ? WHITE : CYAN}"/>${odd ? line(`M508 ${y + 2} v6 M508 ${y + 12} v.4`, DEEP, 2.4) : line(`M503 ${y + 7} l3.6 3.6 l6.4 -7`, DEEP, 2.2)}`));
    });
    o.push(appear(2.7, `${line("M420 358 V386", WHITE, 1.5, 'stroke-dasharray="3 5"')}${chip(420, 390, "Routed to a person", 186, WHITE)}`), appear(2.9, text(20, 409, "One field does not agree")));
    return o.join("");
  },

  /* the logs the system already keeps, read back as where the time goes */
  health() {
    const o: string[] = [text(20, 34, "Record system log", WHITE)];
    ["View", "Note", "Order", "Note", "View", "Note"].forEach((name, i) => {
      const y = 58 + i * 34;
      o.push(appear(0.15 + i * 0.16, `<circle cx="28" cy="${y + 12}" r="5" fill="${name === "Note" ? CYAN : DUSK}"/>${text(46, y + 17, name, name === "Note" ? WHITE : ICE)}${line(`M120 ${y + 12} H${200 + ((i * 47) % 90)}`, DUSK, 4)}`));
    });
    o.push(line("M20 270 H540", HAIR, 1), text(20, 304, "Time by unit", WHITE));
    ([["Unit A", 250], ["Unit B", 190], ["Unit C", 296]] as const).forEach(([name, w], i) => {
      const y = 322 + i * 34;
      o.push(text(20, y + 15, name), box(104, y, 436, 20, PANEL), `<rect class="ha-widen" x="104" y="${y}" width="${w}" height="20" rx="10" fill="${CYAN}" ${delay(1.2 + i * 0.2)}/>`);
    });
    o.push(`<circle cx="338" cy="299" r="5" fill="${CYAN}"/>`, text(352, 304, "Documentation"));
    o.push(drawn("M330 74 C 420 90, 430 190, 360 250", SKY, 2, 1), appear(2, line("M358 237 L359 252 L374 247", SKY, 2)), appear(2.2, chip(486, 128, "Read back", 108)));
    return o.join("");
  },
};

export const industryHeroMarkup = (key: SectorKey) => ART[key]();
