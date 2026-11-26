import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Backdrop } from "@/components/Backdrop";
import { Cta } from "@/components/Cta";
import { Divider } from "@/components/Divider";
import { Seen } from "@/components/Seen";
import { Recommender } from "@/components/services/Recommender";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Head } from "@/components/ui/Head";
import { SmartLink } from "@/components/ui/SmartLink";
import { TRAINING, live } from "@/lib/data";
import "./services.css";

export const metadata: Metadata = {
  title: "AI consulting and training services | Soothsayer Analytics",
  description: "Data science consulting, AI strategy and blueprinting, research and development, centres of excellence and corporate training.",
};

/* seeds for the moving backgrounds, in the order they appear on the page */
const seed = (n: number) => n * 37 + 1015;

const SERVICES = [
  { id: "consulting", name: "Data science consulting", text: "Quick wins or original research, and extra capacity where your internal expertise or bandwidth runs out. The aim is a solution that gets adopted and delivers results.", includes: ["Scoping a defined use case", "Filling skills or capacity gaps", "Delivering and handing over a working solution"], path: "/data-science-consulting" },
  { id: "strategy", name: "Strategy and blueprint", text: "An AI roadmap that identifies the problems AI can solve, assesses your data and infrastructure, ranks use cases and plans the short and long term.", includes: ["Use case ideation and ranking", "Data and infrastructure assessment", "Tactical and multi-year roadmap"], path: "/strategy-blueprint" },
  { id: "research", name: "Research and development", text: "New AI intellectual property, from improving an existing product to building a new one from the ground up.", includes: ["Feasibility studies", "Prototype models", "Product features built on machine learning"], path: "/research-and-development" },
  { id: "training", name: "Training and centre of excellence", text: "Strategy, solution building and team training combined, so your organisation can complete more projects on its own.", includes: ["Data science centre of excellence", "Mentorship for internal teams", "Courses for leaders and practitioners"], path: "/corporate-training" },
];

const SPOKES = Array.from({ length: 7 }, (_, i) => {
  const a = (i * Math.PI * 2) / 7;
  return { x: Math.round(170 + 100 * Math.cos(a)), y: Math.round(120 + 90 * Math.sin(a)) };
});

function Picture({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 340 240" aria-hidden="true">
      {id === "consulting" && (
        <>
          <path d="M20 200 C80 195 100 120 160 130 S240 60 300 30" className="a" />
          <circle cx="160" cy="130" r="9" className="f" />
          <circle cx="300" cy="30" r="13" className="f" />
          <path d="M20 20 V220 H320" className="g" />
        </>
      )}
      {id === "strategy" && (
        <>
          {[0, 1, 2, 3].map((i) => <rect key={i} x={20 + i * 52} y={30 + i * 46} width={150 - i * 8} height="28" rx="6" className={i === 0 ? "f" : "b"} />)}
          <path d="M20 10 V220 H320 M110 214 v12 M200 214 v12" className="g" />
        </>
      )}
      {id === "research" && (
        <>
          <path d="M130 25 H210 M145 25 V95 L80 200 Q70 218 92 218 H248 Q270 218 260 200 L195 95 V25" className="a" />
          <path d="M104 165 H236 L260 200 Q270 218 248 218 H92 Q70 218 80 200Z" className="t" />
          <circle cx="150" cy="190" r="9" className="f" />
          <circle cx="195" cy="178" r="6" className="f" />
          <circle cx="172" cy="140" r="5" className="f" />
        </>
      )}
      {id === "training" && (
        <>
          <circle cx="170" cy="120" r="36" className="f" />
          {SPOKES.map(({ x, y }, i) => (
            <g key={i}>
              <line x1="170" y1="120" x2={x} y2={y} className="g" />
              <circle cx={x} cy={y} r="20" className="b" />
            </g>
          ))}
        </>
      )}
    </svg>
  );
}

const STEPS = [
  ["Case ideation", "Collect the problems and opportunities your teams see."],
  ["Assessment", "Check data, infrastructure and readiness for each candidate."],
  ["Analysis", "Weigh value against effort and risk, then rank."],
  ["Strategy", "Set short and long-term tactical and strategic plans."],
];

