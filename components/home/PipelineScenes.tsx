/* The four stations of "From raw data to a system in daily use". Each stands on a platform 160 units
   square, centred on 0,0, with its top at height 0. The scenes illustrate the step written below them. */
import type { ReactNode } from "react";
import { iso, points } from "@/lib/art/results";
import { Drum, Solid, flat } from "./IsoShapes";

/** A point on a screen standing at depth y: u runs along it, z up it. */
const on = (y: number) => (u: number, z: number) => iso(u, y, z).join(" ");

/* data engineering: loose records fall in, and come to rest as a store and an ordered grid */
function Engineering() {
  const loose: [number, number, number, number][] = [[-70, 6, 96, 13], [-48, -30, 112, 10], [-24, -58, 90, 15], [-80, -42, 74, 9], [-10, -34, 122, 8]];
  return (
    <>
      <path className="pl-guide" d={loose.map(([x, y, z]) => `M${iso(x, y, z).join(" ")}Q${iso(-30, -20, z).join(" ")} ${iso(-30, -22, 62).join(" ")}`).join("")} />
      {[0, 1, 2].map((i) => <Drum key={i} x={-30} y={-22} radius={30} z={i * 20} h={16} tone={i === 2 ? "b" : "a"} />)}
      {[0, 1, 2].flatMap((i) => [0, 1, 2].map((j) => <Solid key={`${i}${j}`} x={26 + i * 19} y={4 + j * 19} w={15} d={15} h={9} tone={(i + j) % 4 === 0 ? "b" : "a"} />))}
      {loose.map(([x, y, z, size], i) => (
        <g key={x} className={`pl-float pl-f${i % 3}`}>
          {i % 2 ? <Drum x={x} y={y} radius={size * 0.55} z={z - 30} h={size * 0.7} tone="a" /> : <Solid x={x} y={y} w={size} d={size} z={z - 30} h={size} tone="b" />}
        </g>
      ))}
    </>
  );
}

/* modelling: three layers of nodes, wired together, with a loop that brings each round back to the start */
function Modelling() {
  const layers: [number, number[]][] = [[-52, [-44, 0, 44]], [0, [-58, -20, 20, 58]], [52, [-24, 24]]];
  const at = (x: number, y: number, tier: number) => iso(x, y, 34 + tier * 22);
  const wires: string[] = [];
  layers.slice(0, -1).forEach(([x, ys], i) => {
    const [nx, nys] = layers[i + 1];
    ys.forEach((a) => nys.forEach((b) => wires.push(`M${at(x, a, i).join(" ")}L${at(nx, b, i + 1).join(" ")}`)));
  });
  return (
    <>
      <path className="pl-loop" d={flat([[-66, 66], [66, 66], [66, -66]])} />
      {layers.map(([x, ys]) => <Solid key={x} x={x} y={(ys[0] + ys[ys.length - 1]) / 2} w={18} d={ys[ys.length - 1] - ys[0] + 26} h={9} tone="a" />)}
      <path className="pl-wires" d={wires.join("")} />
      <path className="pl-signal" pathLength="100" d={`M${at(-52, 44, 0).join(" ")}L${at(0, 20, 1).join(" ")}L${at(52, 24, 2).join(" ")}`} />
      {layers.map(([x, ys], i) => ys.map((y) => {
        const [cx, cy] = at(x, y, i);
        const [fx, fy] = iso(x, y, 9);
        return (
          <g key={`${x}${y}`}>
            <path className="pl-stem" d={`M${fx} ${fy}L${cx} ${cy}`} />
            <circle className={i === 2 ? "pl-node out" : "pl-node"} cx={cx} cy={cy} r={i === 2 ? 12.5 : 10} />
          </g>
        );
      }))}
    </>
  );
}

/* application development: a dashboard stands in front of the person who needs the answer */
function Application() {
  const y = -30, face = on(y + 6);
  const bars = [24, 38, 31, 52, 66];
  const [px, py] = iso(34, 52, 40);
  return (
    <>
      <Solid x={-6} y={y + 4} w={140} d={34} h={7} tone="c" />
      <Solid x={-6} y={y} w={128} d={11} z={7} h={104} tone="c" />
      <polygon className="pl-screen" points={points([iso(-64, y + 6, 103), iso(52, y + 6, 103), iso(52, y + 6, 15), iso(-64, y + 6, 15)])} />
      <path className="pl-title" d={`M${face(-54, 90)}L${face(-18, 90)}`} />
      {bars.map((h, i) => <path key={h} className={`pl-bar pl-b${i}`} pathLength="100" d={`M${face(-50 + i * 20, 24)}L${face(-50 + i * 20, 24 + h * 0.72)}`} />)}
      <path className="pl-trend" pathLength="100" d={`M${[[-52, 52], [-30, 62], [-10, 58], [12, 76], [40, 90]].map(([u, z]) => face(u, z)).join("L")}`} />
      {/* the person */}
      <Drum x={34} y={52} radius={25} h={5} tone="c" />
      <Drum x={34} y={52} radius={11} z={5} h={28} tone="b" />
      <circle className="pl-head" cx={px} cy={py - 5} r="10" />
    </>
  );
}

/* DevOps and MLOps: racks in production, watched, inside a loop that keeps going round */
function Operations() {
  const loop: [number, number][] = Array.from({ length: 41 }, (_, i) => {
    const a = (i / 40) * Math.PI * 2;
    return [Math.cos(a) * 70, Math.sin(a) * 70];
  });
  const face = on(24);
  return (
    <>
      <path className="pl-bed" d={flat(loop)} />
      <path className="pl-run" pathLength="100" d={flat(loop)} />
      {([[-30, -28, 82], [8, -28, 104], [-30, 10, 60]] as const).map(([x, y, h]) => (
        <g key={`${x}${y}`}>
          <Solid x={x} y={y} w={30} d={30} h={h} tone="a" />
          {Array.from({ length: Math.floor((h - 10) / 16) }, (_, i) => (
            <path key={i} className={`pl-led pl-led${(i + h) % 3}`} d={`M${iso(x - 9, y + 15, 10 + i * 16).join(" ")}L${iso(x + 3, y + 15, 10 + i * 16).join(" ")}`} />
          ))}
        </g>
      ))}
      {/* the monitor's reading */}
      <Solid x={28} y={18} w={60} d={7} h={46} tone="c" />
      <path className="pl-pulse" pathLength="100" d={`M${[[2, 22], [14, 22], [21, 36], [29, 9], [37, 27], [44, 22], [54, 22]].map(([u, z]) => face(u, z)).join("L")}`} />
    </>
  );
}

export const STATIONS: readonly (() => ReactNode)[] = [Engineering, Modelling, Application, Operations];
