/* The hero drawing of /gen-ai-for-business-transformation: loose material on the left (a page, a table,
   a signal, stray points) runs into a layered model and comes out on the right as ordered work (an
   answer, a chart, a checklist). It is an illustration of the idea in the title, not a product, and it
   carries no words or figures. Styles and motion are in components/gen-ai/gen-ai.css. */

type P = [number, number];
const n = (v: number) => Number(v.toFixed(1));
const pts = (list: P[]) => list.map(([x, y]) => `${n(x)},${n(y)}`).join(" ");

/* the middle of the model, and a 2:1 isometric slab with its three visible faces */
const CX = 290, CY = 214;
function slab(y: number, half: number, deep: number, kind: string) {
  const h = half / 2;
  const top: P[] = [[CX, y - h], [CX + half, y], [CX, y + h], [CX - half, y]];
  const left: P[] = [[CX - half, y], [CX, y + h], [CX, y + h + deep], [CX - half, y + deep]];
  const right: P[] = [[CX, y + h], [CX + half, y], [CX + half, y + deep], [CX, y + h + deep]];
  return `<g class="ga-slab ga-${kind}"><polygon class="l" points="${pts(left)}"/><polygon class="r" points="${pts(right)}"/><polygon class="t" points="${pts(top)}"/></g>`;
}

/* a level-ended curve from one point to another, so every line meets its card squarely */
const wire = ([ax, ay]: P, [bx, by]: P) => `M${n(ax)} ${n(ay)}C${n((ax + bx) / 2)} ${n(ay)} ${n((ax + bx) / 2)} ${n(by)} ${n(bx)} ${n(by)}`;

const card = (x: number, y: number, w: number, h: number) => `<rect class="ga-card" x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/>`;
const bar = (x: number, y: number, w: number, kind = "ga-text") => `<rect class="${kind}" x="${x}" y="${y}" width="${w}" height="6" rx="3"/>`;

/* ---- the loose material, each piece at its own angle ---- */
const PAGE = `<g transform="rotate(-9 74 84)">${card(34, 34, 80, 100)}${[54, 70, 86, 102].map((y, i) => bar(48, y, [50, 38, 46, 28][i])).join("")}</g>`;
const TABLE = `<g transform="rotate(7 66 226)">${card(18, 190, 96, 72)}<path class="ga-grid" d="M18 214h96M18 238h96M50 190v72M82 190v72"/>${[[26, 199], [90, 223], [58, 247]].map(([x, y]) => bar(x, y, 16, "ga-mark")).join("")}</g>`;
const SIGNAL = `<g transform="rotate(-5 92 348)">${card(40, 316, 104, 64)}<path class="ga-signal" d="M50 350h10l6-18 8 34 9-46 9 52 8-32 7 18 6-8h31"/></g>`;
const STRAYS: P[] = [[148, 56], [168, 112], [132, 160], [162, 178], [140, 288], [176, 262], [168, 330], [128, 40], [182, 74], [158, 386], [22, 160], [30, 292]];

/* ---- the ordered work, all on one edge ---- */
const OUT_X = 442, OUT_W = 120;
const ANSWER = `${card(OUT_X, 44, OUT_W, 92)}<circle class="ga-accent" cx="${OUT_X + 20}" cy="66" r="7"/>${bar(OUT_X + 34, 63, 56, "ga-strong")}${[86, 100, 114].map((y, i) => bar(OUT_X + 14, y, [92, 80, 60][i])).join("")}`;
const CHART = `${card(OUT_X, 168, OUT_W, 92)}<path class="ga-grid" d="M${OUT_X + 14} 244h92"/>${[18, 28, 24, 42, 56].map((h, i) => `<rect class="ga-column${i === 4 ? " ga-best" : ""}" style="--n:${i}" x="${OUT_X + 18 + i * 18}" y="${244 - h}" width="11" height="${h}" rx="3"/>`).join("")}`;
const LIST = `${card(OUT_X, 292, OUT_W, 92)}${[314, 338, 362].map((y, i) => `<circle class="ga-ring" cx="${OUT_X + 22}" cy="${y}" r="7"/><path class="ga-tick" style="--n:${i}" d="M${OUT_X + 18} ${y}l3 3 6-6" pathLength="1"/>${bar(OUT_X + 38, y - 3, [66, 52, 60][i])}`).join("")}`;

const IN_ENDS: P[] = [[116, 84], [118, 228], [146, 344]];
const OUT_ENDS: P[] = [[OUT_X, 90], [OUT_X, 214], [OUT_X, 338]];
const INTO: P[] = [[CX - 84, CY - 20], [CX - 90, CY + 8], [CX - 84, CY + 36]];
const FROM: P[] = [[CX + 84, CY - 20], [CX + 90, CY + 8], [CX + 84, CY + 36]];

export const GEN_AI_ART = `<svg viewBox="0 0 580 420" class="ga-art">
<defs>
<radialGradient id="ga-pool"><stop offset="0" stop-color="#35D0EA" stop-opacity=".3"/><stop offset="1" stop-color="#35D0EA" stop-opacity="0"/></radialGradient>
<linearGradient id="ga-lit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DDFAFF"/><stop offset="1" stop-color="#35D0EA"/></linearGradient>
</defs>
<ellipse cx="${CX}" cy="${CY + 14}" rx="170" ry="118" fill="url(#ga-pool)"/>
<ellipse class="ga-orbit" cx="${CX}" cy="${CY + 22}" rx="128" ry="64"/>
<ellipse class="ga-orbit ga-faint" cx="${CX}" cy="${CY + 22}" rx="154" ry="77"/>
<g class="ga-in">${IN_ENDS.map((p, i) => `<path class="ga-wire ga-loose" d="${wire(p, INTO[i])}"/>`).join("")}</g>
<g class="ga-out">${OUT_ENDS.map((p, i) => `<path class="ga-wire ga-bed" d="${wire(FROM[i], p)}"/><path class="ga-wire ga-run" style="--n:${i}" d="${wire(FROM[i], p)}"/>`).join("")}</g>
${slab(CY + 46, 90, 16, "base")}
${slab(CY + 14, 74, 14, "mid")}
<g class="ga-lift">${slab(CY - 26, 58, 12, "top")}<path class="ga-spark" d="M${CX} ${CY - 66}q0 14 14 14q-14 0-14 14q0-14-14-14q14 0 14-14z"/></g>
${[...INTO, ...FROM].map(([x, y]) => `<circle class="ga-port" cx="${x}" cy="${y}" r="3.5"/>`).join("")}
<g class="ga-drift" style="--n:0">${PAGE}</g><g class="ga-drift" style="--n:1">${TABLE}</g><g class="ga-drift" style="--n:2">${SIGNAL}</g>
${STRAYS.map(([x, y], i) => `<circle class="ga-stray" style="--n:${i}" cx="${x}" cy="${y}" r="${i % 3 ? 2.2 : 3.4}"/>`).join("")}
${ANSWER}${CHART}${LIST}
${[...IN_ENDS, ...OUT_ENDS].map(([x, y]) => `<circle class="ga-port" cx="${x}" cy="${y}" r="3.5"/>`).join("")}
</svg>`;
