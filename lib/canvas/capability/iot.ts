/* IoT and big data: a plant drawn as an isometric digital twin. Sensors send readings along the floor to a hub,
   live signals rise above it, and when one machine drifts its stream shows it at once. */
import { seeded } from "../../random";
import { CYAN, ICE, MIST, TAU, WHITE, along, box, brackets, comet, curve, dot, glass, glow, loop, path, rgba, ring, rise, span, upTo, type Point, type Scene } from "./kit";

type G = CanvasRenderingContext2D;
const ALERT = "255,190,92"; /* used only for the machine that needs attention */
const S = 31, OX = 300, OY = 283;
const iso = (x: number, y: number, z = 0): Point => [OX + (x - y) * .866 * S, OY + (x + y) * .46 * S - z * S];

function face(g: G, points: Point[], fill: string, stroke: string) {
  g.beginPath();
  points.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.closePath();
  g.fillStyle = fill;
  g.fill();
  g.strokeStyle = stroke;
  g.lineWidth = 1;
  g.stroke();
}

function block(g: G, x: number, y: number, w: number, d: number, h: number, z: number, edge: string, a: number) {
  const p = (dx: number, dy: number, dz: number) => iso(x + dx * w / 2, y + dy * d / 2, z + dz * h);
  face(g, [p(-1, 1, 0), p(1, 1, 0), p(1, 1, 1), p(-1, 1, 1)], rgba("20,62,90", .96 * a), rgba(edge, .55 * a));
  face(g, [p(1, -1, 0), p(1, 1, 0), p(1, 1, 1), p(1, -1, 1)], rgba("12,44,67", .96 * a), rgba(edge, .55 * a));
  face(g, [p(-1, -1, 1), p(1, -1, 1), p(1, 1, 1), p(-1, 1, 1)], rgba("42,100,132", .96 * a), rgba(edge, .85 * a));
}

function tank(g: G, x: number, y: number, radius: number, h: number, edge: string, a: number, level: number) {
  const [cx, base] = iso(x, y), rx = radius * S, ry = rx * .53, top = base - h * S;
  const side = g.createLinearGradient(cx - rx, 0, cx + rx, 0);
  side.addColorStop(0, rgba("28,76,106", .97 * a));
  side.addColorStop(.35, rgba("54,116,148", .97 * a));
  side.addColorStop(1, rgba("10,40,62", .97 * a));
  g.fillStyle = side;
  g.beginPath();
  g.ellipse(cx, base, rx, ry, 0, 0, Math.PI);
  g.lineTo(cx - rx, top);
  g.ellipse(cx, top, rx, ry, 0, Math.PI, TAU);
  g.closePath();
  g.fill();
  path(g, [[cx - rx, base], [cx - rx, top]], rgba(edge, .55 * a), 1);
  path(g, [[cx + rx, base], [cx + rx, top]], rgba(edge, .55 * a), 1);
  const hoop = (at: number, alpha: number, width = 1) => { g.strokeStyle = rgba(edge, alpha * a); g.lineWidth = width; g.beginPath(); g.ellipse(cx, at, rx, ry, 0, 0, Math.PI); g.stroke(); };
  hoop(base, .55);
  hoop(base - h * S * level, .95, 1.8);
  g.fillStyle = rgba("52,112,144", .97 * a);
  g.strokeStyle = rgba(edge, .85 * a);
  g.lineWidth = 1;
  g.beginPath();
  g.ellipse(cx, top, rx, ry, 0, 0, TAU);
  g.fill();
  g.stroke();
}

/* floor position, height of the sensor, and which of the three signals it feeds */
const MACHINES = [
  { x: -3.5, y: -1.1, z: 2.3, feed: 0 }, { x: -1.2, y: -3.5, z: 1.5, feed: 0 }, { x: 2, y: -3.1, z: 2.75, feed: 1 },
  { x: 3.4, y: .2, z: 1.35, feed: 2 }, { x: 1.1, y: 3.4, z: 1.9, feed: 2 }, { x: -3.1, y: 2.4, z: 1.15, feed: 1 },
];
const SICK = 2;
const PANELS = [{ x: 30, y: 30 }, { x: 218, y: 14 }, { x: 406, y: 30 }];
const PW = 164, PH = 80;

