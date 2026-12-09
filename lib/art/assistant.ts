/* Drawings for /multilingual-virtual-assistant. None carries a word or a figure. Styles and motion are in
   components/assistant/assistant.css.
   - ASSISTANT_ART: the hero. Three people speak in their own ways (text, voice, typing), one assistant
     understands them all, and three answers come back. An idea of the demo, not a product screen.
   - CAP_ICONS / APP_ICONS: one icon per capability and per application, keyed by the wording of its title.
   - LANGUAGES_ART: the capabilities header, a globe with voices around it.
   - PLACES_ART: the applications header, one assistant serving seven places (the seven applications). */

type P = [number, number];
const n = (v: number) => Number(v.toFixed(1));
const wire = ([ax, ay]: P, [bx, by]: P) => `M${n(ax)} ${n(ay)}C${n((ax + bx) / 2)} ${n(ay)} ${n((ax + bx) / 2)} ${n(by)} ${n(bx)} ${n(by)}`;

/* a speech bubble with its corner at the origin and its tail at the bottom left */
const bubblePath = (w: number, h: number, r = 16) =>
  `M${r} 0H${w - r}A${r} ${r} 0 0 1 ${w} ${r}V${h - r}A${r} ${r} 0 0 1 ${w - r} ${h}H28L13 ${h + 13}L15 ${h}H${r}A${r} ${r} 0 0 1 0 ${h - r}V${r}A${r} ${r} 0 0 1 ${r} 0Z`;
const bar = (x: number, y: number, w: number, kind = "va-text") => `<rect class="${kind}" x="${x}" y="${y}" width="${w}" height="6" rx="3"/>`;
const eq = (x: number, mid: number, heights: number[], kind: string, gap = 9, w = 5) =>
  heights.map((h, i) => `<rect class="${kind}" style="--n:${i}" x="${x + i * gap}" y="${mid - h / 2}" width="${w}" height="${h}" rx="${w / 2}"/>`).join("");

/* ---------------- hero ---------------- */
const CX = 290, CY = 212, BW = 116, BH = 64;
const LEFT_X = 20, RIGHT_X = 444, ROWS = [46, 180, 314];
const speak = [
  /* written */ (x: number, y: number) => [0, 1, 2].map((i) => bar(x + 18, y + 16 + i * 14, [70, 54, 62][i])).join(""),
  /* spoken */ (x: number, y: number) => eq(x + 24, y + BH / 2, [12, 24, 38, 26, 42, 20, 12], "va-wave"),
  /* typing */ (x: number, y: number) => [0, 1, 2].map((i) => `<circle class="va-dot" style="--n:${i}" cx="${x + 28 + i * 18}" cy="${y + 24}" r="5"/>`).join("") + bar(x + 18, y + 42, 60),
];
const answer = [
  (x: number, y: number) => `<circle class="va-accent" cx="${x + 28}" cy="${y + 20}" r="7"/>` + bar(x + 44, y + 17, 54, "va-strong") + bar(x + 18, y + 38, 80),
  (x: number, y: number) => eq(x + 24, y + BH / 2, [18, 30, 44, 30, 16, 26, 12], "va-wave va-lit"),
  (x: number, y: number) => [0, 1].map((i) => `<circle class="va-ring" cx="${x + 28}" cy="${y + 20 + i * 20}" r="7"/><path class="va-tick" style="--n:${i}" pathLength="1" d="M${x + 24} ${y + 20 + i * 20}l3 3 6-6"/>${bar(x + 44, y + 17 + i * 20, [54, 42][i])}`).join(""),
];
const L_ENDS: P[] = ROWS.map((y) => [LEFT_X + BW, y + BH / 2]);
const R_ENDS: P[] = ROWS.map((y) => [RIGHT_X, y + BH / 2]);
const ORB = 64;
const L_INTO: P[] = [[CX - ORB + 6, CY - 34], [CX - ORB - 2, CY], [CX - ORB + 6, CY + 34]];
const R_FROM: P[] = [[CX + ORB - 6, CY - 34], [CX + ORB + 2, CY], [CX + ORB - 6, CY + 34]];

