/* Small geometry and SVG path helpers shared by the background drawings. */
export type Point = [number, number];
export type Edge = [number, number];
export type Triangle = [number, number, number];
export type Random = () => number;
interface Circle { v: Triangle; x: number; y: number; r: number }

export const TAU = Math.PI * 2;
export const f = (n: number) => Math.round(n * 10) / 10;
export const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
export const rng = (seed: number): Random => { let a = seed * 2654435761 >>> 0; return () => { a = a + 0x6D2B79F5 >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
export const line = (pts: Point[]) => 'M' + pts.map((p) => f(p[0]) + ' ' + f(p[1])).join('L');
export const dot = (x: number, y: number) => `M${f(x)} ${f(y)}h.01`;
export const path = (cls: string, d: string, extra = '') => `<path class="${cls}" d="${d}"${extra}/>`;
/* a bright segment that travels the length of a path */
const beat = (s: number) => Math.round(s * 30);
export const pulse = (d: string, dur: number, delay: number, len = 60) => `<path class="p" d="${d}" pathLength="1000" style="--len:${len};--gap:${1000 - len};animation-duration:${beat(dur) / 30}s;animation-timing-function:steps(${beat(dur)});animation-delay:${-beat(delay) / 30}s"/>`;

/* Delaunay triangulation (Bowyer-Watson) so meshes share clean edges */
export function delaunay(pts: Point[]): Triangle[] {
  const n = pts.length, all: Point[] = pts.concat([[-1e5, -1e5], [1e5, -1e5], [0, 1e5]]);
  const circ = (a: number, b: number, c: number): Circle => {
    const [ax, ay] = all[a], [bx, by] = all[b], [cx, cy] = all[c];
    const d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by)) || 1e-9;
    const ux = ((ax * ax + ay * ay) * (by - cy) + (bx * bx + by * by) * (cy - ay) + (cx * cx + cy * cy) * (ay - by)) / d;
    const uy = ((ax * ax + ay * ay) * (cx - bx) + (bx * bx + by * by) * (ax - cx) + (cx * cx + cy * cy) * (bx - ax)) / d;
    return { v: [a, b, c], x: ux, y: uy, r: (ax - ux) ** 2 + (ay - uy) ** 2 };
  };
  let tris = [circ(n, n + 1, n + 2)];
  for (let i = 0; i < n; i++) {
    const [x, y] = all[i], edges = new Map<string, Edge | null>();
    tris = tris.filter((t) => {
      if ((x - t.x) ** 2 + (y - t.y) ** 2 > t.r) return true;
      for (let k = 0; k < 3; k++) { const a = t.v[k], b = t.v[(k + 1) % 3], key = a < b ? a + ':' + b : b + ':' + a; edges.set(key, edges.has(key) ? null : [a, b]); }
      return false;
    });
    edges.forEach((e) => { if (e) tris.push(circ(e[0], e[1], i)); });
  }
  return tris.filter((t) => t.v.every((v) => v < n)).map((t) => t.v);
}
export const uniqueEdges = (tris: Triangle[]) => { const m = new Map<string, Edge>(); tris.forEach((t) => { for (let k = 0; k < 3; k++) { const a = t[k], b = t[(k + 1) % 3]; m.set(a < b ? a + ':' + b : b + ':' + a, [a, b]); } }); return [...m.values()]; };
export const len = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1]);
