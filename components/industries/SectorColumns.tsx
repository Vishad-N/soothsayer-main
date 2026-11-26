"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";

export interface Sector { id: string; href: string; title: string; question: string; art: ReactNode }

/** Hovering or focusing a column opens it, and each leads to its page. An older link such as /industries#ins opens that column first. */
export function SectorColumns({ sectors }: { sectors: Sector[] }) {
  const [on, setOn] = useState(sectors[0].id);

  useEffect(() => {
    const from = sectors.find((s) => `#${s.id}` === window.location.hash);
    if (from) setOn(from.id);
  }, [sectors]);

  return (
    <div className="cols">
      {sectors.map((s) => (
        <Link key={s.id} className={s.id === on ? "col on" : "col"} href={s.href} onPointerEnter={() => setOn(s.id)} onFocus={() => setOn(s.id)}>
          <div className="art">{s.art}</div>
          <div className="col-t"><h2>{s.title}</h2><p>{s.question}</p></div>
        </Link>
      ))}
    </div>
  );
}
