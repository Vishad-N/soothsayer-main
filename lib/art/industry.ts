/* One line drawing per industry, in a 400 x 480 box. They take the text colour of their container. */
import type { IndustryKey } from "../data";

/* finance has its own industry page, but the case library has no finance tag */
export type SectorKey = Exclude<IndustryKey, "cross"> | "finance";

const S = 'fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"';
const n1 = (v: number) => v.toFixed(1);
const wave = (from: number, to: number, step: number, y: (x: number) => number) => {
  const out: string[] = [];
  for (let x = from; x < to; x += step) out.push(`L${x} ${n1(y(x))}`);
  return out.join(" ");
};

export function industryMarkup(key: SectorKey): string {
  const o: string[] = [];
  const gear = (cx: number, cy: number, R: number, n: number, off = 0) => {
    const pts: string[] = [];
    for (let i = 0; i < n * 4; i++) {
      const a = off + (i / (n * 4)) * Math.PI * 2, rr = i % 4 < 2 ? R : R * 0.84;
      pts.push(`${n1(cx + rr * Math.cos(a))} ${n1(cy + rr * Math.sin(a))}`);
    }
    o.push(`<path d="M${pts.join(" L")}Z" ${S}/><circle cx="${cx}" cy="${cy}" r="${(R * 0.55).toFixed(0)}" ${S}/><circle cx="${cx}" cy="${cy}" r="${(R * 0.16).toFixed(0)}" ${S}/>`);
    for (let k = 0; k < 6; k++) {
      const a = off + (k * Math.PI) / 3;
      o.push(`<line x1="${n1(cx + R * 0.16 * Math.cos(a))}" y1="${n1(cy + R * 0.16 * Math.sin(a))}" x2="${n1(cx + R * 0.55 * Math.cos(a))}" y2="${n1(cy + R * 0.55 * Math.sin(a))}" ${S}/>`);
    }
  };

  switch (key) {
    case "mfg":
      gear(150, 150, 118, 18); gear(285, 305, 82, 13, 0.12); gear(110, 350, 56, 10, 0.3);
      break;
    case "retail": {
      const box = (x: number, y: number, w: number) => {
        const h = w * 0.5;
        o.push(`<path d="M${x} ${y} l${w} ${-h} l${w} ${h} l${-w} ${h}z M${x} ${y} v${w} l${w} ${h} v${-w} M${x + w} ${y + h + w} l${w} ${-h} v${-w}" ${S}/>`);
      };
      for (const [x, y] of [[30, 300], [130, 350], [230, 300], [130, 250], [80, 175], [180, 175], [130, 90]]) box(x, y, 50);
      o.push(`<path d="M20 120 C 90 20, 260 10, 380 140" ${S} stroke-dasharray="5 7"/><circle cx="380" cy="140" r="7" fill="currentColor"/>`);
      break;
    }
    case "ins":
      for (let k = 0; k < 7; k++) {
        const m = k * 22;
        o.push(`<path d="M200 ${30 + m} C 250 ${n1(62 + m * 0.8)}, ${n1(300 - m * 0.6)} ${n1(74 + m * 0.7)}, ${n1(350 - m * 0.9)} ${n1(80 + m * 0.7)} V 210 C ${n1(348 - m * 0.9)} ${n1(310 - m * 0.5)}, 275 ${385 - m}, 200 ${n1(420 - m * 1.1)} C 125 ${385 - m}, ${n1(52 + m * 0.9)} ${n1(310 - m * 0.5)}, ${n1(50 + m * 0.9)} 210 V ${n1(80 + m * 0.7)} C ${n1(100 + m * 0.6)} ${n1(74 + m * 0.7)}, 150 ${n1(62 + m * 0.8)}, 200 ${30 + m}Z" ${S}/>`);
      }
      break;
    case "energy":
      o.push(`<path d="M140 420 L185 60 H215 L260 420 M150 340 L245 270 M155 270 L250 340 M162 215 L236 160 M164 160 L238 215 M150 340 H250 M158 272 H242 M168 190 H232 M90 110 H310 M110 160 H290 M185 60 L200 25 L215 60" ${S}/>`);
      for (const y0 of [110, 160]) {
        const ends = [[y0 === 110 ? 90 : 110, -20], [y0 === 110 ? 310 : 290, 420]];
        for (const [x0, x1] of ends) o.push(`<path d="M${x0} ${y0} Q ${(x0 + x1) / 2} ${y0 + 65} ${x1} ${y0 + 10}" ${S}/>`);
      }
      o.push(`<path d="M0 450 ${wave(0, 401, 8, (x) => 450 + 14 * Math.sin(x / 19))}" ${S}/>`);
      break;
    case "finance": {
      /* a ledger page with a rising line across it */
      o.push(`<path d="M70 40 H280 L330 90 V430 H70Z M280 40 V90 H330" ${S}/>`);
      for (let k = 0; k < 7; k++) o.push(`<path d="M100 ${130 + k * 40} H210 M240 ${130 + k * 40} H300" ${S}/>`);
      o.push('<path d="M20 400 L100 340 L165 365 L245 250 L300 270 L380 150" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round"/><circle cx="380" cy="150" r="8" fill="currentColor"/>');
      break;
    }
    case "health":
      for (let k = 1; k < 6; k++) o.push(`<circle cx="200" cy="215" r="${k * 37}" ${S} stroke-dasharray="${k * 2} ${k * 3}"/>`);
      o.push('<path d="M0 215 H110 L130 180 L155 275 L190 80 L222 320 L248 190 L265 215 H400" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round"/>');
      break;
  }
  return o.join("");
}
