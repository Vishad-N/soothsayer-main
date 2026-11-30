import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Backdrop } from "@/components/Backdrop";
import { Cta } from "@/components/Cta";
import { Divider } from "@/components/Divider";
import { Seen } from "@/components/Seen";
import { CaseFilterProvider } from "@/components/case-studies/CaseFilter";
import { Chips } from "@/components/case-studies/Chips";
import { DotField } from "@/components/case-studies/DotField";
import { Library } from "@/components/case-studies/Library";
import { Themes } from "@/components/case-studies/Themes";
import { Button } from "@/components/ui/Button";
import { Head } from "@/components/ui/Head";
import { getCases } from "@/lib/content";
import { caseHref } from "@/lib/data";
import "./case-studies.css";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Case studies | Soothsayer Analytics",
    description: `Browse ${(await getCases()).length} AI and data science case studies across manufacturing, retail, insurance, energy and healthcare.`,
  };
}

const FEATURED = "ai-driven-electricity-and-gas-price-forecasting-for-predictive-procurement";

/* seeds for the moving backgrounds, in the order they appear on the page */
const seed = (n: number) => n * 37 + 1419;

export default async function CaseStudiesPage() {
  const cases = await getCases();
  return (
    <div className="p-case-studies">
      <CaseFilterProvider cases={cases}>
        <section className="hero h-cs s-white">
          <Backdrop kind="mesh" seed={seed(0)} variant="right" className="vx-right" />
          <div className="wrap">
            <div className="cs-top">
              <h1>{cases.length} problems we have worked on</h1>
              <p className="lede">Each dot is one case study. Filter by industry, point at a dot to read it, and select it to open.</p>
            </div>
            <Chips />
            <DotField />
          </div>
        </section>

        <Divider kind="histogram" from="white" to="ink" />

        <section className="s s-ink">
          <Backdrop kind="rain" seed={seed(1)} className="vx-full" />
          <div className="wrap feat">
            <div>
              <h2>Electricity and gas price forecasting for predictive procurement</h2>
              <p>A procurement services provider wanted accurate, actionable price forecasts so its own clients could secure power and gas at better cost.</p>
              <div className="row">
                <Button href={cases.some((c) => c.slug === FEATURED) ? caseHref(FEATURED) : "/contact"} kind="sky">Request the full study</Button>
              </div>
            </div>
            <figure>
              <Seen className="hubs">
                {Array.from({ length: 12 }, (_, i) => <i key={i} style={{ "--d": i } as CSSProperties} />)}
              </Seen>
              <figcaption><strong>12</strong><span>major power generation hubs in scope, across the eastern United States and the Midwest</span></figcaption>
            </figure>
          </div>
        </section>

        <Divider kind="fan" from="ink" to="mist" />

        <section className="s s-mist" id="library">
          <Backdrop kind="mesh" seed={seed(2)} variant="right" className="vx-right" />
          <div className="wrap">
            <Head title="The full library" lede="Search by problem, method or kind of company." />
            <Library />
          </div>
        </section>

        <Divider kind="contour" from="mist" to="white" />

        <section className="s s-white">
          <Backdrop kind="mesh" seed={seed(3)} variant="left" className="vx-left" />
          <div className="wrap">
            <Head title="Start from the kind of problem" lede="Industries differ, but problems repeat. Pick one to search the library." />
            <Themes />
          </div>
        </section>
      </CaseFilterProvider>

      <Divider kind="network" from="white" to="steel" />

      <Cta title="Seen something close to your problem?"
        body="Send us the name of the case study and what is different about your situation."
        primary={{ label: "Ask about a study", href: "/contact" }}
        secondary={{ label: "How we build", href: "/bespoke-ai" }}
        backdrop={<Backdrop kind="foresight" seed={seed(4)} />} />
    </div>
  );
}
