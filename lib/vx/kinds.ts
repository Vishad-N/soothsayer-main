/* Moving vector backgrounds. Every drawing is generated at the exact pixel size of its box, so nothing is
   ever stretched or cropped. To add one: add its name to VxKind, a function to KIND and its placement CSS
   (.vx-name) to app/globals.css. */
import { TAU, clamp, delaunay, dot, f, len, line, path, pulse, uniqueEdges, type Edge, type Point, type Random, type Triangle } from "./geometry";
import { LAND } from "./land";
import type { Pin } from "./pins";

export type VxKind = "mesh" | "rain" | "circuit" | "city" | "tunnel" | "neural" | "sphere" | "plant" | "rings" | "grid" | "world";
export interface Box { x: number; y: number; w: number; h: number }
export interface Art {
  html?: string;
  tiles?: (Box & { html: string })[];
  tick?: (time: number, root: Element) => void;
}
export interface DrawOptions { uid: string; pins?: readonly Pin[] }
type Draw = (w: number, h: number, r: Random, variant: string, options: DrawOptions) => Art;
interface Region { x0: number; x1: number; y0: number; y1: number; s: number; inner: (x: number) => number }

/* drifting points joined by fixed edges, with packets hopping from node to node */
function drifting(r: Random, base: Point[], tris: Triangle[], edges: Edge[], { amp = 12, packets = 6, big = .12, paint = '' } = {}) {
  const ink = paint ? ` style="stroke:url(#${paint})"` : '';
  const m = base.map(() => [r() * TAU, r() * TAU, .00025 + r() * .00045, .0002 + r() * .0004, amp * (.4 + r() * .6)]);
  const next: number[][] = base.map(() => []); edges.forEach(([a, b]) => { next[a].push(b); next[b].push(a); });
  const fills = tris.filter(() => r() < .2), large = base.map(() => r() < big);
  const P = edges.length ? Array.from({ length: packets }, () => { const [a, b] = edges[r() * edges.length | 0]; return { a, b, u: r(), s: .00035 + r() * .0005 }; }) : [];
  const html = `<path class="f"/><path class="l e"${ink}/><path class="nd sm"${ink}/><path class="nd lg"${ink}/><path class="pk"/>`;
  let last = 0, el: SVGPathElement[] = [];
  let from: Element | null = null;
  const tick = (t: number, root: Element) => {
    if (from !== root) { from = root; el = ['.f', '.e', '.sm', '.lg', '.pk'].map((q) => root.querySelector<SVGPathElement>(q)!); }
    const q: Point[] = base.map((p, i) => { const k = m[i]; return [p[0] + Math.sin(t * k[2] + k[0]) * k[4], p[1] + Math.cos(t * k[3] + k[1]) * k[4]]; });
    el[0].setAttribute('d', fills.map(v => line(v.map(i => q[i])) + 'Z').join(''));
    el[1].setAttribute('d', edges.map(([a, b]) => line([q[a], q[b]])).join(''));
    el[2].setAttribute('d', q.map((p, i) => large[i] ? '' : dot(...p)).join(''));
    el[3].setAttribute('d', q.map((p, i) => large[i] ? dot(...p) : '').join(''));
    const dt = Math.min(60, last ? t - last : 16); last = t;
    el[4].setAttribute('d', P.map(k => {
      k.u += dt * k.s;
      if (k.u >= 1) { const from = k.a; k.a = k.b; const o = next[k.a].filter(i => i !== from); k.b = o.length ? o[r() * o.length | 0] : from; k.u = 0; }
      const a = q[k.a], b = q[k.b], at = (u: number): Point => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
      return line([at(Math.max(0, k.u - .28)), at(k.u)]) + dot(...at(k.u));
    }).join(''));
  };
  return { html, tick };
}

const ell = (cx: number, cy: number, rx: number, ry: number) => `M${f(cx - rx)} ${f(cy)}a${f(rx)} ${f(ry)} 0 1 0 ${f(rx * 2)} 0a${f(rx)} ${f(ry)} 0 1 0 ${f(-rx * 2)} 0`;

