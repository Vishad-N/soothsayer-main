/*
 * The background of the Bespoke AI hero, drawn from its own sentence: "Off-the-shelf tools stop at a model.
 * We build the pipeline, the application and the operations around it, so it lives and evolves with you."
 *
 *   model        a small network at the centre, which keeps re-wiring itself
 *   pipeline     raw records stream in as scattered squares, fall into line and feed the first ring
 *   application  screens travel the second ring
 *   operations   a watched outer ring, with a sweep that checks each point as it passes
 *
 * The parts arrive once, in the order the sentence names them. It is decoration: no figures and no client data.
 */
import { seeded } from "../random";
import { createStage, monoFont, prefersReducedMotion } from "../stage";

const ICE = "170,222,239", CYAN = "0,180,216", SKY = "74,165,204", DUSK = "96,147,177", WHITE = "255,255,255";
const rgba = (c: string, a: number) => `rgba(${c},${a.toFixed(3)})`;
const TAU = Math.PI * 2;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (v: number) => 1 - Math.pow(1 - clamp(v), 3);
const smooth = (v: number) => { const x = clamp(v); return x * x * (3 - 2 * x); };

/* the rings lean back and turn a little, so they read as circling the model rather than sitting on it */
const TILT = 0.4;
const LEAN = -0.2;
const RINGS = [0.5, 0.74, 1] as const;

/* where each name sits on its ring (an angle) and which way it reads from there */
const NAMES: { text: string; ring: number; angle: number; dx: number; dy: number }[] = [
  { text: "Model", ring: -1, angle: 0, dx: 0, dy: -1 },
  { text: "Pipeline", ring: 0, angle: 2.2, dx: -1, dy: 1 },
  { text: "Application", ring: 1, angle: 0.95, dx: 1, dy: 1 },
  { text: "Operations", ring: 2, angle: -0.85, dx: 1, dy: -1 },
];

