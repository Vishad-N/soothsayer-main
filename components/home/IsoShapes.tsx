/* Small isometric building pieces shared by the home page drawings. Colours come from CSS:
   a tone class on the group, and "t", "l" and "r" on the top, left and right faces. */
import { iso, prism } from "@/lib/art/results";

export type Tone = "a" | "b" | "c";

export function Solid({ x, y, w, d, z = 0, h, tone = "a" }: { x: number; y: number; w: number; d: number; z?: number; h: number; tone?: Tone }) {
  const f = prism(x - w / 2, y - d / 2, w, d, z, h);
  return (
    <g className={`ag-solid ag-${tone}`}>
      <polygon className="l" points={f.left} />
      <polygon className="r" points={f.right} />
      <polygon className="t" points={f.top} />
    </g>
  );
}

/** A drum standing on the floor: its ellipse matches the isometric view. */
export function Drum({ x, y, radius, z = 0, h, tone = "a" }: { x: number; y: number; radius: number; z?: number; h: number; tone?: Tone }) {
  const [cx, cy] = iso(x, y, z), rx = radius * 1.22, ry = radius * 0.71;
  return (
    <g className={`ag-solid ag-${tone}`}>
      <path className="r" d={`M${cx - rx} ${cy - h}V${cy}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy}V${cy - h}Z`} />
      <ellipse className="t" cx={cx} cy={cy - h} rx={rx} ry={ry} />
    </g>
  );
}

/** A line through ground points, drawn flat at height z. */
export const flat = (list: [number, number][], z = 0) => `M${list.map(([x, y]) => iso(x, y, z).join(" ")).join(" L")}`;
