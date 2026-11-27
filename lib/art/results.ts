/* Geometry for "Results that matter". Each figure is counted out in equal units (after Otto Neurath's
   Isotype method: repeat a unit, never scale a shape). All four share one isometric projection. */

export type Point = [number, number];

const r1 = (v: number) => Math.round(v * 10) / 10;

/** x runs down to the right, y down to the left, z straight up. */
export const iso = (x: number, y: number, z = 0): Point => [r1((x - y) * 0.866), r1((x + y) * 0.5 - z)];

export const points = (list: Point[]) => list.map((p) => p.join(",")).join(" ");

/** The three visible faces of a block standing at x, y, from height z up by h. */
export function prism(x: number, y: number, w: number, d: number, z: number, h: number) {
  const top = z + h;
  return {
    top: points([iso(x, y, top), iso(x + w, y, top), iso(x + w, y + d, top), iso(x, y + d, top)]),
    right: points([iso(x + w, y, top), iso(x + w, y + d, top), iso(x + w, y + d, z), iso(x + w, y, z)]),
    left: points([iso(x, y + d, top), iso(x + w, y + d, top), iso(x + w, y + d, z), iso(x, y + d, z)]),
  };
}

/* ---------- $150M+: 150 coins, as 15 stacks of 10 ---------- */
export const COIN = { rx: 23, ry: 13.3, h: 5.4, gap: 0.6 };
export const COIN_STEP = 50;
/* back stacks first, so nearer ones are drawn over them */
export const STACKS = Array.from({ length: 15 }, (_, i) => ({ col: i % 5, row: Math.floor(i / 5) }))
  .sort((a, b) => a.col + a.row - (b.col + b.row))
  .map(({ col, row }) => {
    const [x, y] = iso(col * COIN_STEP, row * COIN_STEP);
    return { x, y, coins: Array.from({ length: 10 }, (_, level) => r1(y - (level + 1) * (COIN.h + COIN.gap))) };
  });

export const coinSide = (x: number, y: number) =>
  `M${r1(x - COIN.rx)} ${y}v${COIN.h}a${COIN.rx} ${COIN.ry} 0 0 0 ${COIN.rx * 2} 0v${-COIN.h}z`;

/* ---------- 70%: 100 tiles; 70 are taken away and 30 remain ---------- */
export const TILE = { size: 21, step: 24.5, height: 17 };
export const TILES = Array.from({ length: 100 }, (_, i) => ({ col: i % 10, row: Math.floor(i / 10) }))
  .sort((a, b) => a.col + a.row - (b.col + b.row))
  .map(({ col, row }) => ({
    key: `${col}-${row}`,
    x: col * TILE.step,
    y: row * TILE.step,
    stays: row >= 7,
    /* the removed tiles leave in a wave that runs from the back corner */
    order: col + row,
  }));

/* ---------- 25,000+: a hall of 250 seats, in five sections of 50 ---------- */
const PER_SECTION = [5, 6, 7, 7, 8, 8, 9];
const SPAN = 170, AISLE = 4.2;
const WEDGE = (SPAN - AISLE * 4) / 5;
export const SQUASH = 0.8;

export const SEAT_ROWS = PER_SECTION.map((count, row) => {
  const radius = 94 + row * 26.5;
  const seats: Point[] = [];
  for (let section = 0; section < 5; section++) {
    const from = 180 + (180 - SPAN) / 2 + section * (WEDGE + AISLE);
    for (let i = 0; i < count; i++) {
      const angle = ((from + ((i + 0.5) / count) * WEDGE) * Math.PI) / 180;
      seats.push([r1(Math.cos(angle) * radius), r1(Math.sin(angle) * radius * SQUASH)]);
    }
  }
  return { radius, seats };
});
