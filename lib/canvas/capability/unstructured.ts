/* Unstructured data: documents, pictures, recordings, messages and logs drift in a loose cloud.
   One at a time each passes through a lens, breaks into pieces and takes its place as a row in a clean table. */
import { seeded } from "../../random";
import { CYAN, ICE, MIST, TAU, TEAL, WHITE, box, clamp, comet, cubic, curve, dot, glass, glow, inOut, lerp, loop, path, rgba, ring, rise, span, type Point, type Scene } from "./kit";

type G = CanvasRenderingContext2D;
type Kind = "doc" | "image" | "wave" | "chat" | "log";

const KINDS: Kind[] = ["doc", "image", "wave", "chat", "log", "doc", "wave", "image"];
const TINT: Record<Kind, string> = { doc: ICE, image: TEAL, wave: CYAN, chat: WHITE, log: MIST };
const HOMES: [number, number][] = [[62, 82], [166, 132], [74, 188], [172, 246], [66, 290], [150, 356], [166, 54], [58, 382]];
const LENS = 270;
const TABLE = { x: 328, y: 62, w: 250, row: 34 };
const CELLS = [{ x: 14, w: 22 }, { x: 48, w: 70 }, { x: 130, w: 52 }, { x: 194, w: 42 }];

/* the small picture that says what kind of record this is, centred on 0,0 */
function icon(g: G, kind: Kind, s: number, a: number, t: number) {
  const tint = TINT[kind];
  if (kind === "doc") {
    path(g, [[-s * .55, -s * .75], [s * .2, -s * .75], [s * .55, -s * .4], [s * .55, s * .75], [-s * .55, s * .75], [-s * .55, -s * .75]], rgba(tint, a), 1.4);
    for (let i = 0; i < 4; i++) path(g, [[-s * .32, -s * .3 + i * s * .26], [s * (i % 2 ? .1 : .32), -s * .3 + i * s * .26]], rgba(tint, a * .8), 1.2);
  } else if (kind === "image") {
    box(g, -s * .75, -s * .6, s * 1.5, s * 1.2, 3, undefined, rgba(tint, a), 1.4);
    dot(g, s * .3, -s * .22, s * .16, rgba(tint, a));
    path(g, [[-s * .62, s * .4], [-s * .2, -s * .08], [s * .08, s * .22], [s * .3, s * .04], [s * .62, s * .4]], rgba(tint, a), 1.4);
  } else if (kind === "wave") {
    for (let i = 0; i < 9; i++) {
      const h = s * (.16 + .58 * Math.abs(Math.sin(i * 1.3 + t * 4)) * (1 - Math.abs(i - 4) / 7));
      path(g, [[-s * .72 + i * s * .18, -h], [-s * .72 + i * s * .18, h]], rgba(tint, a), 1.8);
    }
  } else if (kind === "chat") {
    box(g, -s * .72, -s * .56, s * 1.44, s * .94, s * .3, undefined, rgba(tint, a), 1.4);
    path(g, [[-s * .3, s * .38], [-s * .46, s * .72], [-s * .02, s * .38]], rgba(tint, a), 1.4);
    for (let i = 0; i < 3; i++) dot(g, -s * .3 + i * s * .3, -s * .09, s * .08, rgba(tint, a * (.5 + .5 * Math.sin(t * 5 - i))));
  } else {
    for (let i = 0; i < 5; i++) {
      const y = -s * .56 + i * s * .28;
      dot(g, -s * .62, y, 1.3, rgba(tint, a));
      path(g, [[-s * .46, y], [-s * .46 + s * (.5 + ((i * 37) % 11) / 18), y]], rgba(tint, a * .85), 1.4);
    }
  }
}

