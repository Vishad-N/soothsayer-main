/* The background of the industry success stories. It frames the white cards and stays out of their way:
   the industry's emblem beside the heading, courses that climb across the section, and a landscape of
   data along the foot. No words or figures. */
import { TAU, clamp, dot, f, line, path, pulse, type Point, type Random } from "./geometry";
import { ICONS } from "./nexus";
import type { Box } from "./room";

export function outcomes(w: number, h: number, r: Random, variant: string, avoid: readonly Box[]) {
  const narrow = w < 760;
  const icons = ICONS[variant] ?? ICONS.mfg;

  /* ---------- courses that climb from one side to the other ---------- */
  let courses = "";
  [[.9, .16, .3], [1.02, .36, .2], [.74, .04, .13]].forEach(([from, to, strength], i) => {
    const d = `M-30 ${f(h * from)}C${f(w * .28)} ${f(h * (from + .04))} ${f(w * .42)} ${f(h * (to + .46))} ${f(w * .62)} ${f(h * (to + .3))}S${f(w * .86)} ${f(h * (to + .08))} ${f(w + 30)} ${f(h * to)}`;
    courses += path("oc-course", d, ` style="stroke-opacity:${strength + .12}"`) + pulse(d, 7 + i * 2.5, i * 2.2, 90);
  });

  /* ---------- the data landscape: rows of points over a rolling surface, larger as they come nearer ---------- */
  const rows = narrow ? 10 : 16, top = h * .64, depth = h - top + 26;
  let land = "";
  for (let i = 0; i < rows; i++) {
    const near = i / (rows - 1), base = top + depth * near ** 1.35, gap = (narrow ? 13 : 17) + near * 17;
    const crest: Point[] = [];
    let points = "", peaks = "";
    for (let x = -10 - (i % 2) * gap / 2, k = 0; x < w + gap; x += gap, k++) {
      const swell = Math.sin(x / (150 + near * 90) + i * .42) + .6 * Math.sin(x / 83 - i * .31) + .35 * Math.sin(x / 311 + 2);
      /* the ground is highest at the sides, and lies low under the cards */
      const side = .45 + .55 * Math.min(1, Math.abs(x / w - .5) * 2);
      const y = base - swell * (10 + 24 * near) * side;
      crest.push([x, y]);
      if (swell > 1.25 && (k + i) % 3 === 0) peaks += dot(x, y); else points += dot(x, y);
    }
    const width = (1.8 + near * 2.8).toFixed(1), shine = (.38 + near * .5).toFixed(2);
    land += `<g class="oc-row" style="animation-delay:${(-i * .45).toFixed(2)}s">`
      + (i % 3 === 0 ? path("oc-ridge", line(crest), ` style="stroke-opacity:${(.18 + near * .3).toFixed(2)}"`) : "")
      + path("oc-points", points, ` style="stroke-width:${width};stroke-opacity:${shine}"`)
      + (peaks ? path(`oc-peaks tw t${i % 3}`, peaks, ` style="stroke-width:${(+width + 1.6).toFixed(1)}"`) : "")
      + "</g>";
  }

  /* ---------- the emblem: this industry's own mark, read like an instrument ---------- */
  const heading = avoid.find((b) => b.h > 34);
  const size = narrow ? 30 : clamp(w * .042, 54, 76);
  const right = Math.min(w - (narrow ? 12 : 40), w / 2 + 590);
  const cx = right - size * (narrow ? 1.1 : 1.5), cy = heading ? heading.y + heading.h / 2 : h * .18;
  const ring = (radius: number, cls: string) => `<circle class="${cls}" cx="${f(cx)}" cy="${f(cy)}" r="${f(radius)}"/>`;
  const turning = (seconds: number, art: string, back = false) =>
    `<g class="spin" style="--d:${seconds}s;transform-origin:${f(cx)}px ${f(cy)}px${back ? ";animation-direction:reverse" : ""}">${art}</g>`;
  const hex = (radius: number) => line(Array.from({ length: 6 }, (_, k): Point =>
    [cx + radius * Math.cos(k * TAU / 6 - TAU / 4), cy + radius * Math.sin(k * TAU / 6 - TAU / 4)])) + "Z";
  let marks = "";
  for (let k = 0; k < 72; k++) {
    const t = (k / 72) * TAU, from = size * 1.52, to = from + (k % 6 ? 5 : 12);
    marks += line([[cx + from * Math.cos(t), cy + from * Math.sin(t)], [cx + to * Math.cos(t), cy + to * Math.sin(t)]]);
  }
  const s = (size * .74) / 24;
  const emblem = ring(size * 1.9, "oc-glow")
    + [2.2, 3, 3.9].map((k, i) => ring(size * k, i === 1 ? "oc-ring dashed" : "oc-ring")).join("")
    + turning(60, path("oc-marks", marks))
    + turning(26, ring(size * 1.22, "oc-ring dashed") + path("oc-bead", dot(cx + size * 1.22, cy)))
    + turning(44, path("oc-bead", dot(cx - size * 2.2, cy)) + path("oc-bead", dot(cx, cy + size * 3)), true)
    + path("oc-hex", hex(size * .86)) + path("oc-hex inner", hex(size * .66))
    + `<path class="oc-icon" d="${icons[0]}" transform="translate(${f(cx - 12 * s)} ${f(cy - 12 * s)}) scale(${s.toFixed(3)})"/>`
    + `<circle class="ping" cx="${f(cx)}" cy="${f(cy)}" r="${f(size * .5)}" style="transform-origin:${f(cx)}px ${f(cy)}px"/>`;

  /* where the margins are wide, two more of the industry's things sit in them, smaller and quieter */
  const margin = (w - 1180) / 2;
  let others = "";
  if (margin > 190) {
    ([[margin * .48, h * .4, icons[1]], [w - margin * .46, h * .66, icons[2]]] as const).forEach(([x, y, icon], i) => {
      const side = size * .56, k = (side * .98) / 24;
      const around = (radius: number, cls: string) => `<circle class="${cls}" cx="${f(x)}" cy="${f(y)}" r="${f(radius)}"/>`;
      others += around(side * 2, "oc-glow") + around(side * 1.75, "oc-ring") + around(side * 2.6, "oc-ring dashed")
        + `<g class="spin" style="--d:${34 + i * 12}s;transform-origin:${f(x)}px ${f(y)}px">${path("oc-bead", dot(x + side * 1.75, y))}</g>`
        + path("oc-hex", line(Array.from({ length: 6 }, (_, n): Point => [x + side * Math.cos(n * TAU / 6 - TAU / 4), y + side * Math.sin(n * TAU / 6 - TAU / 4)])) + "Z")
        + `<path class="oc-icon" d="${icon}" transform="translate(${f(x - 12 * k)} ${f(y - 12 * k)}) scale(${k.toFixed(3)})"/>`;
    });
  }

  /* a few points of light in the margins, clear of the words */
  let stars = "";
  for (let i = 0; i < (narrow ? 14 : 46); i++) {
    const x = r() * w, y = r() * h * .68;
    if (!avoid.some((b) => x > b.x - 12 && x < b.x + b.w + 12 && y > b.y - 12 && y < b.y + b.h + 12)) stars += dot(x, y);
  }

  return path("oc-stars tw t1", stars) + courses + emblem + others + land;
}
