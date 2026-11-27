/* The home hero: one set of data points drawn as three analytics charts, one for each headline.
   Explain: a fitted model, its anomalies and drivers. Predict: a forecast. Optimize: a better plan. */
import { seeded } from "../random";
import { createStage, monoFont, prefersReducedMotion, type Size } from "../stage";

export interface Rect { x: number; y: number; w: number; h: number }
type Pair = [number, number];
/* where a point should be, how it looks: x, y, colour, opacity, radius */
type Target = [number, number, string, number, number];

const TAU = Math.PI * 2;
const WHITE = "#FFFFFF";

/** What changes between the home hero and the redesign preview. */
export interface TriptychLook {
  signal: string;
  /** The anomalies and the better plan. */
  accent: string;
  ice: string;
  dusk: string;
  /** Text on a filled label. */
  onSolid: string;
  /** Behind a label, and inside the history markers. */
  backing: string;
  font: (weight: number, size: number) => string;
}
const HOME_LOOK: TriptychLook = { signal: "#00B4D8", accent: WHITE, ice: "#AADEEF", dusk: "#6093B1", onSolid: "#0F3147", backing: "6,31,49", font: monoFont };

export interface TriptychLabels { axes: [string, string][]; drivers: string[] }
const TITLES = ["Exploratory analysis", "Forecasting", "Optimization"];
/* horizontal and vertical axis names */
const HOME_LABELS: TriptychLabels = {
  axes: [["Input", "Outcome"], ["Time", "Value"], ["Cost", "Service level"]],
  drivers: ["Factor A", "Factor B", "Factor C", "Factor D"],
};

/* explain: dot-matrix bars for the drivers, as columns of four dots */
const DRIVERS = [19, 14, 9, 5];
const BAR_ROWS = 4;
const BAR_DOTS = DRIVERS.reduce((a, b) => a + b, 0) * BAR_ROWS;
const SCATTER_W = .64, BARS_X = .72, BARS_W = .27;

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (v: number) => { const e = clamp(v); return e * e * (3 - 2 * e); };

/* chart curves, in plot units with y pointing down */
const fit = (u: number) => .84 - .62 * ease(u * .9 + .05) - .04 * Math.sin(u * 6);
const obs = (u: number) => .66 - u * .28 + .1 * Math.sin(u * 17) + .05 * Math.sin(u * 41 + 1);
const frontier = (x: number) => .88 - .74 * (1 - Math.exp(-3.2 * (x - .08))) / (1 - Math.exp(-3.2 * .84));

/* optimize: the search starts at the current plan and steps towards the efficient frontier */
const BEST: Pair = [.38, frontier(.38)];
const SEARCH: Pair[] = [[.74, .7], [.65, .56], [.67, .45], [.54, .5], [.5, .36], [.42, .46], BEST];

