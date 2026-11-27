/* Computer vision: a turning brake rotor is inspected. A radar pass picks up feature points, the system locks
   on to a hairline crack and keeps tracking it as the part turns, and a loupe traces its exact shape. */
import { seeded } from "../../random";
import { CYAN, ICE, MIST, TAU, TEAL, WHITE, box, brackets, clamp, dot, glass, glow, inOut, lerp, loop, path, rgba, ring, rise, span, upTo, type Point, type Scene } from "./kit";

type G = CanvasRenderingContext2D;
const CX = 226, CY = 226, R = 170;
const LOUPE = { x: 478, y: 128, r: 84 };

/* the crack in the rotor's own coordinates: angle and distance from the centre */
const CRACK: [number, number][] = [[-.5, 94], [-.468, 103], [-.482, 110], [-.447, 119], [-.455, 127], [-.418, 134], [-.43, 142], [-.402, 151]];
const BRANCH: [number, number][] = [[-.447, 119], [-.4, 123], [-.382, 131]];
const crackPoints = (list: [number, number][]): Point[] => list.map(([a, d]) => [Math.cos(a) * d, Math.sin(a) * d]);

function rotor(g: G, detail: boolean) {
  const metal = g.createRadialGradient(-50, -60, 20, 0, 0, R);
  metal.addColorStop(0, "rgba(74,128,158,.95)");
  metal.addColorStop(.55, "rgba(30,76,104,.95)");
  metal.addColorStop(1, "rgba(14,48,72,.95)");
  dot(g, 0, 0, R, metal);
  ring(g, 0, 0, R, rgba(ICE, .75), 1.6);
  ring(g, 0, 0, R - 6, rgba(ICE, .25));
  /* machining marks on the friction face */
  for (let d = 80; d < R - 10; d += detail ? 3.5 : 7) ring(g, 0, 0, d, rgba(ICE, d % 14 < 4 ? .16 : .07), .7);
  ring(g, 0, 0, 76, rgba(ICE, .55), 1.4);
  /* two rings of drilled holes, offset in a spiral */
  for (let i = 0; i < 18; i++) {
    for (const [d, off, size] of [[98, 0, 5], [126, .12, 5.5], [151, .24, 4.5]]) {
      const a = (i / 18) * TAU + off;
      if (Math.abs(Math.atan2(Math.sin(a + .45), Math.cos(a + .45))) < .2) continue;
      dot(g, Math.cos(a) * d, Math.sin(a) * d, size, "rgba(4,20,33,.92)");
      ring(g, Math.cos(a) * d, Math.sin(a) * d, size, rgba(ICE, .45), .9);
    }
  }
  /* the hub, its bolt holes and the centre bore */
  const hub = g.createRadialGradient(-16, -20, 4, 0, 0, 66);
  hub.addColorStop(0, "rgba(88,140,170,1)");
  hub.addColorStop(1, "rgba(18,54,78,1)");
  dot(g, 0, 0, 62, hub);
  ring(g, 0, 0, 62, rgba(ICE, .55), 1.2);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU - TAU / 4;
    dot(g, Math.cos(a) * 41, Math.sin(a) * 41, 8.5, "rgba(4,20,33,.95)");
    ring(g, Math.cos(a) * 41, Math.sin(a) * 41, 8.5, rgba(ICE, .6), 1);
    ring(g, Math.cos(a) * 41, Math.sin(a) * 41, 12, rgba(ICE, .18), 1);
  }
  dot(g, 0, 0, 21, "rgba(4,20,33,.95)");
  ring(g, 0, 0, 21, rgba(ICE, .7), 1.3);
}

function crack(g: G, width: number) {
  for (const list of [CRACK, BRANCH]) {
    const line = crackPoints(list);
    path(g, line, "rgba(2,10,18,.95)", width * 1.8);
    path(g, line.map(([x, y]) => [x + 1.1, y + .8]), rgba(ICE, .55), width * .45);
  }
}

