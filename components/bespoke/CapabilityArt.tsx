/* A small drawing for each capability, in a 400 x 300 box. Colours come from the .mini classes. */
import { generator } from "@/lib/random";

function markup(id: string): string {
  const r = generator(id);
  const o: string[] = [];
  const n0 = (v: number) => v.toFixed(0);

  switch (id) {
    case "generative-ai":
      for (let j = 0; j < 6; j++) {
        let x = 30;
        while (x < 350) {
          const w = Math.min(r.int(24, 84), 370 - x);
          const tone = j === 3 && x > 110 && x < 220 ? "hi" : j > 3 ? "lo" : "md";
          o.push(`<rect x="${x}" y="${40 + j * 38}" width="${w}" height="18" rx="9" class="${tone}"/>`);
          x += w + 10;
        }
      }
      break;
    case "pattern": {
      for (let i = 0; i < 130; i++) o.push(`<circle cx="${n0(r.uniform(20, 380))}" cy="${n0(r.uniform(20, 280))}" r="3" class="lo"/>`);
      const pts = Array.from({ length: 8 }, (_, i) => [50 + i * 43, 150 + 72 * Math.sin(i * 1.1)]);
      o.push(`<polyline points="${pts.map(([x, y]) => `${n0(x)},${n0(y)}`).join(" ")}" class="ln"/>`);
      for (const [x, y] of pts) o.push(`<circle cx="${n0(x)}" cy="${n0(y)}" r="8" class="hi"/>`);
      break;
    }
    case "predictive": {
      o.push('<path d="M230 160 L380 50 L380 200Z" class="band"/>');
      const pts: string[] = [];
      for (let x = 20; x < 231; x += 7) pts.push(`${x},${n0(210 - x * 0.22 + 20 * Math.sin(x / 17))}`);
      o.push(`<polyline points="${pts.join(" ")}" class="ln2"/>`);
      o.push('<path d="M230 176 L380 112" class="ln dash"/><line x1="230" x2="230" y1="30" y2="270" class="ln"/>');
      break;
    }
    case "optimization":
      for (let k = 1; k < 7; k++) o.push(`<ellipse cx="250" cy="130" rx="${k * 30}" ry="${k * 21}" class="ct" transform="rotate(-18 250 130)"/>`);
      o.push('<polyline points="40,270 110,215 130,170 195,172 215,142 250,130" class="ln"/><circle cx="250" cy="130" r="11" class="hi"/>');
      break;
    case "unstructured":
      for (let i = 0; i < 14; i++)
        o.push(`<rect x="${r.int(20, 130)}" y="${r.int(30, 250)}" width="${r.int(30, 70)}" height="10" class="lo" transform="rotate(${r.int(-50, 50)} 90 150)"/>`);
      o.push('<path d="M180 150 H220 m-10 -9 l10 9 l-10 9" class="ln"/>');
      for (let i = 0; i < 5; i++)
        [46, 62, 34].forEach((w, j) => o.push(`<rect x="${232 + [0, 52, 120][j]}" y="${70 + i * 36}" width="${w}" height="20" rx="3" class="${i === 2 && j === 1 ? "hi" : "md"}"/>`));
      break;
    case "nlp": {
      const xs = [40, 100, 160, 220, 280, 340];
      for (const x of xs) o.push(`<rect x="${x - 22}" y="230" width="44" height="20" rx="10" class="md"/>`);
      for (const [a, b] of [[0, 1], [0, 3], [2, 3], [3, 5], [4, 5], [1, 5]]) {
        const rx = (xs[b] - xs[a]) / 2;
        o.push(`<path d="M${xs[a]} 226 A${rx} ${Math.min(rx * 1.2, 190)} 0 0 1 ${xs[b]} 226" class="${a === 1 && b === 5 ? "ln" : "ct"}"/>`);
      }
      break;
    }
    case "vision":
      for (let i = 0; i < 12; i++)
        for (let j = 0; j < 9; j++) {
          const v = Math.exp(-((i - 7) ** 2 + (j - 3) ** 2) / 6);
          o.push(`<rect x="${26 + i * 29}" y="${20 + j * 29}" width="25" height="25" class="md" opacity="${(0.18 + v * 0.8).toFixed(2)}"/>`);
        }
      o.push('<rect x="170" y="48" width="122" height="116" class="ln" stroke-width="5"/>');
      break;
    default:
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * Math.PI * 2, x = 200 + 150 * Math.cos(a), y = 150 + 112 * Math.sin(a);
        o.push(`<line x1="200" y1="150" x2="${n0(x)}" y2="${n0(y)}" class="ct dash"/><circle cx="${n0(x)}" cy="${n0(y)}" r="12" class="${i === 2 ? "hi" : "md"}"/>`);
      }
      o.push('<circle cx="200" cy="150" r="34" class="band"/><circle cx="200" cy="150" r="18" class="ink"/>');
  }
  return o.join("");
}

export function CapabilityArt({ id }: { id: string }) {
  return <svg className="mini" viewBox="0 0 400 300" aria-hidden="true" dangerouslySetInnerHTML={{ __html: markup(id) }} />;
}
