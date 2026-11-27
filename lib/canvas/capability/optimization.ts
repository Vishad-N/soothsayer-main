/* Optimization: a landscape of cost drawn as contour lines, with a region the rules forbid.
   Searches start all over it and walk downhill; some settle for a nearby dip, the rest find the best plan allowed. */
import { seeded } from "../../random";
import { CYAN, ICE, MIST, STEEL, WHITE, clamp, comet, dot, glow, loop, path, rgba, ring, rise, span, type Point, type Scene } from "./kit";

const X0 = 22, Y0 = 22, PW = 556, PH = 396;
const COLS = 112, ROWS = 80, LEVELS = 17;
/* the rule: plans with u - 0.78v above this are not allowed */
const LIMIT = .39;
const allowed = (u: number, v: number) => u - v * .78 <= LIMIT;

/* the dips and rises of the cost: centre, depth, width across and down */
const HILLS: [number, number, number, number, number][] = [
  [.69, .43, -1.15, .2, .22], [.22, .7, -.62, .15, .14], [.3, .2, -.5, .13, .13],
  [.47, .55, .42, .1, .17], [.13, .3, .38, .12, .12], [.58, .9, .4, .16, .1], [.9, .8, -.35, .12, .13],
];
const cost = (u: number, v: number) => HILLS.reduce((sum, [cu, cv, depth, su, sv]) =>
  sum + depth * Math.exp(-(((u - cu) / su) ** 2 + ((v - cv) / sv) ** 2) / 2), ((u - .6) ** 2 + (v - .46) ** 2) * .9);

const at2 = (u: number, v: number): Point => [X0 + u * PW, Y0 + v * PH];

