/* One small drawing for each capability. The markup is the finished picture; preview.css replays how it
   was made while the tile is hovered or after it is tapped. All of the content is illustrative. */
import type { CSSProperties, ReactNode } from "react";

const step = (n: number) => ({ "--n": n }) as CSSProperties;

const NOISE: [number, number][] = [
  [14, 22], [30, 78], [44, 38], [52, 96], [66, 16], [78, 62], [92, 90], [104, 26], [118, 74], [130, 44],
  [146, 94], [158, 20], [170, 70], [186, 36], [200, 86], [214, 18], [226, 60], [22, 56], [124, 12], [194, 104],
];
const FOUND: [number, number][] = [[16, 90], [52, 74], [86, 78], [118, 54], [152, 58], [186, 34], [222, 22]];

const DEMOS: Record<string, ReactNode> = {
  pattern: (
    <>
      {NOISE.map(([x, y]) => <circle key={`${x}-${y}`} className="soft" cx={x} cy={y} r="2.6" />)}
      <path className="draw hi" pathLength="1" d={`M${FOUND.map((p) => p.join(" ")).join(" L")}`} />
      {FOUND.map(([x, y], i) => <circle key={x} className="pop dot" style={step(i)} cx={x} cy={y} r="4" />)}
    </>
  ),
  nlp: (
    <>
      {[[14, 40, 62, 36, 46], [14, 66, 30, 58, 28], [14, 34, 52, 44, 50], [14, 58, 40, 70]].map(([x, ...widths], row) => {
        let at = x;
        return widths.map((w, i) => {
          const left = at;
          at += w + 8;
          const marked = (row === 0 && i === 1) || (row === 1 && i === 2) || (row === 2 && i === 0);
          return <rect key={`${row}-${i}`} className={marked ? "grow mark" : "soft"} style={marked ? step(row * 2) : undefined}
            x={left} y={18 + row * 23} width={w} height="10" rx="5" />;
        });
      })}
    </>
  ),
  unstructured: (
    <>
      <path className="sheet" d="M14 10h58l16 16v84H14z" />
      {[34, 46, 58, 70, 82, 94].map((y, i) => <rect key={y} className="soft" x="24" y={y} width={i % 2 ? 36 : 52} height="5" rx="2.5" />)}
      <path className="draw hi" pathLength="1" d="M98 60h22m-7-7 7 7-7 7" />
      {([["Supplier", 20], ["Total", 52], ["Due date", 84]] as const).map(([name, y], i) => (
        <g key={name} className="rise" style={step(i * 2)}>
          <rect className="sheet" x="132" y={y - 6} width="96" height="26" rx="5" />
          <text x="140" y={y + 11}>{name}</text>
          <rect className="mark" x="196" y={y + 3} width="24" height="8" rx="4" />
        </g>
      ))}
    </>
  ),
  vision: (
    <>
      {Array.from({ length: 15 }, (_, i) => <circle key={i} className="part" cx={32 + (i % 5) * 44} cy={24 + Math.floor(i / 5) * 36} r="12" />)}
      <path className="flaw" d="M115 56l7 5-3 3 8 6" />
      <rect className="draw hi" pathLength="1" x="102" y="42" width="36" height="36" rx="3" />
      <g className="rise" style={step(6)}>
        <rect className="mark" x="142" y="43" width="52" height="16" rx="3" />
        <text className="inverse" x="148" y="55">defect</text>
      </g>
    </>
  ),
  predictive: (
    <>
      <path className="axis" d="M12 8v100h216" />
      <path className="wipe band" d="M128 62 L226 12 L226 78 Z" />
      <path className="draw ink" pathLength="1" d="M12 90 L28 82 L42 88 L58 70 L74 76 L90 58 L104 70 L128 62" />
      <path className="wipe hi dashed" d="M128 62 C160 58 188 42 226 40" />
      <circle className="dot" cx="128" cy="62" r="4.5" />
      <text x="134" y="104">forecast</text>
    </>
  ),
  iot: (
    <>
      {([[26, 22], [26, 60], [26, 98], [214, 22], [214, 60], [214, 98]] as const).map(([x, y], i) => (
        <g key={`${x}-${y}`}>
          <path className="draw wire" pathLength="1" style={step(i)} d={`M${x} ${y} L120 60`} />
          <rect className="sheet" x={x - 10} y={y - 8} width="20" height="16" rx="4" />
          <circle className="pop dot" style={step(i + 3)} cx={x + (120 - x) * 0.55} cy={y + (60 - y) * 0.55} r="3.5" />
        </g>
      ))}
      <circle className="hub" cx="120" cy="60" r="17" />
    </>
  ),
  optimization: (
    <>
      <path className="soft-line" d="M22 92 L150 22 L62 34 L214 88 L96 96 L206 24 L120 58" />
      <path className="draw hi" pathLength="1" d="M22 92 L96 96 L120 58 L62 34 L150 22 L206 24 L214 88" />
      {([[22, 92], [96, 96], [120, 58], [62, 34], [150, 22], [206, 24], [214, 88]] as const).map(([x, y], i) => (
        <circle key={x} className="pop dot" style={step(i)} cx={x} cy={y} r="4.5" />
      ))}
    </>
  ),
  "generative-ai": (
    <>
      <rect className="mark" x="102" y="10" width="126" height="24" rx="12" />
      <text className="inverse" x="115" y="26">Why did cost rise?</text>
      {[150, 172, 128].map((w, i) => <rect key={w} className="grow soft" style={step(i * 3 + 1)} x="14" y={50 + i * 17} width={w} height="8" rx="4" />)}
      <g className="rise" style={step(11)}>
        <rect className="sheet" x="14" y="100" width="82" height="16" rx="4" />
        <text x="22" y="112">2 sources</text>
      </g>
    </>
  ),
};

export function Demo({ id }: { id: string }) {
  return <svg viewBox="0 0 240 120" aria-hidden="true">{DEMOS[id]}</svg>;
}
