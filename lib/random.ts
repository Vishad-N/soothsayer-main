/** Park-Miller generator: the same seed always gives the same sequence, on the server and in the browser. */
export function seeded(seed: number) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}

/** A seed from a string, for drawings that should differ by name but never between renders. */
export function seedFrom(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return ((h >>> 0) % 2147483646) + 1;
}

export function generator(name: string) {
  const next = seeded(seedFrom(name));
  next(); next(); next(); /* the first values of a Park-Miller sequence are strongly tied to the seed */
  return {
    next,
    uniform: (a: number, b: number) => a + next() * (b - a),
    int: (a: number, b: number) => a + Math.floor(next() * (b - a + 1)),
    pick: <T,>(items: readonly T[]) => items[Math.floor(next() * items.length)],
  };
}