const bubbleLeft = (y: number, i: number) => `<g class="va-drift" style="--n:${i}"><g transform="translate(${LEFT_X} ${y})"><path class="va-card" d="${bubblePath(BW, BH)}"/></g>${speak[i](LEFT_X, y)}</g>`;
const bubbleRight = (y: number, i: number) => `<g class="va-drift" style="--n:${i + 3}"><g transform="translate(${RIGHT_X + BW} ${y}) scale(-1 1)"><path class="va-card va-card-out" d="${bubblePath(BW, BH)}"/></g>${answer[i](RIGHT_X, y)}</g>`;

const ORBIT_DOTS = [0, 72, 144, 216, 288].map((a, i) => {
  const r = a * Math.PI / 180;
  return `<circle class="va-bead" cx="${n(Math.cos(r) * 112)}" cy="${n(Math.sin(r) * 112)}" r="${i % 2 ? 3.2 : 4.4}"/>`;
}).join("");

export const ASSISTANT_ART = `<svg viewBox="0 0 580 420" class="va-art">
<defs>
<radialGradient id="va-pool"><stop offset="0" stop-color="#35D0EA" stop-opacity=".34"/><stop offset="1" stop-color="#35D0EA" stop-opacity="0"/></radialGradient>
<radialGradient id="va-orb" cx=".36" cy=".3" r=".9"><stop offset="0" stop-color="#8BE3F2"/><stop offset=".5" stop-color="#1F8FB0"/><stop offset="1" stop-color="#0B3350"/></radialGradient>
</defs>
<ellipse cx="${CX}" cy="${CY + 6}" rx="190" ry="140" fill="url(#va-pool)"/>
<g transform="translate(${CX} ${CY}) scale(1 .5)"><g class="va-spin"><circle class="va-orbit" r="112"/>${ORBIT_DOTS}</g></g>
<g transform="translate(${CX} ${CY}) scale(1 .5)"><circle class="va-orbit va-faint" r="146"/></g>
${L_ENDS.map((p, i) => `<path class="va-wire va-loose" d="${wire(p, L_INTO[i])}"/>`).join("")}
${R_FROM.map((p, i) => `<path class="va-wire va-bed" d="${wire(p, R_ENDS[i])}"/><path class="va-wire va-run" style="--n:${i}" d="${wire(p, R_ENDS[i])}"/>`).join("")}
<circle class="va-halo" cx="${CX}" cy="${CY}" r="${ORB + 12}"/>
<circle class="va-sphere" cx="${CX}" cy="${CY}" r="${ORB}"/>
<path class="va-meridian" d="M${CX - ORB} ${CY}a${ORB} ${ORB * .34} 0 0 0 ${ORB * 2} 0M${CX - ORB} ${CY}a${ORB} ${ORB * .34} 0 0 1 ${ORB * 2} 0M${CX} ${CY - ORB}a${ORB * .34} ${ORB} 0 0 0 0 ${ORB * 2}a${ORB * .34} ${ORB} 0 0 0 0 ${-ORB * 2}"/>
<g class="va-core">${eq(CX - 30, CY, [14, 26, 40, 28, 46, 22, 12], "va-pulse", 10, 6)}</g>
${[...L_INTO, ...R_FROM].map(([x, y]) => `<circle class="va-port" cx="${x}" cy="${y}" r="3.5"/>`).join("")}
${ROWS.map(bubbleLeft).join("")}${ROWS.map(bubbleRight).join("")}
${[...L_ENDS, ...R_ENDS].map(([x, y]) => `<circle class="va-port" cx="${x}" cy="${y}" r="3.5"/>`).join("")}
</svg>`;