export default function ServicesPage() {
  return (
    <div className="p-services">
      <section className="hero h-serv s-white">
        <Backdrop kind="mesh" seed={seed(0)} variant="right" className="vx-right" />
        <div className="wrap">
          <h1 className="sr">Services</h1>
          <Recommender />
        </div>
      </section>

      <Divider kind="steps" from="white" to="mist" />

      <section className="s s-mist grid-bg svc-s">
        <Backdrop kind="grid" seed={seed(1)} />
        <div className="wrap">
          <Head title="Four ways to work with us" lede="Engagements can start anywhere on this list and extend into the others." />
          <div className="stack">
            {SERVICES.map((s, i) => (
              <article key={s.id} className="svc" id={s.id} style={{ "--i": i } as CSSProperties}>
                <div className="svc-in">
                  <div>
                    <h3>{s.name}</h3>
                    <p>{s.text}</p>
                    <ul>{s.includes.map((x) => <li key={x}>{x}</li>)}</ul>
                    <SmartLink className="btn" href={live(s.path)}><span>Read the service page</span></SmartLink>
                  </div>
                  <Picture id={s.id} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Divider kind="signal" from="mist" to="ink" />

      <section className="s s-ink">
        <Backdrop kind="circuit" seed={seed(2)} />
        <div className="wrap">
          <Head title="How a strategy engagement runs" lede="Four steps that move from a long list of ideas to a funded plan." />
          <Seen as="ol" className="funnel">
            {STEPS.map(([title, text], i) => (
              <li key={title} style={{ "--w": `${100 - i * 14}%` } as CSSProperties}><div><h3>{title}</h3><p>{text}</p></div></li>
            ))}
          </Seen>
        </div>
      </section>

      <Divider kind="bell" from="ink" to="white" />

      <section className="s s-white">
        <Backdrop kind="mesh" seed={seed(3)} variant="left" className="vx-left" />
        <div className="wrap coe">
          <div>
            <h2>A centre of excellence you own</h2>
            <p>A data science centre of excellence combines three strands so projects keep shipping after our engagement ends.</p>
            <div className="row"><Button href="/contact">Plan your centre</Button></div>
          </div>
          <svg viewBox="0 0 520 460" role="img" aria-label="Strategy, solution building and team training overlap to form a centre of excellence">
            <g style={{ mixBlendMode: "multiply" }}><circle cx="260" cy="160" r="140" fill="#38627E" opacity=".78" /></g>
            <g style={{ mixBlendMode: "multiply" }}><circle cx="174" cy="304" r="140" fill="#AADEEF" opacity=".85" /></g>
            <g style={{ mixBlendMode: "multiply" }}><circle cx="346" cy="304" r="140" fill="#00B4D8" opacity=".85" /></g>
            <g fontWeight="700" fontSize="22" textAnchor="middle" fill="#fff">
              <text x="260" y="100">Strategy</text>
              <text x="105" y="350">Solutions</text>
              <text x="415" y="350">Training</text>
              <circle cx="260" cy="255" r="40" fill="#fff" />
              <text x="260" y="264" fill="#0F3147" fontSize="24">CoE</text>
            </g>
          </svg>
        </div>
      </section>

      <Divider kind="halftone" from="white" to="steel" />

      <section className="s s-steel dots-bg">
        <div className="wrap">
          <Head title="Courses and certification" lede="More than 25,000 leaders and professionals trained." />
          <div className="tickets">
            {TRAINING.map((t) => <SmartLink key={t.path} href={live(t.path)}><h3>{t.title}</h3><span>View the programme</span></SmartLink>)}
          </div>
        </div>
      </section>

      <Divider kind="ruler" from="steel" to="white" />

      <section className="s s-white">
        <div className="wrap">
          <dl className="nums">
            <div><dt>Clients</dt><dd>50+</dd></div>
            <div><dt>Professionals</dt><dd>120+</dd></div>
            <div><dt>Case studies</dt><dd>65+</dd></div>
            <div><dt>Working since</dt><dd>2014</dd></div>
          </dl>
        </div>
      </section>

      <Divider kind="contour" from="white" to="mist" />

      <section className="s s-mist">
        <Backdrop kind="mesh" seed={seed(4)} variant="right" className="vx-right" />
        <div className="wrap two-q">
          <h2>Before you ask</h2>
          <Accordion name="sq" items={[
            ["Can we hire you for one project only?", "Yes. Consulting engagements can target a single quick win or a single research question."],
            ["We do not know our use cases yet. Is that a problem?", "No. Strategy and blueprinting starts by finding the problems AI can solve."],
            ["Do you train non-technical leaders?", "Yes. Programmes include leadership seminars and workshops for executives as well as technical courses."],
            ["Who owns what gets built?", "Ownership and licensing are agreed in each engagement. Raise it in the first conversation."],
          ]} />
        </div>
      </section>

      <Divider kind="histogram" from="mist" to="steel" />

      <Cta title="Not sure which one fits?"
        body="Describe where you are in two sentences. We will suggest a first step."
        primary={{ label: "Talk to us", href: "/contact" }}
        secondary={{ label: "Browse case studies", href: "/case-studies" }}
        backdrop={<Backdrop kind="city" seed={seed(5)} />} />
    </div>
  );
}
