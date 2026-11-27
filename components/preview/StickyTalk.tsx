"use client";

import { useEffect, useState } from "react";

/** Keeps the main action within reach on a phone, where the header button is hidden. It stays out of the
    way while the hero's own buttons (`after`) or the form it leads to (`target`) are on screen. */
export function StickyTalk({ target, after }: { target: string; after: string }) {
  const [away, setAway] = useState(true);

  useEffect(() => {
    const elements = [document.getElementById(after), document.getElementById(target)].filter((el) => el !== null);
    const onScreen = new Set<Element>();
    const view = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) onScreen.add(e.target); else onScreen.delete(e.target); });
      setAway(onScreen.size > 0);
    });
    elements.forEach((el) => view.observe(el));
    return () => view.disconnect();
  }, [target, after]);

  return <a className={away ? "pv-sticky away" : "pv-sticky"} href={`#${target}`}>Talk to us</a>;
}