export const unstructured: Scene = {
  poster: 9,
  frame() {
    const rand = seeded(71);
    const rows = KINDS.map((kind, i) => ({
      kind, home: HOMES[i], tilt: (rand() - .5) * .5, phase: rand() * TAU,
      widths: CELLS.map((c, k) => (k ? c.w * (.5 + rand() * .5) : c.w)),
      leaves: .9 + i * .72,
    }));
    const dust = Array.from({ length: 90 }, () => ({ x: 20 + rand() * 210, y: 30 + rand() * 380, p: rand() * TAU, z: .6 + rand() * 1.4 }));

    return (g, t) => {
      const { at, alive } = loop(t, 11.5);

      /* loose scraps behind the records */
      dust.forEach((d, i) => {
        const x = d.x + Math.sin(t * .5 + d.p) * 9, y = d.y + Math.cos(t * .4 + d.p * 2) * 9;
        if (i % 3) dot(g, x, y, d.z, rgba(MIST, .28));
        else path(g, [[x, y], [x + Math.cos(d.p + t * .3) * 7, y + Math.sin(d.p + t * .3) * 7]], rgba(MIST, .22), 1);
      });

      ([[74, 112, "doc"], [158, 244, "chat"], [66, 340, "log"], [150, 74, "image"]] as const).forEach(([gx, gy, kind], i) => {
        const here = rise(at, 6 + i * .55, 1.6);
        if (here <= 0) return;
        g.save();
        g.translate(gx - (1 - here) * 70 + Math.sin(t * .6 + i * 2) * 6, gy + Math.cos(t * .5 + i) * 6);
        g.rotate(Math.sin(i * 2.7) * .22);
        glass(g, -24, -22, 48, 44, 9, .55 * here);
        icon(g, kind, 16, .55 * here, t);
        g.restore();
      });

      /* the table waiting to be filled */
      const frameIn = rise(at, .1, .7);
      const height = rows.length * TABLE.row + 42;
      glow(g, TABLE.x + TABLE.w / 2, TABLE.y + height / 2, 210, CYAN, .08 * frameIn);
      glass(g, TABLE.x, TABLE.y, TABLE.w, height, 14, frameIn);
      CELLS.forEach((c, k) => box(g, TABLE.x + c.x, TABLE.y + 17, k ? c.w * .62 : c.w, 7, 3.5, rgba(WHITE, .8 * frameIn)));
      path(g, [[TABLE.x + 1, TABLE.y + 36], [TABLE.x + TABLE.w - 1, TABLE.y + 36]], rgba(CYAN, .55 * frameIn), 1);

      /* the lens: a thin tall ellipse of light that brightens as something passes through */
      const passing = rows.reduce((sum, row) => sum + Math.max(0, 1 - Math.abs(at - row.leaves - .62) * 3.2), 0);
      const flare = clamp(passing);
      glow(g, LENS, 220, 70 + flare * 40, CYAN, .22 + .35 * flare);
      const beam = g.createLinearGradient(0, 34, 0, 406);
      beam.addColorStop(0, rgba(CYAN, 0));
      beam.addColorStop(.5, rgba(ICE, .95));
      beam.addColorStop(1, rgba(CYAN, 0));
      [[7, .55], [17, .28], [30, .13]].forEach(([width, a], k) => {
        g.strokeStyle = k ? rgba(CYAN, a + flare * .2) : beam;
        g.lineWidth = k ? 1 : 1.6;
        g.beginPath();
        g.ellipse(LENS, 220, width + Math.sin(t * 2 + k) * 1.5, 150 + k * 20, 0, 0, TAU);
        g.stroke();
      });
      for (let i = 0; i < 12; i++) {
        const u = (t * .22 + i / 12) % 1;
        dot(g, LENS + Math.sin(u * 9 + i) * 6, 70 + u * 300, 1.2, rgba(ICE, Math.sin(u * Math.PI)));
      }

      rows.forEach((row, i) => {
        const rowY = TABLE.y + 36 + i * TABLE.row + TABLE.row / 2;
        const toLens = inOut(span(at, row.leaves, row.leaves + .62));
        const [hx, hy] = row.home;
        const driftX = hx + Math.sin(t * .7 + row.phase) * 6, driftY = hy + Math.cos(t * .55 + row.phase) * 7;

        /* the record: drifting, then drawn into the lens */
        if (toLens < 1) {
          const enter = rise(at, i * .07, .6);
          const x = lerp(driftX, LENS, toLens), y = lerp(driftY, 220 + (rowY - 220) * .35, toLens);
          g.save();
          g.translate(x, y);
          g.rotate((row.tilt + Math.sin(t * .6 + row.phase) * .06) * (1 - toLens));
          g.scale(1 - toLens * .55, 1 - toLens * .2);
          const a = enter * (1 - span(toLens, .82, 1));
          if (toLens > 0) glow(g, 0, 0, 46, TINT[row.kind], .45 * toLens);
          glass(g, -29, -27, 58, 54, 10, a, toLens);
          icon(g, row.kind, 20, a, t);
          g.restore();
        }

        /* its pieces fly out of the far side to their cells */
        CELLS.forEach((cell, k) => {
          const go = row.leaves + .58 + k * .08;
          const u = inOut(span(at, go, go + .62));
          if (u <= 0) return;
          const from: Point = [LENS + 5, 220 + (rowY - 220) * .35];
          const to: Point = [TABLE.x + cell.x, rowY];
          const flight = curve(from, [LENS + 50, from[1] + (k - 1.5) * 16], [to[0] - 46, to[1]], to, 24);
          const [x, y] = cubic(from, [LENS + 50, from[1] + (k - 1.5) * 16], [to[0] - 46, to[1]], to, u);
          if (u < 1) {
            comet(g, flight, u, TINT[row.kind], .8, .24, 1.5);
            box(g, x, y - 3, 9, 6, 3, rgba(WHITE, .95));
            return;
          }
          const landed = rise(at, go + .62, .45), flash = 1 - rise(at, go + .62, .9);
          if (flash > 0) glow(g, x + row.widths[k] / 2, y, 30, TINT[row.kind], .5 * flash);
          if (k === 0) {
            box(g, x, y - 11, 22, 22, 6, rgba(TINT[row.kind], .14), rgba(TINT[row.kind], .55));
            g.save();
            g.translate(x + 11, y);
            icon(g, row.kind, 8.5, 1, 0);
            g.restore();
          } else {
            box(g, x, y - 3.5, row.widths[k] * landed, 7, 3.5, rgba(flash > .35 ? WHITE : k === 3 ? CYAN : ICE, k === 1 ? .75 : .55 + (k === 3 ? .35 : 0)));
          }
        });
        if (i < rows.length - 1) path(g, [[TABLE.x + 12, rowY + TABLE.row / 2], [TABLE.x + TABLE.w - 12, rowY + TABLE.row / 2]], rgba(MIST, .13 * frameIn), 1);
      });

      /* with everything in one shape, a question can be asked of it: matching rows light up */
      const asked = rise(at, 8, .6);
      [1, 4, 6].forEach((i, n) => {
        const here = rise(at, 8.2 + n * .22, .4);
        const rowY = TABLE.y + 36 + i * TABLE.row;
        box(g, TABLE.x + 6, rowY + 3, (TABLE.w - 12) * here, TABLE.row - 6, 7, rgba(CYAN, .14 * asked), rgba(CYAN, .75 * here));
        if (here > .5) { const x = TABLE.x + TABLE.w - 2; glow(g, x, rowY + 17, 18, CYAN, .8 * here); ring(g, x, rowY + 17, 3.5, rgba(WHITE, here), 1.4); }
      });
      return alive;
    };
  },
};
