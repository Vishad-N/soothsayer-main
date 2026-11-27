/* Geometry for the digital competency platform: six blocks around a core, one for each domain,
   seen from the front and above. A block's height can change, so its faces are worked out on demand. */

export type Point = [number, number];

export const SQUASH = 0.58;
const INNER = 84, OUTER = 222, GAP = 7;
/** How tall a block stands at rest, and how much higher the chosen one rises. */
export const REST = 24, RAISE = 42;

const r1 = (v: number) => Math.round(v * 10) / 10;
const rad = (degrees: number) => (degrees * Math.PI) / 180;

export const project = (x: number, y: number, z = 0): Point => [r1(x), r1(y * SQUASH - z)];
export const polar = (radius: number, degrees: number, z = 0) => project(Math.cos(rad(degrees)) * radius, Math.sin(rad(degrees)) * radius, z);
const join = (list: Point[]) => list.map((p) => p.join(",")).join(" ");

/** The middle of each block's angle. The first is just right of the back, then clockwise. */
export const middle = (i: number) => -60 + i * 60;

/* each block is a slice of a ring, with its two ends held a fixed distance apart from its neighbours */
const STEPS = 14;
function corners(i: number): [number, number][] {
  const arc = (radius: number): [number, number][] => {
    const shift = GAP / 2 / radius;
    const start = rad(middle(i) - 30) + shift, end = rad(middle(i) + 30) - shift;
    return Array.from({ length: STEPS + 1 }, (_, n) => {
      const a = start + ((end - start) * n) / STEPS;
      return [Math.cos(a) * radius, Math.sin(a) * radius];
    });
  };
  /* out along the first edge, round the rim, back down the other edge and round the inside */
  return [...arc(OUTER), ...arc(INNER).reverse()];
}

export function block(i: number, height: number) {
  const base = corners(i);
  const walls: { key: number; depth: number; points: string }[] = [];
  base.forEach(([ax, ay], n) => {
    const [bx, by] = base[(n + 1) % base.length];
    /* only walls that face the viewer are drawn: those whose outward side looks down the screen */
    const outward = -(bx - ax) / Math.hypot(bx - ax, by - ay);
    if (outward > 0.001) walls.push({ key: n, depth: ay + by, points: join([project(ax, ay, height), project(bx, by, height), project(bx, by), project(ax, ay)]) });
  });
  walls.sort((a, b) => a.depth - b.depth);
  return { top: join(base.map(([x, y]) => project(x, y, height))), walls };
}

/** Painted from the back to the front. */
export const PAINT_ORDER = [0, 5, 1, 4, 2, 3].sort((a, b) => Math.sin(rad(middle(a))) - Math.sin(rad(middle(b))));

/* one line symbol for each domain, drawn in a 48 x 48 box */
export const EMBLEMS: readonly string[] = [
  /* executive governance: a pillared hall */
  "M6 18 24 7l18 11zM10 22v15M19 22v15M29 22v15M38 22v15M7 41h34",
  /* data readiness: a data store, checked */
  "M8 12c0-3.3 6-6 13-6s13 2.7 13 6-6 6-13 6-13-2.7-13-6zM8 12v22c0 3.3 6 6 13 6 1.5 0 2.9-.1 4.2-.4M34 12v9M8 23c0 3.3 6 6 13 6 2 0 3.900-.2 5.6-.7M29 35l5 5 9-11",
  /* role-based enablement: people */
  "M24 20a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM12 42v-4c0-6.6 5.4-11 12-11s12 4.4 12 11v4M10 24a5 5 0 1 1 1.500-9.7M38 24a5 5 0 1 0-1.5-9.7M4 39v-2c0-4.4 3-7.6 7.5-8M44 39v-2c0-4.4-3-7.6-7.5-8",
  /* use case portfolio: a ranked set of cards */
  "M16 7h26v22H16zM11 13H6v28h31v-6M23 15h12M23 21h8",
  /* embedded MLOps: a loop that never ends */
  "M24 24c-4-6-7-9-11.500-9a9 9 0 0 0 0 18c4.5 0 7.500-3 11.500-9zm0 0c4 6 7 9 11.500 9a9 9 0 0 0 0-18c-4.500 0-7.500 3-11.500 9z",
  /* ongoing governance: reviewed again and again */
  "M11 19a14 14 0 0 1 25-4M37 6v10H27M37 29a14 14 0 0 1-25 4M11 42V32h10M18 24l4.500 4.500L31 20",
];
