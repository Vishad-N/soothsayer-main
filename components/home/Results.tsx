import Image, { type StaticImageData } from "next/image";
import type { CSSProperties, ReactNode } from "react";
import moneyBag from "@/app/assets/3d/money-bag.webp";
import notebook from "@/app/assets/3d/notebook.webp";
import setting from "@/app/assets/3d/setting.webp";
import target from "@/app/assets/3d/target.webp";
import { COIN, COIN_STEP, SEAT_ROWS, STACKS, TILE, TILES, coinSide, iso, points, prism } from "@/lib/art/results";
import { Seen } from "../Seen";

/* The 3D icons are the "clay" renders from 3dicons.co (CC0), cut out and recoloured in the site's teal. */

const order = (n: number) => ({ "--n": n }) as CSSProperties;

/** A top-to-bottom gradient for the faces of the drawings. */
const Shade = ({ id, from, to, across = false }: { id: string; from: string; to: string; across?: boolean }) => (
  <linearGradient id={id} x1="0" y1="0" x2={across ? "1" : "0"} y2={across ? "0" : "1"}>
    <stop offset="0" stopColor={from} />
    <stop offset="1" stopColor={to} />
  </linearGradient>
);

function Block({ faces, className }: { faces: ReturnType<typeof prism>; className?: string }) {
  return (
    <g className={className}>
      <polygon className="f-left" points={faces.left} />
      <polygon className="f-right" points={faces.right} />
      <polygon className="f-top" points={faces.top} />
    </g>
  );
}

