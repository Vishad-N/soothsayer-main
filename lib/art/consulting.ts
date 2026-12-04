/* The drawings of /data-science-consulting, without words or figures. Each follows its text.
   The hero is the cycle the opening paragraph describes: clean data sets, metrics, human experts and
   market inputs round a model. Styles and motion are in components/consulting/consulting.css. */

type P = [number, number];
const n = (v: number) => Number(v.toFixed(1));
const pts = (list: P[]) => list.map(([x, y]) => `${n(x)},${n(y)}`).join(" ");

const CX = 290, CY = 214, RX = 190, RY = 128;
const on = (degrees: number, rx = RX, ry = RY): P => [n(CX + rx * Math.cos((degrees * Math.PI) / 180)), n(CY + ry * Math.sin((degrees * Math.PI) / 180))];

/* the model: a lit cube on two plates, in 2:1 isometric */
function slab(y: number, half: number, deep: number, kind: string) {
  const h = half / 2;
  return `<g class="dc-s dc-${kind}">`
    + `<polygon class="l" points="${pts([[CX - half, y], [CX, y + h], [CX, y + h + deep], [CX - half, y + deep]])}"/>`
    + `<polygon class="r" points="${pts([[CX, y + h], [CX + half, y], [CX + half, y + deep], [CX, y + h + deep]])}"/>`
    + `<polygon class="t" points="${pts([[CX, y - h], [CX + half, y], [CX, y + h], [CX - half, y]])}"/></g>`;
}

/* the four things the model is fed and corrected by, each a symbol in a 48 x 48 box */
const STATIONS: [angle: number, icon: string][] = [
  /* clean data sets: a data store with a check */
  [180, "M10 12c0-3 6-6 12-6s12 3 12 6-6 6-12 6-12-3-12-6zM10 12v22c0 3 6 6 12 6h2M34 12v9M10 23c0 3 6 6 12 6h4M28 35l5 5 9-11"],
  /* appropriate metrics: a gauge and its needle */
  [270, "M6 34a18 18 0 0 1 36 0M6 34h5M37 34h5M12 22l3.500 3.500M36 22l-3.500 3.500M24 16v5M24 34l9-9M24 34h.500M10 41h28"],
  /* human experts: people */
  [0, "M24 21a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM12 42v-4c0-7 5-11 12-11s12 4 12 11v4M10 25a5 5 0 1 1 1.500-10M38 25a5 5 0 1 0-1.500-10M4 39v-2c0-4 3-7 7-8M44 39v-2c0-4-3-7-7-8"],
  /* market inputs: the globe */
  [90, "M24 5a19 19 0 1 0 0 38 19 19 0 0 0 0-38zM5 24h38M24 5c-12 11-12 27 0 38M24 5c12 11 12 27 0 38"],
];

const station = ([angle, icon]: [number, string], i: number) => {
  const [x, y] = on(angle);
  return `<g class="dc-station" style="--n:${i}"><circle class="dc-halo" cx="${x}" cy="${y}" r="46"/><circle class="dc-badge" cx="${x}" cy="${y}" r="37"/><g transform="translate(${x - 24} ${y - 24})"><path class="dc-icon" d="${icon}"/></g></g>`;
};

/* arrowheads half way between stations, each pointing along the cycle (clockwise on screen) */
const HEADS = [225, 315, 45, 135].map((angle) => {
  const [x, y] = on(angle), [ax, ay] = on(angle + 4);
  return `<path class="dc-head" d="M-6 -6 4 0-6 6" transform="translate(${x} ${y}) rotate(${n((Math.atan2(ay - y, ax - x) * 180) / Math.PI)})"/>`;
}).join("");

/* from each station to the model, stopping at both rims */
const SPOKES = STATIONS.map(([angle], i) => {
  const [x, y] = on(angle);
  const share = (r: number) => r / Math.hypot(x - CX, y - CY);
  /* how close each line comes to the middle: the model is wider than it is tall, and deeper below */
  const reach = angle === 270 ? 55 : angle === 90 ? 73 : 66;
  const near = 1 - share(41), far = share(reach);
  const a: P = [CX + (x - CX) * near, CY + (y - CY) * near], b: P = [CX + (x - CX) * far, CY + (y - CY) * far];
  return `<path class="dc-spoke" style="--n:${i}" d="M${n(a[0])} ${n(a[1])}L${n(b[0])} ${n(b[1])}"/>`;
}).join("");

const loop = (cls: string, extra = "") => `<ellipse class="${cls}" cx="${CX}" cy="${CY}" rx="${RX}" ry="${RY}"${extra}/>`;

export const CONSULTING_ART = `<svg viewBox="52 36 476 356" class="dc-art">
<defs>
<radialGradient id="dcx-pool"><stop offset="0" stop-color="#35D0EA" stop-opacity=".32"/><stop offset="1" stop-color="#35D0EA" stop-opacity="0"/></radialGradient>
<linearGradient id="dcx-lit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DDFAFF"/><stop offset="1" stop-color="#35D0EA"/></linearGradient>
</defs>
<ellipse cx="${CX}" cy="${CY + 8}" rx="150" ry="104" fill="url(#dcx-pool)"/>
<ellipse class="dc-outer" cx="${CX}" cy="${CY}" rx="${RX + 24}" ry="${RY + 18}"/>
${loop("dc-loop")}${loop("dc-travel", ' pathLength="100"')}
${HEADS}${SPOKES}
${slab(CY + 26, 62, 12, "base")}${slab(CY + 8, 48, 10, "mid")}
<g class="dc-core">${slab(CY - 34, 34, 28, "top")}</g>
${STATIONS.map(station).join("")}
</svg>`;

/* ---- the three ways to help, in the page's order: gather data, turn it into insight, automate ---- */
export const HELP_ICONS: readonly string[] = [
  "M6 8h36L29 24v14l-10 4V24zM14 8V5M24 8V4M34 8V5",
  "M6 6v36h36M13 34l9-11 7 6 12-17M33 12h8v8",
  "M24 17a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM24 5v6M24 37v6M5 24h6M37 24h6M10.500 10.500l4.500 4.500M33 33l4.500 4.500M37.500 10.500L33 15M15 33l-4.500 4.500",
];

/* ---- the six aspects the delivery paragraph names, in its order: startup, requirements, design and
   development, execution and testing, user acceptance, production support ---- */
export const PHASE_ICONS: readonly string[] = [
  "M14 43V6M14 8h23l-6 8 6 8H14",
  "M11 5h19l8 8v30H11zM30 5v8h8M18 22h13M18 29h13M18 36h8",
  "M16 14L5 24l11 10M32 14l11 10-11 10M28 9l-8 30",
  "M18 6h12M20 6v12L9 39c-1 2 0 3 2 3h26c2 0 3-1 2-3L28 18V6M14 30h20",
  "M20 22a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM6 42c0-9 6-14 14-14 3 0 5 .500 7 2M27 36l5 5 11-12",
  "M24 5l16 6v12c0 10-7 17-16 20-9-3-16-10-16-20V11zM14 24h5l3-6 5 12 3-6h4",
];
