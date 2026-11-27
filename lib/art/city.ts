/* Geometry for the city of data blocks that closes the home page. Blocks stand on an isometric grid,
   and a lit path of floor tiles winds through them from the front to a beacon tower: the journey. */
import { seeded } from "../random";
import { iso, points, prism, type Point } from "./results";

/* a cell is named by its column u (left to right) and its row v (back to front); u + v is always even */
const PITCH = 66, SIZE = 50;
export const COLUMN = PITCH * 0.866, ROW = PITCH * 0.5;
const COLUMNS = 19, ROWS = 8;

/** The path, front to back. It ends at the foot of the beacon. */
const ROUTE: [number, number][] = [[-9, 7], [-8, 6], [-7, 5], [-6, 6], [-5, 5], [-4, 4], [-3, 5], [-4, 4], [-3, 3], [-2, 4], [-1, 3]];
export const BEACON: [number, number] = [0, 2];

export interface Window { d: string; lit: boolean; delay: number }
export interface Cell {
  key: string;
  row: number;
  kind: "block" | "bright" | "pad" | "route" | "beacon";
  /** Which step of the path this tile is. */
  step: number;
  faces: ReturnType<typeof prism>;
  windows: Window[];
  /** The middle of the top face, in screen units. */
  top: Point;
}

const ground = (u: number, v: number): Point => {
  /* the point on the grid whose centre appears at column u, row v */
  const sum = (v * ROW) / 0.5, difference = (u * COLUMN) / 0.866;
  return [(sum + difference) / 2 - SIZE / 2, (sum - difference) / 2 - SIZE / 2];
};

/* thin bright slots on the two faces that can be seen */
function slots(x: number, y: number, height: number, rand: () => number): Window[] {
  const list: Window[] = [];
  const floors = Math.floor((height - 12) / 15);
  for (let floor = 0; floor < floors; floor++) {
    for (const side of ["left", "right"] as const) {
      if (rand() > 0.46) continue;
      const z = 10 + floor * 15, from = 7 + rand() * 12, to = Math.min(SIZE - 7, from + 9 + rand() * 20);
      const a = side === "left" ? iso(x + from, y + SIZE, z) : iso(x + SIZE, y + from, z);
      const b = side === "left" ? iso(x + to, y + SIZE, z) : iso(x + SIZE, y + to, z);
      list.push({ d: `M${a.join(" ")}L${b.join(" ")}`, lit: rand() > 0.72, delay: Math.round(rand() * 60) / 10 });
    }
  }
  return list;
}

export function city(): Cell[] {
  const rand = seeded(2027);
  /* let the first values go: with a small seed they are close together */
  rand(); rand(); rand();
  const cells: Cell[] = [];
  for (let row = 0; row < ROWS; row++) {
    for (let u = -COLUMNS; u <= COLUMNS; u++) {
      if ((u + row) % 2 !== 0) continue;
      const step = ROUTE.findIndex(([a, b]) => a === u && b === row);
      const beacon = u === BEACON[0] && row === BEACON[1];
      /* tall at the sides, low in the middle, so the skyline frames the path */
      const edge = Math.min(1, Math.max(0, (Math.abs(u - 1) - 3) / 9));
      const depth = 1 - row / (ROWS - 1);
      const open = rand();
      let height = 8 + rand() * 20 + edge * (34 + rand() * 104) * (0.4 + depth * 0.6);
      if (open > 0.86) height += 24 + depth * 30;
      /* nothing may stand so high that it reaches the words above */
      height = Math.min(height, 134);
      /* keep the front of the path in view: nothing tall stands just ahead of it */
      if (ROUTE.some(([a, b]) => Math.abs(a - u) <= 1 && row > b && row - b <= 2)) height = Math.min(height, 20);
      if (Math.abs(u - BEACON[0]) <= 2 && row <= BEACON[1] + 1) height = Math.min(height, 46);

      let kind: Cell["kind"] = "block";
      if (beacon) { kind = "beacon"; height = 112; }
      else if (step >= 0) { kind = "route"; height = 9; }
      else if (height < 20) { kind = "pad"; height = 6 + rand() * 6; }
      else if (rand() > 0.91) kind = "bright";

      const [x, y] = ground(u, row);
      cells.push({
        key: `${u}.${row}`,
        row,
        kind,
        step,
        faces: prism(x, y, SIZE, SIZE, 0, Math.round(height)),
        windows: kind === "block" || kind === "bright" || kind === "beacon" ? slots(x, y, height, rand) : [],
        top: iso(x + SIZE / 2, y + SIZE / 2, Math.round(height)),
      });
    }
  }
  /* back rows first, so nearer blocks are drawn over them */
  return cells.sort((a, b) => a.row - b.row);
}

/** The line along the tops of the path's tiles, ending on the beacon. */
export function routeLine(cells: Cell[]): string {
  const tiles = ROUTE.map(([u, v]) => cells.find((c) => c.key === `${u}.${v}`)!);
  return `M${points(tiles.map((c) => c.top)).split(" ").join(" L")}`;
}
