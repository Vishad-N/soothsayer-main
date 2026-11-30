/* A drawing for each capability, in a 400 x 300 box, each showing what its description and typical uses
   say. Each has its own composition; they share one light, one palette and one way of moving. No words or
   figures. Classes are in components/bespoke/capability-art.css. Complete without motion or scripts. */
import { generator } from "@/lib/random";

type Point = [number, number];
const n = (v: number) => +v.toFixed(1);
const pts = (list: Point[]) => list.map(([x, y]) => `${n(x)},${n(y)}`).join(" ");
const times = <T,>(count: number, make: (i: number) => T) => Array.from({ length: count }, (_, i) => make(i));
const delay = (s: number) => `style="--d:${s.toFixed(2)}s"`;

const poly = (cls: string, list: Point[], extra = "") => `<polygon class="${cls}" points="${pts(list)}" ${extra}/>`;
const path = (cls: string, d: string, extra = "") => `<path class="${cls}" d="${d}" ${extra}/>`;
const dot = (cls: string, x: number, y: number, r: number, extra = "") => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${r}" ${extra}/>`;
const rect = (cls: string, x: number, y: number, w: number, h: number, rx = 3, extra = "") =>
  `<rect class="${cls}" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${rx}" ${extra}/>`;

/** A path with a light running along it. */
const stream = (d: string, i = 0, cls = "") => path(`wire ${cls}`, d) + path(`flow ${cls}`, d, `pathLength="100" ${delay(-i * 0.55)}`);
/** A ring that spreads from a point, again and again. */
const ping = (x: number, y: number, r: number, i = 0) => dot("ping", x, y, r, `style="transform-origin:${n(x)}px ${n(y)}px;--d:${(-i * 0.7).toFixed(2)}s"`);

/* Isometric drawing: x runs down to the right, y down to the left, z straight up. */
const iso = (ox: number, oy: number) => (x: number, y: number, z = 0): Point => [ox + (x - y) * 0.866, oy + (x + y) * 0.5 - z];

/** A box standing on the isometric floor, drawn as its three visible faces. */
function box(at: ReturnType<typeof iso>, x: number, y: number, w: number, d: number, h: number, tone = "", z = 0) {
  const top = z + h;
  return `<g class="box ${tone}">`
    + poly("fl", [at(x, y + d, z), at(x + w, y + d, z), at(x + w, y + d, top), at(x, y + d, top)])
    + poly("fr", [at(x + w, y, z), at(x + w, y + d, z), at(x + w, y + d, top), at(x + w, y, top)])
    + poly("ft", [at(x, y, top), at(x + w, y, top), at(x + w, y + d, top), at(x, y + d, top)])
    + "</g>";
}

function floor(at: ReturnType<typeof iso>, size: number, step: number) {
  let d = "";
  for (let v = 0; v <= size; v += step) {
    const [a, b, c, e] = [at(v, 0), at(v, size), at(0, v), at(size, v)];
    d += `M${pts([a])}L${pts([b])}M${pts([c])}L${pts([e])}`;
  }
  return path("grid", d);
}

