/* The footer wordmark: zeroes and ones flow down inside the letters, and the word glitches on a loop. */
import { seeded } from "../random";
import { createStage, monoFont, prefersReducedMotion } from "../stage";

/* The canvas covers the 1200 x 210 box of the SVG wordmark plus a margin for the glow and the glitch. */
const BOX_W = 1240, BOX_H = 240, PAD_X = 20, PAD_Y = 15;
const FACE = "600 210px 'Clash Display', 'Segoe UI', system-ui, sans-serif";

const LOOP = 6; /* seconds */
/* [start, length] of each glitch burst within the loop */
const BURSTS: [number, number][] = [[1.1, 0.42], [3.5, 0.18], [4.9, 0.3]];

const FRAME = 1000 / 30;
const TONES = ["rgba(74,165,204,.42)", "rgba(74,165,204,.72)", "#AADEEF", "#FFFFFF"];

interface Column { x: number; speed: number; offset: number; trail: number; cells: number[] }

export function createWordmark(canvas: HTMLCanvasElement, onPaint: () => void) {
  const reduce = prefersReducedMotion();
  const layer = () => document.createElement("canvas");
  /* mask: solid letters. halo: their glow. edge: their outline. word: one composed frame. tint: a colour copy of it. */
  const mask = layer(), halo = layer(), edge = layer(), word = layer(), tint = layer();
  let columns: Column[] = [];
  let cellH = 12, size = 11, last = 0, painted = false;

  /* draws "Soothsayer" exactly where the SVG text sits: centred, baseline 168, stretched to 1180 wide */
  const letters = (c: HTMLCanvasElement, paint: (g: CanvasRenderingContext2D) => void) => {
    const g = c.getContext("2d")!;
    g.setTransform(c.width / BOX_W, 0, 0, c.height / BOX_H, 0, 0);
    g.clearRect(0, 0, BOX_W, BOX_H);
    g.font = FACE; g.textAlign = "center"; g.textBaseline = "alphabetic";
    g.translate(PAD_X + 600, PAD_Y + 168);
    g.scale(1180 / g.measureText("Soothsayer").width, 1);
    paint(g);
  };

  const build = (w: number, h: number) => {
    for (const c of [mask, halo, edge, word, tint]) { c.width = canvas.width; c.height = canvas.height; }
    const unit = canvas.width / BOX_W;
    letters(mask, (g) => { g.fillStyle = "#fff"; g.fillText("Soothsayer", 0, 0); });
    letters(halo, (g) => {
      g.shadowColor = "#4AA5CC"; g.shadowBlur = 22 * unit;
      g.strokeStyle = "rgba(74,165,204,.85)"; g.lineWidth = 2.5;
      g.strokeText("Soothsayer", 0, 0);
    });
    letters(edge, (g) => { g.strokeStyle = "rgba(170,222,239,.85)"; g.lineWidth = 1.4; g.strokeText("Soothsayer", 0, 0); });

    /* digits are sized in screen pixels so they stay readable at every width */
    const cellW = Math.max(5, Math.min(11, w / 165));
    size = cellW * 1.5; cellH = cellW * 1.5;
    /* pixels are read from a copy, so the mask itself stays quick to draw from */
    const probe = layer();
    probe.width = mask.width; probe.height = mask.height;
    const reader = probe.getContext("2d", { willReadFrequently: true })!;
    reader.drawImage(mask, 0, 0);
    const alpha = reader.getImageData(0, 0, probe.width, probe.height).data;
    const inside = (x: number, y: number) => {
      const px = Math.floor((x / w) * mask.width), py = Math.floor((y / h) * mask.height);
      return px >= 0 && py >= 0 && px < mask.width && py < mask.height && alpha[(py * mask.width + px) * 4 + 3] > 0;
    };
    /* only the cells that touch a letter are kept, which skips most of the box */
    const R = seeded(23), rows = Math.ceil(h / cellH);
    columns = [];
    for (let x = cellW / 2; x < w; x += cellW) {
      const cells: number[] = [];
      for (let row = 0; row < rows; row++) {
        const y = row * cellH + cellH / 2;
        if ([-0.5, 0, 0.5].some((dx) => [-0.5, 0, 0.5].some((dy) => inside(x + dx * cellW, y + dy * cellH)))) cells.push(row);
      }
      const speed = 3 + R() * 8, offset = R() * 100, trail = 5 + R() * 9;
      if (cells.length) columns.push({ x, speed, offset, trail, cells });
    }
  };

  /* the same inputs always give the same value in 0..1 */
  const noise = (a: number, b: number) => {
    const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
    return v - Math.floor(v);
  };

  /* 0 when calm, otherwise how far through a burst the loop is, as a strength */
  const glitchAt = (time: number) => {
    const t = time % LOOP;
    const burst = BURSTS.find(([start, length]) => t >= start && t < start + length);
    return burst ? 0.35 + 0.65 * Math.sin(((t - burst[0]) / burst[1]) * Math.PI) : 0;
  };

  const compose = (w: number, h: number, time: number, glitch: number) => {
    const g = word.getContext("2d")!;
    g.setTransform(word.width / w, 0, 0, word.height / h, 0, 0);
    g.globalCompositeOperation = "source-over";
    g.clearRect(0, 0, w, h);
    g.fillStyle = "rgba(56,98,126,.3)"; g.fillRect(0, 0, w, h);
    g.font = monoFont(700, size); g.textAlign = "center"; g.textBaseline = "middle";

    /* digits change a few times a second, and much faster during a glitch */
    const tick = Math.floor(time * (glitch ? 22 : 2.5));
    columns.forEach((col, i) => {
      const span = h / cellH + col.trail;
      const head = (time * col.speed + col.offset) % span;
      for (const row of col.cells) {
        const behind = (head - row + span) % span;
        const tone = behind < 1 ? 3 : behind < col.trail * 0.35 ? 2 : behind < col.trail ? 1 : 0;
        const flow = row - Math.floor(time * col.speed); /* the digit travels with the stream */
        const flips = noise(i, row + tick) > 0.93 ? tick : 0;
        g.fillStyle = TONES[tone];
        g.fillText(noise(i + flips, flow) > 0.5 ? "1" : "0", col.x, row * cellH + cellH / 2);
      }
    });

    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalCompositeOperation = "destination-in"; g.drawImage(mask, 0, 0);
    g.globalCompositeOperation = "source-over"; g.drawImage(edge, 0, 0);
  };

  /* a flat colour copy of the current frame, for the split-colour fringe */
  const colourCopy = (colour: string) => {
    const g = tint.getContext("2d")!;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalCompositeOperation = "source-over";
    g.clearRect(0, 0, tint.width, tint.height); g.drawImage(word, 0, 0);
    g.globalCompositeOperation = "source-in";
    g.fillStyle = colour; g.fillRect(0, 0, tint.width, tint.height);
    return tint;
  };

  const view = createStage(canvas, {
    min: 40,
    resize: ({ w, h }) => { build(w, h); last = 0; },
    frame({ ctx: g, w, h }, t) {
      if (!reduce && last && t - last < FRAME) return;
      last = t;
      const time = reduce ? 0 : t / 1000;
      const glitch = reduce ? 0 : glitchAt(time);
      compose(w, h, time, glitch);

      g.clearRect(0, 0, w, h);
      g.globalAlpha = reduce ? 0.7 : 0.62 + 0.18 * Math.sin(time * 1.7) + 0.2 * glitch;
      g.drawImage(halo, 0, 0, w, h);
      g.globalAlpha = 1;

      if (!glitch) {
        g.drawImage(word, 0, 0, w, h);
      } else {
        const step = Math.floor(time * 18), shift = w * 0.012 * glitch;
        g.globalAlpha = 0.55;
        g.drawImage(colourCopy("#00B4D8"), -shift * 0.7, 0, w, h);
        g.drawImage(colourCopy("#7A6BFF"), shift * 0.7, 0, w, h);
        g.globalAlpha = 1;
        /* the word is cut into horizontal bands, and some of them jump sideways */
        const scale = word.height / h;
        for (let y = 0, i = 0; y < h; i++) {
          const band = Math.min(h - y, h * (0.03 + noise(i, step) * 0.12));
          const dx = noise(step, i) > 0.62 ? (noise(i + 9, step) - 0.5) * shift * 5 : 0;
          g.drawImage(word, 0, y * scale, word.width, band * scale, dx, y, w, band);
          y += band;
        }
        /* two thin bright tears */
        g.fillStyle = "rgba(170,222,239,.5)";
        for (let i = 0; i < 2; i++) g.fillRect(noise(step, i + 40) * w * 0.7, noise(i + 70, step) * h, w * (0.08 + noise(step, i) * 0.22), 1.5);
      }

      if (!painted) { painted = true; onPaint(); }
    },
  });

  /* the letters are rebuilt if the display face arrives after the first frame */
  let alive = true;
  document.fonts.load(FACE, "Soothsayer").then(() => {
    if (!alive || !canvas.width) return;
    const r = canvas.getBoundingClientRect();
    if (r.width) { build(r.width, r.height); last = 0; view.draw(); }
  });

  return { destroy() { alive = false; view.destroy(); } };
}
