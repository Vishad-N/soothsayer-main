import type { Metadata } from "next";
import Link from "next/link";
import { Backdrop } from "@/components/Backdrop";
import { Cta } from "@/components/Cta";
import { Divider } from "@/components/Divider";
import { IndustryArt } from "@/components/IndustryArt";
import { SectorColumns } from "@/components/industries/SectorColumns";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { CaseRows } from "@/components/ui/CaseRows";
import { Head } from "@/components/ui/Head";
import { getCases } from "@/lib/content";
import { casesIn } from "@/lib/data";
import { INDUSTRY_PAGES } from "@/lib/industries";
import "./industries.css";

export const metadata: Metadata = {
  title: "Industries we serve | Soothsayer Analytics",
  description: "AI for manufacturing, energy, supply chain and retail, finance, insurance and healthcare.",
};

/* seeds for the moving backgrounds, in the order they appear on the page */
const seed = (n: number) => n * 37 + 1217;

export default async function IndustriesPage() {
  const cases = await getCases();
  return (
    <div className="p-industries">
      <section className="hero h-ind s-deep">
        <Backdrop kind="mesh" seed={seed(0)} className="vx-hero" />
        <div className="wrap hi-top">
          <h1>Six industries, each with its own hard decisions</h1>
          <p className="lede">Point at an industry to see the ground we cover, then open its page.</p>
        </div>
        <SectorColumns sectors={INDUSTRY_PAGES.map((i) => ({ id: i.key, href: i.href, title: i.name, question: i.sectors.heading, art: <IndustryArt sector={i.key} /> }))} />
      </section>

      <Divider kind="fan" from="deep" to="white" />

      <section className="s s-white">
        <div className="wrap">
          <Head title="What AI changes in each" />
          <ul className="hub">
            {INDUSTRY_PAGES.map((i) => (
              /* the id keeps older links such as /industries#ins landing on the right row */
              <li key={i.key} id={i.key}>
                <Link href={i.href}>
                  <span className="hub-ico"><IndustryArt sector={i.key} /></span>
                  <span className="hub-name">{i.name}</span>
                  <span className="hub-text"><strong>{i.extended?.lead ?? i.h1}</strong><span>{i.subhead}</span></span>
                  <ArrowIcon />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Divider kind="steps" from="white" to="mist" />

      <section className="s s-mist grid-bg">
        <Backdrop kind="grid" seed={seed(1)} />
        <div className="wrap">
          <Head title="Work that crosses sectors" lede="Finance operations, document processing, recruitment, education and more." />
          <ul className="rows"><CaseRows cases={casesIn(cases, "cross")} /></ul>
        </div>
      </section>

      <Divider kind="learning" from="mist" to="steel" />

      <Cta title="Your industry has a question like these"
        body="Tell us yours, and what data you already hold."
        primary={{ label: "Talk to us", href: "/contact" }}
        secondary={{ label: "All case studies", href: "/case-studies" }}
        backdrop={<Backdrop kind="foresight" seed={seed(2)} />} />
    </div>
  );
}