/* ---------- generative AI: your documents feed a model, which writes an answer that cites them ---------- */
function generative(): string {
  const sheet = (x: number, y: number, tilt: number, i: number, cited = false) =>
    `<g class="bob" ${delay(-i * 1.3)}><g transform="rotate(${tilt} ${x + 30} ${y + 38})">${rect(cited ? "card hot" : "card", x, y, 60, 76, 7)}`
    + times(5, (k) => rect(cited && k === 2 ? "bar hi" : "bar", x + 10, y + 13 + k * 12, k % 2 ? 28 : 40, 5, 2.5)).join("") + "</g></g>";
  const core: Point = [176, 150];
  return sheet(26, 38, -9, 0) + sheet(18, 116, 5, 1, true) + sheet(30, 196, -5, 2)
    + stream("M90 76 C126 82 134 128 152 140", 0) + stream("M84 152 H146", 1) + stream("M94 232 C130 226 136 176 154 163", 2)
    + dot("glow", ...core, 48)
    + `<g class="turn" style="transform-origin:176px 150px;--t:14s">${path("ring dashed", "M140 150a36 36 0 1 0 72 0a36 36 0 1 0 -72 0")}${dot("spark", 212, 150, 3.5)}</g>`
    + `<g class="turn back" style="transform-origin:176px 150px;--t:22s">${path("ring", "M176 106a44 18 0 1 0 .1 0")}${dot("spark", 220, 124, 3)}</g>`
    + dot("orb", ...core, 24)
    + path("star", "M176 136Q176 150 190 150Q176 150 176 164Q176 150 162 150Q176 150 176 136Z")
    + stream("M206 150 H238", 1, "bright")
    + rect("panel", 238, 56, 146, 188, 14)
    + dot("avatar", 258, 78, 8) + rect("bar", 272, 74, 58, 7, 3.5)
    + [[116, 98], [98, 112], [112, 122], [68, 134], [108, 162], [90, 176], [104, 190]]
      .map(([w, y], i) => rect(`bar type${i === 3 ? " hi" : ""}`, 254, y, w, 7, 3.5, delay(0.5 + i * 0.28))).join("")
    + rect("caret", 346, 188, 3, 11, 1.5)
    + rect("chip", 254, 212, 36, 16, 8) + dot("spark", 264, 220, 3) + rect("chip", 298, 212, 36, 16, 8)
    /* the answer points back to the passage it came from */
    + path("cite", "M254 220 C190 290 96 270 56 176", `pathLength="100"`) + ping(264, 220, 5);
}

/* ---------- pattern recognition: groups that were hidden in the noise are found and joined ---------- */
function pattern(): string {
  const r = generator("pattern-field");
  const noise = times(150, () => dot("speck", r.uniform(14, 386), r.uniform(14, 286), +r.uniform(1, 2.6).toFixed(1))).join("");
  const groups: [number, number, number, number, number, string][] = [
    [104, 96, 66, 48, -18, "a"], [276, 112, 74, 54, 22, "b"], [184, 218, 78, 42, 6, "c"],
  ];
  const clusters = groups.map(([cx, cy, rx, ry, tilt, tone], g) => {
    const members: Point[] = times(11, (i) => {
      const t = (i / 11) * Math.PI * 2 + r.uniform(-0.3, 0.3), reach = i % 3 ? r.uniform(0.45, 0.82) : r.uniform(0.05, 0.35);
      const x = Math.cos(t) * rx * reach, y = Math.sin(t) * ry * reach, a = (tilt * Math.PI) / 180;
      return [cx + x * Math.cos(a) - y * Math.sin(a), cy + x * Math.sin(a) + y * Math.cos(a)];
    });
    let links = "";
    members.forEach(([x, y], i) => {
      const near = members.map((m, j) => [Math.hypot(m[0] - x, m[1] - y), j]).filter(([, j]) => j !== i).sort((p, q) => p[0] - q[0]).slice(0, 2);
      for (const [, j] of near) links += `M${n(x)} ${n(y)}L${n(members[j][0])} ${n(members[j][1])}`;
    });
    return `<g class="rise ${tone}" ${delay(0.2 + g * 0.35)}><ellipse class="hull" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${tilt} ${cx} ${cy})"/>`
      + path("mesh", links) + members.map(([x, y], i) => dot("node", x, y, i % 4 ? 3.4 : 5.2)).join("") + "</g>";
  }).join("");
  return noise + clusters
    + path("bridge", "M146 104 Q192 74 230 100 M128 130 Q130 176 156 196 M262 154 Q250 190 222 206", `pathLength="100"`)
    + `<g class="scan">${rect("beam", -34, 8, 34, 284, 0)}${path("edge", "M0 8V292")}</g>`
    + `<g class="roam">${dot("lens", 276, 112, 34)}${path("handle", "M300 136L326 162")}</g>` + ping(276, 112, 12);
}

