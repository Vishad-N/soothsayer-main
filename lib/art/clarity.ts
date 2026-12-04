/* The home hero's field, from complexity to insight: points are scattered at the left edge of the screen,
   gather into five strands, and close into one rising trend at the right edge. It follows the three
   headline lines. It is a picture of an idea and shows no data.
   Shared by the still drawing (server) and the moving one (lib/canvas/clarity.ts).
   x and y run from 0 to 1, with y pointing down. */
import { seeded } from "../random";

export interface Particle {
  /** Where it is along the field. */
  u: number;
  /** Where it sits while still scattered. */
  loose: number;
  /** Which of the five strands it joins: -2 to 2. */
  lane: number;
  /** A small offset from its strand. */
  off: number;
  phase: number;
  pace: number;
}

export const LANES = [-2, -1, 0, 1, 2];
/* where the single trend line starts to show; it leaves by the right edge */
export const LINE_FROM = .74;
/* from scattered to clear, in five steps so the change reads as gradual */
export const TONES = ["#647F92", "#476579", "#21495F", "#0B6580", "#007E9C"] as const;
export const SIZES = [1.6, 1.6, 1.7, 1.85, 2.1] as const;

const clamp = (v: number) => Math.max(0, Math.min(1, v));
export const smooth = (v: number) => { const e = clamp(v); return e * e * (3 - 2 * e); };

/** How organised the field is at this point: 0 is chaos, 1 is clear. */
export const order = (u: number) => smooth((u - .1) / .56);
export const trend = (u: number) => .8 - .62 * Math.pow(clamp(u), 1.45);
/* the strands open out in the middle and close again before the right edge */
const opening = (u: number) => Math.pow(Math.sin(Math.PI * clamp((u - .28) / .64)), 2);
export const strand = (u: number, lane: number) => trend(u) + lane * .095 * opening(u);

/* each point changes tone a little early or late, so there is no hard edge between the steps */
export const tone = (p: Particle, clear: number) => Math.floor(clamp(clear + p.off * .13) * (TONES.length - .001));
/** Mixed sizes keep the scattered side lively; they even out as the field becomes clear. */
export const radius = (p: Particle, t: number, clear: number) => SIZES[t] * (1 + (p.pace - 1) * 1.3 * (1 - clear));

/** `strength` runs from 0 to 1 while the field first organises itself. */
export function place(p: Particle, u: number, strength = 1) {
  const clear = order(u) * strength;
  const tidy = strand(u, p.lane) + p.off * (.007 + .05 * (1 - clear));
  return { y: p.loose + (tidy - p.loose) * clear, clear };
}

export function particles(count: number): Particle[] {
  const rand = seeded(29);
  return Array.from({ length: count }, (_, i) => ({
    /* a few more on the left, so the chaos reads as dense */
    u: Math.pow((i + rand()) / count, 1.12),
    loose: .03 + rand() * .94,
    lane: LANES[Math.floor(rand() * LANES.length)],
    off: rand() + rand() - 1,
    phase: rand() * Math.PI * 2,
    pace: .75 + rand() * .5,
  }));
}
