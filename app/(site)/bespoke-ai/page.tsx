import type { Metadata } from "next";
import { Backdrop } from "@/components/Backdrop";
import { Cta } from "@/components/Cta";
import { Divider } from "@/components/Divider";
import { Seen } from "@/components/Seen";
import { CapabilityArt } from "@/components/bespoke/CapabilityArt";
import { CapabilityNav } from "@/components/bespoke/CapabilityNav";
import { DeliveryPipeline } from "@/components/bespoke/DeliveryPipeline";
import { SystemScene } from "@/components/bespoke/SystemScene";
import { Button } from "@/components/ui/Button";
import { CaseRows } from "@/components/ui/CaseRows";
import { Head } from "@/components/ui/Head";
import { SmartLink } from "@/components/ui/SmartLink";
import { getCases } from "@/lib/content";
import { CAPABILITIES } from "@/lib/data";
import "./bespoke-ai.css";

export const metadata: Metadata = {
  title: "Bespoke AI solutions | Soothsayer Analytics",
  description: "Custom end-to-end AI: data engineering, modelling, application development and MLOps across cloud and on-premise.",
};

/* seeds for the moving backgrounds, in the order they appear on the page */
const seed = (n: number) => n * 37 + 1217;

/* typical uses of each capability, and fragments of the case study slugs that show it */
const DETAIL: Record<string, { uses: string[]; cases: string[] }> = {
  "generative-ai": { uses: ["Enterprise assistants grounded in your documents", "Information extraction with fine-tuned language models", "Multilingual chat for customers and staff"], cases: ["enterprise-chat-gpt", "fine-tuned-llm", "multilingual-legal"] },
  pattern: { uses: ["Customer and agent segmentation", "Duplicate and fraudulent claim detection", "Churn and cluster analysis"], cases: ["customer-segmentation-for-an-mro", "detecting-duplicate", "patient-clustering"] },
  predictive: { uses: ["Demand and revenue forecasting", "Energy and raw material price prediction", "Claim expense modelling"], cases: ["electricity-and-gas", "item-demand", "multivariate-revenue"] },
  optimization: { uses: ["Inventory and ship-from-store planning", "Vehicle scheduling and routing", "Process settings for plants and furnaces"], cases: ["vehicle-scheduling", "ship-from-store", "inventory-optimization"] },
  unstructured: { uses: ["Plant and technician report analysis", "Invoice and sales order processing", "Resume and cover letter screening"], cases: ["unstructured-report", "ai-powered-invoice", "cognitive-automation"] },
  nlp: { uses: ["Sentiment mined from customer email", "Meaning from emergency call notes", "Measurement of text data quality"], cases: ["mining-emails", "technician-notes", "confounding-characteristics"] },
  vision: { uses: ["Quality inspection on production lines", "Crack and degradation detection", "Fake proof-of-purchase detection"], cases: ["vision-based-quality", "brake-rotor", "fake-proof"] },
  iot: { uses: ["Real-time process monitoring", "Big data environments for manufacturers", "Grid stability checks"], cases: ["big-data-environment", "grid-stability", "acetylene"] },
};

