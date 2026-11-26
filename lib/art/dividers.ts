/* The ten section dividers, as SVG markup in a 1440 x 150 box. The bottom edge is always solid `to`. */
import { generator } from "../random";
import { CEILING, areaPath, curvePath, curveY } from "./learning";

export const SURFACE = {
  ink: "#0F3147", deep: "#061F31", steel: "#38627E", sky: "#4AA5CC",
  ice: "#AADEEF", mist: "#EEF6FA", white: "#FFFFFF",
} as const;

export type Surface = keyof typeof SURFACE;
export type DividerKind =
  | "fan" | "histogram" | "halftone" | "contour" | "bell"
  | "signal" | "ruler" | "network" | "steps" | "learning";

type Point = [number, number];
const W = 1440, H = 150;
const n1 = (v: number) => v.toFixed(1);
const n0 = (v: number) => v.toFixed(0);
const path = (pts: Point[]) => "M" + pts.map(([x, y]) => `${n1(x)} ${n1(y)}`).join(" L");
const range = (from: number, to: number, step: number) => {
  const out: number[] = [];
  for (let v = from; v < to; v += step) out.push(v);
  return out;
};

export function dividerMarkup(kind: DividerKind, from: Surface, to: Surface): string {
  const t = SURFACE[to];
  const dark = ["ink", "deep", "steel"].includes(from) || ["ink", "deep"].includes(to);
  const acc = dark ? SURFACE.sky : SURFACE.steel;
  const sec = dark ? SURFACE.ice : SURFACE.steel;
  const r = generator(kind + from + to);
  const o: string[] = [];

  switch (kind) {
    case "fan": {
      const hist = range(0, 541, 18).map((x): Point => [x, 112 + 9 * Math.sin(x / 37) + r.uniform(-5, 5)]);
      const [x0, y0] = hist[hist.length - 1];
      for (const [top, bot, op] of [[4, 150, 0.22], [36, 138, 0.42], [68, 124, 0.7]])
        o.push(`<path d="M${x0} ${n1(y0)} C 800 ${n1(y0 - 10)}, 1100 ${top + 22}, 1440 ${top} L1440 ${bot} C 1100 ${bot}, 800 ${n1(y0 + 14)}, ${x0} ${n1(y0)}Z" fill="${t}" opacity="${op}"/>`);
      o.push(`<path d="${path(hist)} C 800 ${n1(y0 + 12)}, 1100 112, 1440 96 L1440 150 L0 150Z" fill="${t}"/>`);
      o.push(`<path d="${path(hist)}" fill="none" stroke="${acc}" stroke-width="2"/>`);
      o.push(`<path class="dv-draw" d="M${x0} ${n1(y0)} C 800 ${n1(y0 - 4)}, 1100 70, 1440 48" fill="none" stroke="${acc}" stroke-width="2" stroke-dasharray="7 7"/>`);
      o.push(`<line x1="${x0}" x2="${x0}" y1="40" y2="${n1(y0)}" stroke="${acc}" stroke-width="1.5"/><circle cx="${x0}" cy="${n1(y0)}" r="6" fill="${acc}"/>`);
      break;
    }
    case "histogram": {
      const count = 60, bw = W / count;
      for (const [layer, op, lift] of [[0, 0.35, 34], [1, 1, 0]]) {
        for (let i = 0; i < count; i++) {
          const u = i / (count - 1);
          let h = 20 + 70 * Math.exp(-(((u - 0.28) / 0.14) ** 2)) + 100 * Math.exp(-(((u - 0.76) / 0.1) ** 2));
          h = Math.min(h * r.uniform(0.82, 1.08) + lift * r.uniform(0.3, 1), 146);
          const move = layer ? "" : ` class="dv-bar" style="animation-delay:${(-(i % 11) * 0.35).toFixed(2)}s"`;
          o.push(`<rect${move} x="${n1(i * bw)}" y="${n1(H - h)}" width="${n1(bw + (layer ? 0.6 : -5))}" height="${n1(h)}" fill="${t}" opacity="${op}"/>`);
        }
      }
      break;
    }
    case "halftone": {
      const step = 18, cols = Math.floor(W / step);
      for (let row = 0; row < 7; row++) {
        const y = 18 + row * step, rad = 1.2 + (row / 6) ** 1.6 * 12;
        for (let col = -1; col < cols + 2; col++) {
          const x = col * step + ((row % 2) * step) / 2, wob = 1 + 0.45 * Math.sin(col / 7 + row);
          o.push(`<circle cx="${n0(x)}" cy="${y}" r="${n1(Math.min(rad * wob, 13))}" fill="${t}"/>`);
        }
      }
      o.push(`<rect x="0" y="128" width="${W}" height="24" fill="${t}"/>`);
      for (let i = 0; i < 34; i++) {
        const row = r.int(0, 2), col = r.int(0, cols - 1);
        o.push(`<circle class="dv-blink" cx="${n0(col * step + ((row % 2) * step) / 2)}" cy="${18 + row * step}" r="3" fill="${acc}" style="animation-delay:${(-r.uniform(0, 3)).toFixed(2)}s"/>`);
      }
      break;
    }
    case "contour": {
      [0.12, 0.22, 0.36, 0.55, 1].forEach((op, k) => {
        const base = 34 + k * 22;
        const pts = range(0, W + 12, 12).map((x): Point => [x, base + 20 * Math.sin(x / 190 + k * 0.55) + 9 * Math.sin(x / 67 - k)]);
        o.push(`<path d="${path(pts)} L${W} 150 L0 150Z" fill="${t}" opacity="${op}"/>`);
        if (k < 4) o.push(`<path d="${path(pts)}" fill="none" stroke="${sec}" stroke-width="1" opacity=".55"/>`);
      });
      break;
    }
    case "bell": {
      const y = (x: number) => 128 - 112 * Math.exp(-(((x - 980) / 190) ** 2));
      const pts = range(0, W + 8, 8).map((x): Point => [x, y(x)]);
      o.push(`<path d="${path(pts)} L${W} 150 L0 150Z" fill="${t}"/>`);
      o.push(`<path d="${path(pts.map(([x, v]): Point => [x, v - 12]))}" fill="none" stroke="${sec}" stroke-width="1.5" opacity=".6"/>`);
      o.push(`<line x1="980" x2="980" y1="0" y2="150" stroke="${acc}" stroke-width="1.5" stroke-dasharray="4 6"/>`);
      for (const s of [-2, -1, 1, 2]) {
        const x = 980 + s * 135;
        o.push(`<line x1="${x}" x2="${x}" y1="${n0(y(x) - 22)}" y2="${n0(y(x) - 4)}" stroke="${acc}" stroke-width="2"/>`);
      }
      break;
    }
    case "signal": {
      const pts: Point[] = [], smooth: Point[] = [];
      for (const x of range(0, W + 7, 7)) {
        const u = Math.min(1, x / W);
        const s = 92 - 34 * Math.sin(u * Math.PI * 2.1) - 20 * u;
        const noise = r.uniform(-1, 1) * 44 * (1 - u) ** 1.7;
        pts.push([x, Math.max(8, Math.min(146, s + noise))]);
        smooth.push([x, s - 14]);
      }
      o.push(`<path d="${path(pts)} L${W} 150 L0 150Z" fill="${t}"/>`);
      o.push(`<path class="dv-draw" d="${path(smooth)}" fill="none" stroke="${acc}" stroke-width="2.5"/>`);
      break;
    }
    case "learning": {
      /* drawn in its finished state; lib/learning-curve.ts replays how it gets there */
      /* these sit on the section above, so they follow its colour: pale on dark, darker on light */
      const above = ["ink", "deep", "steel"].includes(from) ? SURFACE.ice : SURFACE.steel;
      o.push(`<line x1="0" x2="${W}" y1="${CEILING - 6}" y2="${CEILING - 6}" stroke="${above}" stroke-width="1" stroke-dasharray="3 9" opacity=".45"/>`);
      o.push(`<path class="lc-area" d="${areaPath()}" fill="${t}"/>`);
      /* practice runs: they sit closer to the curve as it levels off */
      for (let x = 24; x < W; x += 22) {
        const spread = 30 - 22 * (x / W);
        const px = x + r.uniform(-8, 8), py = Math.max(8, curveY(px) - 7 - r.uniform(0, spread));
        o.push(`<circle class="lc-run" cx="${n0(px)}" cy="${n0(py)}" r="${n1(r.uniform(1.8, 3.4))}" fill="${r.next() > 0.7 ? above : acc}"/>`);
      }
      o.push(`<path class="lc-line" d="${curvePath()}" fill="none" stroke="${acc}" stroke-width="3.5" stroke-linecap="round"/>`);
      o.push(`<path class="lc-trace" d="${curvePath()}" fill="none" stroke="${above}" stroke-width="1.8" stroke-linecap="round" transform="translate(0 -5)"/>`);
      o.push(`<g class="lc-marker" transform="translate(1180 ${n1(curveY(1180))})"><circle r="11" fill="${acc}" opacity=".28"/><circle r="5.5" fill="${acc}" stroke="#fff" stroke-width="2"/></g>`);
      break;
    }
    case "ruler": {
      for (let i = 0; i < 145; i++) {
        const h = i % 10 === 0 ? 96 : i % 5 === 0 ? 58 : 30;
        o.push(`<rect x="${i * 10}" y="${128 - h}" width="${i % 10 === 0 ? 4 : 2}" height="${h}" fill="${t}"/>`);
      }
      o.push(`<rect x="0" y="126" width="${W}" height="26" fill="${t}"/>`);
      o.push(`<g class="dv-slide"><path d="M1010 8 l11 18 h-22z" fill="${acc}" transform="rotate(180 1010 17)"/></g>`);
      break;
    }
    case "network": {
      const nodes = range(-20, W + 100, 96).map((x): Point => [x, r.uniform(34, 116)]);
      o.push(`<path d="${path(nodes)} L${W + 80} 150 L-20 150Z" fill="${t}"/>`);
      nodes.slice(0, -2).forEach(([x, y], i) => {
        const [nx, ny] = nodes[i + 2];
        const my = Math.max(8, Math.min(y, ny) - r.uniform(10, 34));
        o.push(`<path d="M${x} ${n0(y)} L${(x + nx) / 2} ${n0(my)} L${nx} ${n0(ny)}" fill="none" stroke="${sec}" stroke-width="1" opacity=".7"/>`);
        o.push(`<circle cx="${(x + nx) / 2}" cy="${n0(my)}" r="3.5" fill="${sec}"/>`);
      });
      for (const [x, y] of nodes) o.push(`<circle cx="${x}" cy="${n0(y)}" r="7" fill="${t}" stroke="${acc}" stroke-width="2"/>`);
      break;
    }
    case "steps": {
      [[0.25, -34], [0.55, -17], [1, 0]].forEach(([op, off], k) => {
        let x = 0, y = 134 + off;
        const pts: Point[] = [[0, y]];
        while (x < W) {
          x += r.pick([60, 90, 120]);
          pts.push([Math.min(x, W), y]);
          y = Math.max(24 + off + 34, Math.min(136 + off, y + r.pick([-30, -18, -12, 14, 22]) - (x < 900 ? 6 : -4)));
          pts.push([Math.min(x, W), y]);
        }
        o.push(`<path d="${path(pts)} L${W} 150 L0 150Z" fill="${t}" opacity="${op}"/>`);
        if (k === 0) o.push(`<path d="${path(pts)}" fill="none" stroke="${sec}" stroke-width="1.5" opacity=".6"/>`);
      });
      break;
    }
  }

  /* a spark travels along every drawn line that is not already flowing */
  const lines = o.map((e) => /^<path d="([^"]+)" fill="none"/.exec(e)?.[1]).filter((d): d is string => Boolean(d));
  lines.filter((_, i) => i % Math.max(1, Math.floor(lines.length / 8)) === 0).forEach((d, i) => {
    o.push(`<path class="dv-run" d="${d}" pathLength="1000" fill="none" stroke="${SURFACE.sky}" style="animation-delay:${(-i * 1.3).toFixed(1)}s"/>`);
  });
  return o.join("");
}
