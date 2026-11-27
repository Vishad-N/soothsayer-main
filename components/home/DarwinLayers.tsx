/* What each DARWIN layer shows on its surface. A surface is 240 units square, centred on 0,0, with its
   top at height 0. Each scene is an illustration of the principle beside it. */
import type { ReactNode } from "react";
import { iso } from "@/lib/art/results";
import { Drum, Solid, flat } from "./IsoShapes";

/** A person: a drum for the body and a round head. */
function Person({ x, y, tone = "b" }: { x: number; y: number; tone?: "a" | "b" }) {
  const [cx, cy] = iso(x, y, 34);
  return (
    <g>
      <Drum x={x} y={y} radius={9} h={23} tone={tone} />
      <circle className={`dw-head dw-head-${tone}`} cx={cx} cy={cy - 2} r="8.5" />
    </g>
  );
}

/* Data: where it comes from (one source), the path it took, and which stores have passed their checks */
function Data() {
  const stores: [number, number, boolean][] = [[-18, -58, true], [52, -58, false], [-18, 8, true], [52, 8, true], [-18, 74, false], [52, 74, true]];
  const source: [number, number] = [-84, -6];
  return (
    <>
      {stores.map(([x, y]) => <path key={`${x}${y}`} className="dw-wire" pathLength="100" d={flat([source, [-52, source[1]], [-52, y], [x, y]])} />)}
      <Solid x={source[0]} y={source[1]} w={34} d={34} h={16} tone="c" />
      <Solid x={source[0]} y={source[1]} w={18} d={18} z={16} h={12} tone="b" />
      {stores.map(([x, y, checked]) => {
        const [cx, cy] = iso(x, y, 36);
        return (
          <g key={`${x},${y}`}>
            <Drum x={x} y={y} radius={17} h={11} tone="a" />
            <Drum x={x} y={y} radius={17} z={14} h={11} tone={checked ? "b" : "a"} />
            {checked && <g className="dw-float" transform={`translate(${cx} ${cy - 9})`}><circle className="dw-pin" r="9" /><path className="dw-tick" d="M-4 0l3 3 5-6" /></g>}
          </g>
        );
      })}
    </>
  );
}

/* Architecture: modules that can be watched and swapped, inside a guarded line */
function Architecture() {
  return (
    <>
      <path className="dw-guard" d={flat([[-96, -96], [96, -96], [96, 96], [-96, 96], [-96, -96]])} />
      <path className="dw-wire" pathLength="100" d={flat([[-46, -46], [46, -46], [46, 46], [-46, 46], [-46, -46]])} />
      <Solid x={-46} y={-46} w={46} d={46} h={24} tone="a" />
      <Solid x={46} y={-46} w={46} d={46} h={38} tone="a" />
      <Solid x={-46} y={46} w={46} d={46} h={30} tone="a" />
      {/* one module lifted out of its socket, ready to be replaced */}
      <path className="dw-socket" d={flat([[23, 23], [69, 23], [69, 69], [23, 69], [23, 23]])} />
      <path className="dw-guide" d={`${[[23, 69], [69, 69], [69, 23]].map(([x, y]) => `M${iso(x, y, 0).join(" ")}V${iso(x, y, 44)[1]}`).join("")}`} />
      <g className="dw-float"><Solid x={46} y={46} w={46} d={46} z={44} h={22} tone="b" /></g>
    </>
  );
}

/* Responsibility: every model's decision has a named person at the other end of its thread */
function Responsibility() {
  const pairs: [number, number][] = [[-62, 0], [4, 1], [70, 2]];
  return (
    <>
      {pairs.map(([y, i]) => (
        <g key={y}>
          <path className="dw-wire" pathLength="100" d={flat([[-52, y], [54, y]])} />
          <Solid x={-60} y={y} w={38} d={38} h={26} tone="a" />
          <Solid x={-60} y={y} w={16} d={16} z={26} h={9} tone={i === 1 ? "b" : "c"} />
          <Drum x={62} y={y} radius={21} h={4} tone="c" />
          <Person x={62} y={y} tone={i === 1 ? "b" : "a"} />
        </g>
      ))}
    </>
  );
}

