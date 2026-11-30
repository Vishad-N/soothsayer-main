"use client";

import { useEffect, useRef, useState } from "react";
import { BEAD_R, BIN_TOP, binX, beads, CX, FLOOR, GOOD_FROM, outline, PEGS, type Bead, type Mode } from "@/lib/art/outcome-board";
import { prefersReducedMotion } from "@/lib/stage";

const FALL = 2100;
const BETWEEN = 48;
const SETS: Record<Mode, Bead[]> = { with: beads("with"), without: beads("without") };
const GHOST = outline("without");
/* the glass: a narrow mouth that widens over the pegs and stands straight around the bins */
const GLASS = "M206 12 H274 L284 70 L296 100 L432 300 V452 Q432 466 418 466 H62 Q48 466 48 452 V300 L184 100 L196 70Z";

const CHOICES: [Mode, string][] = [["without", "Without action"], ["with", "With recommendation"]];

/** Gravity between pegs: each hop slows as it rises and speeds up as it drops. */
function frames({ path, x, y }: Bead): Keyframe[] {
  const last = path.length - 1;
  return path.map(([px, py], i) => ({
    /* the drop into the bin takes the final quarter, the pegs the rest */
    offset: i === last ? 1 : (i / (last - 1)) * 0.76,
    transform: `translate(${px - x}px, ${py - y}px)`,
    opacity: i ? 1 : 0,
    easing: i === last - 1 ? "cubic-bezier(.45,0,.9,.55)" : i % 2 ? "cubic-bezier(.3,.6,.6,1)" : "cubic-bezier(.4,0,.8,.5)",
  }));
}

/** The hero of /predictive-analytics. The server sends the settled board; the script only drops the beads. */
export function OutcomeBoard() {
  const [mode, setMode] = useState<Mode>("with");
  const board = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = board.current!;
    if (prefersReducedMotion()) return;
    const falls = [...el.querySelectorAll<SVGCircleElement>(".ob-bead")].map((bead, i) =>
      bead.animate(frames(SETS[mode][i]), { duration: FALL, delay: 150 + i * BETWEEN, fill: "backwards" }));
    for (const fall of falls) fall.pause();
    /* falls only while the board is on screen; finished beads are left where they landed */
    const view = new IntersectionObserver(([e]) => {
      for (const fall of falls) if (fall.playState !== "finished") fall[e.isIntersecting ? "play" : "pause"]();
    }, { threshold: 0.2 });
    view.observe(el);
    return () => { view.disconnect(); for (const fall of falls) fall.cancel(); };
  }, [mode]);

  const acted = mode === "with";
  return (
    <div className={acted ? "ob acted" : "ob"}>
      <div className="ob-switch" role="group" aria-label="Show the board">
        {CHOICES.map(([value, text]) => (
          <button key={value} type="button" aria-pressed={mode === value} onClick={() => setMode(value)}>{text}</button>
        ))}
      </div>

      <svg ref={board} viewBox="36 0 408 476" role="img" aria-label={acted
        ? "Illustration: beads fall through rows of pegs. A gate, standing for a recommended action, tips them so that more settle among the better outcomes than would have without it."
        : "Illustration: beads fall through rows of pegs. Where each one lands cannot be known, yet together they form a pile whose shape can be predicted."}>
        <defs>
          <radialGradient id="ob-bright" cx=".36" cy=".3" r=".75">
            <stop offset="0" stopColor="#fff" /><stop offset=".4" stopColor="#8BE3F2" /><stop offset="1" stopColor="#1F86AC" />
          </radialGradient>
          <radialGradient id="ob-plain" cx=".36" cy=".3" r=".75">
            <stop offset="0" stopColor="#C9E4F0" /><stop offset=".45" stopColor="#5E8BA8" /><stop offset="1" stopColor="#244963" />
          </radialGradient>
          <linearGradient id="ob-glass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#123B57" stopOpacity=".92" /><stop offset=".55" stopColor="#061B2C" stopOpacity=".9" /><stop offset="1" stopColor="#0B2C43" stopOpacity=".92" />
          </linearGradient>
          <linearGradient id="ob-good" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#8BE3F2" stopOpacity=".24" /><stop offset="1" stopColor="#8BE3F2" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* the same outline set back and to the side gives the glass its thickness */}
        <path className="ob-back" d={GLASS} transform="translate(9 7)" />
        <path className="ob-glass" d={GLASS} />
        <path className="ob-shine" d="M209 18 L199 71 L187 101 L54 300 V448" />

        <rect className="ob-good" x={binX(GOOD_FROM) - 19} y={BIN_TOP - 6} width={432 - binX(GOOD_FROM) + 15} height={FLOOR - BIN_TOP + 6} fill="url(#ob-good)" />
        {Array.from({ length: 10 }, (_, i) => <line key={i} className="ob-wall" x1={binX(0) - 20 + i * 40} x2={binX(0) - 20 + i * 40} y1={BIN_TOP} y2={FLOOR} />)}
        <line className="ob-floor" x1="58" x2="422" y1={FLOOR} y2={FLOOR} />

        {PEGS.map(([x, y]) => <circle key={`${x}-${y}`} className="ob-peg" cx={x} cy={y} r="3.4" />)}

        {/* the beads still waiting in the mouth stand for the records the model starts from */}
        {[[226, 34], [240, 29], [254, 35], [233, 47], [247, 48]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={BEAD_R + 0.6} fill="url(#ob-plain)" />)}

        <g key={mode}>
          {SETS[mode].map((b, i) => <circle key={i} className="ob-bead" cx={b.x} cy={b.y} r={BEAD_R} fill={`url(#${b.good ? "ob-bright" : "ob-plain"})`} />)}
        </g>

        <path className="ob-ghost" d={GHOST} />

        <g className="ob-gate">
          <rect x={CX - 3} y="66" width="6" height="38" rx="3" />
          <circle cx={CX} cy="68" r="6.5" />
        </g>
      </svg>

      <p className="ob-ends" aria-hidden="true"><span>Weaker outcomes</span><span>Better outcomes</span></p>
      <p className="ob-foot">
        <span className="ob-key"><i aria-hidden="true" />{acted ? "Dashed: expected without action" : "Dashed: the predicted shape"}</span>
        <span>Illustrative</span>
      </p>
    </div>
  );
}