export const KIND: Record<VxKind, Draw> = {
  /* the triangulated network from the original site */
  mesh(w, h, r, v, { uid }) {
    const narrow = w < 760, ew = narrow ? 110 : clamp(w * .17, 120, 300), regions: Region[] = [];
    if (v === 'band') regions.push({ x0: -30, x1: w + 30, y0: Math.max(0, h * .5), y1: h + 20, s: narrow ? 70 : 92, inner: () => 0 });
    else {
      const big = v === 'left' ? [1.15, .85] : [.85, 1.15], tall = h > 900 ? 760 : h;
      regions.push({ x0: -30, x1: ew * big[0], y0: -20, y1: tall + 20, s: narrow ? 74 : 88, inner: x => clamp((x + 30) / (ew * big[0] + 30), 0, 1) });
      regions.push({ x0: w - ew * big[1], x1: w + 30, y0: h - tall - 20, y1: h + 20, s: narrow ? 74 : 88, inner: x => clamp((w + 30 - x) / (ew * big[1] + 30), 0, 1) });
    }
    const parts = regions.map((g, n) => {
      const pts: Point[] = [];
      for (let x = g.x0; x < g.x1; x += g.s) for (let y = g.y0; y < g.y1; y += g.s) {
        const p: Point = [x + r() * g.s * .85, y + r() * g.s * .85];
        if (p[0] <= g.x1 && r() > g.inner(p[0]) ** 2 * .75) pts.push(p);
      }
      if (pts.length < 3) return null;
      const tris = delaunay(pts).filter(t => Math.max(len(pts[t[0]], pts[t[1]]), len(pts[t[1]], pts[t[2]]), len(pts[t[2]], pts[t[0]])) < g.s * 2.1 && r() < .68);
      const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x = clamp(Math.floor(Math.min(...xs) - 22), 0, w), y = clamp(Math.floor(Math.min(...ys) - 22), 0, h);
      const box = { x, y, w: clamp(Math.ceil(Math.max(...xs) + 22), 0, w) - x, h: clamp(Math.ceil(Math.max(...ys) + 22), 0, h) - y };
      const paint = v === 'band' ? '' : `fade-${uid}-${n}`;
      const part = drifting(r, pts, tris, uniqueEdges(tris), { amp: 15, packets: v === 'band' ? 9 : 4, paint });
      if (paint) {   /* full strength at the page edge, faint where the text begins */
        const [from, to] = g.x0 < 0 ? [0, g.x1] : [w, g.x0], stop = (o: number, a: number) => `<stop offset="${o}" style="stop-color:var(--l);stop-opacity:${a}"/>`;
        part.html = `<linearGradient id="${paint}" gradientUnits="userSpaceOnUse" x1="${f(from)}" x2="${f(to)}" y1="0" y2="0">${stop(.3, 1)}${stop(1, .25)}</linearGradient>` + part.html;
      }
      return { ...part, box };
    }).filter((p) => p !== null);
    let from: Element | null = null, groups: Element[] = [];
    return {
      /* one drawing per cluster, no bigger than the cluster, so little of the screen repaints */
      tiles: parts.map((p, i) => ({ ...p.box, html: `<g class="m${i}">${p.html}</g>` })),
      tick(t, root) { if (from !== root.firstElementChild) { from = root.firstElementChild; groups = parts.map((_, i) => root.querySelector('.m' + i)!); } parts.forEach((p, i) => p.tick(t, groups[i])); }
    };
  },

  /* columns of data rising from the floor of a section */
  rain(w, h, r, _v, { uid }) {
    const step = w < 760 ? 22 : 28, off = (w % step) / 2 + step / 2;
    let stem = '', run = ''; const tops = ['', '', ''];
    for (let x = off, i = 0; x < w; x += step, i++) {
      const H = h * (.1 + .62 * r() ** 1.5) * (.8 + .2 * Math.sin(i / 3.1)), top = h - H;
      stem += `M${f(x)} ${f(h)}V${f(top)}`;
      tops[i % 3] += dot(x, top);
      if (r() < .3) tops[(i + 1) % 3] += dot(x, top + H * (.2 + r() * .6));
      if (r() < (w < 760 ? .55 : .32)) run += pulse(`M${f(x)} ${f(h)}V${f(top)}`, 2.6 + r() * 4, r() * 7, 130);
    }
    const id = 'rise-' + uid;   /* the columns fade out as they climb */
    const fade = `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${f(h)}" y2="${f(h * .25)}"><stop style="stop-color:var(--l)"/><stop offset="1" style="stop-color:var(--l);stop-opacity:.15"/></linearGradient>`;
    return { html: fade + path('l soft', stem, ` style="stroke:url(#${id})"`) + tops.map((d, i) => path(`nd tw t${i}`, d)).join('') + run };
  },

  /* circuit traces on one grid: straight runs, 45 degree bends, pads at the ends */
  circuit(w, h, r) {
    const g = 24, cols = Math.ceil(w / g), rows = Math.ceil(h / g), used = new Set<string>(), key = (x: number, y: number) => x + ',' + y;
    let chips = '', wires = '', pads = '', run = '', hush = '';
    const centre = (x: number, y: number) => w >= 760 && ((x - w / 2) / (w * .36)) ** 2 + ((y - h / 2) / (h * .4)) ** 2 < 1;
    const free = (x: number, y: number) => !used.has(key(x, y));
    const nChip = clamp(Math.round(cols * rows / 420), 1, 6);
    for (let c = 0; c < nChip; c++) {
      const left = c % 2 === 0, cx = left ? 1 : cols - 6, cy = 1 + (r() * Math.max(1, rows - 7) | 0);
      let ok = true; for (let x = cx - 1; x <= cx + 5; x++) for (let y = cy - 1; y <= cy + 5; y++) ok = ok && free(x, y);
      if (!ok || centre((cx + 2) * g, (cy + 2) * g)) continue;
      for (let x = cx; x <= cx + 4; x++) for (let y = cy; y <= cy + 4; y++) used.add(key(x, y));
      const X = cx * g, Y = cy * g;
      chips += `<rect class="vchip" x="${X + g / 2}" y="${Y + g / 2}" width="${g * 3}" height="${g * 3}" rx="8"/><rect class="vcore" x="${X + g * 1.25}" y="${Y + g * 1.25}" width="${g * 1.5}" height="${g * 1.5}" rx="4"/>`;
      for (let k = 1; k <= 3; k++) wires += `M${X + k * g} ${Y + g / 2}V${Y}M${X + k * g} ${Y + g * 3.5}V${Y + g * 4}M${X + g / 2} ${Y + k * g}H${X}M${X + g * 3.5} ${Y + k * g}H${X + g * 4}`;
    }
    const want = Math.round(cols * rows / 34);
    for (let i = 0, made = 0; i < want * 5 && made < want; i++) {
      const side = r(), dir = side < .45 ? 1 : side < .9 ? -1 : r() < .5 ? 1 : -1;
      let x = side < .45 ? 0 : side < .9 ? cols : r() * cols | 0, y = r() * (rows + 1) | 0;
      if (!free(x, y)) continue;
      const dy = r() < .5 ? 1 : -1, plan: [number, number, number][] = [[dir, 0, 3 + r() * 8 | 0], [dir, dy, 1 + r() * 4 | 0], [dir, 0, 2 + r() * 8 | 0]];
      const pts: Point[] = [[x, y]], mine = [key(x, y)]; let steps = 0;
      walk: for (const [sx, sy, n] of plan) {
        for (let k = 0; k < n; k++) {
          const nx = x + sx, ny = y + sy, cross = sy ? 'd' + key(x + nx, y + ny) : '';
          if (nx < 0 || nx > cols || ny < 0 || ny > rows || !free(nx, ny) || (cross && used.has(cross))) break walk;
          x = nx; y = ny; steps++; mine.push(key(x, y)); if (cross) mine.push(cross);
        }
        pts.push([x, y]);
      }
      if (steps < 4) continue;
      pts.push([x, y]); mine.forEach(k => used.add(k)); made++;
      const px = pts.map(([a, b]): Point => [a * g, b * g]).filter((p, i, a) => !i || len(p, a[i - 1]) > 0);
      const d = line(px), mid = px[px.length >> 1];
      if (centre(...mid)) { hush += d; continue; }
      wires += d;
      const ring = ([a, b]: Point) => `M${a - 4} ${b}a4 4 0 1 0 8 0a4 4 0 1 0-8 0`;
      pads += ring(px[px.length - 1]) + (px[0][0] > 0 && px[0][0] < cols * g ? ring(px[0]) : '');
      if (r() < .5) run += pulse(d, 3 + r() * 5, r() * 8, 110);
    }
    return { html: path('l hush', hush) + path('l', wires) + path('l pad', pads) + chips + run };
  },

  /* an isometric city with lit windows and traffic on its streets */
  city(w, h, r) {
    const tw = w < 760 ? 70 : 96, th = tw / 2, R = Math.max(5, Math.min(9, Math.round(h / th * .55))), y0 = h - (R - 1) * th / 2 - th * .15, maxH = Math.min(h * .5, 230);
    let streets = '';
    const k0 = Math.floor((-w * .5 - y0) / th), k1 = Math.ceil((h - y0 + w * .5) / th);
    for (let k = k0; k <= k1; k++) for (const s of [1, -1]) {
      const c = y0 + th / 2 + k * th, top = y0 - th, at = (x: number) => s * x / 2 + c;
      let a = (top - c) * 2 * s, b = (h + 4 - c) * 2 * s; if (a > b) [a, b] = [b, a];
      a = Math.max(0, a); b = Math.min(w, b); if (b - a < 40) continue;
      const d = line([[a, at(a)], [b, at(b)]]);
      streets += d;
    }
    let out = path('l soft', streets), glow = '';
    for (let row = 0; row < R; row++) for (let c = -1; c * tw <= w + tw; c++) {
      const cx = c * tw + (row % 2) * tw / 2, cy = y0 + row * th / 2, a = tw * .34, b = th * .34;
      const edge = .35 + .65 * Math.min(1, Math.abs(cx / w - .5) * 2.1), depth = 1 - row / R * .75;
      const H = r() < .14 ? 0 : (10 + r() ** 1.7 * maxH) * edge * depth;
      if (!H) { out += path('l', line([[cx - a, cy], [cx, cy - b], [cx + a, cy], [cx, cy + b]]) + 'Z'); continue; }
      const t = cy - H;
      out += path('face', line([[cx - a, cy], [cx, cy + b], [cx, t + b], [cx - a, t]]) + 'Z') +
        path('face r', line([[cx, cy + b], [cx + a, cy], [cx + a, t], [cx, t + b]]) + 'Z') +
        path('face roof', line([[cx - a, t], [cx, t - b], [cx + a, t], [cx, t + b]]) + 'Z');
      let lit = '';
      for (let y = 10; y < H - 4; y += 10) {
        if (r() < .45) { const u = .15 + r() * .35, v = u + .2 + r() * .25; lit += line([[cx + a * u, cy + b * (1 - u) - y], [cx + a * v, cy + b * (1 - v) - y]]); }
        if (r() < .25) { const u = .2 + r() * .3, v = u + .25; lit += line([[cx - a * u, cy + b * (1 - u) - y], [cx - a * v, cy + b * (1 - v) - y]]); }
      }
      out += path('win', lit);
      if (row < 4 && H > maxH * .2 && r() < .3) { const d = `M${f(cx)} ${f(t - b)}V${f(Math.max(0, t - b - 50 - r() * 90))}`; out += path('l dash', d); glow += pulse(d, 2 + r() * 3, r() * 5, 220); }
      if (row > R - 4 && r() < .3) glow += pulse(line([[cx - a, t], [cx, t - b], [cx + a, t], [cx, t + b], [cx - a, t]]), 3 + r() * 4, r() * 7, 230);
    }
    return { html: out + glow };
  },

  /* a perspective floor and ceiling rushing towards the viewer */
  tunnel(w, h, r) {
    const cx = w / 2, vy = h * .5, sp = w < 760 ? 80 : 130;
    let rays = '', run = '';
    for (let k = -Math.ceil(w / sp); k <= Math.ceil(w / sp); k++) for (const s of [1, -1]) {
      const ex = cx + k * sp * 1.6, ey = vy + s * h / 2, u = .12, d = line([[cx + (ex - cx) * u, vy + (ey - vy) * u], [ex, ey]]);
      rays += d; if (r() < .2) run += pulse(d, 1.8 + r() * 2.6, r() * 5, 150);
    }
    const N = 9;
    return {
      html: path('l soft', rays) + '<path class="l bars"/>' + run,
      tick(t, svg) {
        let d = '';
        for (let i = 0; i < N; i++) {
          const z = ((i - t / 900) % N + N) % N, y = h / 2 / (1 + z * .55);
          d += `M0 ${f(vy + y)}H${f(w)}M0 ${f(vy - y)}H${f(w)}`;
        }
        svg.querySelector('.bars')!.setAttribute('d', d);
      }
    };
  },

  /* a brain drawn as a network, with signals crossing it */
  neural(w, h, r, v) {
    const O: Point[] = [[-.5, .02], [-.49, -.1], [-.44, -.22], [-.35, -.31], [-.23, -.37], [-.08, -.4], [.08, -.39], [.23, -.35], [.36, -.27], [.45, -.17], [.5, -.04], [.49, .08], [.43, .16], [.34, .19], [.37, .25], [.3, .31], [.19, .31], [.12, .25], [.07, .23], [.07, .31], [.1, .4], [.02, .41], [-.04, .31], [-.06, .21], [-.15, .22], [-.27, .19], [-.31, .12], [-.4, .13], [-.47, .09]];
    const S = v === 'wide' ? Math.min(h * 1.18, w * .92, 1000) : Math.min(h * 1.02, w * .86, 820), cx = w * (v === 'wide' ? .5 : .52), cy = h * .5, at = ([x, y]: Point): Point => [cx + x * S, cy + y * S];
    const inside = (x: number, y: number) => { let c = false; for (let i = 0, j = O.length - 1; i < O.length; j = i++) { const a = O[i], b = O[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
    const smooth = (pts: Point[]) => { const n = pts.length; let d = ''; for (let i = 0; i < n; i++) { const p0 = pts[(i + n - 1) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n]; if (!i) d = `M${f(p1[0])} ${f(p1[1])}`; d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`; } return d + 'Z'; };
    const rim = smooth(O.map(at));
    const folds: Point[][] = [[[-.05, -.39], [-.13, -.22], [.04, -.13], [-.07, .04]], [[-.31, .11], [-.15, -.02], [.03, .05], [.2, -.07]], [[-.39, -.2], [-.24, -.26], [-.23, -.07], [-.34, -.01]], [[.15, -.35], [.07, -.2], [.27, -.19], [.21, -.07]], [[.41, -.15], [.27, -.09], [.35, .04], [.2, .09]], [[.11, .23], [.17, .09], [.33, .11], [.44, .15]], [[-.24, -.34], [-.18, -.25], [-.31, -.19], [-.22, -.13]], [[-.44, -.04], [-.34, -.1], [-.28, .03], [-.17, -.09]]];
    let creases = '', run = pulse(rim, 11, 0, 90);
    folds.forEach((c, i) => { const [a, b, e, g] = c.map(at), d = `M${f(a[0])} ${f(a[1])}C${f(b[0])} ${f(b[1])} ${f(e[0])} ${f(e[1])} ${f(g[0])} ${f(g[1])}`; creases += d; run += pulse(d, 3 + r() * 3, i * .8, 220); });
    const U: Point[] = [], gap = .062;
    for (let i = 0; i < 2600 && U.length < 130; i++) { const p: Point = [r() - .5, r() * .84 - .42]; if (inside(...p) && U.every(q => len(p, q) > gap)) U.push(p); }
    O.forEach(p => U.push([p[0] * .985, p[1] * .985]));
    const tris = delaunay(U).filter(t => Math.max(len(U[t[0]], U[t[1]]), len(U[t[1]], U[t[2]]), len(U[t[2]], U[t[0]])) < .15 && inside((U[t[0]][0] + U[t[1]][0] + U[t[2]][0]) / 3, (U[t[0]][1] + U[t[1]][1] + U[t[2]][1]) / 3));
    const net = drifting(r, U.map(at), tris, uniqueEdges(tris), { amp: S * .006, packets: 18, big: .16 });
    return { html: `<g class="web">${net.html}</g>` + path('l rim', rim) + path('l crease', creases) + run, tick: net.tick };
  },

  /* a turning sphere of cubes, echoing the sphere in the logo, shedding blocks to one side */
  sphere(w, h, r) {
    const R = Math.min(w * .3, h * .4, 215), cx = w * .56, cy = h * .5, pts: number[][] = [];
    for (let lat = -81; lat <= 81; lat += 8.5) { const c = Math.cos(lat * Math.PI / 180), n = Math.max(6, Math.round(42 * c)); for (let i = 0; i < n; i++) pts.push([c, Math.sin(lat * Math.PI / 180), (i + (lat % 2) * .25) / n * TAU, r(), r()]); }
    const cube = (x: number, y: number, s: number) => `M${f(x)} ${f(y - s)}l${f(s * .87)} ${f(s / 2)}v${f(s)}l${f(-s * .87)} ${f(s / 2)}l${f(-s * .87)} ${f(-s / 2)}v${f(-s)}ZM${f(x - s * .87)} ${f(y - s / 2)}l${f(s * .87)} ${f(s / 2)}l${f(s * .87)} ${f(-s / 2)}M${f(x)} ${f(y)}v${f(s)}`;
    let loose = '';
    for (let i = 0; i < 26; i++) { const x = cx - R * (1.05 + r() * .85), y = cy + (r() - .5) * R * 1.9; if (x > 10) loose += `<path class="l cube fl" style="--d:${f(5 + r() * 6)}s;animation-delay:${f(-r() * 9)}s" d="${cube(x, y, 3 + r() * r() * 17)}"/>`; }
    const orbit = (rx: number, ry: number, a: number) => `<g transform="rotate(${a} ${f(cx)} ${f(cy)})">${path('l soft', ell(cx, cy, rx, ry))}${pulse(ell(cx, cy, rx, ry), 9 + r() * 5, r() * 9, 80)}</g>`;
    return {
      html: loose + '<path class="vox v0"/><path class="vox v1"/><path class="vox v2"/>' + orbit(R * 1.34, R * .42, -18) + orbit(R * 1.18, R * .6, 38),
      tick(t, svg) {
        const d = ['', '', ''], a = t * .00016, ct = Math.cos(.38), st = Math.sin(.38);
        for (const [c, y0, lon, p, q] of pts) {
          const x = c * Math.sin(lon + a), z0 = c * Math.cos(lon + a), y = y0 * ct - z0 * st, z = y0 * st + z0 * ct;
          let X = cx + x * R, Y = cy - y * R; const size = R * (.012 + .022 * (z + 1) / 2) * (.7 + p * .6);
          const edge = (-.34 - x) / .66;
          if (edge > 0 && p < edge) { const go = (t * .00012 * (.4 + q) + q) % 1; X -= go * R * .75 * edge; Y += Math.sin(go * 5 + q * 9) * 9; }
          d[z < -.25 ? 0 : z < .45 ? 1 : 2] += `M${f(X - size)} ${f(Y - size)}h${f(size * 2)}v${f(size * 2)}h${f(-size * 2)}Z`;
        }
        d.forEach((v, i) => svg.querySelector('.v' + i)!.setAttribute('d', v));
      }
    };
  },

  /* a process plant: tanks, columns, pipework with flow, turning gears */
  plant(w, h, r) {
    const s = Math.min(w / 640, h / 520), tx = w - 640 * s - Math.min(20, w * .02), ty = (h - 520 * s) / 2;
    const tank = (x: number, y: number, a: number, b: number) => `<path class="l solid" d="M${x} ${y + b}V${y + 26}C${x} ${y - 8} ${x + a} ${y - 8} ${x + a} ${y + 26}V${y + b}Z"/><path class="l" d="M${x} ${y + 26}H${x + a}M${x} ${y + b - 20}H${x + a}M${x + 14} ${y + b}v22M${x + a - 14} ${y + b}v22"/><path class="l lvl" style="animation-delay:${-r() * 6}s" d="M${x + 8} ${y + b * .58}q${(a - 16) / 4} -9 ${(a - 16) / 2} 0t${(a - 16) / 2} 0"/>`;
    const column = (x: number, y: number, a: number, b: number) => `<rect class="l solid" x="${x}" y="${y}" width="${a}" height="${b}" rx="${a / 2}"/>` + path('l', Array.from({ length: 9 }, (_, i) => `M${x} ${y + 40 + i * (b - 70) / 8}h${a}`).join('') + `M${x - 12} ${y + 70}h12M${x + a} ${y + 130}h12M${x - 12} ${y + 70}V${y + b + 8}M${x - 12} ${y + b * .55}h12`);
    const gear = (x: number, y: number, R: number, n: number, dur: number) => { const pts: Point[] = []; for (let i = 0; i < n * 4; i++) { const a = i / (n * 4) * TAU, q = i % 4 < 2 ? R : R * .83; pts.push([Math.cos(a) * q, Math.sin(a) * q]); } return `<g transform="translate(${x} ${y})"><g class="spin" style="--d:${dur}s">${path('l solid', line(pts) + 'Z')}<circle class="l" r="${R * .52}"/><circle class="l" r="${R * .14}"/>${path('l', Array.from({ length: 6 }, (_, i) => { const a = i / 6 * TAU; return line([[Math.cos(a) * R * .14, Math.sin(a) * R * .14], [Math.cos(a) * R * .52, Math.sin(a) * R * .52]]); }).join(''))}</g></g>`; };
    const gauge = (x: number, y: number) => `<circle class="l solid" cx="${x}" cy="${y}" r="19"/><g transform="translate(${x} ${y})"><path class="l needle" style="animation-delay:${-r() * 5}s" d="M0 0V-13"/></g><circle class="a" cx="${x}" cy="${y}" r="3"/>`;
    const pipes = ['M150 360H188Q200 360 200 348V150Q200 138 212 138H238', 'M298 200H336Q348 200 348 212V300Q348 312 360 312H384', 'M444 392V424Q444 436 432 436H112Q100 436 100 424V412', 'M504 330H530Q542 330 542 318V96Q542 84 554 84H640', 'M268 462V482Q268 494 280 494H640', 'M0 474H88Q100 474 100 462V436'];
    let flow = ''; pipes.forEach((d, i) => flow += path('l duct', d) + `<path class="stream" style="animation-delay:${-i * .37}s" d="${d}"/>`);
    const valve = (x: number, y: number) => path('l solid', `M${x - 11} ${y - 8}L${x + 11} ${y + 8}V${y - 8}L${x - 11} ${y + 8}ZM${x} ${y}V${y - 17}M${x - 8} ${y - 17}h16`);
    let smoke = ''; for (let i = 0; i < 5; i++) smoke += `<circle class="l smoke" cx="596" cy="150" r="${7 + i}" style="animation-delay:${-i * 1.3}s"/>`;
    return { html: `<g transform="translate(${f(tx)} ${f(ty)}) scale(${s.toFixed(4)})">${path('l', 'M0 520H640M30 520v-8M610 520v-8')}${flow}${tank(50, 270, 100, 142)}${column(238, 60, 60, 402)}${tank(384, 250, 120, 142)}${path('l solid', 'M578 520L584 160H608L614 520Z')}${path('l', 'M581 220h30M580 300h32M579 380h34')}${smoke}${gear(150, 150, 54, 14, 22)}${gear(104, 214, 30, 9, -13)}${valve(200, 250)}${valve(348, 262)}${valve(270, 436)}${gauge(444, 214)}${gauge(100, 244)}${path('l', 'M444 233V250M100 263V270')}</g>` };
  },

  /* concentric dials turning against each other */
  rings(w, h, r, v) {
    const side = v === 'right' || v === 'left', cx = v === 'right' ? w * .9 : v === 'left' ? w * .1 : w / 2, cy = side ? h * .38 : h / 2;
    const R = side ? Math.min(w * .42, h * .75, 430) : Math.min(w, h) * .52;
    let out = '';
    for (let i = 1; i <= 7; i++) {
      const q = R * i / 7.4, dur = (26 + i * 9) * (i % 2 ? 1 : -1);
      out += `<g transform="translate(${f(cx)} ${f(cy)})"><g class="spin" style="--d:${dur}s"><circle class="l" r="${f(q)}" ${i % 2 ? 'stroke-dasharray="2 9"' : `stroke-dasharray="${f(q * 4.3)} ${f(q * .5)} ${f(q * 1.1)} ${f(q * .38)}"`}/>${i % 2 === 0 ? `<circle class="a" cx="${f(q)}" r="${i === 4 ? 6 : 4}"/>` : ''}</g></g>`;
    }
    let ticks = ''; for (let a = 0; a < 360; a += 4) { const c = Math.cos(a / 180 * Math.PI), s = Math.sin(a / 180 * Math.PI), l = a % 20 ? 7 : 17; ticks += line([[c * R, s * R], [c * (R + l), s * (R + l)]]); }
    return { html: out + `<g transform="translate(${f(cx)} ${f(cy)})"><g class="spin" style="--d:180s">${path('l', ticks)}</g></g>` };
  },

  /* light running along the square grid already on the section */
  grid(w, h, r) {
    let run = '';
    for (let y = 64; y < h * .8; y += 64) if (r() < .45) { const d = r() < .5 ? `M0 ${y + .5}H${f(w)}` : `M${f(w)} ${y + .5}H0`; run += pulse(d, 6 + r() * 8, r() * 14, 90); }
    for (let x = Math.ceil(w * .55 / 64) * 64; x < w; x += 64) if (r() < .4) { const d = r() < .5 ? `M${x + .5} 0V${f(h)}` : `M${x + .5} ${f(h)}V0`; run += pulse(d, 5 + r() * 7, r() * 12, 130); }
    return { html: run };
  },

  /* dotted world map with the offices on it */
  world(w, h, _r, v, { pins: given }) {
    const pins: readonly (readonly (string | number)[])[] = v === 'offices' && given ? given : [['', 42.4, -83.3], ['', 17.4, 78.35], ['', 24.45, 54.38], ['', 26.2, 50.2], ['', 29.33, 48.08]];
    const my = (la: number) => 1.25 * Math.asinh(Math.tan(.8 * la * Math.PI / 180)), yT = my(80), yB = my(-56), ratio = (yT - yB) / TAU;
    const mw = Math.min(w, h / ratio), mh = mw * ratio, ox = (w - mw) / 2, oy = (h - mh) / 2;
    const pr = (la: number, lo: number): Point => [ox + (lo + 180) / 360 * mw, oy + (yT - my(la)) / (yT - yB) * mh];
    const step = Math.max(4.2, mw / 168);
    let dots = '';
    for (let y = oy + step / 2; y < oy + mh; y += step) {
      const m = yT - (y - oy) / mh * (yT - yB), lat = Math.atan(Math.sinh(m / 1.25)) / .8 * 180 / Math.PI;
      const xs: number[] = [];
      for (const poly of LAND) for (let i = 0, j = poly.length - 2; i < poly.length; j = i, i += 2) {
        const y1 = poly[i + 1], y2 = poly[j + 1];
        if ((y1 > lat) !== (y2 > lat)) xs.push((poly[j] - poly[i]) * (lat - y1) / (y2 - y1) + poly[i]);
      }
      xs.sort((a, b) => a - b);
      for (let x = ox + step / 2, k = 0; x < ox + mw; x += step) {
        const lon = (x - ox) / mw * 360 - 180;
        while (k < xs.length && xs[k] < lon) k++;
        if (k % 2) dots += dot(x, y);
      }
    }
    let out = path('land', dots, ` style="stroke-width:${f(step * .52)}"`);
    const home = pins[v === 'offices' ? 1 : 0];
      const hq = pr(Number(home[1]), Number(home[2]));
    pins.forEach(([, la, lo], i) => {
      const p = pr(Number(la), Number(lo)), d = len(p, hq); if (d < mw * .08) return;
      const arc = `M${f(hq[0])} ${f(hq[1])}Q${f((hq[0] + p[0]) / 2)} ${f(Math.min(hq[1], p[1]) - d * .28)} ${f(p[0])} ${f(p[1])}`;
      out += path('l arc', arc) + pulse(arc, 3.6 + i * .25, i * .7, 90);
    });
    const labels = v === 'offices' && w >= 700;
    const c = document.createElement('canvas').getContext('2d')!; c.font = '700 12.5px "JetBrains Mono", monospace';
    pins.forEach(([rawName, la, lo, rawX, rawY], i) => {
      const [x, y] = pr(Number(la), Number(lo));
      out += `<circle class="ping" cx="${f(x)}" cy="${f(y)}" r="5" style="transform-origin:${f(x)}px ${f(y)}px;animation-delay:${f(-i * .45)}s"/><circle class="pin" cx="${f(x)}" cy="${f(y)}" r="${v === 'offices' ? 4.5 : 3.5}"/>`;
      if (!labels) return;
      const name = String(rawName), dx = Number(rawX), dy = Number(rawY);
        const k = Math.min(1, mw / 1050), tw = c.measureText(name).width + 22, lx = clamp(x + dx * k - (dx < 0 ? tw : 0), 2, w - tw - 2), ly = clamp(y + dy * k - 14, 2, h - 30);
      out += `<path class="lead" d="M${f(x)} ${f(y)}L${f(dx < 0 ? lx + tw : lx)} ${f(ly + 14)}"/><rect class="tag${/HQ/.test(name) ? ' hq' : ''}" x="${f(lx)}" y="${f(ly)}" width="${f(tw)}" height="28" rx="14"/><text x="${f(lx + tw / 2)}" y="${f(ly + 19)}">${name.replace(/&/g, '&amp;')}</text>`;
    });
    return { html: out };
  }
};