function Coins() {
  const [px, py] = iso(4 * COIN_STEP, 0); /* above the stack at the right-hand corner, clear of the rest */
  const plus = py - 114;
  return (
    <svg viewBox="-122 -90 332 276" aria-hidden="true">
      <defs>
        <Shade id="coin-top" from="#DDF8FD" to="#6FD3E8" />
        <linearGradient id="coin-side" gradientUnits="objectBoundingBox" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1B86A4" />
          <stop offset=".34" stopColor="#37B4D0" />
          <stop offset="1" stopColor="#0E4A66" />
        </linearGradient>
        <radialGradient id="coin-floor">
          <stop offset="0" stopColor="#0F3147" stopOpacity=".2" />
          <stop offset="1" stopColor="#0F3147" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="42" cy="82" rx="172" ry="86" fill="url(#coin-floor)" />
      {STACKS.map((s, i) => (
        <g key={`${s.x}-${s.y}`} className="u u-stack" style={order(i)}>
          {s.coins.map((y) => (
            <g key={y}>
              <path d={coinSide(s.x, y)} fill="url(#coin-side)" />
              <ellipse cx={s.x} cy={y} rx={COIN.rx} ry={COIN.ry} fill="url(#coin-top)" stroke="#0F5E7C" strokeOpacity=".4" strokeWidth=".7" />
            </g>
          ))}
          <ellipse cx={s.x} cy={s.coins[9]} rx={COIN.rx * 0.62} ry={COIN.ry * 0.62} fill="none" stroke="#1B86A4" strokeOpacity=".55" strokeWidth="1.1" />
        </g>
      ))}
      {/* the "+": one more coin, still arriving */}
      <g className="u u-plus">
        <path d={`M${px} ${py - 74}V${plus + 22}`} stroke="#1B86A4" strokeWidth="1.2" strokeDasharray="2 4" />
        <ellipse cx={px} cy={plus} rx={COIN.rx} ry={COIN.ry} fill="#E3F8FC" stroke="#12809E" strokeWidth="1.4" strokeDasharray="4 3" />
        <path d={`M${px - 8} ${plus}h16M${px} ${plus - 6}v12`} stroke="#0F3147" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function Tiles() {
  return (
    <svg viewBox="-222 -52 444 312" aria-hidden="true">
      <defs>
        <Shade id="tile-top" from="#C9F6FD" to="#4FCBE2" />
        <Shade id="tile-right" from="#1F93B0" to="#0D5470" />
        <Shade id="tile-left" from="#2FB0CC" to="#147592" />
      </defs>
      {TILES.map((t) => {
        const flat = prism(t.x, t.y, TILE.size, TILE.size, 0, 0).top;
        return t.stays ? (
          <Block key={t.key} className="b-teal" faces={prism(t.x, t.y, TILE.size, TILE.size, 0, TILE.height)} />
        ) : (
          <g key={t.key}>
            <polygon points={flat} fill="rgba(170,222,239,.09)" stroke="rgba(170,222,239,.58)" strokeWidth="1" strokeDasharray="2.5 2.5" />
            <g className="u u-gone" style={order(t.order)}>
              <Block className="b-teal" faces={prism(t.x, t.y, TILE.size, TILE.size, 0, TILE.height)} />
            </g>
          </g>
        );
      })}
    </svg>
  );
}

const SLAB = { size: 54, height: 14.5, gap: 3.4 };

function Tower() {
  const one = { x: -4, y: 106 }, ten = { x: 106, y: -4 };
  const plate = (at: { x: number; y: number }) => prism(at.x - 13, at.y - 13, SLAB.size + 26, SLAB.size + 26, -7, 7);
  const roof = iso(ten.x + SLAB.size / 2, ten.y + SLAB.size / 2, 10 * (SLAB.height + SLAB.gap));
  const cap = iso(one.x + SLAB.size / 2, one.y + SLAB.size / 2, SLAB.height);
  return (
    <svg viewBox="-168 -140 336 280" aria-hidden="true">
      <defs>
        <Shade id="ink-top" from="#2A5B7A" to="#163F5B" />
        <Shade id="ink-right" from="#0F3147" to="#061C2C" />
        <Shade id="ink-left" from="#1A4560" to="#0C2C42" />
      </defs>
      <Block className="b-plate" faces={plate(one)} />
      <Block className="b-plate" faces={plate(ten)} />
      <Block className="b-ink" faces={prism(one.x, one.y, SLAB.size, SLAB.size, 0, SLAB.height)} />
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i} className="u u-slab" style={order(i)}>
          <Block className="b-teal-light" faces={prism(ten.x, ten.y, SLAB.size, SLAB.size, i * (SLAB.height + SLAB.gap), SLAB.height)} />
        </g>
      ))}
      {/* from the height of one to the height of ten */}
      <g className="u u-link">
        <path d={`M${cap[0]} ${cap[1] - 6} C ${cap[0]} ${roof[1] + 10}, ${cap[0] + 34} ${roof[1] + 2}, ${roof[0] - 54} ${roof[1] + 1}`} fill="none" stroke="#12809E" strokeWidth="1.6" strokeDasharray="3 5" />
        <polygon points={points([[roof[0] - 56, roof[1] - 5], [roof[0] - 44, roof[1] + 1], [roof[0] - 56, roof[1] + 7]])} fill="#12809E" />
      </g>
    </svg>
  );
}

