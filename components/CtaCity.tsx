/* The backdrop of the closing call to action: a city of data blocks with a path through it to a beacon. */
import type { CSSProperties } from "react";
import { city, routeLine, type Cell } from "@/lib/art/city";
import { LiveBox } from "./home/LiveBox";
import "./city.css";

function Block({ cell }: { cell: Cell }) {
  const style = (cell.step >= 0 ? { "--n": cell.step } : undefined) as CSSProperties | undefined;
  return (
    <g className={`cc-cell cc-${cell.kind}`} style={style}>
      <polygon className="l" points={cell.faces.left} />
      <polygon className="r" points={cell.faces.right} />
      <polygon className="t" points={cell.faces.top} />
      {cell.windows.map((w) => (
        <path key={w.d} className={w.lit ? "w lit" : "w"} d={w.d} style={w.lit ? { animationDelay: `-${w.delay}s` } : undefined} />
      ))}
    </g>
  );
}

export function CtaCity() {
  const cells = city();
  const beacon = cells.find((c) => c.kind === "beacon")!;
  const [bx, by] = beacon.top;
  const line = routeLine(cells) + ` L${bx - 29} ${by + 122}`;
  return (
    <LiveBox className="cc">
      {/* "slice" keeps the blocks their true shape at every width; the middle is always in view */}
      <svg viewBox="-1000 -196 2000 484" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="cc-beam" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#7DEBFF" stopOpacity=".55" />
            <stop offset="1" stopColor="#7DEBFF" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="cc-glow">
            <stop offset="0" stopColor="#7DEBFF" stopOpacity=".6" />
            <stop offset="1" stopColor="#7DEBFF" stopOpacity="0" />
          </radialGradient>
        </defs>
        {Array.from(new Set(cells.map((c) => c.row))).map((row) => (
          <g key={row} className={`cc-row cc-row-${row}`}>
            {cells.filter((c) => c.row === row).map((c) => <Block key={c.key} cell={c} />)}
            {/* the beacon's light goes on straight after its own row, so nearer blocks stand in front of it */}
            {row === beacon.row && (
              <g>
                <ellipse cx={bx} cy={by} rx="104" ry="68" fill="url(#cc-glow)" />
                <polygon className="cc-beam" points={`${bx - 22},${by} ${bx + 22},${by} ${bx + 9},${by - 128} ${bx - 9},${by - 128}`} fill="url(#cc-beam)" />
                {[0, 1, 2].map((i) => <ellipse key={i} className={`cc-wave cc-wave-${i}`} cx={bx} cy={by} rx="34" ry="19.600" />)}
                <circle cx={bx} cy={by} r="5" fill="#fff" />
              </g>
            )}
          </g>
        ))}
        <path className="cc-trail" d={line} pathLength="100" />
        <path className="cc-spark" d={line} pathLength="100" />
      </svg>
    </LiveBox>
  );
}
