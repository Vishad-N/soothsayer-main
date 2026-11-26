/* Points travel left to right through the four delivery stages: noise, lanes, blocks, a steady signal. */
import { seeded } from "../random";
import { createStage, prefersReducedMotion } from "../stage";

export function createPipeline(canvas: HTMLCanvasElement) {
  const reduce = prefersReducedMotion();
  const R = seeded(11), D = Array.from({ length: 300 }, (_, i) => ({ s: R(), y: R(), n: R() * 6.28, lane: i % 6 }));
  let active = 0;

  /* points travel left to right: noise, lanes, blocks, a steady monitored signal */
  const view = createStage(canvas, { frame(s, t) {
    const g = s.ctx, w = s.w, h = s.h, T = reduce ? 3 : t / 1000, q = w / 4;
    g.clearRect(0, 0, w, h);
    g.fillStyle = 'rgba(0,180,216,.12)'; g.fillRect(active * q, 0, q, h);
    for (let i = 1; i < 4; i++) { g.strokeStyle = 'rgba(170,222,239,.3)'; g.setLineDash([3, 7]); g.beginPath(); g.moveTo(i * q, 0); g.lineTo(i * q, h); g.stroke(); }
    g.setLineDash([]);
    const mix = (a: number, b: number, e: number) => a + (b - a) * e, ease = (e: number) => { e = Math.max(0, Math.min(1, e)); return e * e * (3 - 2 * e); };
    D.forEach(d => {
      const u = (d.s + T * .035) % 1, x = u * w;
      const noise = h * (.1 + .8 * d.y) + Math.sin(T * 2 + d.n) * 9;
      const lane = h * (.18 + d.lane * .128);
      const block = h * (.26 + (d.lane % 3) * .24) + (d.y - .5) * h * .09;
      const sig = h * (.5 + .19 * Math.sin(u * 38 - T * 1.4)) + (d.y - .5) * 6;
      let y = mix(noise, lane, ease((u - .17) * 7));
      y = mix(y, block, ease((u - .43) * 7)); y = mix(y, sig, ease((u - .70) * 7));
      g.fillStyle = u < .25 ? '#6093B1' : u < .5 ? '#AADEEF' : u < .75 ? '#fff' : '#00B4D8';
      if (u > .5 && u < .75) g.fillRect(x - 5, y - 2.5, 10, 5); else { g.beginPath(); g.arc(x, y, 2.4, 0, 6.29); g.fill(); }
    });
  } });

  return {
    show(stage: number) { active = stage; view.draw(); },
    destroy: view.destroy,
  };
}
