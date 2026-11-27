/* The drawing for AuGENT: your private cloud as a closed volume, with one module for each of the five
   features. Data moves from module to module and never crosses the boundary. It is an illustration of the
   idea, not a screen from the product. */
import type { ReactNode } from "react";
import { iso, points } from "@/lib/art/results";
import { Drum, Solid, flat } from "./IsoShapes";

const FLOOR = 186, WALL = 118;

/* where each module stands, in the order of the five features */
const SPOTS: [number, number][] = [[112, 112], [4, 4], [-122, -122], [112, -112], [-112, 112]];
/* data's path: sources, retrieval, models, then the workflow and the code it runs */
const LINKS: { from: number; to: number; path: [number, number][] }[] = [
  { from: 4, to: 2, path: [[-112, 112], [-122, 112], [-122, -122]] },
  { from: 2, to: 1, path: [[-122, -122], [4, -122], [4, 4]] },
  { from: 1, to: 0, path: [[4, 4], [112, 4], [112, 112]] },
  { from: 1, to: 3, path: [[4, 4], [4, -62], [112, -62], [112, -112]] },
];

/* 1. the no-code builder: blocks wired together on a board */
function Workflow() {
  const [x, y] = SPOTS[0];
  const nodes: [number, number][] = [[-34, -4], [-2, -34], [4, 26], [36, -4]];
  const wires: [number, number][][] = [[[-34, -4], [-2, -4], [-2, -34]], [[-34, -4], [-2, -4], [4, 26]], [[-2, -34], [36, -34], [36, -4]], [[4, 26], [36, 26], [36, -4]]];
  return (
    <>
      <Solid x={x} y={y} w={112} d={112} h={9} tone="c" />
      {wires.map((w) => <path key={w.join()} className="ag-wire" pathLength="100" d={flat(w.map(([a, b]) => [x + a, y + b]), 9)} />)}
      {nodes.map(([a, b], i) => <Solid key={i} x={x + a} y={y + b} w={23} d={23} z={9} h={13} tone={i === 3 ? "b" : "a"} />)}
    </>
  );
}

/* 2. orchestration: one router, three different models above it */
function Models() {
  const [cx, cy] = SPOTS[1];
  const [rx, ry] = iso(cx, cy, 18);
  /* where each model floats on screen */
  const over: [number, number][] = [[-70, -36], [2, -56], [74, -36]];
  /* the ground point under a place on screen, for a solid whose middle floats at height z */
  const under = ([x, y]: [number, number], z: number) => ({ x: (x / 0.866 + 2 * (y + z)) / 2, y: (2 * (y + z) - x / 0.866) / 2 });
  return (
    <>
      <Drum x={cx} y={cy} radius={54} h={9} tone="c" />
      <Drum x={cx} y={cy} radius={28} z={9} h={9} tone="a" />
      {over.map(([x, y]) => <path key={x} className="ag-wire" pathLength="100" d={`M${rx} ${ry}L${x} ${y}`} />)}
      <g className="ag-hover ag-h1"><Solid {...under(over[0], 52)} w={30} d={30} z={37} h={30} tone="b" /></g>
      <g className="ag-hover ag-h2">
        <polygon className="ag-solid-face t" points={points([[over[1][0], over[1][1] - 24], [over[1][0] + 22, over[1][1]], [over[1][0], over[1][1] + 6]])} />
        <polygon className="ag-solid-face l" points={points([[over[1][0], over[1][1] - 24], [over[1][0] - 22, over[1][1]], [over[1][0], over[1][1] + 6]])} />
        <polygon className="ag-solid-face r" points={points([[over[1][0] - 22, over[1][1]], [over[1][0], over[1][1] + 26], [over[1][0], over[1][1] + 6]])} />
        <polygon className="ag-solid-face d" points={points([[over[1][0] + 22, over[1][1]], [over[1][0], over[1][1] + 26], [over[1][0], over[1][1] + 6]])} />
      </g>
      <g className="ag-hover ag-h3"><Drum {...under(over[2], 52)} radius={16} z={37} h={30} tone="b" /></g>
      <circle className="ag-spark" cx={rx} cy={ry} r="4.5" />
    </>
  );
}

/* 3. retrieval: versions stacked as sheets, scored by bars, each traced to its source by a thread */
function Retrieval() {
  const [x, y] = SPOTS[2];
  return (
    <>
      {[0, 1, 2, 3].map((i) => (
        <g key={i} className={`ag-sheet ag-s${i}`}>
          <Solid x={x - 20 + i * 3} y={y + 8 - i * 3} w={62} d={78} z={i * 17} h={5} tone={i === 3 ? "b" : "a"} />
          {i === 3 && [-22, -6, 10, 26].map((at, n) => <path key={at} className="ag-ink" d={flat([[x - 28, y - 2 + at], [x + (n % 2 ? 0 : 12), y - 2 + at]], i * 17 + 5)} />)}
        </g>
      ))}
      {[58, 40, 24].map((h, i) => <Solid key={h} x={x + 38} y={y - 30 + i * 25} w={15} d={15} h={h} tone={i ? "a" : "b"} />)}
    </>
  );
}

