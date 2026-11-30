/* The industry hero backgrounds: neural networks wired to the things of one industry, among the working
   drawings of data science. Signals run from the networks into the industry. Nothing carries words or
   figures. Everything with a shape is put where there is room clear of the words and the diagram. */
import { TAU, clamp, dot, f, line, path, pulse, type Point, type Random } from "./geometry";
import { roomFinder, type Box } from "./room";

/* line icons in a 24 x 24 box, five for each industry */
export const ICONS: Record<string, string[]> = {
  mfg: [
    "M3 21V10l6 4v-4l6 4V5h4l2 16Z M7 18h2 M12 18h2",                                   /* factory */
    "M19.1 10.1L22.3 10.4L22.3 13.6L19.1 13.9L18.4 15.7L20.4 18.1L18.1 20.4L15.7 18.4L13.9 19.1L13.6 22.3L10.4 22.3L10.1 19.1L8.3 18.4L5.9 20.4L3.6 18.1L5.6 15.7L4.9 13.9L1.7 13.6L1.7 10.4L4.9 10.1L5.6 8.3L3.6 5.9L5.9 3.6L8.3 5.6L10.1 4.9L10.4 1.7L13.6 1.7L13.9 4.9L15.7 5.6L18.1 3.6L20.4 5.9L18.4 8.3Z M12 8.8a3.2 3.2 0 1 0 .01 0Z", /* gear */
    "M4 21h8 M8 21v-5l-3-6 7-5 5 4 M17 9l4-1 M17 9l2 4 M5 10a1.6 1.6 0 1 0 .01 0Z M12 5a1.6 1.6 0 1 0 .01 0Z",  /* robot arm */
    "M3 17a9 9 0 0 1 18 0 M12 17l5-6 M12 17h.01 M5 17h2 M17 17h2 M12 8v2",              /* gauge */
    "M3 15h18a3 3 0 0 1 0 6H3a3 3 0 0 1 0-6Z M6 18h.01 M12 18h.01 M18 18h.01 M7 5h8v7H7Z M11 5v7",             /* conveyor */
  ],
  energy: [
    "M12 11v11 M9 22h6 M12 11V2 M12 11l8 4.5 M12 11l-8 4.5 M12 9.5a1.5 1.5 0 1 0 .01 0Z", /* wind turbine */
    "M8 22l3-20h2l3 20 M6 7h12 M7 12h10 M9 17h6 M6 7v2 M18 7v2 M10 12l5 5 M14 12l-5 5",  /* pylon */
    "M13 2L5 13h6l-1 9 9-12h-6Z",                                                       /* bolt */
    "M5 5h14l3 11H2Z M12 5v11 M3.5 10.5h17 M12 16v5 M8 21h8",                           /* solar panel */
    "M12 2c1 5 7 7 7 13a7 7 0 0 1-14 0c0-3 2-5 3-6 0 3 2 4 3 4-1-4 0-8 1-11Z",          /* flame */
  ],
  retail: [
    "M2 3h3l3 12h11l2-9H6 M9 20a1.4 1.4 0 1 0 .01 0Z M18 20a1.4 1.4 0 1 0 .01 0Z",       /* cart */
    "M12 2l9 5v10l-9 5-9-5V7Z M3 7l9 5 9-5 M12 12v10 M7.5 4.5l9 5",                      /* parcel */
    "M2 6h11v11H2Z M13 10h5l4 4v3h-9Z M6 19a1.8 1.8 0 1 0 .01 0Z M17 19a1.8 1.8 0 1 0 .01 0Z", /* truck */
    "M3 5v14 M6 5v14 M8 5v10 M11 5v14 M14 5v10 M16 5v14 M19 5v10 M21 5v14",              /* barcode */
    "M3 10l2-6h14l2 6a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0Z M5 13v8h14v-8 M10 21v-5h4v5", /* store */
  ],
  finance: [
    "M2 9l10-6 10 6Z M4 11v7 M9 11v7 M15 11v7 M20 11v7 M2 21h20",                        /* bank */
    "M12 3c4 0 7 1.3 7 3s-3 3-7 3-7-1.3-7-3 3-3 7-3Z M5 6v5c0 1.7 3 3 7 3s7-1.3 7-3V6 M5 11v6c0 1.7 3 3 7 3s7-1.3 7-3v-6", /* coins */
    "M3 3v18h18 M7 17v-4 M12 17V9 M17 17V6 M6 9l5-4 3 2 5-5",                            /* growth */
    "M3 6h18v13H3Z M3 10h18 M6 15h5",                                                    /* card */
    "M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2Z M8 8h8 M8 12h8 M8 16h5",                       /* invoice */
  ],
  ins: [
    "M12 2l8 3v6c0 5-3.500 9-8 11-4.500-2-8-6-8-11V5Z M8.500 12l2.500 2.500 4.500-5",       /* shield */
    "M2 12a10 9 0 0 1 20 0c-2-2-4.500-2-5 0-.500-2-4.500-2-5 0-.500-2-4.500-2-5 0-.500-2-3-2-5 0Z M12 12v7a2.500 2.500 0 0 1-5 0 M12 3V1.500", /* umbrella */
    "M3 16v-4l2-5h14l2 5v4Z M3 12h18 M6.500 16v3 M17.500 16v3 M7 14h.01 M17 14h.01",         /* car */
    "M3 11l9-8 9 8 M5 9.500V21h14V9.500 M10 21v-6h4v6",                                     /* house */
    "M6 2h9l5 5v15H6Z M15 2v5h5 M9 12h8 M9 16h8 M9 8h3",                                  /* claim file */
  ],
  health: [
    "M12 21C5 16 2 12 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 4-3 8-10 13Z M4 12h4l2-3 3 6 2-3h5", /* heart and pulse */
    "M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z",                                                       /* cross */
    "M7 2c0 7 10 7 10 10s-10 3-10 10 M17 2c0 7-10 7-10 10s10 3 10 10 M8.500 5h7 M8.500 19h7 M10 12h4", /* helix */
    "M5 3v6a5 5 0 0 0 10 0V3 M10 14v2a5 4 0 0 0 10 0v-2 M20 10a2 2 0 1 0 .01 0Z",          /* stethoscope */
    "M8.500 3.500a4.200 4.200 0 0 1 6 6l-6 6a4.200 4.200 0 0 1-6-6Z M5.500 6.500l6 6 M17 14a4 4 0 1 0 .01 0Z M14.500 20.500l5-5", /* medicines */
  ],
};

