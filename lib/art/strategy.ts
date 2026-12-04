/* The drawings of /strategy-blueprint, all without words or figures. The hero is one blueprint in the
   same isometric projection throughout: a matrix on which problems are weighed (one quarter picked out),
   a route with milestones, and the solution standing as blocks with its next block still in outline.
   Styles and motion are in components/strategy/strategy.css. */

type P = [number, number];
const n = (v: number) => Number(v.toFixed(1));

/* true isometric: x runs down to the right, y down to the left, z straight up */
const U = 24, OX = 290, OY = 86;
const iso = (x: number, y: number, z = 0): P => [n(OX + (x - y) * U * .866), n(OY + (x + y) * U * .5 - z * U)];
const poly = (cls: string, list: P[]) => `<polygon class="${cls}" points="${list.map((p) => p.join(",")).join(" ")}"/>`;
const line = (cls: string, list: P[], extra = "") => `<path class="${cls}" d="M${list.map((p) => p.join(" ")).join("L")}"${extra}/>`;

/* a block standing on the floor or on another: its top and the two faces toward the viewer */
function block(x: number, y: number, z: number, w: number, d: number, h: number, kind: string) {
  return `<g class="sb-block sb-${kind}">`
    + poly("l", [iso(x, y + d, z + h), iso(x + w, y + d, z + h), iso(x + w, y + d, z), iso(x, y + d, z)])
    + poly("r", [iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x + w, y + d, z), iso(x + w, y, z)])
    + poly("t", [iso(x, y, z + h), iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])
    + "</g>";
}

/* ---- the floor: ten squares each way ---- */
const GRID = Array.from({ length: 11 }, (_, i) => line("sb-grid", [iso(i, 0), iso(i, 10)]) + line("sb-grid", [iso(0, i), iso(10, i)])).join("");

/* ---- the matrix, at the near left: four quarters, the one worth doing first lit ---- */
const quarter = (cls: string, x: number, y: number) => poly(cls, [iso(x, y), iso(x + 1.9, y), iso(x + 1.9, y + 1.9), iso(x, y + 1.9)]);
const MATRIX = quarter("sb-quarter", .3, 5.8) + quarter("sb-quarter sb-first", 2.3, 5.8) + quarter("sb-quarter", .3, 7.8) + quarter("sb-quarter", 2.3, 7.8);
const ITEMS: [number, number, boolean][] = [[.9, 6.6, false], [1.6, 7.2, false], [1.2, 8.8, false], [2.9, 8.5, false], [3.6, 9.1, false], [2.8, 6.5, true], [3.6, 7, true], [3.3, 6.2, true]];
const DOTS = ITEMS.map(([x, y, best], i) => {
  const [cx, cy] = iso(x, y, best ? .55 : .2), [fx, fy] = iso(x, y);
  return `<path class="sb-stem" d="M${fx} ${fy}V${cy}"/><circle class="sb-item${best ? " sb-chosen" : ""}" style="--n:${i}" cx="${cx}" cy="${cy}" r="${best ? 5 : 3.6}"/>`;
}).join("");

/* ---- the route from the chosen quarter to the build, with a flag at each milestone ---- */
const ROUTE: P[] = [iso(4.2, 6.8), iso(6.9, 6.8), iso(6.9, 5.1), iso(8.3, 5.1), iso(8.3, 3.3)];
const FLAGS = [iso(5.8, 6.8), iso(6.9, 5.7), iso(8.3, 4.4)].map(([x, y], i) =>
  `<g class="sb-flag" style="--n:${i}"><ellipse class="sb-foot" cx="${x}" cy="${y}" rx="7" ry="4"/><path class="sb-pole" d="M${x} ${y}v-34"/><path class="sb-cloth" d="M${x} ${y - 34}l18 5-18 7z"/></g>`).join("");

/* ---- the solution: a base, two parts on it joined, and the next part still drawn in outline ---- */
const BUILD = block(5.6, .5, 0, 3.8, 2.8, .55, "base")
  + block(6, .9, .55, 1.25, 1.25, 1.35, "mid")
  + block(7.8, 1.5, .55, 1.25, 1.25, .95, "mid")
  + line("sb-join", [iso(6.62, 1.52, 1.9), iso(6.62, 1.52, 2.35), iso(8.42, 2.12, 2.35), iso(8.42, 2.12, 1.5)])
  + block(6, .9, 1.9, 1.25, 1.25, 1.1, "lit");