/* ---------------- section header drawings ---------------- */
const globe = (cx: number, cy: number, r: number) =>
  `<circle class="vg-sphere" cx="${cx}" cy="${cy}" r="${r}"/>` +
  `<g class="vg-line"><ellipse cx="${cx}" cy="${cy}" rx="${r * .42}" ry="${r}"/><ellipse cx="${cx}" cy="${cy}" rx="${r * .8}" ry="${r}"/><path d="M${cx - r} ${cy}h${r * 2}M${cx - r * .86} ${cy - r * .5}h${r * 1.72}M${cx - r * .86} ${cy + r * .5}h${r * 1.72}"/></g>`;

const VOICES: { at: P; kind: "text" | "wave" | "dots" }[] = [
  { at: [44, 40], kind: "text" }, { at: [270, 22], kind: "wave" }, { at: [316, 112], kind: "dots" },
  { at: [236, 170], kind: "text" }, { at: [24, 128], kind: "wave" },
];
const voice = ({ at: [x, y], kind }: (typeof VOICES)[number], i: number) => {
  const inner = kind === "text" ? [0, 1].map((k) => bar(x + 12, y + 12 + k * 12, [44, 30][k], "vg-text")).join("")
    : kind === "wave" ? eq(x + 14, y + 22, [8, 18, 26, 14, 8], "vg-wave", 8, 4)
      : [0, 1, 2].map((k) => `<circle class="vg-dot" style="--n:${k}" cx="${x + 18 + k * 13}" cy="${y + 22}" r="3.6"/>`).join("");
  return `<g class="va-drift" style="--n:${i}"><rect class="vg-card" x="${x}" y="${y}" width="72" height="44" rx="12"/>${inner}</g>`;
};
const CG: P = [200, 108];
export const LANGUAGES_ART = `<svg viewBox="0 0 400 220" class="vg-art">
<defs><radialGradient id="vg-glow"><stop offset="0" stop-color="#007E9C" stop-opacity=".18"/><stop offset="1" stop-color="#007E9C" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="${CG[0]}" cy="${CG[1]}" rx="190" ry="104" fill="url(#vg-glow)"/>
<ellipse class="vg-orbit" cx="${CG[0]}" cy="${CG[1]}" rx="170" ry="76"/>
${VOICES.map((v) => `<path class="vg-link" d="M${CG[0]} ${CG[1]}L${v.at[0] + 36} ${v.at[1] + 22}"/>`).join("")}
${globe(CG[0], CG[1], 58)}
<circle class="vg-pin" cx="${CG[0] - 20}" cy="${CG[1] - 24}" r="4"/><circle class="vg-pin" cx="${CG[0] + 26}" cy="${CG[1] + 6}" r="4"/><circle class="vg-pin" cx="${CG[0] - 8}" cy="${CG[1] + 32}" r="4"/>
${VOICES.map(voice).join("")}
</svg>`;

const TILES = 7;
const HUB: P = [190, 120];
const tileAt = (i: number): P => {
  const a = -Math.PI / 2 + (i / TILES) * Math.PI * 2;
  return [HUB[0] + Math.cos(a) * 138, HUB[1] + Math.sin(a) * 82];
};
export const PLACES_ART = `<svg viewBox="0 0 380 240" class="vp-art">
<defs><radialGradient id="vp-pool"><stop offset="0" stop-color="#35D0EA" stop-opacity=".28"/><stop offset="1" stop-color="#35D0EA" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="${HUB[0]}" cy="${HUB[1]}" rx="190" ry="118" fill="url(#vp-pool)"/>
<ellipse class="vp-orbit" cx="${HUB[0]}" cy="${HUB[1]}" rx="138" ry="82"/>
${Array.from({ length: TILES }, (_, i) => { const [x, y] = tileAt(i); return `<path class="vp-bed" d="M${HUB[0]} ${HUB[1]}L${n(x)} ${n(y)}"/><path class="vp-run" style="--n:${i}" pathLength="1" d="M${HUB[0]} ${HUB[1]}L${n(x)} ${n(y)}"/>`; }).join("")}
<circle class="vp-hub" cx="${HUB[0]}" cy="${HUB[1]}" r="30"/>
<g>${eq(HUB[0] - 15, HUB[1], [10, 20, 30, 18, 10], "vp-pulse", 7, 4)}</g>
${Array.from({ length: TILES }, (_, i) => {
  const [x, y] = tileAt(i);
  return `<g class="va-drift" style="--n:${i}"><rect class="vp-tile" x="${n(x - 17)}" y="${n(y - 17)}" width="34" height="34" rx="10"/><circle class="vp-mark" cx="${n(x)}" cy="${n(y)}" r="${[5, 4, 6, 4, 5, 4, 6][i]}"/></g>`;
}).join("")}
</svg>`;