export const vision: Scene = {
  poster: 7.2,
  frame() {
    const rand = seeded(19);
    const features = Array.from({ length: 86 }, () => ({ a: rand() * TAU, d: [21, 62, 76, 98, 126, 151, R - 6][Math.floor(rand() * 7)] + (rand() - .5) * 8, p: rand() * TAU }));
    const speck: [number, number] = [2.35, 139];

    return (g, t) => {
      const { at, alive } = loop(t, 10.5);
      const turn = -.1 + t * .075 - Math.floor(t / 10.5) * 10.5 * .075;
      const spun = (a: number, d: number): Point => [CX + Math.cos(a + turn) * d, CY + Math.sin(a + turn) * d];
      const enter = rise(at, 0, .8);

      /* inspection stage: crosshair and a graduated ring */
      glow(g, CX, CY, 250, CYAN, .16);
      path(g, [[CX - R - 30, CY], [CX + R + 30, CY]], rgba(MIST, .14), 1, [2, 6]);
      path(g, [[CX, CY - R - 30], [CX, CY + R + 30]], rgba(MIST, .14), 1, [2, 6]);
      for (let i = 0; i < 120; i++) {
        const a = (i / 120) * TAU - t * .04, long = i % 10 === 0;
        path(g, [[CX + Math.cos(a) * (R + 11), CY + Math.sin(a) * (R + 11)], [CX + Math.cos(a) * (R + (long ? 22 : 16)), CY + Math.sin(a) * (R + (long ? 22 : 16))]], rgba(MIST, long ? .55 : .22), 1);
      }

      g.save();
      g.translate(CX, CY);
      g.scale(.94 + enter * .06, .94 + enter * .06);
      g.rotate(turn);
      rotor(g, true);
      crack(g, 1.5);
      dot(g, Math.cos(speck[0]) * speck[1], Math.sin(speck[0]) * speck[1], 2.6, "rgba(2,10,18,.95)");
      g.restore();

      /* the radar pass */
      const pass = span(at, .8, 3.1);
      const sweep = -TAU / 4 + inOut(pass) * TAU * 1.02;
      const sweepOn = pass > 0 && pass < 1 ? Math.min(1, pass * 9, (1 - pass) * 9) : 0;
      if (sweepOn > 0) {
        for (let i = 0; i < 30; i++) {
          g.fillStyle = rgba(CYAN, .24 * sweepOn * (1 - i / 30) ** 2);
          g.beginPath();
          g.moveTo(CX, CY);
          g.arc(CX, CY, R, sweep - (i + 1) * .036, sweep - i * .036);
          g.fill();
        }
        path(g, [[CX, CY], [CX + Math.cos(sweep) * (R + 22), CY + Math.sin(sweep) * (R + 22)]], rgba(WHITE, .95 * sweepOn), 1.5);
        glow(g, CX + Math.cos(sweep) * R, CY + Math.sin(sweep) * R, 22, CYAN, sweepOn);
      }

      /* feature points are picked up as the pass reaches them, then mesh with their neighbours */
      const calm = 1 - .72 * rise(at, 4, 1);
      const picked = features.map((f) => {
        const around = (((f.a + turn + TAU / 4) % TAU) + TAU) % TAU;
        return { at: spun(f.a, f.d), here: rise(at, .85 + (around / TAU) * 2.2, .35), p: f.p };
      });
      picked.forEach((a, i) => {
        if (a.here <= 0) return;
        for (let j = i + 1; j < picked.length; j++) {
          const b = picked[j], gap = Math.hypot(a.at[0] - b.at[0], a.at[1] - b.at[1]);
          if (gap < 44 && b.here > 0) path(g, [a.at, b.at], rgba(CYAN, .3 * Math.min(a.here, b.here) * calm), .8);
        }
        const [x, y] = a.at, size = 2.2 + (1 - a.here) * 7;
        box(g, x - size, y - size, size * 2, size * 2, 1, undefined, rgba(i % 7 ? CYAN : WHITE, a.here * calm * (.65 + .35 * Math.sin(t * 3 + a.p))), 1);
      });

      /* a second, smaller finding */
      const small = rise(at, 4.5, .5);
      if (small > 0) {
        const [x, y] = spun(speck[0], speck[1]), s = 11 + (1 - small) * 20;
        brackets(g, x - s, y - s, s * 2, s * 2, 5, rgba(TEAL, small), 1.6);
        glow(g, x, y, 20, TEAL, .45 * small);
      }

      /* lock on: the frame closes in on the crack and then follows it round */
      const lock = rise(at, 3.15, .65);
      const corners = crackPoints([...CRACK, ...BRANCH]).map(([x, y]) => [CX + x * Math.cos(turn) - y * Math.sin(turn), CY + x * Math.sin(turn) + y * Math.cos(turn)]);
      const xs = corners.map((p) => p[0]), ys = corners.map((p) => p[1]);
      const pad = 12 + (1 - lock) * 62;
      const bx = Math.min(...xs) - pad, by = Math.min(...ys) - pad, bw = Math.max(...xs) - bx + pad, bh = Math.max(...ys) - by + pad;
      if (lock > 0) {
        glow(g, bx + bw / 2, by + bh / 2, 66, CYAN, .5 * lock);
        box(g, bx, by, bw, bh, 3, rgba(CYAN, .09 * lock), rgba(CYAN, .35 * lock), 1);
        brackets(g, bx, by, bw, bh, 13, rgba(WHITE, lock), 2.4);
        const scan = by + ((t * .9) % 1) * bh;
        path(g, [[bx + 2, scan], [bx + bw - 2, scan]], rgba(CYAN, .8 * lock), 1.2);
      }

      /* the loupe */
      const open = rise(at, 4, .65);
      if (open > 0) {
        const radius = LOUPE.r * (.9 + .1 * open);
        const anchor: Point = [bx + bw, by + bh / 2];
        const angle = Math.atan2(anchor[1] - LOUPE.y, anchor[0] - LOUPE.x);
        const rim: Point = [LOUPE.x + Math.cos(angle) * radius, LOUPE.y + Math.sin(angle) * radius];
        path(g, upTo([anchor, rim], open), rgba(ICE, .75), 1.2, [4, 4], -t * 14);
        dot(g, anchor[0], anchor[1], 3, rgba(WHITE, open));
        glow(g, LOUPE.x, LOUPE.y, radius * 1.7, CYAN, .24 * open);

        const centre = crackPoints(CRACK)[4];
        g.save();
        g.globalAlpha = open;
        g.beginPath();
        g.arc(LOUPE.x, LOUPE.y, radius, 0, TAU);
        g.clip();
        dot(g, LOUPE.x, LOUPE.y, radius, "rgb(7,30,47)");
        g.translate(LOUPE.x, LOUPE.y);
        g.scale(2.5, 2.5);
        g.rotate(turn);
        g.translate(-centre[0], -centre[1]);
        rotor(g, true);
        crack(g, 1.5);
        /* segmentation: the exact pixels of the crack are traced and filled */
        const trace = inOut(span(at, 4.8, 6.4)), line = upTo(crackPoints(CRACK), trace);
        path(g, line, rgba(CYAN, .35), 7);
        path(g, line, rgba(CYAN, .95), 1.5);
        const branch = upTo(crackPoints(BRANCH), inOut(span(at, 5.5, 6.4)));
        path(g, branch, rgba(CYAN, .35), 6);
        path(g, branch, rgba(CYAN, .95), 1.2);
        crackPoints(CRACK).forEach(([x, y], i) => {
          if (i / (CRACK.length - 1) <= trace && trace > 0) { dot(g, x, y, 1.9, rgba(WHITE)); ring(g, x, y, 3.2, rgba(CYAN, .9), .7); }
        });
        g.restore();
        g.globalAlpha = 1;

        ring(g, LOUPE.x, LOUPE.y, radius, rgba(ICE, .85 * open), 1.6);
        ring(g, LOUPE.x, LOUPE.y, radius + 8, rgba(MIST, .22 * open), 3);
        /* confidence fills the outer ring */
        const sure = inOut(span(at, 5.6, 7));
        if (sure > 0) {
          ring(g, LOUPE.x, LOUPE.y, radius + 8, rgba(CYAN, open), 3, -TAU / 4, -TAU / 4 + TAU * .93 * sure);
          const end = -TAU / 4 + TAU * .93 * sure;
          glow(g, LOUPE.x + Math.cos(end) * (radius + 8), LOUPE.y + Math.sin(end) * (radius + 8), 17, CYAN, open);
        }
      }

      /* the record of the inspection: the crack's profile along its length */
      const report = rise(at, 6.2, .6);
      if (report > 0) {
        const x = 410, y = 264 + (1 - report) * 14;
        glass(g, x, y, 162, 108, 14, report, .3);
        dot(g, x + 18, y + 19, 4.5, rgba(CYAN, report));
        ring(g, x + 18, y + 19, 8.5, rgba(CYAN, .4 * report));
        box(g, x + 34, y + 16, 64, 6, 3, rgba(WHITE, .85 * report));
        const drawn = inOut(span(at, 6.5, 7.8));
        for (let i = 0; i < 26; i++) {
          const u = i / 25;
          if (u > drawn) break;
          const h = 6 + 34 * Math.exp(-(((u - .52) / .24) ** 2)) + Math.sin(i * 2.4) * 4;
          box(g, x + 15 + i * 5.2, y + 90 - clamp(h, 3, 46), 3.2, clamp(h, 3, 46), 1.6, rgba(h > 28 ? CYAN : MIST, (h > 28 ? .95 : .55) * report));
        }
        path(g, [[x + 14, y + 94], [x + lerp(14, 148, drawn), y + 94]], rgba(MIST, .45 * report), 1);
      }
      return Math.min(alive, enter);
    };
  },
};
