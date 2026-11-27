/* Where the sun is, from the low-precision formulae in the Astronomical Almanac.
   Good to a fraction of a degree, which is far finer than the footer map can show. */

const RAD = Math.PI / 180;

/** The point on Earth with the sun straight overhead: latitude and longitude in degrees. */
export function subsolar(when: Date) {
  const d = when.getTime() / 86400000 - 10957.5; /* days since noon on 1 January 2000 */
  const anomaly = (357.529 + 0.98560028 * d) * RAD;
  const longitude = (280.459 + 0.98564736 * d + 1.915 * Math.sin(anomaly) + 0.02 * Math.sin(2 * anomaly)) * RAD;
  const tilt = (23.439 - 0.00000036 * d) * RAD;
  const ascension = Math.atan2(Math.cos(tilt) * Math.sin(longitude), Math.cos(longitude)) / RAD;
  const sidereal = 280.46061837 + 360.98564736629 * d;
  return {
    lat: Math.asin(Math.sin(tilt) * Math.sin(longitude)) / RAD,
    lon: ((((ascension - sidereal) % 360) + 540) % 360) - 180,
  };
}

/** How high the sun stands over a place, in degrees. Below zero it has set. */
export function elevation(sun: { lat: number; lon: number }, lat: number, lon: number) {
  const up = Math.sin(lat * RAD) * Math.sin(sun.lat * RAD) + Math.cos(lat * RAD) * Math.cos(sun.lat * RAD) * Math.cos((lon - sun.lon) * RAD);
  return Math.asin(Math.max(-1, Math.min(1, up))) / RAD;
}

/* the sun counts as risen when its upper edge clears the horizon, allowing for the air bending its light */
export const SUNRISE = -0.833;
