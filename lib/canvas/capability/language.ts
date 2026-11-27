/* Text analytics and NLP: a sentence is read, its grammar is drawn as arcs, the meaningful words are picked out,
   and each one drops into a map of meaning where related ideas sit together. */
import { seeded } from "../../random";
import { CYAN, ICE, MIST, TAU, TEAL, WHITE, along, box, clamp, comet, curve, dot, glow, inOut, loop, path, rgba, ring, rise, span, upTo, type Point, type Scene } from "./kit";

const BASE = 142;
const WIDTHS = [34, 66, 44, 26, 76, 52, 30, 62];
/* which idea each word belongs to; -1 for the small words that only hold the sentence together */
const IDEA = [-1, 0, 1, -1, 2, 0, -1, 1];
const TINTS = [CYAN, TEAL, ICE];
/* grammar: head, dependent, how high the arc rises */
const ARCS: [number, number, number][] = [[1, 0, 24], [2, 1, 38], [2, 4, 62], [4, 3, 26], [4, 5, 36], [2, 7, 94], [7, 6, 26]];
const SPACE: Point[] = [[130, 316], [306, 362], [474, 306]];

export const language: Scene = {
  poster: 8.4,
  frame() {
    const rand = seeded(131);
    const gauss = () => Math.sqrt(-2 * Math.log(rand() + 1e-9)) * Math.cos(TAU * rand());
    let x = (600 - WIDTHS.reduce((a, b) => a + b, 0) - 9 * (WIDTHS.length - 1)) / 2;
    const words = WIDTHS.map((w, i) => {
      const word = { x, w, cx: x + w / 2, idea: IDEA[i], strokes: Array.from({ length: Math.floor((w - 12) / 7) }, () => 3 + rand() * 6) };
      x += w + 9;
      return word;
    });
    /* where each meaningful word lands inside its own group */
    const seen = [0, 0, 0];
    const landing = words.map((w): Point => {
      if (w.idea < 0) return [0, 0];
      const n = seen[w.idea]++;
      return [SPACE[w.idea][0] + (n ? 26 : -22), SPACE[w.idea][1] + (n ? -16 : 12)];
    });
    /* the wider vocabulary already in the map */
    const cloud = Array.from({ length: 150 }, (_, i) => {
      const idea = i % 3;
      return { idea, dx: gauss() * 34, dy: gauss() * 21, p: rand() * TAU, z: .7 + rand() * 1.5 };
    });

    return (g, t) => {
      const { at, alive } = loop(t, 11.5);

      /* the map of meaning: three neighbourhoods */
      const map = rise(at, .2, 1);
      SPACE.forEach(([cx, cy], k) => {
        const woken = rise(at, 5.1 + k * .2, .8);
        glow(g, cx, cy, 100 + woken * 14, TINTS[k], (.08 + .2 * woken) * map);
        [46, 72].forEach((r, n) => {
          g.strokeStyle = rgba(TINTS[k], (n ? .12 : .24) * (.5 + woken) * map);
          g.lineWidth = 1;
          g.setLineDash(n ? [2, 6] : []);
          g.beginPath();
          g.ellipse(cx, cy, r * 1.12, r * .68, Math.sin(k * 2) * .18, 0, TAU);
          g.stroke();
          g.setLineDash([]);
        });
      });
      cloud.forEach((c) => {
        const [cx, cy] = SPACE[c.idea];
        dot(g, cx + c.dx + Math.sin(t * .6 + c.p) * 3, cy + c.dy + Math.cos(t * .5 + c.p) * 3, c.z, rgba(TINTS[c.idea], (.2 + .3 * rise(at, 5.2 + c.idea * .2, 1)) * map));
      });
      /* neighbourhoods are related to one another */
      [[0, 1], [1, 2], [0, 2]].forEach(([a, b], n) => {
        const bridge = curve(SPACE[a], [SPACE[a][0] + 50, SPACE[a][1] - (n === 2 ? 92 : -20)], [SPACE[b][0] - 50, SPACE[b][1] - (n === 2 ? 92 : -20)], SPACE[b]);
        path(g, upTo(bridge, inOut(span(at, 7.4 + n * .2, 8.4 + n * .2))), rgba(MIST, .28), 1, [3, 6], -t * 10);
      });

      /* the sentence, with a reading light passing over it */
      const read = span(at, .7, 2.3);
      const reader = words[0].x - 14 + read * (words[7].x + words[7].w - words[0].x + 28);
      words.forEach((w, i) => {
        const enter = rise(at, i * .06, .4);
        const wasRead = clamp((reader - w.x) / w.w);
        const named = w.idea >= 0 ? rise(at, 3.9 + i * .12, .5) : 0;
        const y = BASE + (1 - enter) * 10;
        const tint = w.idea >= 0 ? TINTS[w.idea] : ICE;
        if (named > 0) glow(g, w.cx, y, w.w * .85, tint, .38 * named);
        box(g, w.x, y - 15, w.w, 30, 8, rgba(named > 0 ? tint : "30,78,108", named > 0 ? .1 + .12 * named : .6 * enter), rgba(named > 0 ? tint : MIST, named > 0 ? .4 + .55 * named : .25 * enter));
        /* letter shapes in place of lettering */
        w.strokes.forEach((h, n) => {
          const sx = w.x + 8 + n * 7;
          box(g, sx, y + 4 - h, 4, h, 1.5, rgba(sx < reader && read < 1 ? WHITE : named > .5 ? WHITE : ICE, (.35 + .5 * wasRead) * enter));
        });
        if (named > 0) box(g, w.x + 4, y + 22, (w.w - 8) * named, 3, 1.5, rgba(tint, named));
      });
      if (read > 0 && read < 1) {
        glow(g, reader, BASE, 38, CYAN, .8);
        path(g, [[reader, BASE - 28], [reader, BASE + 28]], rgba(WHITE, .9), 1.5);
      }

      /* the grammar arcs grow from head to dependent, and attention then moves from word to word */
      const attending = at > 4.4;
      const focus = [2, 4, 7, 1][Math.floor(Math.max(0, at - 4.4) / 1.5) % 4];
      ARCS.forEach(([a, b, h], n) => {
        const grown = inOut(span(at, 2.1 + n * .17, 2.8 + n * .17));
        if (grown <= 0) return;
        const arc = curve([words[a].cx, BASE - 18], [words[a].cx, BASE - 18 - h * 1.12], [words[b].cx, BASE - 18 - h * 1.12], [words[b].cx, BASE - 18]);
        const mine = attending && (a === focus || b === focus);
        const part = upTo(arc, grown);
        if (mine) path(g, part, rgba(CYAN, .2), 7);
        path(g, part, rgba(mine ? CYAN : MIST, mine ? .95 : attending ? .22 : .5), mine ? 1.8 : 1.1);
        if (grown >= 1) dot(g, words[b].cx, BASE - 19, 2.4, rgba(mine ? WHITE : MIST, mine ? 1 : .6));
        if (mine) comet(g, arc, ((at * .9 + n * .23) % 1.3), CYAN, .95, .25, 1.8);
      });
      if (attending) {
        const w = words[focus];
        box(g, w.x - 4, BASE - 19, w.w + 8, 38, 11, undefined, rgba(WHITE, .85), 1.4);
      }

      /* meaning falls out of the sentence into the map */
      words.forEach((w, i) => {
        if (w.idea < 0) return;
        const go = 4.5 + i * .17;
        const u = inOut(span(at, go, go + 1.15));
        if (u <= 0) return;
        const to = landing[i], tint = TINTS[w.idea];
        const fall = curve([w.cx, BASE + 28], [w.cx, BASE + 112], [to[0], to[1] - 92], to);
        path(g, upTo(fall, u), rgba(tint, .22 * (1 - .5 * rise(at, 7.6, 1))), 1);
        comet(g, fall, u * 1.2, tint, .9, .2, 1.8);
        const landed = rise(at, go + 1.1, .5);
        if (u >= 1) {
          const wave = clamp((at - go - 1.1) / .9);
          if (wave < 1) ring(g, to[0], to[1], 6 + wave * 22, rgba(tint, 1 - wave), 1.4);
          glow(g, to[0], to[1], 24, tint, .75 * landed);
          dot(g, to[0], to[1], 5.5 * landed, rgba(WHITE));
          ring(g, to[0], to[1], 9 * landed, rgba(tint, landed), 1.6);
          box(g, to[0] + 14, to[1] - 5, w.w * .5 * landed, 10, 5, rgba(tint, .22), rgba(tint, .75));
        } else {
          const [px, py] = along(fall, u);
          box(g, px - 12, py - 5, 24, 10, 5, rgba(tint, .75));
        }
      });
      /* words with the same idea are linked */
      [0, 1].forEach((idea) => {
        const [a, b] = words.map((w, i) => (w.idea === idea ? i : -1)).filter((i) => i >= 0);
        const joined = inOut(span(at, 7, 7.8));
        if (joined > 0) path(g, upTo([landing[a], landing[b]], joined), rgba(TINTS[idea], .85), 1.4);
      });
      return alive;
    };
  },
};
