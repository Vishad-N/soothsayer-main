/* Geometry of the /predictive-analytics hero: a Galton board. No single bead can be predicted, but the
   shape of the pile can, and a recommended action (the gate) moves that shape towards better outcomes.
   Illustrative: the piles are chosen arrangements, not data. Deterministic, so server and browser agree. */
import { generator } from "@/lib/random";

export const CX = 240;
const GAP_X = 40;
const ROW_Y = 128;
const GAP_Y = 24;
const ROWS = 8;
export const FLOOR = 450;
export const BIN_TOP = 322;
export const BEAD_R = 5.2;
/** Beads in this bin and to its right count as the better outcomes. */
export const GOOD_FROM = 5;

/* beads in each of the nine bins; both add up to 64 */
export const PILES = {
  without: [0, 2, 7, 14, 18, 14, 7, 2, 0],
  with: [0, 0, 2, 5, 10, 16, 18, 10, 3],
};
export type Mode = keyof typeof PILES;

export const binX = (bin: number) => CX + (bin - ROWS / 2) * GAP_X;

export const PEGS = Array.from({ length: ROWS }, (_, row) =>
  Array.from({ length: row + 1 }, (_, i) => [CX + (i - row / 2) * GAP_X, ROW_Y + row * GAP_Y] as const)).flat();

export interface Bead {
  good: boolean;
  /** Where it comes to rest. */
  x: number; y: number;
  /** The points it passes, top first: contact with each row and the hop between rows. */
  path: [number, number][];
}

function shuffle<T>(list: T[], random: () => number): T[] {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

/** Beads in the order they are released. */
export function beads(mode: Mode): Bead[] {
  const r = generator(`board-${mode}`);
  const random = () => r.uniform(0, 1);
  const order = shuffle(PILES[mode].flatMap((count, bin) => Array<number>(count).fill(bin)), random);
  const filled = Array<number>(ROWS + 1).fill(0);
  return order.map((bin) => {
    /* a bead in bin n goes right at n of the eight rows */
    const turns = shuffle(Array.from({ length: ROWS }, (_, i) => (i < bin ? 1 : -1)), random);
    const slot = filled[bin]++;
    const x = binX(bin) + (slot % 2 ? 5.6 : -5.6);
    const y = FLOOR - BEAD_R - 1 - Math.floor(slot / 2) * (BEAD_R * 2 + 0.4);
    const path: [number, number][] = [[CX, 52], [CX, ROW_Y - 9]];
    let at = CX;
    turns.forEach((turn, row) => {
      const peg = ROW_Y + row * GAP_Y;
      path.push([at + (turn * GAP_X) / 4, peg - 15]);
      at += (turn * GAP_X) / 2;
      path.push([at, row < ROWS - 1 ? peg + GAP_Y - 9 : BIN_TOP - 10]);
    });
    path.push([x, y]);
    return { good: bin >= GOOD_FROM, x, y, path };
  });
}

/** The outline of a pile, drawn over the bins: a smooth line through the top of each stack. */
export function outline(mode: Mode): string {
  const points = PILES[mode].map((n, bin) => [binX(bin), FLOOR - Math.ceil(n / 2) * (BEAD_R * 2 + 0.4) - 6]);
  return points.reduce((d, [x, y], i) => {
    if (!i) return `M${x} ${y.toFixed(1)}`;
    const [px, py] = points[i - 1];
    return `${d} C${px + 18} ${py.toFixed(1)} ${x - 18} ${y.toFixed(1)} ${x} ${y.toFixed(1)}`;
  }, "");
}
