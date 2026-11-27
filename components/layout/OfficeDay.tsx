"use client";

import { useEffect, useRef, useState } from "react";
import { createDayMap } from "@/lib/canvas/daymap";
import { SUNRISE, elevation, subsolar } from "@/lib/sun";
import { LocalTime } from "../LocalTime";

export interface DayOffice { name: string; lat: number; lon: number; timeZone: string }

/** The hour and minute on the clock in a zone. */
function hands(when: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-GB", { hour: "numeric", minute: "numeric", hourCycle: "h23", timeZone }).formatToParts(when);
  const read = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  return { hour: read("hour"), minute: read("minute") };
}

/** A small clock face. Its sky shows whether the sun is up over that office. The server cannot know
    the visitor's moment, so the hands appear after the page has loaded. */
function Dial({ office, now }: { office: DayOffice; now: Date | null }) {
  const time = now && hands(now, office.timeZone);
  const day = now && elevation(subsolar(now), office.lat, office.lon) > SUNRISE;
  return (
    <svg className={day === null ? "od-dial" : day ? "od-dial day" : "od-dial night"} viewBox="-24 -24 48 48" aria-hidden="true">
      <circle className="od-face" r="22" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} className="od-mark" d={`M0 -19.500v${i % 3 ? 2 : 4}`} transform={`rotate(${i * 30})`} />)}
      {/* a sun or a moon, in the lower half of the face */}
      {day !== null && (day
        ? <g transform="translate(0 9.500)"><circle className="od-sky" r="3" />{Array.from({ length: 8 }, (_, i) => <path key={i} className="od-ray" d="M0 -4.600v-1.600" transform={`rotate(${i * 45})`} />)}</g>
        : <path className="od-sky" d="M2 5.500a4.600 4.600 0 1 0 3 7.300 5.600 5.600 0 0 1-3-7.300z" transform="translate(-1.500 0)" />)}
      {time && (
        <>
          <path className="od-hour" d="M0 2V-10" transform={`rotate(${(time.hour % 12) * 30 + time.minute * 0.5})`} />
          <path className="od-minute" d="M0 3V-16" transform={`rotate(${time.minute * 6})`} />
        </>
      )}
      <circle className="od-pin" r="1.900" />
    </svg>
  );
}

/** The four office clocks under a live map of day and night. Pointing at a clock or a pin shows the other. */
export function OfficeDay({ offices }: { offices: readonly DayOffice[] }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const map = useRef<ReturnType<typeof createDayMap>>(null);
  const [chosen, setChosen] = useState<number | null>(null);
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const view = createDayMap(canvas.current!, offices, setChosen);
    map.current = view;
    return () => { view.destroy(); map.current = null; };
  }, [offices]);

  useEffect(() => { map.current?.choose(chosen); }, [chosen]);

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const timer = setInterval(tick, 15000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="od">
      <canvas ref={canvas} className="od-map" aria-hidden="true" />
      <ul className="clocks" aria-label="Local time at our offices">
        {offices.map((o, i) => (
          <li key={o.name} className={i === chosen ? "on" : undefined} onPointerEnter={() => setChosen(i)} onPointerLeave={() => setChosen(null)}>
            <Dial office={o} now={now} />
            <div>
              <span>{o.name}</span>
              <LocalTime timeZone={o.timeZone} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