export function createSystemScene(canvas: HTMLCanvasElement) {
  const reduce = prefersReducedMotion();
  const R = seeded(29);

  /* the model: points spread evenly over a ball, each joined to its nearest neighbours */
  const NODES = Array.from({ length: 34 }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / 34, r = Math.sqrt(1 - y * y), a = i * 2.39996;
    return [r * Math.cos(a), y, r * Math.sin(a)] as const;
  });
  const near = NODES.map((p, i) => NODES.map((q, j) => ({ j, d: (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2 }))
    .filter((e) => e.j !== i).sort((a, b) => a.d - b.d).slice(0, 5).map((e) => e.j));
  /* each link lasts a while and then moves to another neighbour */
  const links = NODES.flatMap((_, i) => [0, 1].map(() => ({ from: i, pick: R(), period: 5 + R() * 6, offset: R() * 20 })));

  const records = Array.from({ length: 190 }, () => ({ start: R(), spread: R() - 0.5, phase: R() * TAU, speed: 0.055 + R() * 0.045, size: 2.2 + R() * 2.8 }));
  const packets = Array.from({ length: 26 }, (_, i) => ({ at: i / 26 + R() * 0.02, big: R() > 0.8 }));
  const screens = Array.from({ length: 5 }, (_, i) => ({ at: i / 5, bars: [0.4 + R() * 0.55, 0.3 + R() * 0.6, 0.35 + R() * 0.55] }));
  const dust = Array.from({ length: 70 }, () => ({ x: R(), y: R(), z: 0.3 + R() * 0.7, p: R() * TAU }));

  /* the whole figure follows a mouse slightly, easing toward it so it never jumps */
  let aimX = 0, aimY = 0, lookX = 0, lookY = 0, started = 0;
  const follow = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    aimX = (e.clientX / window.innerWidth - 0.5) * 2;
    aimY = (e.clientY / window.innerHeight - 0.5) * 2;
  };
  if (!reduce) window.addEventListener("pointermove", follow, { passive: true });

  const stage = createStage(canvas, {
    frame({ ctx: g, w, h }, t) {
      started ||= t;
      const T = reduce ? 9 : (t - started) / 1000;
      lookX += (aimX - lookX) * 0.045;
      lookY += (aimY - lookY) * 0.045;
      g.clearRect(0, 0, w, h);

      /* the figure takes the room to the right of the words; without that room it fades into a texture */
      const pad = clamp(w * 0.042, 20, 56);
      const wordsEnd = Math.max(0, (w - 1280) / 2) + pad + 630;
      const room = w - pad - wordsEnd;
      const compact = room < 300;
      const headroom = 92; /* clear of the header, so nothing passes behind its buttons */
      const radius = compact ? Math.min(w * 0.46, 230) : Math.min((room + 40) / 2.04, (h - headroom - 24) * 0.78, 340);
      const cx = (compact ? w * 0.74 : wordsEnd + room / 2 + 12) + lookX * 10;
      const cy = (compact ? headroom + radius * 0.62 : headroom + (h - headroom) / 2) + lookY * 7;
      const strength = compact ? 0.22 : 1;
      g.globalAlpha = 1;

      const arrive = (order: number) => ease((T - 0.15 - order * 0.45) / 0.9);
      const lean = LEAN + lookX * 0.03, tilt = TILT + lookY * 0.035;
      const cos = Math.cos(lean), sin = Math.sin(lean);
      /* a point on a ring: depth is positive toward the viewer */
      const on = (ring: number, angle: number) => {
        const x = Math.cos(angle) * radius * RINGS[ring], y = Math.sin(angle) * radius * RINGS[ring] * tilt;
        return { x: cx + x * cos - y * sin, y: cy + x * sin + y * cos, depth: Math.sin(angle) };
      };

      /* a soft light behind the model */
      const glow = g.createRadialGradient(cx, cy, 0, cx, cy, radius * 0.9);
      glow.addColorStop(0, rgba(CYAN, 0.24 * strength * arrive(0)));
      glow.addColorStop(0.45, rgba(CYAN, 0.07 * strength * arrive(0)));
      glow.addColorStop(1, rgba(CYAN, 0));
      g.fillStyle = glow;
      g.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

      /* far dust, for depth */
      for (const d of dust) {
        const x = compact ? d.x * w : wordsEnd - 60 + d.x * (w - wordsEnd + 60);
        const y = d.y * h;
        g.fillStyle = rgba(ICE, (0.1 + 0.14 * d.z) * (0.6 + 0.4 * Math.sin(T * 0.7 + d.p)) * strength);
        g.fillRect(x + lookX * 18 * d.z, y + lookY * 12 * d.z, d.z * 2, d.z * 2);
      }

      /* raw records: from loose squares on the left into one line that joins the pipeline ring */
      const entry = on(0, Math.PI);
      const origin = compact ? -20 : wordsEnd - 150;
      for (const r of records) {
        const u = (r.start + T * r.speed) % 1;
        const order = smooth(u * 1.35 - 0.15);
        const x = origin + (entry.x - origin) * u;
        const loose = r.spread * radius * 1.5 + Math.sin(T * 1.1 + r.phase) * 12;
        const y = entry.y + loose * (1 - order) + Math.sin(u * 9 + r.phase) * 3 * (1 - order);
        /* faint where they begin, near the words, and bright as they are taken in */
        const a = (compact ? 0.5 : smooth(u * 1.8)) * smooth((1 - u) * 9) * arrive(1) * strength;
        const size = r.size * (1 - order * 0.45);
        g.fillStyle = rgba(order > 0.7 ? ICE : r.size > 4 ? SKY : DUSK, Math.min(1, a * 1.15));
        if (order > 0.82) { g.beginPath(); g.arc(x, y, size * 0.62, 0, TAU); g.fill(); } else g.fillRect(x - size / 2, y - size / 2, size, size);
      }

      /* each ring is drawn in two halves, so the model sits between them */
      const ringArc = (ring: number, from: number, to: number, color: string, alpha: number, width: number, dash: number[] = [], shift = 0) => {
        if (alpha <= 0.002 || to <= from) return;
        g.beginPath();
        const steps = Math.max(8, Math.ceil((to - from) * 26));
        for (let i = 0; i <= steps; i++) {
          const p = on(ring, from + ((to - from) * i) / steps);
          if (i) g.lineTo(p.x, p.y); else g.moveTo(p.x, p.y);
        }
        g.strokeStyle = rgba(color, alpha); g.lineWidth = width; g.setLineDash(dash); g.lineDashOffset = shift; g.stroke();
        g.setLineDash([]);
      };
      const rings = (front: boolean) => {
        const base = front ? 0 : Math.PI;
        const dim = (front ? 1 : 0.45) * strength;
        for (let ring = 0; ring < 3; ring++) {
          const seen = arrive(ring + 1);
          /* the ring draws itself round as it arrives */
          const end = base + Math.PI * (front ? clamp(seen * 2) : clamp(seen * 2 - 1));
          if (ring === 0) ringArc(0, base, end, CYAN, 0.5 * dim, 1.4);
          if (ring === 1) ringArc(1, base, end, ICE, 0.3 * dim, 1);
          if (ring === 2) ringArc(2, base, end, ICE, 0.34 * dim, 1.2, [2, 7], -T * 9);
        }

        /* pipeline: packets with short tails */
        for (const p of packets) {
          const angle = (p.at * TAU + T * 0.55) % TAU;
          if (front !== angle < Math.PI) continue;
          const a = arrive(1) * dim;
          ringArc(0, angle - 0.13, angle, CYAN, 0.55 * a, p.big ? 2.4 : 1.6);
          const q = on(0, angle);
          g.fillStyle = rgba(p.big ? WHITE : ICE, 0.95 * a);
          g.beginPath(); g.arc(q.x, q.y, (p.big ? 2.8 : 1.8) * (1 + 0.25 * q.depth), 0, TAU); g.fill();
        }

        /* application: screens, larger and clearer as they come to the front */
        for (const s of screens) {
          const angle = (s.at * TAU - T * 0.16 + TAU * 8) % TAU;
          if (front !== angle < Math.PI) continue;
          const q = on(1, angle);
          const near = (q.depth + 1) / 2;
          const sw = radius * (0.13 + 0.05 * near), sh = sw * 0.7, x = q.x - sw / 2, y = q.y - sh / 2;
          const a = arrive(2) * strength * (0.35 + 0.65 * near);
          g.fillStyle = rgba("7,34,52", 0.92 * a);
          g.beginPath(); g.roundRect(x, y, sw, sh, 5); g.fill();
          g.strokeStyle = rgba(ICE, 0.55 * a); g.lineWidth = 1; g.stroke();
          g.fillStyle = rgba(ICE, 0.35 * a);
          g.fillRect(x + sw * 0.1, y + sh * 0.15, sw * 0.34, 1.5);
          s.bars.forEach((v, i) => {
            const level = v * (0.82 + 0.18 * Math.sin(T * 1.4 + i * 2 + s.at * 9));
            const bh = sh * 0.52 * level;
            g.fillStyle = rgba(i === 1 ? CYAN : SKY, 0.95 * a);
            g.fillRect(x + sw * (0.14 + i * 0.27), y + sh * 0.86 - bh, sw * 0.17, bh);
          });
        }

        /* operations: checkpoints that light as the sweep reaches them */
        const sweep = (T * 0.62) % TAU;
        const a = arrive(3) * dim;
        for (let i = 0; i < 24; i++) {
          const angle = (i / 24) * TAU;
          if (front !== angle < Math.PI) continue;
          const since = (sweep - angle + TAU) % TAU;
          const lit = reduce ? (i % 6 === 0 ? 0.6 : 0) : Math.max(0, 1 - since / 1.7);
          const q = on(2, angle);
          g.fillStyle = rgba(lit > 0.05 ? CYAN : ICE, (0.34 + 0.66 * lit) * a);
          g.beginPath(); g.arc(q.x, q.y, 1.8 + lit * 2.2, 0, TAU); g.fill();
        }
        /* the sweep itself, brightest at its head */
        for (let i = 0; i < 14; i++) {
          const from = sweep - (i + 1) * 0.07, to = sweep - i * 0.07;
          const middle = (((from + to) / 2) % TAU + TAU) % TAU;
          if (front === middle < Math.PI) ringArc(2, from, to, CYAN, (1 - i / 14) * 0.9 * a, 2.2);
        }
        if (front === sweep < Math.PI) {
          const q = on(2, sweep);
          g.fillStyle = rgba(WHITE, a); g.beginPath(); g.arc(q.x, q.y, 3.2, 0, TAU); g.fill();
        }
      };

      rings(false);

      /* the model */
      const size = radius * 0.27 * (0.86 + 0.14 * arrive(0)) * (reduce ? 1 : 1 + 0.015 * Math.sin(T * 1.3));
      const spin = T * 0.22 + lookX * 0.35, nod = 0.38 + lookY * 0.2;
      const shown = NODES.map(([x, y, z]) => {
        const x1 = x * Math.cos(spin) + z * Math.sin(spin), z1 = -x * Math.sin(spin) + z * Math.cos(spin);
        const y1 = y * Math.cos(nod) - z1 * Math.sin(nod), z2 = y * Math.sin(nod) + z1 * Math.cos(nod);
        return { x: cx + x1 * size, y: cy + y1 * size, near: (z2 + 1) / 2 };
      });
      const core = g.createRadialGradient(cx - size * 0.3, cy - size * 0.35, 0, cx, cy, size * 1.15);
      core.addColorStop(0, rgba("20,96,126", 0.85 * arrive(0) * strength));
      core.addColorStop(1, rgba("5,24,38", 0.78 * arrive(0) * strength));
      g.fillStyle = core; g.beginPath(); g.arc(cx, cy, size * 1.1, 0, TAU); g.fill();
      g.strokeStyle = rgba(ICE, 0.28 * arrive(0) * strength); g.lineWidth = 1; g.stroke();
      for (const link of links) {
        const turn = (T + link.offset) / link.period;
        const choice = near[link.from][Math.floor((link.pick + Math.floor(turn) * 0.37) * 5) % 5];
        const life = turn % 1;
        const fresh = reduce ? 0 : Math.max(0, 1 - life * 5);
        const fade = reduce ? 1 : smooth(life * 7) * smooth((1 - life) * 7);
        const a = shown[link.from], b = shown[choice];
        const depth = (a.near + b.near) / 2;
        g.strokeStyle = rgba(fresh > 0.1 ? CYAN : ICE, (0.07 + 0.4 * depth + 0.45 * fresh) * fade * arrive(0) * strength);
        g.lineWidth = 0.8 + fresh * 1.1;
        g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
      }
      shown.forEach((p, i) => {
        const spark = reduce ? 0 : Math.pow(Math.max(0, Math.sin(T * 0.9 + i * 1.7)), 14);
        g.fillStyle = rgba(spark > 0.3 ? CYAN : p.near > 0.72 ? WHITE : ICE, (0.25 + 0.75 * p.near) * arrive(0) * strength);
        g.beginPath(); g.arc(p.x, p.y, 1 + p.near * 2 + spark * 2.4, 0, TAU); g.fill();
      });

      rings(true);

      /* the names, where there is room for them */
      if (!compact) {
        g.font = monoFont(600, 12);
        g.textBaseline = "middle";
        NAMES.forEach((n, order) => {
          const a = arrive(order) * (reduce ? 1 : ease((T - 0.5 - order * 0.45) / 0.5));
          if (a <= 0.01) return;
          const p = n.ring < 0 ? { x: cx, y: cy - size * 1.1 } : on(n.ring, n.angle);
          const width = g.measureText(n.text).width + 24;
          /* a short leader from the part out to its name */
          const reachY = n.ring < 0 ? radius * 0.3 : 30;
          const ex = p.x + n.dx * 26, ey = p.y + n.dy * reachY;
          const left = clamp(n.dx < 0 ? ex - width : n.dx > 0 ? ex : ex - width / 2, 8, w - width - 8);
          const top = clamp(ey - 13, headroom - 8, h - 30);
          g.strokeStyle = rgba(ICE, 0.55 * a); g.lineWidth = 1;
          g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(n.dx ? ex : p.x, top + (n.dy < 0 ? 26 : 0)); g.stroke();
          g.fillStyle = rgba(WHITE, a); g.beginPath(); g.arc(p.x, p.y, 2.6, 0, TAU); g.fill();
          g.fillStyle = rgba("6,31,49", 0.9 * a);
          g.beginPath(); g.roundRect(left, top, width, 26, 13); g.fill();
          g.strokeStyle = rgba(n.ring === 2 ? CYAN : ICE, 0.5 * a); g.stroke();
          g.fillStyle = rgba(WHITE, a); g.textAlign = "left";
          g.fillText(n.text, left + 12, top + 13.5);
        });
      }
    },
  });

  return {
    destroy() {
      window.removeEventListener("pointermove", follow);
      stage.destroy();
    },
  };
}