/* ---------- predictive analytics: solid history, then glass forecasts with their ranges ---------- */
function predictive(): string {
  const heights = [38, 56, 48, 72, 88, 104, 124, 144];
  /* where each column stands: spaced evenly, on a floor that rises gently to the right */
  const foot = (i: number): Point => [52 + i * 42.5, 262 - i * 5];
  const columns = heights.map((h, i) => {
    const [bx, by] = foot(i), future = i > 4, top = by - 11 - h, spread = (i - 4) * 9;
    const col = box(iso(bx, by - 22), 0, 0, 22, 22, h, future ? "glass" : i === 4 ? "now" : "");
    const range = future ? path("whisker", `M${n(bx)} ${n(top - spread)}V${n(top + spread)}M${n(bx - 5)} ${n(top - spread)}h10M${n(bx - 5)} ${n(top + spread)}h10`) : "";
    return `<g class="up" ${delay(i * 0.1)}>${col}${range}</g>`;
  }).join("");
  const tops: Point[] = heights.map((h, i) => [foot(i)[0], foot(i)[1] - 11 - h]);
  const line = (list: Point[]) => "M" + list.map((p) => pts([p])).join(" L");
  const [nx, ny] = tops[4];
  return floor(iso(200, 124), 180, 22.5) + columns
    + path("gate", `M${n(nx + 21)} 36V282`)
    + path("trend draw", line(tops.slice(0, 5)), `pathLength="100" ${delay(0.5)}`)
    + `<g class="rise" ${delay(1.3)}>${path("trend ahead", line(tops.slice(4)))}${tops.slice(5).map(([x, y]) => dot("node hollow", x, y, 4)).join("")}</g>`
    + stream(line(tops.slice(4)), 0, "bright") + dot("spark", nx, ny, 5.5) + ping(nx, ny, 8);
}

/* ---------- optimization: a search climbs to the best point the constraints allow ---------- */
function optimization(): string {
  const contour = (k: number) => {
    const list: Point[] = times(60, (i) => {
      const t = (i / 60) * Math.PI * 2, wave = 1 + 0.07 * Math.sin(3 * t + k) + 0.05 * Math.sin(5 * t - k);
      return [214 + Math.cos(t) * 26 * k * wave, 172 + Math.sin(t) * 13 * k * wave - (7 - k) * 15];
    });
    return poly("level", list, `style="--k:${k}"`);
  };
  const search: Point[] = [[66, 232], [104, 190], [138, 204], [160, 156], [194, 160], [204, 122], [230, 108]];
  const best = search[search.length - 1];
  return times(6, (i) => contour(6 - i)).join("")
    /* two limits cut across the surface; the allowed side is lit */
    + `<g class="rise" ${delay(0.4)}>` + poly("allowed", [[44, 250], [236, 98], [356, 214], [232, 276]])
    + poly("wall", [[196, 66], [370, 232], [370, 196], [196, 30]]) + path("limit", "M196 66L370 232")
    + poly("wall", [[30, 261], [262, 78], [262, 42], [30, 225]]) + path("limit", "M30 261L262 78") + "</g>"
    + path("route draw", "M" + pts(search).replaceAll(" ", " L"), `pathLength="100" ${delay(0.7)}`)
    + search.slice(0, -1).map(([x, y], i) => dot("step rise", x, y, 4.5, delay(0.7 + i * 0.18))).join("")
    + `<g class="rise" ${delay(2)}>${path("mast", `M${best[0]} ${best[1]}V${best[1] - 56}`)}`
    + `<g class="bob">${poly("flag", [[best[0], 52], [best[0] + 34, 61], [best[0], 72]])}</g></g>`
    + `<ellipse class="halo" cx="${best[0]}" cy="${best[1]}" rx="20" ry="10"/>` + dot("spark", ...best, 7) + ping(...best, 11) + ping(...best, 11, 1.6);
}

