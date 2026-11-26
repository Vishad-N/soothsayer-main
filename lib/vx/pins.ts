/** label, latitude, longitude, label offset x, label offset y: the markers on the original site's map. */
export type Pin = readonly [string, number, number, number, number];

export const OFFICE_PINS: readonly Pin[] = [
  ["Toronto & Windsor, Canada", 43.65, -79.38, 46, -62],
  ["Detroit, Michigan (HQ)", 42.37, -83.35, -50, -62],
  ["Columbus, Ohio", 40.1, -83.12, -52, 40],
  ["UAE", 24.45, 54.38, 46, -46],
  ["Bahrain", 26.22, 50.58, -24, -70],
  ["Saudi Arabia & Bahrain", 24.7, 46.7, -48, 44],
  ["Hyderabad, India", 17.44, 78.35, 44, 36],
];