export function nexus(w: number, h: number, r: Random, variant: string, avoid: readonly Box[]) {
  const narrow = w < 760;
  /* a laptop's margins are slim, so everything is drawn smaller and packed closer there */
  const compact = w < 1500;
  const { covered, room } = roomFinder(w, h, r, avoid, narrow, compact ? { gap: narrow ? 5 : 7, step: 12 } : {});
  const icons = ICONS[variant] ?? ICONS.mfg;
  let wires = "", art = "", signals = "";

  /* a loose field of connected points behind everything, so no part of the section is bare */
  const cell = narrow ? 84 : 120, field: Point[] = [];
  for (let y = cell * .4; y < h; y += cell) for (let x = cell * .3; x < w; x += cell) field.push([x + (r() - .5) * cell * .8, y + (r() - .5) * cell * .8]);
  let mesh = "", specks = "";
  field.forEach((p, i) => {
    for (const q of field.slice(i + 1)) if (Math.hypot(p[0] - q[0], p[1] - q[1]) < cell * 1.18 && r() < .62) mesh += line([p, q]);
    specks += dot(...p);
  });

  /* where a signal can leave or arrive */
  const ports: Point[] = [], targets: Point[] = [];

  /* the industry itself: its own things, each in a lit hexagonal node */
  const size = narrow ? 32 : compact ? 40 : clamp(w * .034, 46, 62);
  const placeIcon = (icon: string, i: number) => {
    if (narrow && i > 2) return;
    const spot = room(size * 1.5, size * 1.5);
    if (!spot) return;
    const x = spot[0] + size * .75, y = spot[1] + size * .75, R = size * .62, s = size * .62 / 24;
    const hex = line(Array.from({ length: 6 }, (_, k): Point => [x + R * Math.cos(k * TAU / 6 - TAU / 4), y + R * Math.sin(k * TAU / 6 - TAU / 4)])) + "Z";
    art += `<circle class="nx-glow" cx="${f(x)}" cy="${f(y)}" r="${f(R * 1.7)}"/>`
      + `<g class="spin" style="--d:${28 + i * 6}s;transform-origin:${f(x)}px ${f(y)}px"><circle class="nx-orbit" cx="${f(x)}" cy="${f(y)}" r="${f(R * 1.22)}"/>${path("nx-bead", dot(x + R * 1.22, y))}</g>`
      + path("nx-hex", hex)
      + `<path class="nx-icon" d="${icon}" transform="translate(${f(x - 12 * s)} ${f(y - 12 * s)}) scale(${s.toFixed(3)})"/>`
      + `<circle class="ping" cx="${f(x)}" cy="${f(y)}" r="${f(R * .6)}" style="transform-origin:${f(x)}px ${f(y)}px;animation-delay:${(-i * .8).toFixed(1)}s"/>`;
    targets.push([x, y]);
  };

  /* neural networks, which light layer by layer. Where a full one does not fit, a smaller one may. */
  const placeNet = (c: number) => {
    let layers = c % 2 ? [3, 4, 2] : [4, 5, 3], gapX = narrow ? 20 : compact ? 25 : 38, gapY = narrow ? 12 : compact ? 14 : 21;
    const wide = () => gapX * (layers.length - 1) + 14, tall = () => gapY * (Math.max(...layers) - 1) + 14;
    let spot = room(wide(), tall());
    if (!spot) { layers = [3, 3, 2]; gapX = 19; gapY = 13; spot = room(wide(), tall()); }
    if (!spot) return;
    const bh = tall();
    const nodes = layers.map((count, l) => Array.from({ length: count }, (_, k): Point =>
      [spot[0] + 7 + l * gapX, spot[1] + bh / 2 + (k - (count - 1) / 2) * gapY]));
    let synapses = "";
    for (let l = 0; l < layers.length - 1; l++) for (const a of nodes[l]) for (const b of nodes[l + 1]) {
      synapses += line([a, b]);
      if (r() < .16) signals += pulse(line([a, b]), 1.6 + r() * 1.6, r() * 3, 240);
    }
    art += path("nx-synapse", synapses)
      + nodes.map((layer, l) => layer.map(([x, y]) =>
        `<circle class="nx-neuron" cx="${f(x)}" cy="${f(y)}" r="${compact ? 3.2 : 4.4}"/>`
        + `<circle class="nx-fire" cx="${f(x)}" cy="${f(y)}" r="${compact ? 2 : 2.8}" style="animation-delay:${(l * .45 + r() * .25 + c * .6 - 4).toFixed(2)}s"/>`).join("")).join("");
    ports.push(nodes[layers.length - 1][nodes[layers.length - 1].length >> 1], nodes[0][nodes[0].length >> 1]);
  };

  const nets = narrow ? 2 : compact ? 4 : clamp(Math.round(w * h / 300000), 3, 5);
  for (let i = 0; i < Math.max(nets, icons.length); i++) {
    /* on a phone the industry goes first, so every page shows what it is about */
    if (narrow && i < icons.length) placeIcon(icons[i], i);
    if (i < nets) placeNet(i);
    if (!narrow && i < icons.length) placeIcon(icons[i], i);
  }

  /* the working drawings of data science: a fitted scatter, a distribution, a decision tree, an activation grid */
  const motifs = compact ? 3 : clamp(Math.round(w * h / 240000), 3, 7);
  for (let m = 0; m < motifs; m++) {
    const kind = m % 4, bw = compact ? 56 : 90, bh = compact ? 42 : 66, spot = room(bw, bh);
    if (!spot) continue;
    const [x, y] = spot;
    if (kind === 0) {
      let points = "";
      for (let i = 0; i < 18; i++) { const u = (i + r()) / 18; points += dot(x + 8 + u * (bw - 14), y + bh - 10 - u * (bh - 20) + (r() - .5) * bh * .34); }
      art += path("nx-axis", `M${f(x + 3)} ${f(y)}V${f(y + bh - 3)}H${f(x + bw)}`) + path("nx-points", points)
        + path("nx-fit", `M${f(x + 8)} ${f(y + bh - 11)}Q${f(x + bw * .5)} ${f(y + bh * .5)} ${f(x + bw - 4)} ${f(y + 9)}`);
    } else if (kind === 1) {
      const count = 9, step = bw / count;
      art += path("nx-axis", `M${f(x)} ${f(y + bh - 3)}H${f(x + bw)}`) + Array.from({ length: count }, (_, i) => {
        const tall = (bh - 8) * (.18 + .82 * Math.exp(-(((i - 4) / 2.2) ** 2)));
        return `<rect class="nx-bar" x="${f(x + i * step + 1.5)}" y="${f(y + bh - 3 - tall)}" width="${f(step - 3)}" height="${f(tall)}" rx="1.5" style="animation-delay:${(-i * .22).toFixed(2)}s"/>`;
      }).join("");
    } else if (kind === 2) {
      const root: Point = [x + bw / 2, y + 7];
      const mid: Point[] = [[x + bw * .27, y + bh * .5], [x + bw * .73, y + bh * .5]];
      const leaves: Point[] = [.1, .4, .6, .9].map((u): Point => [x + bw * u, y + bh - 7]);
      const chosen = line([root, mid[1], leaves[2]]);
      art += path("nx-synapse strong", mid.map((p, i) => line([root, p]) + line([p, leaves[i * 2]]) + line([p, leaves[i * 2 + 1]])).join(""))
        + path("nx-branch", chosen) + [root, ...mid, ...leaves].map(([px, py], i) =>
          `<rect class="nx-leaf${i === 5 ? " hi" : ""}" x="${f(px - 5)}" y="${f(py - 4)}" width="10" height="8" rx="2"/>`).join("");
      signals += pulse(chosen, 2.4, r() * 3, 260);
    } else {
      const cols = 6, rows = 4, side = Math.min(bw / cols, bh / rows);
      art += Array.from({ length: cols * rows }, (_, i) =>
        `<rect class="nx-cell${r() < .3 ? " on tw t" + (i % 3) : ""}" x="${f(x + (i % cols) * side)}" y="${f(y + Math.floor(i / cols) * side)}" width="${f(side - 3)}" height="${f(side - 3)}" rx="2.5"/>`).join("");
    }
    ports.push([x + bw / 2, y + bh / 2]);
  }

  /* the wiring: each thing of the industry is fed by the two nearest sources. A wire that would cross the
     words stays faint and carries no signal. */
  targets.forEach((to, i) => {
    const near = [...ports].sort((a, b) => Math.hypot(a[0] - to[0], a[1] - to[1]) - Math.hypot(b[0] - to[0], b[1] - to[1])).slice(0, 2);
    near.forEach((from, k) => {
      const bend = (to[0] - from[0]) * .5;
      const a: Point = [from[0] + bend, from[1]], b: Point = [to[0] - bend, to[1]];
      const d = `M${f(from[0])} ${f(from[1])}C${f(a[0])} ${f(a[1])} ${f(b[0])} ${f(b[1])} ${f(to[0])} ${f(to[1])}`;
      const crosses = Array.from({ length: 23 }, (_, s) => (s + 1) / 24).some((t) => {
        const u = 1 - t, at = (n: 0 | 1) => u * u * u * from[n] + 3 * u * u * t * a[n] + 3 * u * t * t * b[n] + t * t * t * to[n];
        return covered(at(0), at(1), at(0), at(1), 4);
      });
      wires += path(crosses ? "nx-wire faint" : "nx-wire", d);
      if (!crosses) signals += pulse(d, 2.6 + r() * 2, i * .7 + k * 1.3, 130);
    });
  });

  return path("nx-mesh", mesh) + path("nx-speck", specks) + wires + art + signals;
}
