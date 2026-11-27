/* The preview beside the capability list: one looping scene for each of the eight capabilities,
   in the order of CAPABILITIES in lib/data.ts. All of them are illustrative. */
import { createStage, prefersReducedMotion } from "../../stage";
import { generative } from "./generative";
import { iot } from "./iot";
import { H, MIST, TAU, W, rgba, rise, type Frame, type Scene } from "./kit";
import { language } from "./language";
import { optimization } from "./optimization";
import { pattern } from "./pattern";
import { predictive } from "./predictive";
import { unstructured } from "./unstructured";
import { vision } from "./vision";

const SCENES: readonly Scene[] = [generative, pattern, predictive, optimization, unstructured, language, vision, iot];

export function createCapabilityViz(canvas: HTMLCanvasElement) {
  const reduce = prefersReducedMotion();
  let current = 0;
  /* each scene is prepared the first time it is shown */
  const frames: (Frame | undefined)[] = [];
  let since = -1;

  const view = createStage(canvas, {
    frame(s, time) {
      const g = s.ctx, scene = SCENES[current];
      if (since < 0) since = time;
      const t = reduce ? scene.poster : Math.max(0, (time - since) / 1000);
      const frame = (frames[current] ??= scene.frame());

      g.clearRect(0, 0, s.w, s.h);
      /* the 600 x 440 stage, as large as it fits and centred; a new scene settles in from slightly smaller */
      const arrive = reduce ? 1 : rise(t, 0, .45);
      const scale = Math.min((s.w - 20) / W, (s.h - 16) / H) * (.97 + .03 * arrive);
      g.save();
      g.translate((s.w - W * scale) / 2, (s.h - H * scale) / 2);
      g.scale(scale, scale);
      const shown = frame(g, t) * arrive;
      g.restore();

      /* fade the whole scene by removing from what was drawn, which leaves the card behind it alone */
      if (shown < 1) {
        g.globalCompositeOperation = "destination-out";
        g.fillStyle = `rgba(0,0,0,${1 - Math.max(0, shown)})`;
        g.fillRect(0, 0, s.w, s.h);
      }
      /* a quiet field of points behind every scene, filling the whole card */
      g.globalCompositeOperation = "destination-over";
      g.fillStyle = rgba(MIST, .13);
      g.beginPath();
      for (let x = (s.w % 24) / 2; x < s.w; x += 24) {
        for (let y = (s.h % 24) / 2; y < s.h; y += 24) {
          g.moveTo(x + 1, y);
          g.arc(x, y, 1, 0, TAU);
        }
      }
      g.fill();
      g.globalCompositeOperation = "source-over";
    },
  });

  return {
    show(index: number) {
      if (index !== current) { current = index; since = -1; }
      view.draw();
    },
    destroy: view.destroy,
  };
}
