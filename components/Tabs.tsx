"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export interface Tab { tabId: string; panelId: string; label: string; panel: ReactNode }

/** Tabs with arrow-key support. Every panel is rendered, so the text is in the page for search engines. */
export function Tabs({ label, tabs, className = "" }: { label: string; tabs: Tab[]; className?: string }) {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    const next = (i + step + tabs.length) % tabs.length;
    buttons.current[next]?.focus();
    setActive(next);
  };

  return (
    <div className={`tabs ${className}`.trim()}>
      <div role="tablist" aria-label={label}>
        {tabs.map((t, i) => (
          <button key={t.tabId} ref={(el) => { buttons.current[i] = el; }} type="button" role="tab" id={t.tabId}
            aria-controls={t.panelId} aria-selected={i === active} tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)} onKeyDown={(e) => onKey(e, i)}>
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div key={t.panelId} role="tabpanel" id={t.panelId} aria-labelledby={t.tabId} hidden={i !== active}>
          {t.panel}
        </div>
      ))}
    </div>
  );
}
