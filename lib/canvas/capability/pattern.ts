/* Pattern recognition: two spiral arms are hidden in a cloud of noise. A sweep passes over the cloud,
   the points that belong together light up one by one, and the shape connects itself. */
import { seeded } from "../../random";
import { CYAN, ICE, MIST, TAU, TEAL, WHITE, clamp, dot, glow, inOut, loop, path, rgba, ring, rise, span, upTo, type Point, type Scene } from "./kit";

interface Star { r: number; a: number; z: number; arm: number; order: number; wobble: number }

export const pattern: Scene = {
  poster: 6.6,
  frame() {
    const rand = seeded(97);
    const gauss = () => Math.sqrt(-2 * Math.log(rand() + 1e-9)) * Math.cos(TAU * rand());
    const stars: Star[] = [];
    /* the signal: two arms, 36 points each */
    for (let arm = 0; arm < 2; arm++) {
      for (let i = 0; i < 36; i++) {
        const u = i / 35;
        stars.push({ r: 26 + u * 176 + gauss() * 2, a: arm * Math.PI + u * 4.1 + gauss() * .022, z: 1.7 + rand() * 1.3, arm, order: u, wobble: rand() * TAU });
      }
    }
    /* the noise around it, spread evenly over the disc */
    for (let i = 0; i < 310; i++) {
      stars.push({ r: Math.sqrt(rand()) * 218, a: rand() * TAU, z: .8 + rand() * 1.5, arm: -1, order: 0, wobble: rand() * TAU });
    }
    const CX = 300, CY = 222, TILT = .88;

    return (g, t) => {
      const { at, alive } = loop(t, 10.5);
      const turn = t * .075;
      const place = (s: Star): Point => {
        const a = s.a + turn;
        return [CX + Math.cos(a) * s.r * 1.24 + Math.sin(t * .8 + s.wobble) * 1.3, CY + Math.sin(a) * s.r * TILT + Math.cos(t * .7 + s.wobble) * 1.3];
      };

      /* range rings */
      for (let i = 1; i <= 4; i++) {
        g.strokeStyle = rgba(MIST, .07 + (i === 4 ? .05 : 0));
        g.lineWidth = 1;
        g.setLineDash(i % 2 ? [2, 6] : []);
        g.beginPath();
        g.ellipse(CX, CY, i * 54 * 1.24, i * 54 * TILT, 0, 0, TAU);
        g.stroke();
        g.setLineDash([]);
      }

      /* the sweep: one turn, a bright edge with a fading wake */
      const sweeping = span(at, .8, 4.4);
      const sweep = -Math.PI / 2 + inOut(sweeping) * TAU;
      const sweepOn = sweeping > 0 && sweeping < 1 ? Math.min(1, sweeping * 8, (1 - sweeping) * 8) : 0;
      if (sweepOn > 0) {
        g.save();
        g.translate(CX, CY);
        g.scale(1.24, TILT);
        for (let i = 0; i < 26; i++) {
          g.fillStyle = rgba(CYAN, .13 * sweepOn * (1 - i / 26) ** 2);
          g.beginPath();
          g.moveTo(0, 0);
          g.arc(0, 0, 220, sweep - (i + 1) * .045, sweep - i * .045);
          g.fill();
        }
        path(g, [[0, 0], [Math.cos(sweep) * 220, Math.sin(sweep) * 220]], rgba(ICE, .75 * sweepOn), 1.2);
        g.restore();
      }

      /* when the sweep reaches a point's direction, a signal point is recognised */
      const recognised = (s: Star) => {
        const around = (((s.a + turn + Math.PI / 2) % TAU) + TAU) % TAU;
        return rise(at, .9 + (around / TAU) * 3.1 + s.order * .5, .55);
      };

      stars.forEach((s, i) => {
        const [x, y] = place(s);
        const twinkle = .7 + .3 * Math.sin(t * 1.6 + s.wobble);
        if (s.arm < 0) {
          /* noise dims once the pattern is clear */
          const dim = 1 - .55 * rise(at, 4.6, 1.2);
          const near = sweepOn * clamp(1 - Math.abs(Math.atan2(Math.sin(s.a + turn - sweep), Math.cos(s.a + turn - sweep))) * 4);
          dot(g, x, y, s.z, rgba(MIST, (.34 * twinkle + near * .5) * dim));
          return;
        }
        const found = recognised(s), tint = s.arm ? TEAL : CYAN;
        dot(g, x, y, s.z, rgba(MIST, .36 * twinkle * (1 - found)));
        if (found <= 0) return;
        const pop = 1 + (1 - found) * 2.4;
        glow(g, x, y, 15 * pop, tint, .5 * found);
        dot(g, x, y, (s.z + .5) * (1 + (1 - found) * .8), rgba(i % 6 === 0 ? WHITE : tint, found));
      });

      /* each arm joins itself up from the middle outwards, with nearby noise left alone */
      for (let arm = 0; arm < 2; arm++) {
        const points = stars.filter((s) => s.arm === arm).map(place);
        const drawn = inOut(span(at, 4.2 + arm * .35, 6 + arm * .35));
        if (drawn <= 0) continue;
        const tint = arm ? TEAL : CYAN, line = upTo(points, drawn);
        path(g, line, rgba(tint, .16), 7);
        path(g, line, rgba(tint, .85), 1.3);
        /* shorter links across the arm give it the look of a network */
        for (let i = 0; i + 3 < line.length; i += 3) path(g, [points[i], points[i + 3]], rgba(tint, .24), .8);
        /* once joined, light runs along it */
        if (at > 6.4) {
          const u = ((at - 6.4) * .42 + arm * .5) % 1;
          const head = Math.floor(u * (points.length - 1));
          for (let k = 0; k < 6 && head - k >= 0; k++) {
            const [x, y] = points[head - k];
            glow(g, x, y, 22 - k * 2.5, WHITE, .55 * (1 - k / 6));
          }
        }
      }

      /* the common origin of the two arms */
      const origin = rise(at, 6.1, .7);
      if (origin > 0) {
        glow(g, CX, CY, 44, ICE, .55 * origin);
        dot(g, CX, CY, 3.4, rgba(WHITE, origin));
        ring(g, CX, CY, 12 * origin, rgba(ICE, .8 * origin), 1.2);
        const wave = ((at - 6.1) * .6) % 1;
        ring(g, CX, CY, 12 + wave * 38, rgba(ICE, .5 * (1 - wave) * origin), 1);
      }
      return Math.min(alive, rise(at, 0, .5));
    };
  },
};