/* ---------------- icons: 64 x 64, drawn with strokes, one accent ---------------- */
const icon = (body: string) => `<svg viewBox="0 0 64 64" class="vi" aria-hidden="true">${body}</svg>`;
const s = (d: string, kind = "") => `<path class="vi-s${kind ? ` vi-${kind}` : ""}" d="${d}"/>`;
const c = (cx: number, cy: number, r: number, kind = "") => `<circle class="vi-s${kind ? ` vi-${kind}` : ""}" cx="${cx}" cy="${cy}" r="${r}"/>`;
const f = (cx: number, cy: number, r: number) => `<circle class="vi-f" cx="${cx}" cy="${cy}" r="${r}"/>`;

const ICONS: Record<string, string> = {
  /* two voices exchanging */
  languages: icon(s("M8 12h28a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H22l-8 7v-7H8a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z") + s("M28 40v4a4 4 0 0 0 4 4h10l8 7v-7h2a4 4 0 0 0 4-4V32a4 4 0 0 0-4-4h-6", "a") + s("M12 20h20M12 26h12") + f(46, 38, 2) + f(52, 38, 2)),
  /* a clock with a quick reply */
  realtime: icon(c(30, 34, 20) + s("M30 22v12l8 5", "a") + s("M24 8h12") + s("M50 12l-6 10h8l-6 10", "a")),
  /* one tile among many shapes */
  versatility: icon(`<rect class="vi-s" x="8" y="8" width="20" height="20" rx="5"/>` + c(46, 18, 10) + s("M8 52l10-18 10 18z") + `<rect class="vi-s vi-a" x="36" y="36" width="20" height="20" rx="5" transform="rotate(14 46 46)"/>`),
  /* a gauge */
  efficiency: icon(s("M8 44a24 24 0 0 1 48 0") + s("M14 44h4M46 44h4M32 20v4M17 27l3 3M47 27l-3 3") + s("M32 44l12-14", "a") + f(32, 44, 4) + s("M16 54h32")),
  /* a globe reached from everywhere */
  global: icon(c(32, 32, 22) + s("M10 32h44M32 10c-12 12-12 32 0 44M32 10c12 12 12 32 0 44") + s("M14 21h36M14 43h36") + f(44, 20, 4) + c(44, 20, 8, "a")),
  /* one hub, several branches */
  sectors: icon(c(32, 32, 8, "a") + c(10, 12, 5) + `<rect class="vi-s" x="43" y="7" width="12" height="12" rx="3"/>` + s("M8 56l6-10 6 10z") + c(52, 50, 6) + s("M26 26l-12-9M38 26l8-6M26 38l-10 12M38 38l9 8")),
  /* a screen and a phone */
  platform: icon(`<rect class="vi-s" x="4" y="10" width="40" height="28" rx="4"/>` + s("M16 46h16M24 38v8") + `<rect class="vi-s vi-a" x="40" y="22" width="18" height="32" rx="4"/>` + s("M47 49h4")),
  /* a happy bubble */
  experience: icon(s("M10 10h44a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H30l-12 10V46h-8a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4z") + s("M22 28c3 6 17 6 20 0", "a") + f(24, 22, 2.4) + f(40, 22, 2.4)),
  /* steps rising, with a loop */
  improve: icon(s("M6 54h14V42h14V30h14V18") + s("M6 54h52") + s("M40 8a14 14 0 0 1 16 10", "a") + s("M56 18l-1-8-7 4", "a")),
  /* pages feeding a node that learns */
  adaptive: icon(`<rect class="vi-s" x="6" y="8" width="22" height="30" rx="4"/>` + s("M12 17h10M12 24h10M12 31h6") + s("M28 24h8", "a") + c(46, 32, 10, "a") + s("M46 22v-8M54 28l7-4M54 38l7 4M46 42v8M38 38l-6 6") + f(46, 32, 3.4)),
};