/* ---------- unstructured data: notes, logs, pictures and sound pass through and come out as a table ---------- */
function unstructured(): string {
  const doc = rect("card", 20, 22, 58, 72, 7) + times(5, (k) => rect("bar", 29, 33 + k * 11, k % 2 ? 28 : 40, 4.5, 2)).join("");
  const note = path("card note", "M34 128h54v38l-14 14h-40Z") + path("fold", "M88 166h-14v14") + path("scrawl", "M42 142q10-6 18 0t20-1M42 154q12 5 22 0t12 2M42 166q8-4 22 0");
  const image = rect("card", 24, 216, 70, 54, 7) + dot("sun", 42, 232, 6) + path("hill", "M30 264l20-22 12 12 12-18 14 28Z");
  const wave = times(15, (i) => rect("wavebar", 100 + i * 5.4, 40 - (6 + 20 * Math.abs(Math.sin(i * 1.4))) / 2, 3, 6 + 20 * Math.abs(Math.sin(i * 1.4)), 1.5, delay(-i * 0.13))).join("");
  const log = times(4, (i) => rect("bar", 104, 244 + i * 11, [62, 44, 70, 36][i], 4.5, 2)).join("");
  const sources = [doc, note, image, wave, log].map((g, i) => `<g class="bob" ${delay(-i * 0.9)}>${g}</g>`).join("");
  const lens: Point = [200, 150];
  const into = ["M80 58 C132 62 152 124 182 140", "M92 154 C130 156 150 150 180 150", "M96 240 C138 236 152 178 182 161", "M176 42 C196 60 200 94 200 120", "M170 262 C192 252 200 214 200 182"]
    .map((d, i) => stream(d, i)).join("");
  const prism = dot("glow", ...lens, 50) + poly("prism a", [[200, 112], [230, 168], [200, 156]]) + poly("prism b", [[200, 112], [170, 168], [200, 156]])
    + poly("prism c", [[170, 168], [200, 156], [230, 168], [200, 188]]) + path("edge", "M200 112L230 168L200 188L170 168Z M200 112V156 M170 168L200 156L230 168 M200 156V188");
  const rows = times(6, (row) => {
    const y = 90 + row * 22;
    return `<g class="in-left" ${delay(0.5 + row * 0.16)}>` + [[262, 24], [292, 50], [348, 28]].map(([x, w], col) =>
      rect(row === 0 ? "cell head" : row === 3 && col === 1 ? "cell hi" : "cell", x, y, w, 15, 4)).join("") + "</g>";
  }).join("");
  return sources + into + stream("M226 154 H256", 1, "bright") + prism + rect("panel", 252, 76, 134, 154, 12) + rows + ping(317, 163.5, 12);
}

/* ---------- text analytics: phrases are picked out and linked into what the business knows ---------- */
function nlp(): string {
  const lines = [[40, 58, 30, 46], [66, 34, 52, 30], [28, 70, 44, 40], [52, 42, 64, 24], [74, 30, 38, 42]];
  const marks: Record<string, string> = { "0-1": "a", "1-2": "b", "2-1": "c", "3-2": "a", "4-0": "b" };
  const anchors: Record<string, Point> = {};
  const text = lines.map((widths, row) => {
    let x = 38;
    return widths.map((w, i) => {
      const y = 76 + row * 36, key = `${row}-${i}`, tone = marks[key], here = x;
      x += w + 8;
      if (!tone) return rect("bar", here, y, w, 9, 4.5);
      anchors[key] = [here + w / 2, y + 4.5];
      return rect(`tag-box ${tone}`, here - 4, y - 5, w + 8, 19, 6, delay(row * 0.25)) + rect(`bar tag ${tone}`, here, y, w, 9, 4.5);
    }).join("");
  }).join("");
  const graph: [number, number, number, string][] = [[318, 62, 15, "a"], [356, 138, 12, "b"], [296, 150, 19, "core"], [348, 222, 13, "c"], [286, 248, 11, "a"]];
  const edges = path("mesh strong", "M318 62L296 150L356 138L318 62M296 150L348 222L286 248L296 150M356 138L348 222");
  const link = (key: string, to: number, i: number) => {
    const [x, y] = anchors[key], [tx, ty, tr] = graph[to];
    return stream(`M${n(x)} ${n(y - 6)} C${n(x + 36)} ${n(y - 46)} ${tx - 74} ${ty - 24} ${tx - tr - 3} ${ty}`, i);
  };
  return rect("panel", 20, 40, 220, 220, 14) + dot("avatar", 40, 56, 5) + rect("bar", 52, 53, 76, 6, 3) + text
    + path("arc draw", "M96 76 Q130 38 176 112", `pathLength="100" ${delay(0.8)}`) + path("arc draw", "M74 148 Q120 118 170 184", `pathLength="100" ${delay(1.1)}`)
    + link("0-1", 0, 0) + link("1-2", 1, 1) + link("2-1", 2, 2) + link("3-2", 3, 3) + link("4-0", 4, 4)
    + edges + dot("glow", 296, 150, 42)
    + graph.map(([x, y, r, tone], i) => `<g class="bob" ${delay(-i)}>${dot(`bubble ${tone}`, x, y, r)}${dot("pip", x, y, r / 3)}</g>`).join("")
    + ping(296, 150, 22);
}