function Hall() {
  return (
    <svg viewBox="-266 -218 532 252" aria-hidden="true">
      <defs>
        <radialGradient id="hall-light">
          <stop offset="0" stopColor="#7DEBFF" stopOpacity=".5" />
          <stop offset="1" stopColor="#7DEBFF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="0" cy="-4" rx="150" ry="104" fill="url(#hall-light)" />
      {SEAT_ROWS.map((row, i) => (
        <g key={row.radius} className="u u-row" style={order(i)}>
          {row.seats.map(([x, y]) => (
            /* a person: shoulders and a head, a little larger towards the back */
            <path key={`${x},${y}`} transform={`translate(${x} ${y}) scale(${(0.9 + i * 0.045).toFixed(2)})`}
              d="M-4.6 5.4a4.6 4.4 0 0 1 9.2 0zM0 -5.4a2.9 2.9 0 1 1 0 5.8a2.9 2.9 0 1 1 0-5.8z" />
          ))}
        </g>
      ))}
      {/* the front of the room */}
      <path d="M-62 14C-34 -2 34 -2 62 14" fill="none" stroke="#AFF1FD" strokeOpacity=".55" strokeWidth="1.4" />
      <polygon points="-40,12 40,12 52,24 -52,24" fill="#BDF3FD" opacity=".92" />
      <polygon points="-52,24 52,24 52,30 -52,30" fill="#2C8FA8" />
    </svg>
  );
}

/** One measure: the figure and its words, the units that count it out, a key to the unit, and its object. */
function Measure({ className, figure, text, unit, icon, children }: {
  className: string; figure: string; text: string; unit: string; icon: StaticImageData; children: ReactNode;
}) {
  return (
    <article className={`r ${className}`}>
      <div className="r-text">
        <strong>{figure}</strong>
        <p>{text}</p>
      </div>
      <Image className="r-icon" src={icon} alt="" sizes="(max-width: 900px) 92px, 132px" />
      <div className="r-scene">{children}</div>
      <span className="r-key">{unit}</span>
    </article>
  );
}

export function Results() {
  return (
    <Seen className="results">
      <Measure className="r-money" figure="$150M+" text="in procurement impact" unit="1 coin = $1M" icon={moneyBag}><Coins /></Measure>
      <Measure className="r-waffle" figure="70%" text="reduction in manual processes" unit="1 tile = 1%" icon={setting}><Tiles /></Measure>
      <Measure className="r-ten" figure="10x" text="return on investment, forecasting to fulfilment" unit="1 block = 1x" icon={target}><Tower /></Measure>
      <Measure className="r-people" figure="25,000+" text="leaders and professionals trained" unit="1 seat = 100 people" icon={notebook}><Hall /></Measure>
    </Seen>
  );
}

/* a loose block floating in the margin: [left %, top %, size, seconds] */
const FLOATERS: [number, number, number, number][] = [[4, 17, 34, 11], [91, 9, 22, 9], [95, 52, 42, 13], [2.5, 71, 20, 10], [88, 90, 28, 12], [47, 5, 14, 8]];

/** The background: the floor grid the drawings stand on, a measuring dial and a few loose units. */
export function ResultsBackground() {
  return (
    <div className="r-bg" aria-hidden="true">
      <svg className="r-grid">
        <defs>
          <pattern id="iso-grid" width="55.43" height="32" patternUnits="userSpaceOnUse">
            <path d="M0 0L55.43 32M0 32L55.43 0" fill="none" stroke="#38627E" strokeOpacity=".2" strokeWidth=".8" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#iso-grid)" />
      </svg>
      <svg className="r-dial" viewBox="-300 -300 600 600">
        {[120, 182, 244].map((radius) => <circle key={radius} r={radius} fill="none" stroke="#12809E" strokeOpacity=".16" />)}
        <g className="r-dial-turn">
          {Array.from({ length: 120 }, (_, i) => (
            <path key={i} d={`M0 -${268}v${i % 10 ? 8 : 18}`} transform={`rotate(${i * 3})`} stroke="#12809E" strokeOpacity={i % 10 ? 0.22 : 0.5} />
          ))}
          <path d="M0 -244A244 244 0 0 1 211 -122" fill="none" stroke="#35D0EA" strokeWidth="3" strokeLinecap="round" />
        </g>
      </svg>
      {FLOATERS.map(([left, top, size, seconds], i) => {
        const faces = prism(0, 0, 20, 20, 0, 20);
        return (
          <svg key={`${left}-${top}`} className="r-float" viewBox="-19 -21 38 42"
            style={{ left: `${left}%`, top: `${top}%`, width: size, animationDuration: `${seconds}s`, animationDelay: `${-i * 1.7}s` }}>
            <polygon points={faces.left} fill={i % 2 ? "#5FCDE2" : "none"} stroke="#12809E" strokeOpacity=".5" strokeWidth=".8" />
            <polygon points={faces.right} fill={i % 2 ? "#1B86A4" : "none"} stroke="#12809E" strokeOpacity=".5" strokeWidth=".8" />
            <polygon points={faces.top} fill={i % 2 ? "#C4F2FB" : "#fff"} stroke="#12809E" strokeOpacity=".5" strokeWidth=".8" />
          </svg>
        );
      })}
    </div>
  );
}