const APP_ICONS_BY_KEY: Record<string, string> = {
  /* a headset */
  service: icon(s("M12 36V30a20 20 0 0 1 40 0v6") + `<rect class="vi-s" x="8" y="34" width="9" height="16" rx="4"/><rect class="vi-s" x="47" y="34" width="9" height="16" rx="4"/>` + s("M51 50c0 6-6 8-16 8", "a") + f(33, 58, 3)),
  /* a mortarboard */
  education: icon(s("M32 12L4 26l28 14 28-14z") + s("M16 33v12c8 8 24 8 32 0V33") + s("M58 26v16", "a") + f(58, 44, 3)),
  /* a stack of data, searched */
  knowledge: icon(`<ellipse class="vi-s" cx="28" cy="14" rx="18" ry="7"/>` + s("M10 14v14c0 4 8 7 18 7M10 28v14c0 4 8 7 18 7") + s("M46 14v10") + c(44, 44, 9, "a") + s("M51 51l8 8", "a")),
  /* a rosette in a bubble */
  excellence: icon(c(32, 26, 16, "a") + s("M32 17l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z") + s("M22 40l-6 18 10-5 6 7M42 40l6 18-10-5") ),
  /* a lens over lines */
  retrieval: icon(s("M8 8h30a4 4 0 0 1 4 4v10M8 8v44a4 4 0 0 0 4 4h14") + s("M16 20h16M16 29h10M16 38h6") + c(44, 40, 11, "a") + s("M52 48l8 9", "a")),
  /* a page rendered in two voices */
  localization: icon(`<rect class="vi-s" x="6" y="8" width="26" height="34" rx="4"/>` + s("M12 18h14M12 25h14M12 32h8") + `<rect class="vi-s vi-a" x="32" y="22" width="26" height="34" rx="4"/>` + s("M38 32h14M38 39h14M38 46h8", "a") + s("M24 50h-6a4 4 0 0 1-4-4")),
  /* people around a shared ring */
  collaboration: icon(c(32, 34, 14) + c(32, 8, 5, "a") + c(8, 50, 5, "a") + c(56, 50, 5, "a") + s("M32 13v7M12 46l9-7M52 46l-9-7") + s("M24 34a8 8 0 0 1 16 0")),
};

/** The icon for a capability, by its title. */
export function capIcon(title: string, i: number): string {
  const t = title.toLowerCase();
  const key = t.includes("multilingual") ? "languages" : t.includes("real-time") ? "realtime" : t.includes("versatil") ? "versatility"
    : t.includes("efficien") ? "efficiency" : t.includes("global") ? "global" : t.includes("sector") ? "sectors" : t.includes("platform") ? "platform"
      : t.includes("customer") ? "experience" : t.includes("continuous") ? "improve" : t.includes("adaptive") ? "adaptive" : "";
  return ICONS[key] ?? Object.values(ICONS)[i % Object.keys(ICONS).length];
}

/** The icon for an application, by its title. */
export function appIcon(title: string, i: number): string {
  const t = title.toLowerCase();
  const key = t.includes("excellence") ? "excellence" : t.includes("customer") ? "service" : t.includes("education") ? "education"
    : t.includes("knowledge") ? "knowledge" : t.includes("retrieval") ? "retrieval" : t.includes("locali") ? "localization" : t.includes("collab") ? "collaboration" : "";
  return APP_ICONS_BY_KEY[key] ?? Object.values(APP_ICONS_BY_KEY)[i % Object.keys(APP_ICONS_BY_KEY).length];
}
