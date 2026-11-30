import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Backdrop } from "@/components/Backdrop";
import { Cta } from "@/components/Cta";
import { Divider } from "@/components/Divider";
import { Seen } from "@/components/Seen";
import { WorkflowBoard } from "@/components/augent/WorkflowBoard";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { CaseRows } from "@/components/ui/CaseRows";
import { Head } from "@/components/ui/Head";
import { SmartLink } from "@/components/ui/SmartLink";
import { getCases } from "@/lib/content";
import "./augent.css";

export const metadata: Metadata = {
  title: "AuGENT enterprise GenAI platform | Soothsayer Analytics",
  description: "AuGENT is an enterprise generative AI platform deployed into your own cloud, with advanced RAG, a no-code builder and multi-model orchestration.",
};

/* seeds for the moving backgrounds, in the order they appear on the page */
const seed = (n: number) => n * 37 + 813;

const RELATED = ["ai-guided-idea", "enterprise-chat", "fine-tuned-llm", "hospitality", "multilingual-legal", "chatbot-for-customer"];

const SIBLINGS = [
  { title: "Gen AI for business transformation", text: "Where generative AI changes processes, and how to plan that change.", path: "/gen-ai-for-business-transformation" },
  { title: "Multilingual virtual assistant", text: "Conversations across languages, with a demonstration on the product page.", path: "/multilingual-virtual-assistant" },
  { title: "ESG analytics", text: "Analytics for environmental, social and governance performance.", path: "/solutions" },
];

const SCORES: [string, number][] = [["Policy v4, clause 7", 0.92], ["Policy v4, clause 2", 0.71], ["Policy v3, clause 7", 0.38]];

const CODE = `sales = load("sales_q3")
by_region = sales.group("region")
drop = by_region.change("revenue")
drop.sort().head(3).chart()`;

