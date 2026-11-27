/* The footer's world map: land drawn as dots, lit according to where it is daylight at this moment,
   with the offices pinned at their real positions and linked to the headquarters. */
import { createStage, monoFont, prefersReducedMotion, type Size } from "../stage";
import { elevation, subsolar } from "../sun";
import { LAND } from "../vx/land";

export interface MapOffice { name: string; lat: number; lon: number }

const NORTH = 79, SOUTH = -56;
const TAU = Math.PI * 2;
const RAD = Math.PI / 180;

const place = (s: Size, lat: number, lon: number): [number, number] => [((lon + 180) / 360) * s.w, ((NORTH - lat) / (NORTH - SOUTH)) * s.h];

/* the places on a grid that are land: for each row, the longitudes where it crosses a coast */
function landDots(s: Size) {
  const step = Math.max(3.8, s.w / 150);
  const dots: { x: number; y: number; lat: number; lon: number }[] = [];
  for (let y = step / 2; y < s.h; y += step) {
    const lat = NORTH - (y / s.h) * (NORTH - SOUTH);
    const crossings: number[] = [];
    for (const shape of LAND) {
      for (let i = 0, j = shape.length - 2; i < shape.length; j = i, i += 2) {
        const y1 = shape[i + 1], y2 = shape[j + 1];
        if ((y1 > lat) !== (y2 > lat)) crossings.push(((shape[j] - shape[i]) * (lat - y1)) / (y2 - y1) + shape[i]);
      }
    }
    crossings.sort((a, b) => a - b);
    for (let x = step / 2, k = 0; x < s.w; x += step) {
      const lon = (x / s.w) * 360 - 180;
      while (k < crossings.length && crossings[k] < lon) k++;
      if (k % 2) dots.push({ x, y, lat, lon });
    }
  }
  return { dots, step };
}