export const optimization: Scene = {
  poster: 8,
  frame() {
    /* contour lines, found once by walking the grid cell by cell */
    const field = Array.from({ length: ROWS + 1 }, (_, j) => Array.from({ length: COLS + 1 }, (_, i) => cost(i / COLS, j / ROWS)));
    const flat = field.flat(), low = Math.min(...flat), high = Math.max(...flat);
    const contours = Array.from({ length: LEVELS }, (_, k) => {
      const level = low + ((k + .5) / LEVELS) ** 1.18 * (high - low);
      const segments: [Point, Point][] = [];
      for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) {
        const corners: [number, number, number][] = [[i, j, field[j][i]], [i + 1, j, field[j][i + 1]], [i + 1, j + 1, field[j + 1][i + 1]], [i, j + 1, field[j + 1][i]]];
        const cuts: Point[] = [];
        corners.forEach(([ax, ay, a], n) => {
          const [bx, by, b] = corners[(n + 1) % 4];
          if ((a < level) !== (b < level)) {
            const f = (level - a) / (b - a);
            cuts.push(at2((ax + (bx - ax) * f) / COLS, (ay + (by - ay) * f) / ROWS));
          }
        });
        for (let n = 0; n + 1 < cuts.length; n += 2) segments.push([cuts[n], cuts[n + 1]]);
      }
      return segments;
    });

    /* the searches: downhill with momentum, never past the rule */
    const rand = seeded(53);
    const starts: [number, number][] = [
      [.04, .08], [.06, .92], [.34, .96], [.72, .96], [.52, .05], [.05, .52], [.3, .45], [.56, .74],
      [.8, .93], [.18, .1], [.48, .32], [.13, .82], [.66, .66], [.42, .86],
    ];
    const walks = starts.map(([su, sv]) => {
      let u = su, v = sv, du = (rand() - .5) * .006, dv = (rand() - .5) * .006;
      const line: Point[] = [at2(u, v)];
      for (let n = 0; n < 190; n++) {
        const e = .004;
        du = du * .86 - ((cost(u + e, v) - cost(u - e, v)) / (2 * e)) * .00115;
        dv = dv * .86 - ((cost(u, v + e) - cost(u, v - e)) / (2 * e)) * .00115;
        u = clamp(u + du, .01, .99);
        v = clamp(v + dv, .01, .99);
        const over = u - v * .78 - LIMIT;
        if (over > 0) { u -= over / (1 + .78 * .78); v += (over * .78) / (1 + .78 * .78); }
        line.push(at2(u, v));
      }
      return { line, u, v, value: cost(u, v) };
    });
    const best = walks.reduce((a, b) => (b.value < a.value ? b : a));
    const target = at2(best.u, best.v);
    const wins = walks.map((w) => Math.hypot(w.u - best.u, w.v - best.v) < .09);

    return (g, t) => {
      const { at, alive } = loop(t, 11);

      /* soft light in the valley */
      glow(g, target[0], target[1], 190, CYAN, .22 + .2 * rise(at, 5.5, 1));

      /* contours appear from the high ground inwards, and breathe */
      contours.forEach((segments, k) => {
        const depth = 1 - k / (LEVELS - 1);
        const here = rise(at, (1 - depth) * 0 + (LEVELS - k) * .06, .6);
        if (here <= 0) return;
        const pulse = .8 + .2 * Math.sin(t * 1.6 - k * .55);
        g.strokeStyle = rgba(depth > .72 ? CYAN : depth > .4 ? ICE : STEEL, (.2 + depth * depth * .62) * here * pulse);
        g.lineWidth = k % 4 === 0 ? 1.4 : .8;
        g.beginPath();
        segments.forEach(([a, b]) => { g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); });
        g.stroke();
      });

      /* the forbidden region: hatched, behind a bright edge */
      const rule = rise(at, 1, .7);
      const edgeTop = at2(LIMIT, 0), edgeBottom = at2(1, (1 - LIMIT) / .78);
      g.save();
      g.beginPath();
      g.moveTo(...edgeTop);
      g.lineTo(...at2(1, 0));
      g.lineTo(...edgeBottom);
      g.closePath();
      g.fillStyle = rgba("4,18,30", .78 * rule);
      g.fill();
      g.clip();
      for (let x = -PH; x < PW; x += 13) path(g, [[X0 + x + (t * 6) % 13, Y0 + PH], [X0 + x + PH + (t * 6) % 13, Y0]], rgba(MIST, .17 * rule), 1);
      g.restore();
      const edge: Point[] = [edgeTop, [edgeTop[0] + (edgeBottom[0] - edgeTop[0]) * rule, edgeTop[1] + (edgeBottom[1] - edgeTop[1]) * rule]];
      path(g, edge, rgba(WHITE, .14), 7);
      path(g, edge, rgba(WHITE, .85), 1.5, [10, 5], -t * 8);

      /* the searches walk downhill together */
      const progress = span(at, 1.9, 7);
      const judged = rise(at, 6.4, .9);
      walks.forEach((w, i) => {
        const here = rise(at, 1.5 + i * .04, .35);
        if (here <= 0) return;
        const own = clamp(progress * (1 + (i % 4) * .1));
        const eased = 1 - (1 - own) ** 2;
        const head = Math.round(eased * (w.line.length - 1));
        const fade = wins[i] ? 1 : 1 - .65 * judged;
        const tint = wins[i] && judged > .5 ? WHITE : CYAN;
        /* where it has been, faintly, then the bright recent stretch */
        const route = w.line.slice(0, head + 1);
        if (wins[i]) path(g, route, rgba(CYAN, .16 * judged * here), 6);
        path(g, route, rgba(ICE, (.3 + (wins[i] ? .45 * judged : 0)) * fade * here), wins[i] ? 1 + .5 * judged : .9);
        const tail = w.line.slice(Math.max(0, head - 22), head + 1);
        for (let n = 1; n < tail.length; n++) path(g, [tail[n - 1], tail[n]], rgba(tint, (n / tail.length) * .95 * fade * here), 2.2);
        const [sx, sy] = w.line[0];
        ring(g, sx, sy, 3.2, rgba(MIST, .6 * here * fade), 1.2);
        const [x, y] = w.line[head];
        glow(g, x, y, 15, tint, .75 * fade * here);
        dot(g, x, y, 2.8, rgba(WHITE, fade * here));
      });

      /* the best plan found */
      const found = rise(at, 6.9, .6);
      if (found > 0) {
        const [x, y] = target;
        glow(g, x, y, 62, CYAN, .9 * found);
        for (let k = 0; k < 3; k++) {
          const wave = ((at - 6.9) * .55 + k / 3) % 1;
          ring(g, x, y, 14 + wave * 52, rgba(ICE, .65 * (1 - wave) * found), 1.3);
        }
        const spin = t * .5, reach = 15 + (1 - found) * 30;
        ring(g, x, y, reach, rgba(WHITE, .9 * found), 1.4);
        for (let k = 0; k < 4; k++) {
          const a = spin + (k * Math.PI) / 2;
          path(g, [[x + Math.cos(a) * (reach + 4), y + Math.sin(a) * (reach + 4)], [x + Math.cos(a) * (reach + 13), y + Math.sin(a) * (reach + 13)]], rgba(WHITE, found), 1.8);
        }
        g.fillStyle = rgba(WHITE, found);
        g.beginPath();
        for (let k = 0; k < 8; k++) {
          const a = (k * Math.PI) / 4 - Math.PI / 2, rr = k % 2 ? 2.8 : 9 * found;
          g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
        }
        g.fill();
        comet(g, best.line, ((at - 7.3) * .5) % 1.25, WHITE, .9 * found, .25, 2);
      }
      return alive;
    };
  },
};