export default async function AugentPage() {
  const related = (await getCases()).filter((c) => RELATED.some((f) => c.slug.includes(f)));
  return (
    <div className="p-augent">
      <section className="hero h-aug s-ink">
        <Backdrop kind="neural" seed={seed(0)} variant="wide" className="vx-hero" />
        <div className="wrap ha-top">
          <h1>Generative AI that thinks with your business, inside your own cloud</h1>
          <p className="lede">AuGENT is our enterprise platform for designing and deploying systems that reason, automate and adapt to the way your teams work.</p>
          <div className="row">
            <Button href="/contact" kind="sky">Book a walkthrough</Button>
            <Button href="https://www.augent.ai/" kind="line" newTab={false}>Visit augent.ai</Button>
          </div>
        </div>
        <div className="wrap">
          <WorkflowBoard />
          <p className="note ha-note">Interface concept with simulated steps. It does not show the shipping product screen.</p>
        </div>
      </section>

      <Divider kind="learning" from="ink" to="white" />

      <section className="s s-white" id="features">
        <Backdrop kind="mesh" seed={seed(1)} variant="left" className="vx-left" />
        <div className="wrap">
          <Head title="Five capabilities that work as one platform" lede="Teams design and deploy systems suited to their own domain, without stitching tools together." />
          <div className="bento">
            <article className="b b-flow">
              <div><h3>Visual no-code builder</h3><p>Assemble intelligent workflows by connecting blocks, so domain experts can shape them directly.</p></div>
              <svg viewBox="0 0 520 220" aria-hidden="true">
                <path d="M110 60 C170 60 160 110 210 110 M310 110 C360 110 350 52 400 52 M310 110 C360 110 350 170 400 170" fill="none" stroke="#38627E" strokeWidth="3" strokeDasharray="8 7" className="dv-draw" />
                <g fill="#fff" stroke="#0F3147" strokeWidth="2.5">
                  <rect x="10" y="36" width="100" height="48" rx="12" />
                  <rect x="210" y="86" width="100" height="48" rx="12" fill="#00B4D8" />
                  <rect x="400" y="28" width="108" height="48" rx="12" />
                  <rect x="400" y="146" width="108" height="48" rx="12" />
                </g>
                <g fontSize="17" fontWeight="700" fill="#0F3147" textAnchor="middle">
                  <text x="60" y="66">Trigger</text><text x="260" y="116">Reason</text><text x="454" y="58">Draft</text><text x="454" y="176">Update</text>
                </g>
              </svg>
            </article>
            <article className="b b-rag">
              <h3>Retrieval you can audit</h3>
              <p>Advanced retrieval-augmented generation with scoring, versioning and traceability.</p>
              <Seen as="ul" className="scores" label="Illustrative retrieval scores">
                {SCORES.map(([source, v]) => <li key={source}><span>{source}</span><i style={{ "--v": v } as CSSProperties} /></li>)}
              </Seen>
            </article>
            <article className="b b-models">
              <h3>Multi-model orchestration</h3>
              <p>Different steps can use different models, coordinated by the platform.</p>
              <div className="orbit" aria-hidden="true"><i /><i /><i /><b /></div>
            </article>
            <article className="b b-code">
              <h3>Live code execution</h3>
              <p>Generate and run code to produce outputs specific to the task.</p>
              <pre aria-label="Illustrative code example"><code>{CODE}</code></pre>
            </article>
            <article className="b b-data">
              <h3>Structured and unstructured data</h3>
              <p>Tables, documents and text handled together, so answers draw on the full picture.</p>
              <div className="merge" aria-hidden="true"><span /><em /></div>
            </article>
          </div>
        </div>
      </section>

      <Divider kind="contour" from="white" to="deep" />

      <section className="s s-deep grid-bg">
        <Backdrop kind="foresight" seed={seed(2)} />
        <div className="wrap">
          <Head title="Where your data goes matters" lede="AuGENT deploys directly into your cloud environment, which gives you control over security and scale." />
          <div className="vs">
            <figure>
              <svg viewBox="0 0 420 260" aria-hidden="true">
                <rect x="14" y="60" width="130" height="140" rx="16" className="you" /><text x="79" y="136">You</text>
                <circle cx="316" cy="130" r="92" className="them" /><text x="316" y="136">Shared service</text>
                <path d="M144 110 H228 m-12 -8 l12 8 l-12 8 M224 158 H144 m12 -8 l-12 8 l12 8" className="leak" />
              </svg>
              <figcaption><h3>A shared AI service</h3><p>Prompts and documents travel out to a platform you do not operate.</p></figcaption>
            </figure>
            <figure className="win">
              <svg viewBox="0 0 420 260" aria-hidden="true">
                <rect x="14" y="20" width="392" height="220" rx="24" className="bound" /><text x="40" y="52" className="tl">Your cloud</text>
                <rect x="46" y="94" width="130" height="104" rx="14" className="you" /><text x="111" y="152">Your data</text>
                <rect x="244" y="94" width="130" height="104" rx="14" className="aug" /><text x="309" y="152">AuGENT</text>
                <path d="M176 128 H244 M244 166 H176" className="inside dv-draw" />
              </svg>
              <figcaption><h3>AuGENT in your cloud</h3><p>Processing happens inside your boundary, under your controls.</p></figcaption>
            </figure>
          </div>
        </div>
      </section>

      <Divider kind="network" from="deep" to="mist" />

      <section className="s s-mist">
        <Backdrop kind="mesh" seed={seed(3)} variant="right" className="vx-right" />
        <div className="wrap">
          <Head title="Generative AI work we have delivered" lede="These projects show the kinds of problems generative systems take on. They are not all built on AuGENT." />
          <ul className="rows"><CaseRows cases={related} withTag /></ul>
        </div>
      </section>

      <Divider kind="halftone" from="mist" to="white" />

      <section className="s s-white">
        <div className="wrap">
          <Head title="Other solutions from the same team" />
          <div className="sibs">
            {SIBLINGS.map((s) => (
              <SmartLink key={s.path} href={s.path}><h3>{s.title}</h3><p>{s.text}</p><span>Open the page</span></SmartLink>
            ))}
          </div>
        </div>
      </section>

      <Divider kind="bell" from="white" to="mist" />

      <section className="s s-mist dots-bg">
        <div className="wrap two-q">
          <h2>Questions teams ask first</h2>
          <Accordion name="aq" items={[
            ["Does our data leave our environment?", "AuGENT is deployed directly into your own cloud. Confirm the data flow for each external model you choose during design."],
            ["Do we need developers to build workflows?", "The visual builder is no-code. Developers can still help with integrations and review."],
            ["Can it work with documents and databases together?", "Yes. AuGENT supports structured and unstructured data."],
            ["What about pricing and certifications?", "Ask the team. We share deployment, security and commercial details during a walkthrough."],
          ]} />
        </div>
      </section>

      <Divider kind="fan" from="mist" to="steel" />

      <Cta title="See AuGENT on one of your own workflows"
        body="Bring a process that eats your team's time. We will walk through how it would run."
        primary={{ label: "Book a walkthrough", href: "/contact" }}
        secondary={{ label: "Explore bespoke AI", href: "/bespoke-ai" }}
        backdrop={<Backdrop kind="mesh" seed={seed(4)} variant="band" className="vx-band" />} />
    </div>
  );
}
