/* The home hero's depth: line drawings on layers behind and in front of the particle field, which the
   pointer moves by different amounts (components/home/HeroParallax.tsx). `data-depth` is how far a layer
   travels in pixels; negative layers are farther away than the words and move with the pointer.
   The motifs are the brand's sky (a sphere, orbits with a traveller, constellations) and loose units of
   data. They are decoration: no words, no figures, and every point sits on its computed curve. */

const rad = (degrees: number) => (degrees * Math.PI) / 180;
const n = (v: number) => Number(v.toFixed(2));
/* a point on an ellipse centred on the origin */
const on = (rx: number, ry: number, degrees: number): [number, number] => [n(rx * Math.cos(rad(degrees))), n(ry * Math.sin(rad(degrees)))];
const arc = (rx: number, ry: number, from: number, to: number) => {
  const [ax, ay] = on(rx, ry, from), [bx, by] = on(rx, ry, to);
  return `M${ax} ${ay}A${rx} ${ry} 0 ${to - from > 180 ? 1 : 0} 1 ${bx} ${by}`;
};

/* ---- the sphere: a globe seen from 20 degrees above, so each circle of latitude is a true ellipse ---- */
const R = 128, VIEW = 20;
const PARALLELS = [-60, -30, 0, 30, 60].map((lat) => {
  const rx = n(R * Math.cos(rad(lat)));
  return { cy: n(-R * Math.sin(rad(lat)) * Math.cos(rad(VIEW))), rx, ry: n(rx * Math.sin(rad(VIEW))) };
});
const MERIDIANS = [22.5, 45, 67.5].map((lon) => n(R * Math.cos(rad(lon))));
/* the dial round it: 72 ticks, every sixth one longer */
const TICKS = Array.from({ length: 72 }, (_, i) => {
  const [ax, ay] = on(144, 144, i * 5), [bx, by] = on(i % 6 ? 149 : 156, i % 6 ? 149 : 156, i * 5);
  return `M${ax} ${ay}L${bx} ${by}`;
}).join("");

function Sphere() {
  const [tx, ty] = on(164, 52, 148);
  return (
    <svg className="hd hd-sphere" data-depth="16" viewBox="-170 -170 340 340" aria-hidden="true">
      <defs>
        <radialGradient id="hd-ball" cx=".38" cy=".34" r=".72">
          <stop offset="0" stopColor="#35D0EA" stopOpacity=".17" />
          <stop offset=".7" stopColor="#12809E" stopOpacity=".06" />
          <stop offset="1" stopColor="#12809E" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d={TICKS} className="hd-faint" />
      <circle r={R} fill="url(#hd-ball)" className="hd-line" />
      <g transform="rotate(-18)">
        {PARALLELS.map((p) => <ellipse key={p.cy} cy={p.cy} rx={p.rx} ry={p.ry} className="hd-faint" />)}
        {MERIDIANS.map((rx) => <ellipse key={rx} rx={rx} ry={R} className="hd-faint" />)}
        <line y1={-R} y2={R} className="hd-faint" />
      </g>
      {/* an orbit: a solid trail behind the traveller, a dotted forecast ahead */}
      <g transform="rotate(-24)">
        <path d={arc(164, 52, -20, 148)} className="hd-trail" />
        <path d={arc(164, 52, 148, 300)} className="hd-ahead" />
        <circle cx={tx} cy={ty} r="11" className="hd-halo" />
        <circle cx={tx} cy={ty} r="4.5" className="hd-dot" />
      </g>
    </svg>
  );
}

/* ---- a constellation, traced between its stars ---- */
const STARS: [number, number][] = [[18, 150], [58, 108], [104, 126], [132, 72], [186, 88], [206, 30], [96, 34]];
const LINKS: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [3, 6]];
const spark = (x: number, y: number, r: number) =>
  `M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`;

function Constellation() {
  return (
    <svg className="hd hd-stars" data-depth="11" viewBox="0 0 224 176" aria-hidden="true">
      <path d={LINKS.map(([a, b]) => `M${STARS[a].join(" ")}L${STARS[b].join(" ")}`).join("")} className="hd-line" />
      {STARS.map(([x, y], i) => (i % 3 === 0
        ? <path key={i} d={spark(x, y, 10)} className="hd-dot" />
        : <circle key={i} cx={x} cy={y} r="3.2" className="hd-ring" />))}
    </svg>
  );
}

/* ---- long orbits across the band the particles flow through ---- */
const ORBITS = [
  { cx: 520, cy: 520, rx: 760, ry: 360, tilt: -7, nodes: [248, 292] },
  { cx: 1180, cy: -120, rx: 700, ry: 420, tilt: -9, nodes: [72, 118] },
  { cx: 900, cy: 360, rx: 640, ry: 210, tilt: -14, nodes: [236, 318] },
];

export function HeroOrbits() {
  return (
    <svg className="hd hd-orbits" data-depth="-6" viewBox="0 0 1600 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {ORBITS.map((o, i) => (
        <g key={i} transform={`translate(${o.cx} ${o.cy}) rotate(${o.tilt})`}>
          <ellipse rx={o.rx} ry={o.ry} className={i === 2 ? "hd-ahead" : "hd-faint"} />
          {o.nodes.map((a) => {
            const [x, y] = on(o.rx, o.ry, a);
            return <g key={a}><circle cx={x} cy={y} r="9" className="hd-halo" /><circle cx={x} cy={y} r="3" className="hd-dot" /></g>;
          })}
        </g>
      ))}
    </svg>
  );
}

/* ---- loose units of data in the foreground: isometric cubes, 30 degree edges, lit from above ---- */
const H = .866;
function Cube({ className, depth }: { className: string; depth: number }) {
  return (
    <svg className={`hd hd-cube ${className}`} data-depth={depth} viewBox="-24 -24 48 62" aria-hidden="true">
      <ellipse cy="33" rx="15" ry="3.4" className="hd-shadow" />
      <polygon className="hd-top" points={`0,-20 ${20 * H},-10 0,0 ${-20 * H},-10`} />
      <polygon className="hd-left" points={`${-20 * H},-10 0,0 0,20 ${-20 * H},10`} />
      <polygon className="hd-right" points={`${20 * H},-10 0,0 0,20 ${20 * H},10`} />
    </svg>
  );
}

/* a reticle: the point that is being picked out */
function Reticle({ className, depth }: { className: string; depth: number }) {
  return (
    <svg className={`hd ${className}`} data-depth={depth} viewBox="-30 -30 60 60" aria-hidden="true">
      <circle r="19" className="hd-line" />
      <circle r="10" className="hd-ahead" />
      <path d="M0-28v13M0 15v13M-28 0h13M15 0h13" className="hd-line" />
      <circle r="3.4" className="hd-dot" />
    </svg>
  );
}

/** The layers behind the words. */
export function HeroSky() {
  return (
    <>
      <Sphere />
      <Constellation />
    </>
  );
}

/** The layers in front of the particles. They stay inside the band, clear of every word and button. */
export function HeroUnits() {
  return (
    <>
      <Cube className="hd-c1" depth={24} />
      <Cube className="hd-c2" depth={15} />
      <Cube className="hd-c3" depth={28} />
      <Reticle className="hd-r1" depth={20} />
    </>
  );
}
