/* The home hero: one set of points arranged three ways (explain, predict, optimize). */
import { seeded } from "../random";
import { createStage, monoFont, prefersReducedMotion, type Size } from "../stage";

interface Rect { x: number; y: number; w: number; h: number }
interface Particle { u: number; g: number; g2: number; a: number; c: number; x: number; y: number; vx: number; vy: number; k: number }
type Pair = [number, number];

export function createTriptych({ canvas: cv, verbs, hero: heroEl, onDrag }: {
  canvas: HTMLCanvasElement;
  /** The headline buttons: the drawing starts to the right of them on wide screens. */
  verbs: HTMLElement;
  /** The whole hero section, which receives the pointer. */
  hero: HTMLElement;
  /** Called when the visitor moves "now" on the forecast. */
  onDrag: () => void;
}) {
  const reduce = prefersReducedMotion();
  const TAU = Math.PI * 2;
  const R = seeded(7), N = 560;
  const gauss = () => Math.sqrt(-2 * Math.log(R() + 1e-9)) * Math.cos(TAU * R());
  const P = Array.from({ length: N }, (_, i) => ({ u: R(), g: gauss(), g2: gauss(), a: R() * TAU, c: i % 4, x: 0, y: 0, vx: 0, vy: 0, k: .006 + R() * .012 }));
  const COL = ['#00B4D8', '#AADEEF', '#6093B1', '#FFFFFF'];
  let mode = 0, nowT = .55, born = false;
  let box: Rect = { x: 0, y: 0, w: 160, h: 160 };

  const area = (s: Size): Rect => {
    if (s.w <= 900) return { x: 16, y: 20, w: s.w - 32, h: s.h - 50 };
    const left = verbs.getBoundingClientRect().left - cv.getBoundingClientRect().left;
    /* clear whichever runs furthest: a headline button or the paragraph under it */
    const widths = Array.from(verbs.querySelectorAll('button'), (b) => b.offsetWidth + 18);
    widths.push((verbs.nextElementSibling as HTMLElement | null)?.offsetWidth ?? 0);
    const x = Math.max(left + Math.max(...widths), s.w * .46) + 40;
    return { x, y: 112, w: Math.max(160, s.w - x - 40), h: Math.max(160, s.h - 290) };
  };
  /* the headline width changes once the webfont lands, so measure again then */
  document.fonts.ready.then(() => { if (cv.clientWidth >= 80) box = area({ w: cv.clientWidth, h: cv.clientHeight }); });
  const obs = (u: number) => .62 - u * .28 + .1 * Math.sin(u * 17) + .05 * Math.sin(u * 41 + 1);
  const centres: Pair[] = [[.24, .27], [.74, .2], [.34, .75], [.76, .66]];
  const OPT: Pair = [.66, .42];

  function target(p: Particle, i: number, t: number): [number, number, string] {
    const b = box;
    if (mode === 0) {
      const c = centres[p.c];
      return [b.x + (c[0] + p.g * .062 + Math.cos(t / 2600 + p.a) * .006) * b.w, b.y + (c[1] + p.g2 * .065) * b.h, COL[p.c]];
    }
    if (mode === 1) {
      if (p.u < nowT) return [b.x + p.u * b.w, b.y + (obs(p.u) + p.g * .014) * b.h, '#FFFFFF'];
      const d = p.u - nowT, end = obs(nowT);
      const y = end - d * .3 + p.g * (.012 + d * .22) + .025 * Math.sin(d * 18);
      return [b.x + p.u * b.w, b.y + y * b.h, Math.abs(p.g) < .75 ? '#00B4D8' : '#AADEEF'];
    }
    if (i < 70) { /* search paths walking downhill to the optimum */
      const path = i % 7, s = (i / 70 * 7) % 1, a0 = path / 7 * TAU + .4;
      const rr = .52 * Math.pow(1 - s, 1.25), a = a0 + s * 2.4;
      return [b.x + (OPT[0] + Math.cos(a) * rr) * b.w, b.y + (OPT[1] + Math.sin(a) * rr * .85) * b.h, '#00B4D8'];
    }
    const ring = 1 + (i % 7), r = ring * .068, a = p.a + t / (9000 + ring * 1800) * (ring % 2 ? 1 : -1);
    const wob = 1 + .13 * Math.sin(3 * a + ring);
    return [b.x + (OPT[0] + Math.cos(a) * r * wob) * b.w, b.y + (OPT[1] + Math.sin(a) * r * wob * .85) * b.h, ring < 3 ? '#AADEEF' : '#6093B1'];
  }

  const hero = createStage(cv, {
    resize(s) { box = area(s); if (!born) { born = true; P.forEach((p, i) => { if (reduce) { const [x, y] = target(p, i, 0); p.x = x; p.y = y; } else { p.x = box.x + R() * box.w; p.y = box.y + R() * box.h; } }); } },
    frame(s, t) {
      const g = s.ctx, b = box; g.clearRect(0, 0, s.w, s.h);
      g.strokeStyle = 'rgba(152,192,219,.14)'; g.lineWidth = 1;
      for (let i = 0; i <= 10; i++) { const x = b.x + i / 10 * b.w; g.beginPath(); g.moveTo(x, b.y); g.lineTo(x, b.y + b.h); g.stroke(); }
      for (let j = 0; j <= 6; j++) { const y = b.y + j / 6 * b.h; g.beginPath(); g.moveTo(b.x, y); g.lineTo(b.x + b.w, y); g.stroke(); }
      g.font = monoFont(600, 12.5);
      if (mode === 0) {
        centres.forEach((c, i) => { g.strokeStyle = COL[i]; g.globalAlpha = .55; g.setLineDash([3, 6]); g.beginPath(); g.ellipse(b.x + c[0] * b.w, b.y + c[1] * b.h, b.w * .155, b.h * .165, 0, 0, TAU); g.stroke(); });
        g.setLineDash([]); g.globalAlpha = 1;
      }
      if (mode === 1) {
        const nx = b.x + nowT * b.w, ey = obs(nowT);
        [[.5, .10], [.3, .16], [.15, .2]].forEach(([k, al]) => {
          g.fillStyle = `rgba(170,222,239,${al})`; g.beginPath();
          const pts: [number, number, number][] = []; for (let u = nowT; u <= 1.001; u += .02) { const d = u - nowT; pts.push([b.x + u * b.w, ey - d * .3 + .025 * Math.sin(d * 18), .012 + d * k * 1.2]); }
          pts.forEach(([x, y, w], i) => g[i ? 'lineTo' : 'moveTo'](x, b.y + (y - w) * b.h));
          pts.reverse().forEach(([x, y, w]) => g.lineTo(x, b.y + (y + w) * b.h)); g.fill();
        });
        g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath();
        for (let u = 0; u <= nowT; u += .006) g[u ? 'lineTo' : 'moveTo'](b.x + u * b.w, b.y + obs(u) * b.h); g.stroke();
        g.strokeStyle = '#00B4D8'; g.beginPath(); g.moveTo(nx, b.y); g.lineTo(nx, b.y + b.h); g.stroke();
        g.fillStyle = '#00B4D8'; g.beginPath(); g.arc(nx, b.y + ey * b.h, 8, 0, TAU); g.fill();
        g.beginPath(); g.roundRect(nx - 24, b.y - 4, 48, 24, 12); g.fill();
        g.fillStyle = '#0F3147'; g.textAlign = 'center'; g.fillText('Now', nx, b.y + 13);
        g.fillStyle = '#BBD6E4'; g.textAlign = 'right'; g.fillText('Observed', nx - 34, b.y + 13); g.textAlign = 'left'; g.fillText('Forecast', nx + 34, b.y + 13);
      }
      P.forEach((p, i) => {
        const [tx, ty, c] = target(p, i, t);
        if (reduce) { p.x = tx; p.y = ty; } else { p.vx = (p.vx + (tx - p.x) * p.k) * .84; p.vy = (p.vy + (ty - p.y) * p.k) * .84; p.x += p.vx; p.y += p.vy; }
        g.fillStyle = c; g.globalAlpha = mode === 1 && p.u < nowT ? .55 : .9;
        g.beginPath(); g.arc(p.x, p.y, mode === 2 && i < 70 ? 3.2 : 2.1, 0, TAU); g.fill();
      });
      g.globalAlpha = 1;
      if (mode === 2) {
        const x = b.x + OPT[0] * b.w, y = b.y + OPT[1] * b.h;
        g.fillStyle = '#00B4D8'; g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 6 : 15, a = i * TAU / 10 - TAU / 4; g[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * r, y + Math.sin(a) * r); } g.fill();
      }
    }
  });

  const move = (e: PointerEvent) => {
    if (mode !== 1) return;
    const r = cv.getBoundingClientRect(), u = (e.clientX - r.left - box.x) / box.w, y = e.clientY - r.top;
    if (u > 0 && u < 1 && y > box.y && y < box.y + box.h) { onDrag(); nowT = Math.max(.18, Math.min(.86, u)); hero.draw(); }
  };
  heroEl.addEventListener('pointermove', move);

  return {
    setMode(next: number) { mode = next; cv.style.cursor = next === 1 ? 'ew-resize' : 'default'; hero.draw(); },
    destroy() { heroEl.removeEventListener('pointermove', move); hero.destroy(); },
  };
}
