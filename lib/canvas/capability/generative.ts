/* Generative AI: passages are retrieved from your own documents, pass through the model,
   and an answer writes itself with each line tied back to where it came from. */
import { seeded } from "../../random";
import { CYAN, ICE, MIST, TAU, TEAL, WHITE, box, clamp, comet, curve, dot, glass, glow, inOut, loop, path, rgba, ring, rise, span, upTo, type Point, type Scene } from "./kit";

const DOCS = [{ y: 46, tint: CYAN, pick: 2 }, { y: 172, tint: ICE, pick: 4 }, { y: 298, tint: TEAL, pick: 1 }];
const CORE: Point = [272, 220];
const ANSWER = { x: 372, y: 84, w: 206, h: 272 };

export const generative: Scene = {
  poster: 7,
  frame() {
    const r = seeded(41);
    const rows = DOCS.map(() => Array.from({ length: 6 }, () => .5 + r() * .5));
    /* the answer, as lines of "words" */
    const words: { x: number; y: number; w: number; source: number }[] = [];
    for (let line = 0; line < 8; line++) {
      let x = ANSWER.x + 20;
      const end = ANSWER.x + ANSWER.w - 20 - (line % 3 === 2 ? 60 : 0);
      while (x < end - 12) {
        const w = Math.min(12 + r() * 30, end - x);
        words.push({ x, y: ANSWER.y + 48 + line * 21 + Math.floor(line / 3) * 8, w, source: Math.floor(line / 3) });
        x += w + 6;
      }
    }
    const links = DOCS.map((d) => {
      const y = d.y + 25 + d.pick * 11;
      return curve([154, y], [214, y], [206, CORE[1]], [CORE[0] - 34, CORE[1]]);
    });
    const output = curve([CORE[0] + 36, CORE[1]], [330, CORE[1]], [338, 150], [ANSWER.x, 150]);
    const motes = Array.from({ length: 44 }, () => ({ a: r() * TAU, d: 40 + r() * 26, s: .25 + r() * .7, z: .5 + r() * 1.3 }));

    return (g, t) => {
      const { at, alive } = loop(t, 10);

      /* the sources */
      DOCS.forEach((d, i) => {
        const enter = rise(at, i * .12, .6), found = rise(at, .9 + i * .45, .5);
        const x = 28 - (1 - enter) * 24;
        glass(g, x, d.y, 126, 96, 12, enter, found * .55);
        box(g, x + 14, d.y + 12, 34, 5, 2.5, rgba(WHITE, .7 * enter));
        rows[i].forEach((len, j) => {
          const y = d.y + 25 + j * 11, chosen = j === d.pick;
          box(g, x + 14, y - 2, 98 * len, 4, 2, rgba(MIST, .3 * enter));
          if (chosen && found > 0) {
            glow(g, x + 14 + 49 * len, y, 46, d.tint, .22 * found);
            box(g, x + 10, y - 5, (98 * len + 8) * found, 10, 4, rgba(d.tint, .3), rgba(d.tint, .8));
            box(g, x + 14, y - 2, 98 * len * found, 4, 2, rgba(WHITE, .95));
          }
        });
      });

      /* threads from each passage to the model */
      links.forEach((line, i) => {
        const drawn = inOut(span(at, 1.3 + i * .45, 2.3 + i * .45));
        path(g, upTo(line, drawn), rgba(DOCS[i].tint, .3), 1.2);
        for (let k = 0; k < 3; k++) {
          const u = ((at - 2.1 - i * .45) * .62 - k * .33) % 1;
          if (at > 2.1 + i * .45 && at < 7.6 && u > 0) comet(g, line, u, DOCS[i].tint, 1, .2, 1.8);
        }
      });

      /* the model: rings turning at different speeds around a bright centre */
      const busy = rise(at, 2.2, .8) * (1 - .6 * span(at, 7.2, 8.2));
      const [cx, cy] = CORE;
      glow(g, cx, cy, 92, CYAN, .2 + .3 * busy);
      motes.forEach((m, i) => {
        const a = m.a + t * m.s * (i % 2 ? 1 : -1), d = m.d + Math.sin(t * 1.7 + i) * 3;
        dot(g, cx + Math.cos(a) * d, cy + Math.sin(a) * d * .86, m.z * .8, rgba(i % 5 ? ICE : WHITE, .25 + .5 * busy * (.5 + .5 * Math.sin(t * 3 + i))));
      });
      [[34, .9, 1.5], [27, -1.5, 1.2], [20, 2.2, 1]].forEach(([radius, speed, width], i) => {
        for (let k = 0; k < 3; k++) {
          const from = t * speed + (k * TAU) / 3 + i;
          ring(g, cx, cy, radius, rgba(i === 1 ? ICE : CYAN, .35 + .45 * busy), width, from, from + 1.15);
        }
      });
      const heart = g.createRadialGradient(cx - 3, cy - 4, 1, cx, cy, 15);
      heart.addColorStop(0, rgba(WHITE, 1));
      heart.addColorStop(.45, rgba(ICE, .95));
      heart.addColorStop(1, rgba(CYAN, .2));
      g.fillStyle = heart;
      g.beginPath();
      g.arc(cx, cy, 13 + Math.sin(t * 4) * 1.4 * busy, 0, TAU);
      g.fill();

      /* the answer */
      const open = rise(at, 2.5, .6);
      path(g, upTo(output, inOut(span(at, 2.6, 3.2))), rgba(CYAN, .4), 1.2);
      for (let k = 0; k < 2; k++) {
        const u = ((at - 3) * .9 - k * .5) % 1;
        if (at > 3 && at < 7.2 && u > 0) comet(g, output, u, CYAN, 1, .3, 2);
      }
      const top = ANSWER.y + (1 - open) * 16;
      glow(g, ANSWER.x + ANSWER.w / 2, top + ANSWER.h / 2, 190, CYAN, .09 * open);
      glass(g, ANSWER.x, top, ANSWER.w, ANSWER.h, 16, open, .35 * busy);
      dot(g, ANSWER.x + 24, top + 22, 5, rgba(CYAN, open));
      ring(g, ANSWER.x + 24, top + 22, 9, rgba(CYAN, .35 * open));
      box(g, ANSWER.x + 40, top + 19, 56, 6, 3, rgba(WHITE, .75 * open));

      /* words arrive one after another, new ones still glowing, with a caret after the last */
      const written = clamp((at - 3.2) / 3.9) * words.length;
      words.forEach((w, i) => {
        const age = written - i;
        if (age <= 0) return;
        const fresh = clamp(1 - age / 4), y = w.y + (1 - clamp(age)) * 4;
        if (fresh > 0) glow(g, w.x + w.w / 2, y, 20, CYAN, .45 * fresh);
        box(g, w.x, y - 3.5, w.w * clamp(age), 7, 3.5, rgba(fresh > .4 ? WHITE : ICE, .5 + .45 * fresh));
      });
      const last = words[Math.min(words.length - 1, Math.floor(written))];
      if (written > 0 && written < words.length && Math.sin(t * 12) > -.3) box(g, last.x + last.w * (written % 1) + 3, last.y - 7, 2.5, 14, 1, rgba(CYAN));

      /* citations: one for each source, once its lines are written */
      DOCS.forEach((d, i) => {
        const here = rise(at, 7.15 + i * .22, .4);
        if (here <= 0) return;
        const x = ANSWER.x + 20 + i * 38, y = ANSWER.y + ANSWER.h - 24 + (1 - here) * 8;
        box(g, x, y - 8, 30, 16, 8, rgba(d.tint, .18 * here), rgba(d.tint, .9 * here));
        dot(g, x + 9, y, 3, rgba(d.tint, here));
        box(g, x + 16, y - 2, 8, 4, 2, rgba(WHITE, .8 * here));
        const back = curve([x + 15, y + 10], [x - 40, 424], [150, 424], [154, d.y + 25 + d.pick * 11]);
        comet(g, back, (at - 7.4 - i * .22) * .8, d.tint, .85, .18, 1.4);
      });

      return alive;
    };
  },
};