/* Workflow: work runs round a track, and at the point that needs judgement a person is in the loop */
function Workflow() {
  const track: [number, number][] = [[-70, -60], [70, -60], [70, 60], [-70, 60], [-70, -60]];
  return (
    <>
      <path className="dw-bed" d={flat(track)} />
      <path className="dw-run" pathLength="100" d={flat(track)} />
      <Solid x={-70} y={-60} w={36} d={36} h={18} tone="a" />
      <Solid x={70} y={-60} w={36} d={36} h={18} tone="a" />
      <Solid x={-70} y={60} w={36} d={36} h={18} tone="a" />
      {/* the gate */}
      <Solid x={70} y={20} w={10} d={10} h={52} tone="c" />
      <Solid x={70} y={84} w={10} d={10} h={52} tone="c" />
      <Solid x={70} y={52} w={10} d={74} z={52} h={8} tone="b" />
      <Person x={34} y={62} tone="b" />
    </>
  );
}

/* Integration: AI plugs into the tools and controls that are already there */
function Integration() {
  const tools: [number, number][] = [[-70, -70], [70, -70], [-70, 70]];
  return (
    <>
      {tools.map(([x, y]) => (
        <g key={`${x}${y}`}>
          <path className="dw-wire" pathLength="100" d={flat([[16, 16], [x === 70 ? 70 : 16, x === 70 ? 16 : y], [x, y]])} />
          <Solid x={x} y={y} w={56} d={56} h={10} tone="c" />
          <Solid x={x - 9} y={y - 9} w={22} d={22} z={10} h={14} tone="a" />
          <Solid x={x + 13} y={y + 11} w={16} d={16} z={10} h={8} tone="a" />
        </g>
      ))}
      <Solid x={16} y={16} w={62} d={62} h={9} tone="c" />
      <g className="dw-float"><Solid x={16} y={16} w={44} d={44} z={24} h={30} tone="b" /></g>
      <path className="dw-guide" d={`M${iso(16, 16, 9).join(" ")}V${iso(16, 16, 24)[1]}`} />
    </>
  );
}

/* Nexus: the five others joined at one centre, so governance covers the whole */
function Nexus() {
  const around: [number, number][] = [0, 1, 2, 3, 4].map((i) => {
    const a = (i / 5) * Math.PI * 2 - Math.PI * 0.75;
    return [Math.round(Math.cos(a) * 82), Math.round(Math.sin(a) * 82)];
  });
  return (
    <>
      <path className="dw-guard" d={flat([...around, around[0]])} />
      {around.map(([x, y]) => <path key={`${x}${y}`} className="dw-wire" pathLength="100" d={flat([[0, 0], [x, y]])} />)}
      {[...around].sort((a, b) => a[0] + a[1] - b[0] - b[1]).map(([x, y]) => (
        <g key={`${x},${y}`}>
          <Drum x={x} y={y} radius={16} h={13} tone="a" />
          <Drum x={x} y={y} radius={7} z={13} h={8} tone="b" />
        </g>
      ))}
      <Drum x={0} y={0} radius={31} h={14} tone="c" />
      <g className="dw-float"><Solid x={0} y={0} w={30} d={30} z={30} h={30} tone="b" /></g>
    </>
  );
}

export const SURFACES: readonly (() => ReactNode)[] = [Data, Architecture, Responsibility, Workflow, Integration, Nexus];

/* one line symbol for each letter, drawn in a 24 x 24 box */
export const DARWIN_ICONS: readonly string[] = [
  "M4 6c0-1.700 3.600-3 8-3s8 1.300 8 3-3.600 3-8 3-8-1.300-8-3zM4 6v12c0 1.700 3.600 3 8 3s8-1.300 8-3V6M4 12c0 1.700 3.600 3 8 3s8-1.300 8-3",
  "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 17.500h7M17.500 14v7M10 6.500h4M6.500 10v4",
  "M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21v-1.500c0-3.300 3.600-5.500 8-5.500 1.300 0 2.500.2 3.600.5M15 19l2.200 2.200L22 16.500",
  "M5 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8 5h8a3 3 0 0 1 3 3v8M16 19H8a3 3 0 0 1-3-3V8M16.500 13.500 19 16l2.500-2.500M2.500 10.500 5 8l2.500 2.500",
  "M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4",
  "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 9V3M14.600 13.500l5.200 3M9.400 13.500l-5.200 3M12 3a1 1 0 1 0 .1 0M19.800 16.500a1 1 0 1 0 .1 0M4.200 16.500a1 1 0 1 0 .1 0",
];
