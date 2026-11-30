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
      /* the shape of a distribution with two peaks, drawn as its smooth curve over a softer copy */
      const height = (x: number) => {
        const u = x / W;
        return 24 + 52 * Math.exp(-(((u - 0.28) / 0.15) ** 2)) + 84 * Math.exp(-(((u - 0.76) / 0.12) ** 2));
      };
      const xs = range(0, W + 12, 12);
      const back = xs.map((x): Point => [x, H - Math.min(142, height(x - 60) + 24)]);
      o.push(`<path d="${path(back)} L${W} 150 L0 150Z" fill="${t}" opacity=".35"/>`);
      o.push(`<path d="${path(back)}" fill="none" stroke="${sec}" stroke-width="1.5" opacity=".55"/>`);
      o.push(`<path d="${path(xs.map((x): Point => [x, H - height(x)]))} L${W} 150 L0 150Z" fill="${t}"/>`);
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
      /* a trend with two softer readings of it above, all smooth */
      const trend = (x: number) => 94 - 32 * Math.sin((x / W) * Math.PI * 2.1) - 20 * (x / W);
      const layers: [lift: number, shift: number, op: number][] = [[28, 150, 0.2], [14, 75, 0.42], [0, 0, 1]];
      for (const [lift, shift, op] of layers) {
        const pts = range(0, W + 12, 12).map((x): Point => [x, Math.max(10, trend(x + shift) - lift)]);
        o.push(`<path d="${path(pts)} L${W} 150 L0 150Z" fill="${t}" opacity="${op}"/>`);
      }
      const above = range(0, W + 12, 12).map((x): Point => [x, Math.max(8, trend(x) - 15)]);
      o.push(`<path class="dv-draw" d="${path(above)}" fill="none" stroke="${acc}" stroke-width="2.5"/>`);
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
      /* one long, shallow sweep with a fine line following it */
      o.push(`<path d="M0 92 C 330 140, 760 36, 1440 74 L1440 150 L0 150Z" fill="${t}"/>`);
      o.push(`<path d="M0 76 C 330 124, 760 20, 1440 58" fill="none" stroke="${sec}" stroke-width="1.5" opacity=".6"/>`);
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