/* ---------- computer vision: a camera inspects parts on a line and boxes the cracked one ---------- */
function vision(): string {
  const belt = poly("belt", [[6, 214], [394, 214], [394, 248], [6, 248]]) + poly("belt-top", [[40, 178], [360, 178], [394, 214], [6, 214]])
    + path("tread", "M8 231H392", `pathLength="100"`) + [34, 96, 304, 366].map((x) => dot("roller", x, 258, 9) + dot("pip", x, 258, 3)).join("");
  const part = (x: number, y: number, bad = false) =>
    `<ellipse class="shadow" cx="${x}" cy="${y + 22}" rx="42" ry="9"/>`
    + `<path class="side" d="M${x - 38} ${y}v12c0 9 17 16 38 16s38-7 38-16v-12Z"/>`
    + `<ellipse class="face-top" cx="${x}" cy="${y}" rx="38" ry="16"/><ellipse class="bore" cx="${x}" cy="${y}" rx="13" ry="5.5"/>`
    + times(6, (i) => `<ellipse class="bolt" cx="${n(x + 26 * Math.cos(i * 1.047))}" cy="${n(y + 11 * Math.sin(i * 1.047))}" rx="3" ry="1.6"/>`).join("")
    + (bad ? path("crack", `M${x + 8} ${y - 15}l6 7-7 3 11 6-4 5 9 4`) : "");
  const eye: Point = [200, 62];
  const camera = path("mast", "M200 8V36") + rect("cam", 170, 32, 60, 30, 8) + rect("cam-lip", 186, 60, 28, 10, 4) + dot("spark", 218, 47, 3.5) + rect("bar", 180, 44, 24, 6, 3);
  const heat = dot("heat", 218, 189, 24);
  const corners = (x: number, y: number, w: number, h: number, c = 12) =>
    `M${x} ${y + c}V${y}H${x + c}M${x + w - c} ${y}H${x + w}V${y + c}M${x + w} ${y + h - c}V${y + h}H${x + w - c}M${x + c} ${y + h}H${x}V${y + h - c}`;
  return floor(iso(200, 150), 150, 25) + belt + part(76, 190) + part(324, 190) + part(200, 188, true) + heat
    + poly("cone", [[eye[0] - 10, eye[1] + 8], [eye[0] + 10, eye[1] + 8], [262, 206], [138, 206]])
    + `<g class="sweep">${path("laser", "M146 172H254")}</g>` + camera
    + `<g class="lock">${path("target", corners(190, 164, 50, 40))}</g>` + path("target soft", corners(46, 168, 60, 44, 9)) + path("target soft", corners(294, 168, 60, 44, 9))
    + path("leader draw", "M240 164L282 108H318", `pathLength="100" ${delay(1)}`)
    + `<g class="rise" ${delay(1.5)}>${rect("panel hot", 306, 84, 74, 48, 9)}`
    + times(5, (i) => times(3, (j) => rect(`pixel${(i === 2 && j === 1) || (i === 3 && j === 1) ? " hot" : (i + j) % 3 ? "" : " mid"}`, 316 + i * 11, 93 + j * 11, 9, 9, 2)).join("")).join("") + "</g>"
    + dot("ok", 76, 150, 7) + path("tick", "M72.5 150l2.5 2.8 5-5.6") + dot("ok", 324, 150, 7) + path("tick", "M320.5 150l2.5 2.8 5-5.6") + ping(218, 189, 14);
}

