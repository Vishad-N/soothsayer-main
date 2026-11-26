/* The preview beside the capability list: one small animation for each of the eight capabilities. */
import { seeded } from "../random";
import { createStage, prefersReducedMotion } from "../stage";

export function createCapabilityViz(canvas: HTMLCanvasElement) {
  const reduce = prefersReducedMotion();
  const TAU = Math.PI * 2;
  let k = 0;
  const r2 = seeded(23), D = Array.from({ length: 150 }, () => [r2(), r2(), r2()]);
  const viz = createStage(canvas, { frame(s, t) {
    const g = s.ctx, w = s.w, h = s.h, T = reduce ? 0 : t / 1000; g.clearRect(0, 0, w, h);
    const m = 34, W = w - m * 2, H = h - m * 2, X = (u: number) => m + u * W, Y = (v: number) => m + v * H;
    const dot = (x: number, y: number, r: number, c: string) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
    const line = (pts: number[][], c: string, lw = 1.5) => { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); pts.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y)); g.stroke(); };
    if (k === 0) { /* generative: tokens assembling into lines */
      for (let row = 0; row < 9; row++) { let u = 0, j = 0; while (u < .98) { const d = D[(row * 9 + j) % 150], len = .05 + d[0] * .16; if (u + len > 1) break; const on = ((T * 6) % 62) > row * 6 + j; g.fillStyle = on ? (d[1] > .85 ? '#00B4D8' : '#6093B1') : 'rgba(152,192,219,.14)'; g.beginPath(); g.roundRect(X(u), Y(row / 9) + 6, len * W - 8, 14, 7); g.fill(); u += len; j++; } }
    } else if (k === 1) { /* pattern: constellation found among noise */
      D.forEach(d => dot(X(d[0]), Y(d[1]), 2, 'rgba(152,192,219,.5)'));
      const pts = Array.from({ length: 9 }, (_, i): [number, number] => [X(.1 + i * .1), Y(.5 + .3 * Math.sin(i * 1.15 + T * .7))]);
      line(pts, '#00B4D8', 2); pts.forEach(p => dot(...p, 6, '#00B4D8'));
    } else if (k === 2) { /* predictive: fan */
      const f = (u: number) => .65 - u * .3 + .08 * Math.sin(u * 16 + T);
      g.fillStyle = 'rgba(170,222,239,.28)'; g.beginPath(); g.moveTo(X(.6), Y(f(.6))); g.lineTo(X(1), Y(f(.6) - .38)); g.lineTo(X(1), Y(f(.6) + .12)); g.fill();
      line(Array.from({ length: 61 }, (_, i) => [X(i / 100), Y(f(i / 100))]), '#fff', 2);
      g.setLineDash([6, 6]); line([[X(.6), Y(f(.6))], [X(1), Y(f(.6) - .14)]], '#00B4D8', 2.5); g.setLineDash([]); dot(X(.6), Y(f(.6)), 7, '#00B4D8');
    } else if (k === 3) { /* optimization: feasible region and moving objective */
      const poly = [[.1, .85], [.1, .3], [.42, .1], [.78, .26], [.86, .85]];
      g.fillStyle = 'rgba(170,222,239,.16)'; g.beginPath(); poly.forEach(([u, v], i) => g[i ? 'lineTo' : 'moveTo'](X(u), Y(v))); g.fill();
      line([...poly, poly[0]].map(([u, v]) => [X(u), Y(v)]), '#AADEEF');
      const q = (Math.sin(T * .8) + 1) / 2, off = .95 - q * .68;
      line([[X(0), Y(off)], [X(1), Y(off + .18)]], '#6093B1'); dot(X(.78), Y(.26), 7 + q * 6, '#00B4D8');
    } else if (k === 4) { /* unstructured: fragments sorting into columns */
      D.slice(0, 80).forEach((d, i) => { const q = (Math.sin(T * .6 - d[2]) + 1) / 2, e = q * q * (3 - 2 * q); const tx = (i % 5) / 5 + .04, ty = Math.floor(i / 5) / 16; const x = d[0] + (tx - d[0]) * e, y = d[1] + (ty - d[1]) * e; g.save(); g.translate(X(x), Y(y)); g.rotate((d[2] - .5) * 3 * (1 - e)); g.fillStyle = i % 5 === 2 ? '#00B4D8' : '#6093B1'; g.fillRect(0, 0, W * .13 * (.4 + .6 * e), 6); g.restore(); });
    } else if (k === 5) { /* nlp: arcs between words */
      const xs = [.04, .2, .34, .52, .68, .84, .96];
      xs.forEach((u, i) => { g.fillStyle = 'rgba(152,192,219,.5)'; g.beginPath(); g.roundRect(X(u) - 18, Y(.76), 36, 14, 7); g.fill(); });
      [[0, 2], [1, 2], [2, 5], [3, 4], [4, 5], [5, 6], [0, 6]].forEach(([a, b], i) => { const cx = (X(xs[a]) + X(xs[b])) / 2, rr = (X(xs[b]) - X(xs[a])) / 2; g.strokeStyle = Math.floor(T) % 7 === i ? '#00B4D8' : 'rgba(170,222,239,.55)'; g.lineWidth = Math.floor(T) % 7 === i ? 3.5 : 1.5; g.beginPath(); g.ellipse(cx, Y(.74), rr, Math.min(rr, H * .62), 0, Math.PI, TAU); g.stroke(); });
    } else if (k === 6) { /* vision: scan and boxes */
      for (let i = 0; i < 14; i++) for (let j = 0; j < 11; j++) { const v = Math.exp(-((i - 8) ** 2 + (j - 4) ** 2) / 7) + Math.exp(-((i - 3) ** 2 + (j - 8) ** 2) / 3); g.fillStyle = `rgba(152,192,219,${.1 + v * .75})`; g.fillRect(X(i / 14) + 2, Y(j / 11) + 2, W / 14 - 4, H / 11 - 4); }
      const sy = Y((T * .25) % 1); line([[X(0), sy], [X(1), sy]], '#AADEEF', 2);
      g.strokeStyle = '#00B4D8'; g.lineWidth = 3; g.strokeRect(X(6 / 14), Y(2 / 11), W * 5 / 14, H * 5 / 11); g.strokeRect(X(2 / 14), Y(7 / 11), W * 3 / 14, H * 3 / 11);
    } else { /* iot: sensors reporting to hub */
      for (let i = 0; i < 10; i++) { const a = i / 10 * TAU, x = X(.5) + Math.cos(a) * W * .42, y = Y(.5) + Math.sin(a) * H * .42; line([[x, y], [X(.5), Y(.5)]], 'rgba(152,192,219,.4)'); dot(x, y, 9, i === 3 ? '#00B4D8' : '#AADEEF'); const q = (T * .5 + i * .13) % 1; dot(x + (X(.5) - x) * q, y + (Y(.5) - y) * q, 3.5, '#fff'); }
      dot(X(.5), Y(.5), 22, '#38627E');
    }
  } });

  return {
    show(index: number) { k = index; viz.draw(); },
    destroy: viz.destroy,
  };
}
