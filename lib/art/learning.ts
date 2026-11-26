/* The learning-curve divider's shape, shared by the server markup and the browser animation.
   It sits in the same 1440 x 150 box as the other dividers. */

const W = 1440, STEP = 16;
const START = 128, GAIN = 92, MIDDLE = 640, PACE = 110;

/** The level the curve levels off towards. */
export const CEILING = START - GAIN;

/** Height of the curve at `x`. `progress` runs from 0 (nothing learned, flat) to 1 (the full S-shaped climb). */
export const curveY = (x: number, progress = 1) => START - (GAIN * progress) / (1 + Math.exp(-(x - MIDDLE) / PACE));

/* every state has the same points in the same order, so one shape turns smoothly into another */
export const curvePath = (progress = 1) => {
  let d = "";
  for (let x = 0; x <= W; x += STEP) d += `${x ? " L" : "M"}${x} ${curveY(x, progress).toFixed(1)}`;
  return d;
};

export const areaPath = (progress = 1) => `${curvePath(progress)} L${W} 150 L0 150Z`;