const OUTLINE = (() => {
  const x = 6, y = .9, z = 3.35, w = 1.25, h = 1;
  const c = (dx: number, dy: number, dz: number) => iso(x + dx, y + dy, z + dz);
  return `<g class="sb-next">${line("sb-ghost", [c(0, 0, h), c(w, 0, h), c(w, w, h), c(0, w, h), c(0, 0, h)])}${line("sb-ghost", [c(0, w, h), c(0, w, 0), c(w, w, 0), c(w, 0, 0), c(w, 0, h)])}${line("sb-ghost", [c(w, w, h), c(w, w, 0)])}</g>`;
})();

/* registration marks at the corners of the sheet */
const MARKS = [iso(0, 0), iso(10, 0), iso(10, 10), iso(0, 10)].map(([x, y]) => `<path class="sb-corner" d="M${x - 9} ${y}h18M${x} ${y - 9}v18"/>`).join("");

export const BLUEPRINT_ART = `<svg viewBox="74 26 432 308" class="sb-art">
<defs>
<radialGradient id="sb-pool"><stop offset="0" stop-color="#35D0EA" stop-opacity=".26"/><stop offset="1" stop-color="#35D0EA" stop-opacity="0"/></radialGradient>
<linearGradient id="sb-lit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DDFAFF"/><stop offset="1" stop-color="#35D0EA"/></linearGradient>
</defs>
<ellipse cx="${OX}" cy="${OY + 120}" rx="250" ry="150" fill="url(#sb-pool)"/>
${poly("sb-sheet", [iso(0, 0), iso(10, 0), iso(10, 10), iso(0, 10)])}${GRID}${MARKS}
${MATRIX}${DOTS}
${line("sb-route", ROUTE)}${line("sb-run", ROUTE, ' pathLength="100"')}
${BUILD}${OUTLINE}
${FLAGS}
</svg>`;

/* ---- beside the first closing paragraph: use cases weighed, those with most to gain and least pain first ---- */
const WEIGHED: [number, number, number][] = [[62, 112, 6], [96, 128, 5], [78, 88, 4], [214, 118, 5], [246, 96, 6], [196, 134, 4], [92, 54, 5], [222, 46, 9], [256, 62, 8], [196, 66, 7]];
export const MATRIX_ART = `<svg viewBox="0 0 320 170" class="sm-art">
<rect class="sm-frame" x="30" y="14" width="274" height="136" rx="10"/>
<rect class="sm-best" x="167" y="14" width="137" height="68" rx="10"/>
<path class="sm-axis" d="M167 14v136M30 82h274"/>
<path class="sm-arrow" d="M18 150V20m-5 7 5-8 5 8M30 162h268m-7-5 8 5-8 5"/>
${WEIGHED.map(([x, y, r], i) => `<circle class="sm-dot${x > 167 && y < 82 ? " sm-pick" : ""}" style="--n:${i}" cx="${x}" cy="${y}" r="${r}"/>`).join("")}
</svg>`;

/* ---- beside the second: the blueprint: parts of a solution joined up, over a timeline with its stages ---- */
const part = (x: number, y: number, lit = false) => `<rect class="sp-part${lit ? " sp-lit" : ""}" x="${x}" y="${y}" width="62" height="34" rx="8"/><path class="sp-text${lit ? " sp-dark" : ""}" d="M${x + 12} ${y + 13}h38M${x + 12} ${y + 22}h24"/>`;
export const PLAN_ART = `<svg viewBox="0 0 320 170" class="sp-art">
<rect class="sm-frame" x="8" y="10" width="304" height="150" rx="10"/>
<path class="sp-wire" d="M86 45h42M190 45h42M159 62v22M55 62v22h104M263 62v22H159" pathLength="1"/>
${part(24, 28)}${part(128, 28, true)}${part(232, 28)}${part(128, 84)}
<path class="sp-time" d="M24 140h272"/>
${[[24, 74], [104, 88], [198, 60]].map(([x, w], i) => `<rect class="sp-stage" style="--n:${i}" x="${x}" y="135" width="${w}" height="10" rx="5"/>`).join("")}
</svg>`;