export const iot: Scene = {
  poster: 7.2,
  frame() {
    const rand = seeded(83);
    const routes = MACHINES.map((m): Point[] => {
      /* along the floor in two straight runs, ending at the edge of the hub */
      const first = Math.abs(m.x) > Math.abs(m.y);
      const corner: [number, number] = first ? [m.x * .5, m.y] : [m.x, m.y * .5];
      const inner: [number, number] = first ? [m.x * .5, 0] : [0, m.y * .5];
      return [[m.x, m.y], corner, inner, [0, 0]].map(([x, y]) => iso(x, y));
    });
    const seeds = PANELS.map(() => [rand() * 9, rand() * 9]);
    const air = Array.from({ length: 36 }, () => ({ x: rand() * 8 - 4, y: rand() * 8 - 4, s: .2 + rand() * .5, p: rand() }));

    return (g, t) => {
      const { at, alive } = loop(t, 12);
      const alarm = rise(at, 6, .5) * (1 - span(at, 10.2, 11));
      const reading = (panel: number, when: number) => {
        const [a, b] = seeds[panel];
        const calm = Math.sin(when * 2.3 + a) * .34 + Math.sin(when * 5.1 + b) * .16 + Math.sin(when * 11 + a * b) * .07;
        const since = (((when % 12) + 12) % 12) - 6;
        return panel === 1 && since > 0 && since < 3.2 ? calm * .5 + Math.sin(Math.min(1, since * 1.5) * Math.PI / 2) * .78 * (1 - span(since, 2.4, 3.2)) + Math.sin(since * 19) * .12 : calm - .12;
      };

      /* the floor */
      glow(g, OX, OY, 240, CYAN, .14);
      for (let i = -5; i <= 5; i++) {
        const a = rise(at, (i + 5) * .035, .5), outer = Math.abs(i) === 5;
        path(g, upTo([iso(i, -5), iso(i, 5)], a), rgba(MIST, outer ? .42 : .13), 1);
        path(g, upTo([iso(-5, i), iso(5, i)], a), rgba(MIST, outer ? .42 : .13), 1);
      }
      face(g, [iso(-5, 5, 0), iso(5, 5, 0), iso(5, 5, -.3), iso(-5, 5, -.3)], rgba("8,34,53", .9), rgba(MIST, .28));
      face(g, [iso(5, -5, 0), iso(5, 5, 0), iso(5, 5, -.3), iso(5, -5, -.3)], rgba("6,26,42", .9), rgba(MIST, .28));
      /* a pulse spreads from the hub */
      for (let k = 0; k < 2; k++) {
        const u = (t * .28 + k * .5) % 1, d = u * 5;
        path(g, [iso(-d, -d), iso(d, -d), iso(d, d), iso(-d, d), iso(-d, -d)], rgba(CYAN, .3 * (1 - u)), 1.2);
      }

      /* conduits and the readings travelling along them */
      routes.forEach((line, i) => {
        const laid = rise(at, .8 + i * .1, .9), bad = i === SICK && alarm > .05;
        path(g, upTo(line, laid), rgba(CYAN, .12), 6);
        path(g, upTo(line, laid), rgba(bad ? ALERT : CYAN, .5), 1.3);
        if (at < 1.8) return;
        for (let k = 0; k < 2; k++) comet(g, line, (t * (bad ? .85 : .42) + i * .17 + k * .5) % 1.25, bad ? ALERT : CYAN, .95 * rise(at, 1.8, .5), .2, 1.8);
      });

      /* machines and hub, far ones first */
      const solids = [...MACHINES.map((m, i) => ({ ...m, i })), { x: 0, y: 0, z: 0, i: -1, feed: 0 }].sort((a, b) => a.x + a.y - (b.x + b.y));
      solids.forEach((m) => {
        const up = rise(at, .35 + (m.i + 1) * .12, .7);
        if (up <= 0) return;
        const bad = m.i === SICK && alarm > .05;
        const edge = bad ? ALERT : ICE;
        if (bad) glow(g, ...iso(m.x, m.y, 1), 80, ALERT, .55 * alarm * (.75 + .25 * Math.sin(t * 7)));
        if (m.i === -1) {
          glow(g, ...iso(0, 0, 1.2), 70, CYAN, .6 * up);
          block(g, 0, 0, 1.7, 1.7, .3 * up, 0, CYAN, up);
          for (let k = 0; k < 4; k++) block(g, 0, 0, 1.15, 1.15, .22 * up, .42 + k * .36 * up + Math.sin(t * 2.4 - k * .8) * .035, CYAN, up);
          const [hx, hy] = iso(0, 0, 2.15 * up);
          glow(g, hx, hy, 30, WHITE, .8 * up);
          dot(g, hx, hy, 4, rgba(WHITE, up));
        } else if (m.i === 0) {
          tank(g, m.x, m.y, .72, 2.1 * up, edge, up, .55 + Math.sin(t * .9) * .18);
        } else if (m.i === 1) {
          block(g, m.x, m.y, 1.7, 1.15, 1.3 * up, 0, edge, up);
          for (let k = 0; k < 4; k++) dot(g, ...iso(m.x - .55 + k * .37, m.y + .58, .75 * up), 1.8, rgba(Math.sin(t * 4 + k * 1.7) > 0 ? CYAN : MIST, up));
        } else if (m.i === 2) {
          tank(g, m.x, m.y, .45, 2.55 * up, edge, up, .38);
          tank(g, m.x + .75, m.y + .35, .3, 1.5 * up, edge, up, .7);
        } else if (m.i === 3) {
          block(g, m.x, m.y, 1.5, 1.5, .75 * up, 0, edge, up);
          block(g, m.x, m.y, .7, .7, .4 * up, .75 * up, edge, up);
        } else if (m.i === 4) {
          tank(g, m.x, m.y, .7, 1.7 * up, edge, up, .62 + Math.sin(t * 1.3 + 2) * .15);
        } else {
          block(g, m.x - .35, m.y, .8, 1.3, .95 * up, 0, edge, up);
          block(g, m.x + .55, m.y, .65, .9, .65 * up, 0, edge, up);
        }
        /* its sensor */
        if (m.i >= 0 && up > .9) {
          const [sx, sy] = iso(m.x, m.y, m.z), tint = bad ? ALERT : CYAN;
          path(g, [[sx, sy], [sx, sy - 12]], rgba(edge, .75), 1);
          glow(g, sx, sy - 14, bad ? 24 : 13, tint, .9);
          dot(g, sx, sy - 14, 3, rgba(WHITE));
          const wave = (t * (bad ? 1.5 : .6) + m.i * .19) % 1;
          ring(g, sx, sy - 14, 4 + wave * (bad ? 22 : 12), rgba(tint, 1 - wave), 1.2);
          if (bad) brackets(g, sx - 22, sy - 36, 44, 44, 9, rgba(ALERT, alarm), 1.8);
        }
      });

      /* loose readings rising out of the floor */
      air.forEach((a) => {
        const u = (t * a.s * .35 + a.p) % 1;
        const [x, y] = iso(a.x * (1 - u * .35), a.y * (1 - u * .35), u * 3.4);
        dot(g, x, y, 1.2, rgba(ICE, .55 * Math.sin(u * Math.PI) * rise(at, 1.5)));
      });

      /* the live signals */
      PANELS.forEach((panel, k) => {
        const open = rise(at, 2 + k * .18, .6);
        if (open <= 0) return;
        const bad = k === 1 && alarm > .05, tint = bad ? ALERT : CYAN;
        const x = panel.x, y = panel.y + (1 - open) * 14;
        /* a beam ties each panel to the hub */
        const beam = curve(iso(0, 0, 2.2), [OX, OY - 120], [x + PW / 2, y + PH + 70], [x + PW / 2, y + PH]);
        path(g, upTo(beam, open), rgba(tint, .24), 1, [2, 5], t * 18);
        comet(g, beam, (t * .55 + k * .33) % 1.3, tint, .8 * open, .22, 1.4);
        if (bad) glow(g, x + PW / 2, y + PH / 2, 112, ALERT, .3 * alarm);
        glass(g, x, y, PW, PH, 12, open, bad ? 0 : .12);
        if (bad) box(g, x, y, PW, PH, 12, undefined, rgba(ALERT, .9 * alarm), 1.5);
        dot(g, x + 15, y + 15, 3.4, rgba(tint, open));
        box(g, x + 25, y + 12.5, 48 + k * 9, 5, 2.5, rgba(WHITE, .75 * open));
        const line: Point[] = Array.from({ length: 70 }, (_, i) => [x + 11 + (i / 69) * (PW - 22), y + 49 - reading(k, t - (69 - i) * .045) * 23]);
        path(g, [[x + 11, y + 33], [x + PW - 11, y + 33]], rgba(bad ? ALERT : MIST, bad ? .6 * alarm : .16), 1, [3, 4]);
        const ground = g.createLinearGradient(0, y + 28, 0, y + PH);
        ground.addColorStop(0, rgba(tint, .32 * open));
        ground.addColorStop(1, rgba(tint, 0));
        g.fillStyle = ground;
        g.beginPath();
        g.moveTo(line[0][0], y + PH - 7);
        line.forEach(([px, py]) => g.lineTo(px, py));
        g.lineTo(line[line.length - 1][0], y + PH - 7);
        g.fill();
        path(g, line, rgba(tint, open), 1.7);
        const [ex, ey] = along(line, 1);
        glow(g, ex, ey, 13, tint, open);
        dot(g, ex, ey, 2.6, rgba(WHITE, open));
      });
      return alive;
    };
  },
};
