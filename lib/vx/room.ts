/* Finds space for the shapes of a background among the words and pictures in front of it. */
import type { Point, Random } from "./geometry";

export interface Box { x: number; y: number; w: number; h: number }

/** `gap` is the space kept around each shape, and `step` how finely places are tried. */
export function roomFinder(w: number, h: number, r: Random, avoid: readonly Box[], narrow: boolean,
  { gap = narrow ? 8 : 20, step = narrow ? 22 : 36 } = {}) {
  const covered = (x0: number, y0: number, x1: number, y1: number, gap: number) =>
    avoid.some((b) => x0 < b.x + b.w + gap && x1 > b.x - gap && y0 < b.y + b.h + gap && y1 > b.y - gap);
  const put: Box[] = [];

  /* Of all the places clear of the words, the one farthest from what has been put down already.
     This is what keeps large areas from staying empty. */
  const room = (bw: number, bh: number): Point | null => {
    let best: Point | null = null, score = -1;
    for (let y = 8; y + bh <= h - 8; y += step) for (let x = 8; x + bw <= w - 8; x += step) {
      if (covered(x, y, x + bw, y + bh, gap)) continue;
      if (put.some((b) => x < b.x + b.w + gap && x + bw > b.x - gap && y < b.y + b.h + gap && y + bh > b.y - gap)) continue;
      const near = put.reduce((m, b) => Math.min(m, Math.hypot(x + bw / 2 - b.x - b.w / 2, y + bh / 2 - b.y - b.h / 2)), 2000);
      const value = near + r() * 60;
      if (value > score) { score = value; best = [x, y]; }
    }
    if (best) put.push({ x: best[0], y: best[1], w: bw, h: bh });
    return best;
  };

  return { covered, room };
}