export default async function BespokeAiPage() {
  const cases = await getCases();
  /* a study that has been unpublished simply drops out of the list */
  const findCases = (fragments: string[]) => fragments.flatMap((f) => cases.find((c) => c.slug.includes(f)) ?? []);
  return (
    <div className="p-bespoke-ai">
      <section className="hero h-bespoke s-deep">
        <div className="hb-stage">
          <SystemScene />
          <div className="wrap hb-top">
            <h1>AI built around your data, and run for as long as you need it</h1>
            <div>
              <p className="lede">Off-the-shelf tools stop at a model. We build the pipeline, the application and the operations around it, so it lives and evolves with you.</p>
              <div className="row">
                <Button href="/contact">Scope a solution</Button>
                <Button href="#capabilities" kind="line">Jump to capabilities</Button>
              </div>
            </div>
          </div>
        </div>
        <div className="wrap"><DeliveryPipeline /></div>
      </section>

      <Divider kind="signal" from="deep" to="white" />

      <section className="s s-white" id="capabilities">
        <Backdrop kind="mesh" seed={seed(1)} variant="right" className="vx-right" />
        <div className="wrap">
          <Head title="Choose the capability your problem needs" lede="Most projects combine two or three. Each one below links to work we have delivered." />
          <div className="capwrap">
            <CapabilityNav />
            <div>
              {CAPABILITIES.map((c) => (
                <article key={c.id} className="cap" id={c.id}>
                  <figure><CapabilityArt id={c.id} /></figure>
                  <div>
                    <h3>{c.name}</h3>
                    <p className="big">{c.summary}</p>
                    <ul className="uses">{DETAIL[c.id].uses.map((u) => <li key={u}>{u}</li>)}</ul>
                    <ul className="rows"><CaseRows cases={findCases(DETAIL[c.id].cases)} /></ul>
                    <p><SmartLink className="more" href={c.path}>More about {c.name}</SmartLink></p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Divider kind="histogram" from="white" to="ink" />

      <section className="s s-ink">
        <Backdrop kind="rings" seed={seed(2)} variant="right" className="vx-right" />
        <div className="wrap">
          <Head title="Runs where your data already lives" lede="We work with major cloud platforms and on-premise infrastructure, and design for the constraints you have." />
          <Seen className="layers">
            <div><h3>Your people</h3><p>Dashboards, applications and assistants</p></div>
            <div><h3>Models</h3><p>Forecasting, optimization, vision, language</p></div>
            <div><h3>Operations</h3><p>Deployment, monitoring, model management</p></div>
            <div><h3>Data</h3><p>Structured and unstructured sources, pipelines, storage</p></div>
            <div><h3>Infrastructure</h3><p>Cloud, on-premise or a mix of both</p></div>
          </Seen>
        </div>
      </section>

      <Divider kind="fan" from="ink" to="white" />

      <section className="s s-white dots-bg">
        <div className="wrap">
          <Head title="What makes the work hold up" />
          <div className="trio">
            <div>
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <circle cx="60" cy="60" r="46" fill="none" stroke="#38627E" strokeWidth="10" strokeDasharray="250 40" transform="rotate(-70 60 60)" />
                <circle cx="76" cy="17" r="9" fill="#00B4D8" />
              </svg>
              <h3>The whole lifecycle</h3>
              <p>Support from first data pull to production deployment and model management.</p>
            </div>
            <div>
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <path d="M15 85 L60 108 L105 85 L60 62Z" fill="#38627E" opacity=".35" />
                <path d="M15 62 L60 85 L105 62 L60 39Z" fill="#38627E" opacity=".65" />
                <path d="M15 39 L60 62 L105 39 L60 16Z" fill="#00B4D8" />
              </svg>
              <h3>Your infrastructure</h3>
              <p>Major cloud platforms and on-premise environments, so you are not forced to move first.</p>
            </div>
            <div>
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <path d="M28 30 L88 42 L52 92Z" fill="none" stroke="#38627E" strokeWidth="5" />
                <circle cx="28" cy="30" r="15" fill="#38627E" />
                <circle cx="88" cy="42" r="15" fill="#AADEEF" />
                <circle cx="52" cy="92" r="15" fill="#00B4D8" />
              </svg>
              <h3>A mixed team</h3>
              <p>Experienced people across data engineering, science and application disciplines.</p>
            </div>
          </div>
        </div>
      </section>

      <Divider kind="steps" from="white" to="steel" />

      <Cta title="Bring us the problem, not the model choice"
        body="We will work out which capabilities it needs and what data it takes."
        primary={{ label: "Scope a solution", href: "/contact" }}
        secondary={{ label: "See delivered work", href: "/case-studies" }}
        backdrop={<Backdrop kind="tunnel" seed={seed(3)} />} />
    </div>
  );
}
