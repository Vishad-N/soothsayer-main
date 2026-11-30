import Link from "next/link";
import type { ReactNode } from "react";
import { Backdrop } from "@/components/Backdrop";

export interface Crumb { label: string; href?: string }

/** The dark opening of every page carried over from the old site. */
export function PageHero({ title, crumbs, lede, meta, art, seed, long = false, children }: {
  title: string; crumbs: Crumb[]; lede?: ReactNode; meta?: ReactNode; art?: ReactNode; seed: number;
  /** Headlines of articles and case studies run long, so they are set smaller. */
  long?: boolean;
  children?: ReactNode;
}) {
  return (
    <section className={`hero ph s-deep${long ? " ph-long" : ""}`}>
      <Backdrop kind="foresight" seed={seed} className="vx-hero" />
      <div className={art ? "wrap ph-in ph-split" : "wrap ph-in"}>
        <div>
          <nav className="ph-crumbs" aria-label="Breadcrumb">
            <ol>
              {crumbs.map((c) => <li key={c.label}>{c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>)}
            </ol>
          </nav>
          <h1>{title}</h1>
          {meta && <div className="ph-meta">{meta}</div>}
          {lede && <p className="lede">{lede}</p>}
          {children}
        </div>
        {art && <figure className="ph-art">{art}</figure>}
      </div>
    </section>
  );
}
