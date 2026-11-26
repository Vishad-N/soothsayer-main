"use client";

import { useEffect, useState } from "react";
import { CAPABILITIES } from "@/lib/data";

/** The side list that follows the capability currently in the middle of the screen. */
export function CapabilityNav() {
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const view = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setCurrent(e.target.id); }),
      { rootMargin: "-35% 0px -55% 0px" },
    );
    document.querySelectorAll(".cap").forEach((el) => view.observe(el));
    return () => view.disconnect();
  }, []);

  return (
    <nav className="capnav" aria-label="Capabilities">
      {CAPABILITIES.map((c) => (
        <a key={c.id} href={`#${c.id}`} className={c.id === current ? "on" : undefined}>{c.name}</a>
      ))}
    </nav>
  );
}