/* 4. live code: a screen standing up, its lines typing, with a run button on the floor */
function Code() {
  const [x, y] = SPOTS[3];
  const front = y + 7;
  /* a point on the screen's face: u across, v down from its top */
  const on = (u: number, v: number) => iso(x - 52 + u, front, 102 - v).join(" ");
  const lines: [number, number, number][] = [[10, 16, 34], [20, 29, 58], [20, 42, 40], [30, 55, 52], [20, 68, 28], [10, 81, 46]];
  const [px, py] = iso(x + 4, y + 52, 6);
  return (
    <>
      <Solid x={x} y={y + 6} w={118} d={34} h={8} tone="c" />
      <Solid x={x} y={y} w={104} d={13} z={8} h={94} tone="c" />
      <polygon className="ag-screen" points={points([[...iso(x - 46, front, 96)] as [number, number], [...iso(x + 46, front, 96)] as [number, number], [...iso(x + 46, front, 16)] as [number, number], [...iso(x - 46, front, 16)] as [number, number]])} />
      {lines.map(([from, v, length], i) => <path key={v} className={`ag-code ag-c${i}`} pathLength="100" d={`M${on(from, v)}L${on(from + length, v)}`} />)}
      <Drum x={x + 4} y={y + 52} radius={17} h={6} tone="b" />
      <path className="ag-play" d={`M${px - 6} ${py - 8}L${px + 10} ${py}L${px - 6} ${py + 8}Z`} />
    </>
  );
}

/* 5. structured and unstructured data: loose pages and shapes beside an ordered grid, feeding one store */
function Sources() {
  const [x, y] = SPOTS[4];
  return (
    <>
      {[0, 1, 2].map((i) => <Drum key={i} x={x - 14} y={y - 14} radius={31} z={i * 21} h={17} tone={i === 2 ? "b" : "a"} />)}
      {[0, 1, 2].flatMap((i) => [0, 1, 2].map((j) => <Solid key={`${i}${j}`} x={x + 24 + i * 17} y={y - 22 + j * 17} w={13} d={13} h={6} tone="a" />))}
      <g className="ag-hover ag-h2"><Solid x={x - 34} y={y + 48} w={30} d={38} z={34} h={4} tone="b" /></g>
      <g className="ag-hover ag-h3"><Solid x={x + 16} y={y + 56} w={18} d={18} z={20} h={18} tone="a" /></g>
      <g className="ag-hover ag-h1"><Drum x={x + 48} y={y + 40} radius={9} z={42} h={7} tone="b" /></g>
    </>
  );
}

const MODULES: (() => ReactNode)[] = [Workflow, Models, Retrieval, Code, Sources];
/* back to front */
const DEPTH = [2, 4, 1, 3, 0];

export function AugentCloud({ active }: { active: number }) {
  const edge = (a: [number, number, number], b: [number, number, number]) => `M${iso(...a).join(" ")}L${iso(...b).join(" ")}`;
  const F = FLOOR, T = WALL;
  const [lockX, lockY] = iso(-F, -F, T);
  return (
    <svg className="ag-cloud" viewBox="-340 -338 680 540" aria-hidden="true">
      <defs>
        <radialGradient id="ag-pool">
          <stop offset="0" stopColor="#35D0EA" stopOpacity=".3" />
          <stop offset="1" stopColor="#35D0EA" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ag-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8BE3F2" stopOpacity="0" />
          <stop offset="1" stopColor="#8BE3F2" stopOpacity=".13" />
        </linearGradient>
      </defs>

      {/* the floor of your cloud */}
      <Solid x={0} y={0} w={F * 2} d={F * 2} z={-15} h={15} tone="c" />
      <ellipse rx="300" ry="160" fill="url(#ag-pool)" />
      {[-124, -62, 0, 62, 124].map((at) => <path key={at} className="ag-grid" d={`${flat([[at, -F], [at, F]])}${flat([[-F, at], [F, at]])}`} />)}

      {/* the two far walls of the boundary */}
      <polygon points={points([iso(-F, -F, T), iso(F, -F, T), iso(F, -F), iso(-F, -F)])} fill="url(#ag-glass)" />
      <polygon points={points([iso(-F, -F, T), iso(-F, F, T), iso(-F, F), iso(-F, -F)])} fill="url(#ag-glass)" />
      <path className="ag-edge" d={[edge([-F, -F, 0], [-F, -F, T]), edge([-F, -F, T], [F, -F, T]), edge([-F, -F, T], [-F, F, T]), edge([F, -F, 0], [F, -F, T]), edge([-F, F, 0], [-F, F, T])].join("")} />

      {/* the paths data takes */}
      {LINKS.map((l) => {
        const lit = l.from === active || l.to === active;
        return (
          <g key={`${l.from}-${l.to}`} className={lit ? "ag-link on" : "ag-link"}>
            <path className="bed" d={flat(l.path)} />
            <path className="run" pathLength="100" d={flat(l.path)} />
          </g>
        );
      })}

      {DEPTH.map((i) => {
        const Module = MODULES[i];
        const [x, y] = iso(...SPOTS[i]);
        return (
          <g key={i} className={i === active ? "ag-mod on" : "ag-mod"}>
            <ellipse className="ag-halo" cx={x} cy={y} rx="104" ry="60" fill="url(#ag-pool)" />
            <ellipse className="ag-ring" cx={x} cy={y} rx="88" ry="51" />
            <g className="ag-body"><Module /></g>
          </g>
        );
      })}

      {/* the near edges of the boundary pass in front of everything */}
      <path className="ag-edge front" d={[edge([F, F, 0], [F, F, T]), edge([F, -F, T], [F, F, T]), edge([-F, F, T], [F, F, T])].join("")} />
      {([[F, F], [F, -F], [-F, F], [-F, -F]] as const).map(([x, y]) => <circle key={`${x},${y}`} className="ag-post" cx={iso(x, y, T)[0]} cy={iso(x, y, T)[1]} r="3.5" />)}

      {/* locked at the top */}
      <g transform={`translate(${lockX} ${lockY})`}>
        <circle className="ag-lock-wave" r="19" />
        <circle r="19" fill="#082337" stroke="#8BE3F2" strokeWidth="1.4" />
        <path d="M-7 -1h14v11H-7zM-4.500 -1v-4a4.500 4.500 0 0 1 9 0v4" fill="none" stroke="#E4FBFF" strokeWidth="2" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