export function createTriptych({ canvas: cv, verbs, hero: heroEl, onDrag, look = HOME_LOOK, labels: first = HOME_LABELS, layout }: {
  canvas: HTMLCanvasElement;
  /** The headline buttons: the drawing starts to the right of them on wide screens. */
  verbs?: HTMLElement;
  look?: TriptychLook;
  labels?: TriptychLabels;
  /** Where to draw when the canvas has its own place in the layout. */
  layout?: (s: Size) => Rect;
  /** The whole hero section, which receives the pointer. */
  hero: HTMLElement;
  /** Called when the visitor moves "now" on the forecast. */
  onDrag: () => void;
}) {
  const reduce = prefersReducedMotion();
  const { signal: CYAN, accent: ACCENT, ice: ICE, dusk: DUSK } = look;
  let labels = first;
  const R = seeded(7), N = 560;
  const gauss = () => Math.sqrt(-2 * Math.log(R() + 1e-9)) * Math.cos(TAU * R());
  const P = Array.from({ length: N }, () => ({ u: R(), g: gauss(), g2: gauss(), a: R() * TAU, x: 0, y: 0, vx: 0, vy: 0, k: .006 + R() * .012 }));
  let mode = 0, nowT = .55, born = false;
  /* when the current chart appeared, so its lines and markers can build up */
  let since = -1;
  let box: Rect = { x: 0, y: 0, w: 160, h: 160 };
  /* the plotting area inside the box, leaving room for the title and axis names */
  let plot: Rect = { x: 0, y: 0, w: 120, h: 100 };

  const area = (s: Size): Rect => {
    if (layout || !verbs) return layout ? layout(s) : { x: 16, y: 16, w: s.w - 32, h: s.h - 32 };
    if (s.w <= 900) return { x: 16, y: 20, w: s.w - 32, h: s.h - 50 };
    const left = verbs.getBoundingClientRect().left - cv.getBoundingClientRect().left;
    /* clear whichever runs furthest: a headline button or the paragraph under it */
    const widths = Array.from(verbs.querySelectorAll('button'), (b) => b.offsetWidth + 18);
    widths.push((verbs.nextElementSibling as HTMLElement | null)?.offsetWidth ?? 0);
    const x = Math.max(left + Math.max(...widths), s.w * .46) + 40;
    return { x, y: 112, w: Math.max(160, s.w - x - 40), h: Math.max(160, s.h - 290) };
  };
  const measure = (s: Size) => {
    box = area(s);
    plot = { x: box.x + 24, y: box.y + 38, w: box.w - 24, h: box.h - 62 };
  };
  /* the headline width changes once the webfont lands, so measure again then */
  document.fonts.ready.then(() => { if (cv.clientWidth >= 80) measure({ w: cv.clientWidth, h: cv.clientHeight }); });

  const px = (u: number) => plot.x + u * plot.w;
  const py = (v: number) => plot.y + v * plot.h;
  const barY = (bar: number) => .13 + bar * .22;

  function target(p: (typeof P)[number], i: number, t: number): Target {
    if (mode === 0) {
      if (i < BAR_DOTS) { /* the driver bars */
        let col = Math.floor(i / BAR_ROWS), bar = 0;
        while (col >= DRIVERS[bar]) col -= DRIVERS[bar++];
        const gap = (BARS_W * plot.w) / DRIVERS[0], row = i % BAR_ROWS;
        return [px(BARS_X) + (col + .5) * gap, py(barY(bar) + .045) + row * Math.min(gap, plot.h * .022), bar ? (bar > 1 ? DUSK : ICE) : CYAN, .95, Math.min(2.2, gap * .4)];
      }
      const u = .03 + p.u * .94, x = px(u * SCATTER_W);
      if (i % 43 === 0) { /* records the model does not explain */
        return [x, py(clamp(fit(u) + (p.g > 0 ? 1 : -1) * (.2 + .05 * Math.abs(p.g2)), .05, .96)), ACCENT, 1, 3.2];
      }
      const off = clamp(p.g, -2.3, 2.3) * .048;
      return [x, py(clamp(fit(u) + off + Math.sin(t / 2200 + p.a) * .004, .02, .98)), Math.abs(p.g) < .8 ? ICE : DUSK, .85, 2];
    }
    if (mode === 1) {
      if (p.u < nowT) return [px(p.u), py(obs(p.u) + p.g * .018), WHITE, .45, 2];
      const d = p.u - nowT, y = obs(nowT) - d * .3 + p.g * (.012 + d * .2) + .025 * Math.sin(d * 18);
      return [px(p.u), py(clamp(y, .02, .98)), Math.abs(p.g) < .75 ? CYAN : ICE, .7, 1.9];
    }
    if (i < 120) { /* the best plans available at each cost */
      const x = .08 + (i / 119) * .86;
      return [px(x), py(frontier(x) + p.g * .006), CYAN, .95, 2.1];
    }
    const x = .1 + p.u * .86, y = frontier(x) + .05 + Math.abs(p.g) * .17 + Math.abs(p.g2) * .03;
    return [px(x + Math.cos(t / 2600 + p.a) * .004), py(y > .98 ? .98 - (p.a / TAU) * .2 : y), DUSK, .6, 1.9];
  }

  const view = createStage(cv, {
    resize(s) {
      measure(s);
      if (born) return;
      born = true;
      P.forEach((p, i) => {
        if (reduce) { const [x, y] = target(p, i, 0); p.x = x; p.y = y; }
        else { p.x = box.x + R() * box.w; p.y = box.y + R() * box.h; }
      });
    },
    frame(s, t) {
      const g = s.ctx, small = box.w < 440;
      if (since < 0) since = t;
      /* seconds since this chart appeared; reduced motion shows it finished */
      const age = reduce ? 60 : (t - since) / 1000;
      const show = (from: number, length = .6) => ease((age - from) / length);
      g.clearRect(0, 0, s.w, s.h);

      const line = (pts: Pair[], colour: string, width = 1, dash: number[] = []) => {
        g.strokeStyle = colour; g.lineWidth = width; g.setLineDash(dash); g.beginPath();
        pts.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y)); g.stroke(); g.setLineDash([]);
      };
      const dot = (x: number, y: number, r: number, colour: string) => { g.fillStyle = colour; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
      const ring = (x: number, y: number, r: number, colour: string) => { g.strokeStyle = colour; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); };
      /* a label on its own backing, so it stays readable over the points; kept inside the box */
      const tag = (text: string, x: number, y: number, align: CanvasTextAlign = 'left', colour = '#DCEBF3', solid = '') => {
        g.font = look.font(600, small ? 10.5 : 12);
        const w = g.measureText(text).width + 14;
        const left = clamp(align === 'left' ? x : align === 'right' ? x - w : x - w / 2, box.x, Math.max(box.x, box.x + box.w - w));
        g.fillStyle = solid || `rgba(${look.backing},.86)`; g.beginPath(); g.roundRect(left, y - 10, w, 20, 10); g.fill();
        g.fillStyle = solid ? look.onSolid : colour; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(text, left + 7, y + .5);
      };
      const text = (value: string, x: number, y: number, colour = '#BBD6E4', align: CanvasTextAlign = 'left') => {
        g.font = look.font(600, small ? 10.5 : 12); g.fillStyle = colour; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(value, x, y);
      };

      /* grid, axes and their names */
      const right = mode === 0 ? SCATTER_W : 1;
      for (let i = 1; i <= 8; i++) line([[px((i / 8) * right), plot.y], [px((i / 8) * right), py(1)]], 'rgba(152,192,219,.11)');
      for (let j = 0; j < 5; j++) line([[plot.x, py(j / 5)], [px(right), py(j / 5)]], 'rgba(152,192,219,.11)');
      line([[plot.x, plot.y], [plot.x, py(1)], [px(right), py(1)]], 'rgba(170,222,239,.5)', 1.2);
      const [across, up] = labels.axes[mode];
      text(`${across} →`, px(right), py(1) + 14, '#98C0DB', 'right');
      g.save(); g.translate(plot.x - 13, plot.y); g.rotate(-Math.PI / 2); text(`${up} →`, 0, 0, '#98C0DB', 'right'); g.restore();
      g.fillStyle = CYAN; g.fillRect(box.x, box.y + 8, 3, 14);
      text(TITLES[mode], box.x + 12, box.y + 15.5, WHITE);

      /* shading behind the points */
      if (mode === 1) {
        const ey = obs(nowT), reach = show(.3, 1.6);
        [[.5, .10], [.3, .16], [.15, .2]].forEach(([k, al]) => {
          const pts: [number, number, number][] = [];
          for (let u = nowT; u <= nowT + (1 - nowT) * reach + .001; u += .02) { const d = u - nowT; pts.push([px(u), ey - d * .3 + .025 * Math.sin(d * 18), .012 + d * k * 1.15]); }
          g.fillStyle = `rgba(170,222,239,${al})`; g.beginPath();
          pts.forEach(([x, y, w], i) => g[i ? 'lineTo' : 'moveTo'](x, py(y - w)));
          pts.reverse().forEach(([x, y, w]) => g.lineTo(x, py(y + w)));
          g.fill();
        });
      }
      if (mode === 2) { /* the ground under the frontier is what current resources can reach */
        g.fillStyle = 'rgba(74,165,204,.08)'; g.beginPath(); g.moveTo(px(.08), py(1));
        for (let x = .08; x <= .941; x += .02) g.lineTo(px(x), py(frontier(x)));
        g.lineTo(px(.94), py(1)); g.fill();
      }

      P.forEach((p, i) => {
        const [tx, ty, colour, alpha, radius] = target(p, i, t);
        if (reduce) { p.x = tx; p.y = ty; } else { p.vx = (p.vx + (tx - p.x) * p.k) * .84; p.vy = (p.vy + (ty - p.y) * p.k) * .84; p.x += p.vx; p.y += p.vy; }
        g.globalAlpha = alpha; dot(p.x, p.y, radius, colour);
      });
      g.globalAlpha = 1;

      if (mode === 0) {
        /* the distance from a few records to the model */
        g.globalAlpha = show(2);
        for (let i = BAR_DOTS + 3; i < N; i += 11) {
          if (i % 43 === 0) continue;
          const u = (P[i].x - plot.x) / (plot.w * SCATTER_W);
          if (u > 0 && u < 1) line([[P[i].x, P[i].y], [P[i].x, py(fit(u))]], 'rgba(170,222,239,.4)');
        }
        g.globalAlpha = 1;
        /* the model draws itself, then a reading travels along it */
        const drawn = show(.9, 1.5);
        const curve: Pair[] = [];
        for (let u = 0; u <= drawn + .001; u += .02) curve.push([px(u * SCATTER_W), py(fit(u))]);
        if (drawn > 0) line(curve, WHITE, 2.4);
        if (age > 2.4 && !reduce) {
          const u = ((age - 2.4) / 4) % 1, x = px(u * SCATTER_W), y = py(fit(u));
          line([[x, plot.y], [x, py(1)]], 'rgba(0,180,216,.55)', 1, [3, 5]);
          dot(x, y, 5, CYAN); ring(x, y, 10, 'rgba(0,180,216,.6)');
        }
        if (drawn >= 1) tag('Model fit', px(SCATTER_W) - 4, py(fit(1)) - 22, 'right', WHITE);

        const found = show(2.2);
        if (found > 0) {
          g.globalAlpha = found;
          let first: Pair | null = null;
          for (let i = Math.ceil(BAR_DOTS / 43) * 43; i < N; i += 43) {
            const pulse = reduce ? 0 : (Math.sin(t / 380 + i) + 1) * 1.5;
            g.globalAlpha = found * .75; ring(P[i].x, P[i].y, 7 + pulse, ACCENT); g.globalAlpha = found;
            /* the label goes on the highest anomaly in the middle of the chart */
            const u = (P[i].x - plot.x) / (plot.w * SCATTER_W);
            if (u > .12 && u < .6 && (!first || P[i].y < first[1])) first = [P[i].x, P[i].y];
          }
          if (first) tag('Anomaly', first[0], first[1] - 22, 'center', ACCENT);
          g.globalAlpha = 1;
        }

        text('What drives it', px(BARS_X), py(.045), WHITE);
        DRIVERS.forEach((_, bar) => text(labels.drivers[bar], px(BARS_X), py(barY(bar))));
      }

      if (mode === 1) {
        const nx = px(nowT), ey = py(obs(nowT));
        const past: Pair[] = [];
        for (let u = 0; u <= nowT; u += .006) past.push([px(u), py(obs(u))]);
        past.push([nx, ey]);
        line(past, WHITE, 2.2);
        /* regular readings along the history */
        for (let u = .04; u < nowT - .02; u += .08) { dot(px(u), py(obs(u)), 3.6, `rgb(${look.backing})`); ring(px(u), py(obs(u)), 3.6, WHITE); }
        /* the central forecast flows away from now */
        const reach = show(.3, 1.6), ahead: Pair[] = [];
        for (let u = nowT; u <= nowT + (1 - nowT) * reach + .001; u += .02) { const d = u - nowT; ahead.push([px(u), py(obs(nowT) - d * .3 + .025 * Math.sin(d * 18))]); }
        g.lineDashOffset = reduce ? 0 : -(t / 60) % 12;
        line(ahead, CYAN, 2.6, [7, 5]);
        g.lineDashOffset = 0;
        line([[nx, plot.y], [nx, py(1)]], CYAN, 1.5);
        dot(nx, ey, 7, CYAN);
        tag('Now', nx, plot.y + 10, 'center', '', CYAN);
        tag('Observed', nx - 30, plot.y + 10, 'right');
        tag('Forecast', nx + 30, plot.y + 10);
        if (reach >= 1) { const d = 1 - nowT; tag('Likely range', px(1), py(clamp(obs(nowT) - d * .3 + .025 * Math.sin(d * 18) + .012 + d * .58, .08, .93)), 'right', ICE); }
      }

      if (mode === 2) {
        const drawn = show(.5, 1.2), curve: Pair[] = [];
        for (let x = .08; x <= .08 + .86 * drawn + .001; x += .02) curve.push([px(x), py(frontier(x))]);
        if (drawn > 0) line(curve, 'rgba(0,180,216,.9)', 2);

        /* the search: one step at a time from the current plan, then it holds and starts again */
        const walk = reduce ? SEARCH.length - 1 : clamp(((age > 1.5 ? (age - 1.5) % 6.5 : 0)) / .65, 0, SEARCH.length - 1);
        const step = Math.min(SEARCH.length - 2, Math.floor(walk)), part = ease(walk - step);
        const from = SEARCH[step], to = SEARCH[step + 1];
        const here: Pair = [px(from[0] + (to[0] - from[0]) * part), py(from[1] + (to[1] - from[1]) * part)];
        const start: Pair = [px(SEARCH[0][0]), py(SEARCH[0][1])];
        const trail: Pair[] = [...SEARCH.slice(0, step + 1).map(([x, y]): Pair => [px(x), py(y)]), here];
        line(trail, 'rgba(255,255,255,.75)', 1.6, [4, 4]);
        trail.slice(1, -1).forEach(([x, y]) => dot(x, y, 3, WHITE));
        ring(start[0], start[1], 8, WHITE); dot(start[0], start[1], 3.5, WHITE);
        tag('Current plan', start[0], start[1] + 24, 'center', WHITE);

        const done = walk >= SEARCH.length - 1.02, best: Pair = [px(BEST[0]), py(BEST[1])];
        if (done && !reduce) { const wave = (t / 1100) % 1; g.globalAlpha = 1 - wave; ring(best[0], best[1], 12 + wave * 24, ACCENT === WHITE ? CYAN : ACCENT); g.globalAlpha = 1; }
        if (!done) { dot(here[0], here[1], 6, CYAN); ring(here[0], here[1], 11, 'rgba(0,180,216,.6)'); }
        g.fillStyle = done ? ACCENT : CYAN; g.beginPath();
        for (let i = 0; i < 10; i++) { const r = i % 2 ? 5 : 12, a = i * TAU / 10 - TAU / 4; g[i ? 'lineTo' : 'moveTo'](best[0] + Math.cos(a) * r, best[1] + Math.sin(a) * r); }
        g.fill();
        tag('Better plan', best[0] - 16, best[1] - 18, 'right', '', done ? ACCENT : CYAN);
        tag('Efficient frontier', px(.94), py(frontier(.94)) - 20, 'right', ICE);
        tag('Possible plans', px(.94), py(.92), 'right');
      }
    }
  });

  const move = (e: PointerEvent) => {
    if (mode !== 1) return;
    const r = cv.getBoundingClientRect(), u = (e.clientX - r.left - plot.x) / plot.w, y = e.clientY - r.top;
    if (u > 0 && u < 1 && y > plot.y && y < plot.y + plot.h) { onDrag(); nowT = clamp(u, .18, .86); view.draw(); }
  };
  heroEl.addEventListener('pointermove', move);

  return {
    setLabels(next: TriptychLabels) { labels = next; view.draw(); },
    setMode(next: number) {
      if (next !== mode) since = -1;
      mode = next; cv.style.cursor = next === 1 ? 'ew-resize' : 'default'; view.draw();
    },
    destroy() { heroEl.removeEventListener('pointermove', move); view.destroy(); },
  };
}
