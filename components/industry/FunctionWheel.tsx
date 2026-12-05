"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

export interface WheelItem { name: string; icon: string; uses?: string[]; text?: string; see: string; href: string }

const R = 296, INNER = 128, C = 300;
const point = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return [C + r * Math.cos(a), C + r * Math.sin(a)].map((v) => v.toFixed(2)).join(" ");
};
/* one eighth of the ring, starting at the top and running clockwise, with an even gap either side */
const wedge = (i: number) => {
  const from = -90 + i * 45, to = from + 45, o = 0.75, q = 1.7;
  return `M${point(R, from + o)}A${R} ${R} 0 0 1 ${point(R, to - o)}L${point(INNER, to - q)}A${INNER} ${INNER} 0 0 0 ${point(INNER, from + q)}Z`;
};
const place = (i: number): CSSProperties => {
  const a = ((-67.5 + i * 45) * Math.PI) / 180;
  return { "--x": `${(50 + 35.5 * Math.cos(a)).toFixed(2)}%`, "--y": `${(50 + 35.5 * Math.sin(a)).toFixed(2)}%` } as CSSProperties;
};

/**
 * Eight functions round a centre. Arrow keys move between them. The centre is either `centreLabel`, words that do
 * nothing, or else the last item, which is selected like the rest.
 */
export function FunctionWheel({ items, label, centreLabel }: { items: WheelItem[]; label: string; centreLabel?: string }) {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  /* where the selectable centre sits in the list; past the end when the centre is only a label */
  const centre = centreLabel ? items.length : items.length - 1;
  const last = items.length - 1;

  const key = (e: KeyboardEvent, i: number) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    const next = e.key === "Home" ? 0 : e.key === "End" ? last : step ? (i + step + items.length) % items.length : null;
    if (next === null) return;
    e.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="fw">
      <div className="fw-wheel">
        <svg viewBox="0 0 600 600" aria-hidden="true">
          {items.slice(0, centre).map((item, i) => (
            <path key={item.name} d={wedge(i)} className={i === selected ? "fw-seg on" : i % 2 ? "fw-seg alt" : "fw-seg"} onClick={() => setSelected(i)} />
          ))}
          <circle className="fw-orbit" cx={C} cy={C} r="118" />
        </svg>
        <div role="tablist" aria-label={label}>
          {items.map((item, i) => (
            <button key={item.name} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`fw-tab-${i}`}
              aria-selected={i === selected} aria-controls={`fw-panel-${i}`} tabIndex={i === selected ? 0 : -1}
              className={i === centre ? "fw-tab fw-centre" : "fw-tab"} style={i === centre ? undefined : place(i)}
              onClick={() => setSelected(i)} onKeyDown={(e) => key(e, i)}>
              <span className="fw-ico" aria-hidden="true" dangerouslySetInnerHTML={{ __html: item.icon }} />
              <span>{item.name}</span>
            </button>
          ))}
        </div>
        {centreLabel && <p className="fw-centre fw-label">{centreLabel}</p>}
      </div>
      <div className="fw-panels">
        {items.map((item, i) => (
          <div key={item.name} className="fw-panel" role="tabpanel" id={`fw-panel-${i}`} aria-labelledby={`fw-tab-${i}`} hidden={i !== selected}>
            <div className="fw-head">
              <span className="fw-badge" aria-hidden="true" dangerouslySetInnerHTML={{ __html: item.icon }} />
              <div>
                {i < centre && <span className="fw-num">{String(i + 1).padStart(2, "0")}</span>}
                <h3>{item.name}</h3>
              </div>
            </div>
            {item.uses && <ul>{item.uses.map((u) => <li key={u}>{u}</li>)}</ul>}
            {item.text && <p>{item.text}</p>}
            <a href={item.href}>See: {item.see} <span aria-hidden="true">→</span></a>
          </div>
        ))}
      </div>
    </div>
  );
}
