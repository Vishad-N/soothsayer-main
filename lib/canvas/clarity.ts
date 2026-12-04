/* The moving version of lib/art/clarity.ts, for wide screens. The points start scattered, organise,
   and then keep flowing from the left edge of the screen to the right. */
import { LANES, LINE_FROM, TONES, particles, place, radius, smooth, strand, tone, trend, type Particle } from "../art/clarity";
import { createStage, type Size } from "../stage";

const TAU = Math.PI * 2;
/* seconds for a point to cross the screen, and for the field to organise itself at the start */
const CROSSING = 22;
const SETTLE = 2.6;

export function createClarity(canvas: HTMLCanvasElement) {
  let list: Particle[] = [];
  let last = 0, age = 0, travel = 0;

  const view = createStage(canvas, {
    resize({ w }) {
      /* one point for about every 1.4px of width, within limits that stay cheap to draw */
      const count = Math.round(Math.max(640, Math.min(1300, w / 1.4)));
      if (count !== list.length) list = particles(count);
    },
    frame({ ctx, w, h }: Size & { ctx: CanvasRenderingContext2D }, time) {
      const step = last ? Math.min(.05, (time - last) / 1000) : 0;
      last = time;
      age += step;
      travel += step / CROSSING;
      const settled = smooth((age - .2) / SETTLE);
      ctx.clearRect(0, 0, w, h);

      /* the five strands, fading in as the points find them, then the one line they become */
      const faint = ctx.createLinearGradient(.36 * w, 0, .62 * w, 0);
      faint.addColorStop(0, "rgba(33,73,95,0)");
      faint.addColorStop(1, "rgba(33,73,95,.24)");
      ctx.globalAlpha = settled;
      ctx.lineWidth = 1;
      ctx.strokeStyle = faint;
      for (const lane of LANES) {
        ctx.beginPath();
        ctx.moveTo(.36 * w, strand(.36, lane) * h);
        for (let i = 1; i <= 44; i++) { const u = .36 + (.64 * i) / 44; ctx.lineTo(u * w, strand(u, lane) * h); }
        ctx.stroke();
      }
      const shade = ctx.createLinearGradient(LINE_FROM * w, 0, .94 * w, 0);
      shade.addColorStop(0, "rgba(0,126,156,0)");
      shade.addColorStop(1, TONES[4]);
      ctx.strokeStyle = shade;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(LINE_FROM * w, trend(LINE_FROM) * h);
      for (let i = 1; i <= 24; i++) { const u = LINE_FROM + ((1 - LINE_FROM) * i) / 24; ctx.lineTo(u * w, trend(u) * h); }
      ctx.stroke();

      /* one dot path and one trail path for each tone, so the cost barely grows with the number of points */
      const dots = TONES.map(() => new Path2D()), trails = TONES.map(() => new Path2D());
      for (const p of list) {
        const u = (p.u + travel * p.pace) % 1;
        const { y, clear } = place(p, u, settled);
        const restless = (1 - clear) * .035;
        const x = (u + Math.cos(age * p.pace * 1.3 + p.phase) * restless * .3) * w;
        const dy = (y + Math.sin(age * p.pace * 1.7 + p.phase) * restless) * h;
        const t = tone(p, clear), r = radius(p, t, clear);
        dots[t].moveTo(x + r, dy);
        dots[t].arc(x, dy, r, 0, TAU);
        /* once organised, a short tail shows which way the point is going */
        const tail = clear * clear * .018 * p.pace;
        if (tail > .003 && u > tail) {
          trails[t].moveTo((u - tail) * w, place(p, u - tail, settled).y * h);
          trails[t].lineTo(x, dy);
        }
      }
      ctx.lineWidth = 1.5;
      ctx.lineCap = "round";
      TONES.forEach((colour, i) => {
        ctx.globalAlpha = .32;
        ctx.strokeStyle = colour;
        ctx.stroke(trails[i]);
        ctx.globalAlpha = i ? .95 : .82;
        ctx.fillStyle = colour;
        ctx.fill(dots[i]);
      });
      ctx.globalAlpha = 1;
    },
  });

  return { destroy: view.destroy };
}
