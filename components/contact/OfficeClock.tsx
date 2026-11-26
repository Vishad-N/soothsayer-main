"use client";

import { useEffect, useState } from "react";

/** A small clock face showing the office's time now. It darkens between 7pm and 7am there. */
export function OfficeClock({ timeZone }: { timeZone: string }) {
  const [now, setNow] = useState<{ h: number; m: number } | null>(null);

  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone });
    const tick = () => {
      const [h, m] = format.format(new Date()).split(":").map(Number);
      setNow({ h, m });
    };
    tick();
    const timer = setInterval(tick, 15000);
    return () => clearInterval(timer);
  }, [timeZone]);

  const night = now !== null && (now.h < 7 || now.h >= 19);
  return (
    <div className={night ? "clock night" : "clock"} aria-hidden="true">
      <i className="h" style={now ? { rotate: `${(now.h % 12) * 30 + now.m / 2}deg` } : undefined} />
      <i className="m" style={now ? { rotate: `${now.m * 6}deg` } : undefined} />
    </div>
  );
}
