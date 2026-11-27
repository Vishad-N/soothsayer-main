/* Predictive analytics: history is drawn, many possible futures are simulated from today,
   they settle into likely ranges, and a probe reads the spread of outcomes at any date ahead. */
import { seeded } from "../../random";
import { CYAN, ICE, MIST, TAU, WHITE, along, box, clamp, dot, glow, inOut, lerp, loop, path, rgba, ring, rise, span, upTo, type Point, type Scene } from "./kit";

const LEFT = 34, RIGHT = 566, TOP = 44, BASE = 388, NOW = 290;
const STEPS = 44, RUNS = 140;

export const predictive: Scene = {
  poster: 7.4,
  frame() {
    const rand = seeded(311);
    const gauss = () => Math.sqrt(-2 * Math.log(rand() + 1e-9)) * Math.cos(TAU * rand());

    const history: Point[] = Array.from({ length: 70 }, (_, i) => {
      const u = i / 69;
      return [lerp(LEFT, NOW, u), 312 - u * 76 + Math.sin(u * 13) * 26 + Math.sin(u * 31 + 1) * 9 + (i < 69 ? gauss() * 2.4 : 0)];
    });
    const today = history[history.length - 1];

    /* the simulations: random walks with the same drift and season */
    const runs: Point[][] = Array.from({ length: RUNS }, () => {
      let wander = 0, speed = 0;
      return Array.from({ length: STEPS + 1 }, (_, i) => {
        const u = i / STEPS;
        if (i) { speed = speed * .72 + gauss() * 3.4; wander += speed * .62; }
        return [lerp(NOW, RIGHT, u), clamp(today[1] - u * 92 + Math.sin(u * 10) * 17 * u + wander, TOP + 6, BASE - 10)] as Point;
      });
    });
    /* the ranges are read from those simulations, step by step */
    const sorted = Array.from({ length: STEPS + 1 }, (_, i) => runs.map((p) => p[i][1]).sort((a, b) => a - b));
    const quantile = (q: number): Point[] => {
      const raw = sorted.map((col) => col[Math.round(q * (RUNS - 1))]);
      return raw.map((_, i) => {
        const near = raw.slice(Math.max(0, i - 2), i + 3);
        return [lerp(NOW, RIGHT, i / STEPS), i ? near.reduce((a, b) => a + b, 0) / near.length : today[1]] as Point;
      });
    };
    const bands = [[quantile(.04), quantile(.96), .13], [quantile(.18), quantile(.82), .17], [quantile(.34), quantile(.66), .23]] as const;
    const median = quantile(.5);

    return (g, t) => {
      const { at, alive } = loop(t, 11.5);

      /* grid and baseline */
      for (let i = 0; i < 5; i++) path(g, [[LEFT, TOP + i * 86], [RIGHT, TOP + i * 86]], rgba(MIST, i === 4 ? .34 : .09), 1);
      for (let i = 0; i <= 24; i++) {
        const x = LEFT + (i / 24) * (RIGHT - LEFT);
        path(g, [[x, BASE], [x, BASE + (i % 4 ? 4 : 8)]], rgba(MIST, .34), 1);
      }
      /* the part of the page that has not happened yet */
      const ahead = g.createLinearGradient(NOW, 0, RIGHT, 0);
      ahead.addColorStop(0, rgba(CYAN, .07 * rise(at, 1.9)));
      ahead.addColorStop(1, rgba(CYAN, 0));
      g.fillStyle = ahead;
      g.fillRect(NOW, TOP, RIGHT - NOW, BASE - TOP);

      /* history, with soft ground under it */
      const drawn = inOut(span(at, .2, 2.1)), past = upTo(history, drawn);
      if (past.length > 1) {
        const ground = g.createLinearGradient(0, 180, 0, BASE);
        ground.addColorStop(0, rgba(ICE, .17));
        ground.addColorStop(1, rgba(ICE, 0));
        g.fillStyle = ground;
        g.beginPath();
        g.moveTo(past[0][0], BASE);
        past.forEach(([x, y]) => g.lineTo(x, y));
        g.lineTo(past[past.length - 1][0], BASE);
        g.fill();
        path(g, past, rgba(ICE, .2), 6);
        path(g, past, rgba(WHITE, .96), 2);
        history.forEach(([x, y], i) => { if (i % 9 === 4 && i / 69 < drawn) { dot(g, x, y, 3.4, rgba("6,28,44")); ring(g, x, y, 3.4, rgba(WHITE, .85), 1.4); } });
        if (drawn < 1) { const [x, y] = along(history, drawn); glow(g, x, y, 20, WHITE, .9); }
      }

      /* the simulations fan out, then recede as the ranges form */
      const recede = 1 - .78 * rise(at, 4.5, 1.1);
      runs.forEach((run, i) => {
        if (i % 2) return;
        const u = out(span(at, 2.2 + (i % 17) * .06, 3.7 + (i % 17) * .06));
        if (u <= 0) return;
        const line = upTo(run, u);
        path(g, line, rgba(i % 10 === 0 ? ICE : CYAN, .17 * recede), .9);
        if (u < 1) { const head = line[line.length - 1]; dot(g, head[0], head[1], 1.3, rgba(WHITE, .8)); }
      });

      const settled = inOut(span(at, 4.2, 5.4));
      if (settled > 0) {
        bands.forEach(([high, low, a], k) => {
          const grow = clamp(settled * 1.3 - k * .12);
          const top = upTo(high, grow), bottom = upTo(low, grow);
          if (top.length < 2) return;
          g.fillStyle = rgba(CYAN, a);
          g.beginPath();
          top.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
          [...bottom].reverse().forEach(([x, y]) => g.lineTo(x, y));
          g.fill();
          if (!k) { path(g, top, rgba(ICE, .45), 1); path(g, bottom, rgba(ICE, .45), 1); }
        });
        const middle = upTo(median, settled);
        path(g, middle, rgba(CYAN, .25), 7);
        path(g, middle, rgba(WHITE, .95), 2.2, [8, 6], -t * 20);
      }

      /* today */
      const now = rise(at, 1.95, .5);
      if (now > 0) {
        const beam = g.createLinearGradient(0, TOP, 0, BASE);
        beam.addColorStop(0, rgba(CYAN, 0));
        beam.addColorStop(.5, rgba(CYAN, .95));
        beam.addColorStop(1, rgba(CYAN, 0));
        path(g, [[NOW, TOP], [NOW, BASE]], beam, 1.6);
        glow(g, NOW, today[1], 34, CYAN, .85 * now);
        dot(g, NOW, today[1], 6 * now, rgba(WHITE));
        const wave = (t * .75) % 1;
        ring(g, NOW, today[1], 6 + wave * 18, rgba(CYAN, (1 - wave) * now), 1.4);
      }

      /* the probe: the outcomes at one future date, shown as their distribution turned on its side */
      const probing = rise(at, 5.5, .5) * (1 - span(at, 10.6, 11));
      if (probing > 0) {
        const u = .56 + .34 * Math.sin((at - 5.5) * .85 - .7);
        const step = Math.round(u * STEPS), x = lerp(NOW, RIGHT, step / STEPS), col = sorted[step];
        path(g, [[x, TOP], [x, BASE]], rgba(WHITE, .4 * probing), 1, [3, 5]);
        const density: Point[] = [];
        const bandwidth = 9 + step * .2;
        for (let y = col[0] - 22; y <= col[RUNS - 1] + 22; y += 4) {
          const d = col.reduce((sum, v) => sum + Math.exp(-(((v - y) / bandwidth) ** 2) / 2), 0) / (RUNS * bandwidth * 2.5066);
          density.push([x - d * 2500, y]);
        }
        const shape = g.createLinearGradient(x - 70, 0, x, 0);
        shape.addColorStop(0, rgba(ICE, .5 * probing));
        shape.addColorStop(1, rgba(CYAN, .08 * probing));
        g.fillStyle = shape;
        g.beginPath();
        g.moveTo(x, density[0][1]);
        density.forEach(([px, py]) => g.lineTo(px, py));
        g.lineTo(x, density[density.length - 1][1]);
        g.fill();
        path(g, density, rgba(WHITE, .85 * probing), 1.4);
        for (let i = 2; i < RUNS; i += 4) dot(g, x + 3 + ((i * 7) % 9), col[i], 1.2, rgba(ICE, .75 * probing));
        const mid = median[step][1];
        glow(g, x, mid, 24, WHITE, .65 * probing);
        dot(g, x, mid, 4.5, rgba(WHITE, probing));
        ring(g, x, mid, 9, rgba(CYAN, probing), 1.6);
        box(g, x - 17, BASE + 14, 34, 7, 3.5, rgba(CYAN, probing));
      }
      return alive;
    };
  },
};

function out(u: number) { return 1 - (1 - u) ** 3; }
