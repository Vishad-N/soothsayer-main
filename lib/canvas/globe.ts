/* A hand-drawn globe with the offices on it. Drag to turn it, or pick an office to fly there. */
import { createStage, monoFont, prefersReducedMotion } from "../stage";

export interface Place { name: string; lat: number; lon: number }
type Vector = [number, number, number];

export function createGlobe(cv: HTMLCanvasElement, pts: readonly Place[]) {
  const reduce = prefersReducedMotion();
  const rad = Math.PI / 180;
  let rot = pts[0].lon + 38, tilt = 28, sel = 0, spin = !reduce;
  let goal: { lat: number; lon: number } | null = null;
  let drag: [number, number] | null = null;
  const vec = (lat: number, lon: number): Vector => [Math.cos(lat * rad) * Math.cos(lon * rad), Math.cos(lat * rad) * Math.sin(lon * rad), Math.sin(lat * rad)];

  const globe = createStage(cv, { frame(s, t) {
    const g = s.ctx, R = Math.min(s.w, s.h) * .45, cx = s.w / 2, cy = s.h / 2;
    if (goal) { let d = ((goal.lon - rot + 540) % 360) - 180; rot += d * .07; tilt += (goal.lat - tilt) * .07; if (Math.abs(d) < .2) goal = null; }
    else if (spin && !drag) rot += .09;
    const proj = (v: Vector, k = 1): Vector => {
      const l = rot * rad, p = tilt * rad;
      const x1 = v[0] * Math.cos(l) + v[1] * Math.sin(l), y1 = -v[0] * Math.sin(l) + v[1] * Math.cos(l);
      const x2 = x1 * Math.cos(p) + v[2] * Math.sin(p), z2 = -x1 * Math.sin(p) + v[2] * Math.cos(p);
      return [cx + y1 * R * k, cy - z2 * R * k, x2];
    };
    g.clearRect(0, 0, s.w, s.h);
    const grd = g.createRadialGradient(cx - R * .4, cy - R * .45, R * .1, cx, cy, R);
    grd.addColorStop(0, '#38627E'); grd.addColorStop(1, '#0F3147');
    g.fillStyle = grd; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
    const curve = (fn: (u: number) => Vector, n: number, color: string, width: number) => {
      g.strokeStyle = color; g.lineWidth = width; g.beginPath(); let pen = false;
      for (let i = 0; i <= n; i++) { const [x, y, z] = fn(i / n); if (z > 0) { g[pen ? 'lineTo' : 'moveTo'](x, y); pen = true; } else pen = false; }
      g.stroke();
    };
    for (let lon = 0; lon < 360; lon += 15) curve(u => proj(vec(-85 + u * 170, lon)), 60, 'rgba(152,192,219,.28)', 1);
    for (let lat = -75; lat <= 75; lat += 15) curve(u => proj(vec(lat, u * 360)), 90, 'rgba(152,192,219,.28)', 1);
    const home = vec(pts[0].lat, pts[0].lon);
    [3, 4].forEach((j, n) => { /* arcs from headquarters to Hyderabad and the Gulf */
      const b = vec(pts[j].lat, pts[j].lon), om = Math.acos(home.reduce((a: number, v, i) => a + v * b[i], 0));
      const at = (u: number) => { const v = home.map((a, i) => (Math.sin((1 - u) * om) * a + Math.sin(u * om) * b[i]) / Math.sin(om)) as Vector; return proj(v, 1 + .16 * Math.sin(Math.PI * u)); };
      curve(at, 80, 'rgba(170,222,239,.85)', 2);
      const [x, y, z] = at(((reduce ? .5 : t / 4200) + n * .5) % 1); if (z > 0) { g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, 3.5, 0, 7); g.fill(); }
    });
    pts.forEach((p, i) => {
      const [x, y, z] = proj(vec(p.lat, p.lon)); if (z <= .05) return;
      const on = i === sel;
      if (on) { const q = reduce ? .4 : (t / 1600) % 1; g.strokeStyle = `rgba(0,180,216,${1 - q})`; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 8 + q * 24, 0, 7); g.stroke(); }
      g.fillStyle = on ? '#00B4D8' : '#AADEEF'; g.beginPath(); g.arc(x, y, on ? 8 : 4.5, 0, 7); g.fill();
      if (on) { g.font = monoFont(700, 13.5); const w = g.measureText(p.name).width; g.fillStyle = '#fff'; g.beginPath(); g.roundRect(x - w / 2 - 10, y - 42, w + 20, 26, 13); g.fill(); g.fillStyle = '#0F3147'; g.textAlign = 'center'; g.fillText(p.name, x, y - 24); }
    });
  } });

  const down = (e: PointerEvent) => { drag = [e.clientX, e.clientY]; goal = null; cv.setPointerCapture(e.pointerId); };
  const move = (e: PointerEvent) => {
    if (!drag) return;
    rot -= (e.clientX - drag[0]) * .3;
    tilt = Math.max(-60, Math.min(60, tilt + (e.clientY - drag[1]) * .3));
    drag = [e.clientX, e.clientY];
    globe.draw();
  };
  const up = () => { drag = null; };
  cv.addEventListener('pointerdown', down);
  cv.addEventListener('pointermove', move);
  cv.addEventListener('lostpointercapture', up);

  return {
    flyTo(i: number) {
      sel = i;
      goal = { lat: Math.max(-35, Math.min(45, pts[i].lat - 6)), lon: pts[i].lon };
      spin = false;
      if (reduce) { rot = goal.lon; tilt = goal.lat; goal = null; }
      globe.draw();
    },
    destroy() {
      cv.removeEventListener('pointerdown', down);
      cv.removeEventListener('pointermove', move);
      cv.removeEventListener('lostpointercapture', up);
      globe.destroy();
    },
  };
}
