import type { Metadata } from "next";
import { Fragment, type ReactNode } from "react";
import { Backdrop } from "@/components/Backdrop";
import { Cta } from "@/components/Cta";
import { Divider } from "@/components/Divider";
import { IndustryArt } from "@/components/IndustryArt";
import { SectorColumns } from "@/components/industries/SectorColumns";
import { CaseRows } from "@/components/ui/CaseRows";
import { Head } from "@/components/ui/Head";
import { SmartLink } from "@/components/ui/SmartLink";
import { INDUSTRIES, casesFor, live } from "@/lib/data";
import type { DividerKind, Surface } from "@/lib/art/dividers";
import "./industries.css";

export const metadata: Metadata = {
  title: "Industries we serve | Soothsayer Analytics",
  description: "AI for manufacturing and automotive, supply chain and retail, insurance, energy and utilities, and healthcare.",
};

/* seeds for the moving backgrounds, in the order they appear on the page */
const seed = (n: number) => n * 37 + 1217;

type Key = "mfg" | "retail" | "ins" | "energy" | "health";

interface SectorSection {
  id: Key;
  short: string;
  intro: string;
  uses: [string, string][];
  question: string;
  surface: Surface;
  divider: DividerKind;
  flip?: boolean;
  backdrop: ReactNode;
}

const SECTORS: SectorSection[] = [
  {
    id: "mfg", short: "Manufacturing",
    intro: "Process, quality and planning problems on the plant floor and beyond it, as Industry 4.0 reshapes industrial work.",
    uses: [["Process optimization", "Furnaces, compressors, distillation columns and straightening machines tuned with plant data."], ["Visual inspection", "Defects, cracks and degradation detected from images."], ["Forecasting", "Demand, parts, revenue and raw material prices."]],
    question: "Where is yield being lost, and which setting would recover it?",
    surface: "white", divider: "fan",
    backdrop: <Backdrop kind="mesh" seed={seed(1)} variant="right" className="vx-right" />,
  },
  {
    id: "retail", short: "Supply chain",
    intro: "Market trends, customer behaviour and sales performance turned into decisions on stock, offers and movement.",
    uses: [["Demand forecasting", "Item-level forecasts for planning and purchasing."], ["Inventory and fulfilment", "Stock positions and ship-from-store choices."], ["Routing and offers", "Vehicle schedules and coupon strategies."]],
    question: "How much should sit where, and how should it get there?",
    surface: "ink", divider: "histogram", flip: true,
    backdrop: <Backdrop kind="rain" seed={seed(2)} />,
  },
  {
    id: "ins", short: "Insurance",
    intro: "Underwriting, customer and claims data that often sits in ageing, disconnected systems, brought together and put to work.",
    uses: [["Claims integrity", "Duplicate, fraudulent and falsified claims flagged for review."], ["Cost forecasting", "Claim expense and handling cost modelling."], ["Service and segmentation", "Assistants for representatives, and agent and underwriter segments."]],
    question: "Which claims need a person to look, and why?",
    surface: "mist", divider: "contour",
    backdrop: <Backdrop kind="mesh" seed={seed(3)} variant="right" className="vx-right" />,
  },
  {
    id: "energy", short: "Energy",
    intro: "Availability and reliability come first. Forecasts and monitoring support both.",
    uses: [["Price forecasting", "Electricity and gas forecasts for predictive procurement."], ["Grid stability", "Dynamic stability checks for a large power utility."], ["Field intelligence", "Emergency call detail read from technician notes."]],
    question: "What is likely to go wrong, or cost more, next?",
    surface: "deep", divider: "signal", flip: true,
    backdrop: <Backdrop kind="plant" seed={seed(4)} />,
  },
  {
    id: "health", short: "Healthcare",
    intro: "Technology exists here to improve lives, from diagnostics to the way care providers retain and support patients.",
    uses: [["Patient analysis", "Clustering and churn analysis for a national care provider."], ["Claims and cost", "Underwriting models for healthcare insurance."], ["Service support", "Chat assistance for medical insurance representatives."]],
    question: "Which patients need attention before they drop out of care?",
    surface: "white", divider: "network",
    backdrop: <Backdrop kind="mesh" seed={seed(5)} variant="right" className="vx-right" />,
  },
];

export default function IndustriesPage() {
  return (
    <div className="p-industries">
      <section className="hero h-ind s-deep">
        <Backdrop kind="mesh" seed={seed(0)} className="vx-hero" />
        <div className="wrap hi-top">
          <h1>Five industries, each with its own hard question</h1>
          <p className="lede">Point at a sector to hear the question we usually start with, then jump to the work.</p>
        </div>
        <SectorColumns sectors={SECTORS.map((s) => ({ id: s.id, title: s.short, question: s.question, art: <IndustryArt sector={s.id} /> }))} />
      </section>

      {SECTORS.map((s, n) => {
        const { name, livePath } = INDUSTRIES[s.id];
        const cases = casesFor(s.id);
        return (
          <Fragment key={s.id}>
            <Divider kind={s.divider} from={n === 0 ? "deep" : SECTORS[n - 1].surface} to={s.surface} flip={s.flip} />
            <section className={`s s-${s.surface} ind`} id={s.id}>
              {s.backdrop}
              <div className="wrap">
                <div className="ind-head">
                  <div className="ind-ico"><IndustryArt sector={s.id} /></div>
                  <div><h2>{name}</h2><p>{s.intro}</p></div>
                </div>
                <div className="uses3">
                  {s.uses.map(([title, text]) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}
                </div>
                <div className="ind-work">
                  <div>
                    <h3>{cases.length} case {cases.length === 1 ? "study" : "studies"}</h3>
                    <SmartLink className="link" href={live(livePath)}>Open the {s.short.toLowerCase()} page</SmartLink>
                  </div>
                  <div>
                    <ul className="rows"><CaseRows cases={cases.slice(0, 5)} /></ul>
                    {cases.length > 5 && (
                      <details className="more">
                        <summary>Show {cases.length - 5} more</summary>
                        <ul className="rows"><CaseRows cases={cases.slice(5)} /></ul>
                      </details>
                    )}
                  </div>
                </div>
              </div>
            </section>
          </Fragment>
        );
      })}

      <Divider kind="steps" from="white" to="mist" />

      <section className="s s-mist grid-bg">
        <Backdrop kind="grid" seed={seed(6)} />
        <div className="wrap">
          <Head title="Work that crosses sectors" lede="Finance operations, document processing, recruitment, education and more." />
          <ul className="rows"><CaseRows cases={casesFor("cross")} /></ul>
        </div>
      </section>

      <Divider kind="tree" from="mist" to="steel" />

      <Cta title="Your industry has a question like these"
        body="Tell us yours, and what data you already hold."
        primary={{ label: "Talk to us", href: "/contact" }}
        secondary={{ label: "All case studies", href: "/case-studies" }}
        backdrop={<Backdrop kind="circuit" seed={seed(7)} />} />
    </div>
  );
}
