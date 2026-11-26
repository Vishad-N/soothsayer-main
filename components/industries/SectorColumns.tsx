"use client";

import { useEffect, useState, type ReactNode } from "react";

export interface Sector { id: string; title: string; question: string; art: ReactNode }

/** Hovering or focusing a column opens it. A link such as /industries#ins opens that column first. */
export function SectorColumns({ sectors }: { sectors: Sector[] }) {
  const [on, setOn] = useState(sectors[0].id);

  useEffect(() => {
    const from = sectors.find((s) => `#${s.id}` === window.location.hash);
    if (from) setOn(from.id);
  }, [sectors]);

  return (
    <div className="cols">
      {sectors.map((s) => (
        <a key={s.id} className={s.id === on ? "col on" : "col"} href={`#${s.id}`} onPointerEnter={() => setOn(s.id)} onFocus={() => setOn(s.id)}>
          <div className="art">{s.art}</div>
          <div className="col-t"><h2>{s.title}</h2><p>{s.question}</p></div>
        </a>
      ))}
    </div>
  );
}
