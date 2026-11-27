/* The shared visual language of the eight capability scenes: one palette, soft additive light,
   glass panels, curves that can draw themselves, and the timing helpers.
   Every scene is composed on a 600 x 440 stage that index.ts scales to fit. */

export const W = 600, H = 440;
export const TAU = Math.PI * 2;

/* colours as "r,g,b", so any opacity can be asked for */
export const CYAN = "53,208,234";
export const ICE = "190,238,248";
export const WHITE = "255,255,255";
export const STEEL = "96,147,177";
export const MIST = "152,192,219";
export const TEAL = "78,226,196";
export const NIGHT = "5,24,38";

export const rgba = (rgb: string, a = 1) => `rgba(${rgb},${Math.max(0, Math.min(1, a))})`;

export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
/** How far `t` has got from `from` to `to`, between 0 and 1. */
export const span = (t: number, from: number, to: number) => clamp((t - from) / (to - from));
export const inOut = (u: number) => { const e = clamp(u); return e < .5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2; };
export const out = (u: number) => 1 - (1 - clamp(u)) ** 3;
/** Eased progress between two moments. */
export const rise = (t: number, from: number, length = .6) => out((t - from) / length);

export type Point = [number, number];
type G = CanvasRenderingContext2D;

/** What a scene draws at `t` seconds after it appeared. It returns how much of itself to show, 0 to 1. */
export type Frame = (g: G, t: number) => number;
export interface Scene {
  frame: () => Frame;
  /** The moment that best explains the scene, shown still when motion is reduced. */
  poster: number;
}

/** A repeating timeline: the local time, and an opacity that fades out before it starts again. */
export const loop = (t: number, length: number, fade = .6) => {
  const at = t % length;
  return { at, round: Math.floor(t / length), alive: 1 - span(at, length - fade, length) };
};

/* light: one soft sprite per colour, added on top of what is there */
const sprites = new Map<string, HTMLCanvasElement>();
function sprite(rgb: string) {
  let s = sprites.get(rgb);
  if (s) return s;
  s = document.createElement("canvas");
  s.width = s.height = 96;
  const c = s.getContext("2d")!, fill = c.createRadialGradient(48, 48, 0, 48, 48, 48);
  fill.addColorStop(0, rgba(rgb, 1));
  fill.addColorStop(.22, rgba(rgb, .5));
  fill.addColorStop(.55, rgba(rgb, .13));
  fill.addColorStop(1, rgba(rgb, 0));
  c.fillStyle = fill;
  c.fillRect(0, 0, 96, 96);
  sprites.set(rgb, s);
  return s;
}

export function glow(g: G, x: number, y: number, r: number, rgb = CYAN, a = 1) {
  if (a <= .004 || r <= 0) return;
  const before = g.globalAlpha;
  g.globalCompositeOperation = "lighter";
  g.globalAlpha = clamp(a);
  g.drawImage(sprite(rgb), x - r, y - r, r * 2, r * 2);
  g.globalCompositeOperation = "source-over";
  g.globalAlpha = before;
}

export function dot(g: G, x: number, y: number, r: number, colour: string | CanvasGradient) {
  if (r <= 0) return;
  g.fillStyle = colour;
  g.beginPath();
  g.arc(x, y, r, 0, TAU);
  g.fill();
}

export function ring(g: G, x: number, y: number, r: number, colour: string, width = 1, from = 0, to = TAU) {
  if (r <= 0) return;
  g.strokeStyle = colour;
  g.lineWidth = width;
  g.beginPath();
  g.arc(x, y, r, from, to);
  g.stroke();
}

export function box(g: G, x: number, y: number, w: number, h: number, r: number, fill?: string | CanvasGradient, stroke?: string, width = 1) {
  if (w <= 0 || h <= 0) return;
  g.beginPath();
  g.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2));
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (stroke) { g.strokeStyle = stroke; g.lineWidth = width; g.stroke(); }
}

/** A pane of dark glass. `lit` from 0 to 1 warms its edge and surface towards cyan. */
export function glass(g: G, x: number, y: number, w: number, h: number, r: number, a = 1, lit = 0) {
  const fill = g.createLinearGradient(x, y, x, y + h);
  fill.addColorStop(0, rgba("26,74,104", (.62 + lit * .2) * a));
  fill.addColorStop(1, rgba("8,34,53", .78 * a));
  box(g, x, y, w, h, r, fill, rgba(lit > .02 ? CYAN : MIST, (.2 + lit * .5) * a));
  const shine = g.createLinearGradient(x, y, x + w, y);
  shine.addColorStop(0, rgba(WHITE, 0));
  shine.addColorStop(.5, rgba(WHITE, (.22 + lit * .3) * a));
  shine.addColorStop(1, rgba(WHITE, 0));
  g.fillStyle = shine;
  g.fillRect(x + r, y + .5, w - r * 2, 1);
}

export function path(g: G, points: Point[], colour: string | CanvasGradient, width = 1.5, dash: number[] = [], offset = 0) {
  if (points.length < 2) return;
  g.strokeStyle = colour;
  g.lineWidth = width;
  g.lineCap = "round";
  g.lineJoin = "round";
  g.setLineDash(dash);
  g.lineDashOffset = offset;
  g.beginPath();
  points.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.stroke();
  g.setLineDash([]);
  g.lineDashOffset = 0;
}

/** The first `u` (0 to 1) of a line, by points, with the last one placed between two of them. */
export function upTo(points: Point[], u: number): Point[] {
  if (u >= 1) return points;
  if (u <= 0) return [];
  const at = u * (points.length - 1), i = Math.floor(at), f = at - i;
  const [a, b] = [points[i], points[i + 1]];
  return [...points.slice(0, i + 1), [lerp(a[0], b[0], f), lerp(a[1], b[1], f)]];
}

export const along = (points: Point[], u: number): Point => {
  const part = upTo(points, clamp(u, .0001, 1));
  return part[part.length - 1];
};

export function cubic(a: Point, b: Point, c: Point, d: Point, u: number): Point {
  const v = 1 - u;
  return [0, 1].map((k) => v * v * v * a[k] + 3 * v * v * u * b[k] + 3 * v * u * u * c[k] + u * u * u * d[k]) as Point;
}
export const curve = (a: Point, b: Point, c: Point, d: Point, steps = 48): Point[] =>
  Array.from({ length: steps + 1 }, (_, i) => cubic(a, b, c, d, i / steps));

/** A bright head with a fading tail, `u` of the way along a line. */
export function comet(g: G, points: Point[], u: number, rgb = CYAN, a = 1, tail = .22, width = 2) {
  if (u <= 0 || u >= 1 + tail) return;
  const steps = 14;
  for (let i = 0; i < steps; i++) {
    const from = u - tail * (1 - i / steps), to = u - tail * (1 - (i + 1) / steps);
    if (to <= 0 || from >= 1) continue;
    path(g, [along(points, from), along(points, to)], rgba(rgb, a * ((i + 1) / steps) ** 1.6), width);
  }
  if (u < 1) {
    const [x, y] = along(points, u);
    glow(g, x, y, width * 7, rgb, a * .9);
    dot(g, x, y, width * .95, rgba(WHITE, a));
  }
}

/** Four corner brackets around a rectangle. */
export function brackets(g: G, x: number, y: number, w: number, h: number, size: number, colour: string, width = 2) {
  for (const [cx, cy, dx, dy] of [[x, y, 1, 1], [x + w, y, -1, 1], [x + w, y + h, -1, -1], [x, y + h, 1, -1]]) {
    path(g, [[cx + dx * size, cy], [cx, cy], [cx, cy + dy * size]], colour, width);
  }
}