/* ---------- IoT and big data: equipment on a plant floor reports to one platform ---------- */
function iot(): string {
  const at = iso(200, 112);
  const tank = (x: number, y: number, r: number, h: number) => {
    const [cx, cy] = at(x, y);
    return `<g class="tank"><path class="fl" d="M${n(cx - r)} ${n(cy - h)}v${h}a${r} ${r / 2} 0 0 0 ${r * 2} 0v${-h}Z"/>`
      + `<ellipse class="ft" cx="${n(cx)}" cy="${n(cy - h)}" rx="${r}" ry="${r / 2}"/>`
      + `<path class="band-line" d="M${n(cx - r)} ${n(cy - h * 0.55)}a${r} ${r / 2} 0 0 0 ${r * 2} 0"/></g>`;
  };
  /* sensor positions, and the platform they report to */
  const sensors: Point[] = [at(36, 130, 62), at(60, 38, 50), at(152, 40, 76), at(150, 140, 40)];
  const hub: Point = [200, 52];
  const links = sensors.map(([x, y], i) => stream(`M${n(x)} ${n(y)} C${n(x)} ${n(y - 52)} ${n((x + hub[0]) / 2)} ${hub[1] + 6} ${hub[0] + (i - 1.5) * 12} ${hub[1] + 18}`, i, "bright")).join("");
  const platform = times(3, (i) => {
    const y = hub[1] - i * 13;
    return `<g class="bob" ${delay(-i * 0.5)}>${poly("slab-side", [[154, y], [200, y + 17], [200, y + 25], [154, y + 8]])}${poly("slab-side dim", [[246, y], [200, y + 17], [200, y + 25], [246, y + 8]])}`
      + `${poly(i === 2 ? "slab hi" : "slab", [[200, y - 17], [246, y], [200, y + 17], [154, y]])}</g>`;
  }).join("");
  return floor(at, 190, 23.75)
    + path("pipe", "M" + pts([at(60, 62, 6), at(60, 130, 6), at(36, 130, 6)]).replaceAll(" ", " L") + " M" + pts([at(86, 38, 6), at(152, 38, 6), at(152, 118, 6)]).replaceAll(" ", " L"))
    + tank(60, 38, 24, 46) + box(at, 134, 20, 36, 40, 70) + box(at, 142, 28, 12, 12, 26, "now", 70)
    + box(at, 16, 112, 44, 36, 52) + box(at, 22, 118, 14, 22, 12, "", 52)
    + box(at, 120, 122, 62, 38, 28) + box(at, 132, 130, 22, 22, 12, "now", 28)
    + links + sensors.map(([x, y], i) => path("stalk", `M${n(x)} ${n(y)}v10`) + dot("spark", x, y, 4.5) + ping(x, y, 6, i)).join("")
    + dot("glow", 200, 42, 52) + platform
    /* the live reading from the plant */
    + rect("panel", 290, 22, 92, 52, 9) + path("trace draw", "M299 58l10-4 9 6 10-22 9 14 10-8 9 5 8-18 9 10", `pathLength="100" ${delay(0.6)}`) + dot("spark", 373, 41, 3);
}

const DRAWINGS: Record<string, () => string> = {
  "generative-ai": generative, pattern, predictive, optimization, unstructured, nlp, vision, iot,
};

/** The SVG for one capability. Gradient ids carry its name, so several drawings can share a page. */
export function capabilityMarkup(id: string): string {
  const draw = DRAWINGS[id] ?? iot;
  const stop = (offset: number, colour: string, opacity = 1) => `<stop offset="${offset}" stop-color="${colour}" stop-opacity="${opacity}"/>`;
  const defs = `<defs>`
    + `<radialGradient id="cv-${id}-glow">${stop(0, "#4AD7F2", 0.5)}${stop(1, "#4AD7F2", 0)}</radialGradient>`
    + `<radialGradient id="cv-${id}-orb" cx=".35" cy=".3" r=".8">${stop(0, "#FFFFFF")}${stop(0.35, "#8BE3F2")}${stop(1, "#1C6E96")}</radialGradient>`
    + `<linearGradient id="cv-${id}-card" x1="0" y1="0" x2="1" y2="1">${stop(0, "#1C4A69")}${stop(1, "#0B263B")}</linearGradient>`
    + `<linearGradient id="cv-${id}-beam" x1="0" x2="1" y1="0" y2="0">${stop(0, "#8BE3F2", 0)}${stop(1, "#8BE3F2", 0.34)}</linearGradient>`
    + `<linearGradient id="cv-${id}-cone" x1="0" x2="0" y1="0" y2="1">${stop(0, "#8BE3F2", 0.42)}${stop(1, "#8BE3F2", 0.03)}</linearGradient>`
    + `</defs>`;
  const paint = `--glow:url(#cv-${id}-glow);--orb:url(#cv-${id}-orb);--card:url(#cv-${id}-card);--beam:url(#cv-${id}-beam);--cone:url(#cv-${id}-cone)`;
  return `<svg viewBox="0 0 400 300" style="${paint}">${defs}${draw()}</svg>`;
}