export function createDayMap(canvas: HTMLCanvasElement, offices: readonly MapOffice[], onPoint: (index: number | null) => void) {
  const reduce = prefersReducedMotion();
  let chosen: number | null = null;
  /* the lit land changes slowly, so it is drawn once a minute and copied each frame */
  const still = document.createElement("canvas");
  let drawnFor = "";
  let size: Size = { w: 0, h: 0 };

  function paintStill(s: Size, now: Date) {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    still.width = s.w * ratio;
    still.height = s.h * ratio;
    const g = still.getContext("2d")!;
    g.setTransform(ratio, 0, 0, ratio, 0, 0);
    const sun = subsolar(now);

    /* a small halo round the point the sun is over; the lit land shows the rest */
    const [sx, sy] = place(s, sun.lat, sun.lon);
    for (const x of [sx - s.w, sx, sx + s.w]) {
      const light = g.createRadialGradient(x, sy, 0, x, sy, 46);
      light.addColorStop(0, "rgba(139,227,242,.34)");
      light.addColorStop(1, "rgba(53,208,234,0)");
      g.fillStyle = light;
      g.fillRect(0, 0, s.w, s.h);
    }

    const { dots, step } = landDots(s);
    for (const d of dots) {
      /* from night, through twilight, to full day */
      const high = elevation(sun, d.lat, d.lon);
      const day = Math.max(0, Math.min(1, (high + 9) / 18));
      const noon = Math.max(0, high) / 90;
      g.fillStyle = `rgba(${Math.round(84 + day * 55 + noon * 70)},${Math.round(122 + day * 105 + noon * 25)},${Math.round(148 + day * 94 + noon * 13)},${(0.52 + day * 0.45).toFixed(2)})`;
      g.beginPath();
      g.arc(d.x, d.y, step * (0.25 + day * 0.07), 0, TAU);
      g.fill();
    }

    /* the line where day meets night */
    const tilt = Math.tan((Math.abs(sun.lat) < 0.5 ? 0.5 : sun.lat) * RAD);
    g.strokeStyle = "rgba(190,238,248,.38)";
    g.lineWidth = 1;
    g.setLineDash([2, 5]);
    g.beginPath();
    for (let lon = -180; lon <= 180; lon += 3) {
      const [x, y] = place(s, Math.atan(-Math.cos((lon - sun.lon) * RAD) / tilt) / RAD, lon);
      if (lon === -180) g.moveTo(x, y);
      else g.lineTo(x, y);
    }
    g.stroke();
    g.setLineDash([]);

    if (sun.lat < NORTH && sun.lat > SOUTH) {
      g.fillStyle = "#fff";
      g.beginPath();
      g.arc(sx, sy, 3.5, 0, TAU);
      g.fill();
      g.strokeStyle = "rgba(255,255,255,.55)";
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * TAU;
        g.beginPath();
        g.moveTo(sx + Math.cos(a) * 6.5, sy + Math.sin(a) * 6.5);
        g.lineTo(sx + Math.cos(a) * 10, sy + Math.sin(a) * 10);
        g.stroke();
      }
    }
  }

  const view = createStage(canvas, {
    resize(s) { size = { w: s.w, h: s.h }; drawnFor = ""; },
    frame(s, time) {
      const g = s.ctx, now = new Date();
      const key = `${s.w}x${s.h}@${Math.floor(now.getTime() / 60000)}`;
      if (key !== drawnFor) { paintStill(s, now); drawnFor = key; }
      g.clearRect(0, 0, s.w, s.h);
      g.drawImage(still, 0, 0, s.w, s.h);
      const t = reduce ? 0 : time / 1000;

      /* arcs from the headquarters, which is the first office */
      const home = place(s, offices[0].lat, offices[0].lon);
      offices.slice(1).forEach((o, i) => {
        const to = place(s, o.lat, o.lon);
        const lift = Math.hypot(to[0] - home[0], to[1] - home[1]) * (0.24 + i * 0.045);
        const bend: [number, number] = [(home[0] + to[0]) / 2, Math.max(4, Math.min(home[1], to[1]) - lift)];
        const on = chosen === i + 1 || chosen === 0;
        g.strokeStyle = on ? "rgba(139,227,242,.9)" : "rgba(53,208,234,.4)";
        g.lineWidth = on ? 1.6 : 1;
        g.beginPath();
        g.moveTo(...home);
        g.quadraticCurveTo(...bend, ...to);
        g.stroke();
        if (reduce) return;
        const along = (u: number): [number, number] => [0, 1].map((k) => (1 - u) ** 2 * home[k] + 2 * (1 - u) * u * bend[k] + u * u * to[k]) as [number, number];
        const head = (t * 0.22 + i * 0.31) % 1;
        for (let n = 0; n < 12; n++) {
          const u = head - n * 0.014;
          if (u < 0) break;
          g.fillStyle = `rgba(228,251,255,${(1 - n / 12).toFixed(2)})`;
          g.beginPath();
          g.arc(...along(u), 2.1 - n * 0.12, 0, TAU);
          g.fill();
        }
      });

      /* the offices; the chosen one is drawn last and named */
      const order = offices.map((_, i) => i).sort((a, b) => Number(a === chosen) - Number(b === chosen));
      for (const i of order) {
        const o = offices[i], [x, y] = place(s, o.lat, o.lon), on = chosen === i;
        if (!reduce) {
          const wave = (t * 0.5 + i * 0.27) % 1;
          g.strokeStyle = `rgba(139,227,242,${((1 - wave) * (on ? 1 : 0.7)).toFixed(2)})`;
          g.lineWidth = 1.2;
          g.beginPath();
          g.arc(x, y, 4 + wave * (on ? 22 : 12), 0, TAU);
          g.stroke();
        }
        g.fillStyle = on ? "#fff" : "#35D0EA";
        g.strokeStyle = on ? "#35D0EA" : "#E4FBFF";
        g.lineWidth = on ? 3 : 1.5;
        g.beginPath();
        g.arc(x, y, on ? 5.5 : 3.8, 0, TAU);
        g.fill();
        g.stroke();
        if (!on) continue;
        g.font = monoFont(600, 12);
        const width = g.measureText(o.name).width + 18;
        const left = Math.max(2, Math.min(s.w - width - 2, x - width / 2)), top = y > 40 ? y - 36 : y + 14;
        g.fillStyle = "#EAFDFF";
        g.beginPath();
        g.roundRect(left, top, width, 22, 11);
        g.fill();
        g.fillStyle = "#062538";
        g.textAlign = "left";
        g.textBaseline = "middle";
        g.fillText(o.name, left + 9, top + 11.5);
      }
    },
  });

  const nearest = (e: PointerEvent) => {
    const box = canvas.getBoundingClientRect(), x = e.clientX - box.left, y = e.clientY - box.top;
    let best: number | null = null, distance = 18;
    offices.forEach((o, i) => {
      const [px, py] = place(size, o.lat, o.lon), d = Math.hypot(px - x, py - y);
      if (d < distance) { best = i; distance = d; }
    });
    onPoint(best);
  };
  const leave = () => onPoint(null);
  canvas.addEventListener("pointermove", nearest);
  canvas.addEventListener("pointerleave", leave);

  return {
    choose(index: number | null) { chosen = index; view.draw(); },
    destroy() {
      canvas.removeEventListener("pointermove", nearest);
      canvas.removeEventListener("pointerleave", leave);
      view.destroy();
    },
  };
}
