import type { Metadata } from "next";
import { IBM_Plex_Mono, Source_Serif_4 } from "next/font/google";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AskForm } from "@/components/preview/AskForm";
import { CapabilityBento } from "@/components/preview/CapabilityBento";
import { LiveHero } from "@/components/preview/LiveHero";
import { StickyTalk } from "@/components/preview/StickyTalk";
import { Accordion } from "@/components/ui/Accordion";
import { CASES } from "@/lib/data";
import { OPTIONS, isOption } from "@/lib/preview";
import "./preview.css";

const serif = Source_Serif_4({ subsets: ["latin"], weight: "400", variable: "--p-serif", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "600"], variable: "--p-mono", display: "swap" });

const FAQ: [string, string][] = [
  ["What does Soothsayer Analytics do?", "We are a data science consulting firm that designs, develops and deploys machine learning and AI solutions end to end."],
  ["Do you only advise, or do you build?", "Both. Engagements run from strategy and blueprints to research, model building, applications and production operations."],
  ["Where can our solution run?", "We work across major cloud platforms and on-premise infrastructure. AuGENT is deployed into your own cloud."],
  ["We are just starting. Where should we begin?", "A strategy engagement identifies problems AI can solve, assesses your data and infrastructure and ranks use cases."],
];

interface Props { params: Promise<{ option: string }> }

export const dynamicParams = false;

export const generateStaticParams = () => Object.keys(OPTIONS).map((option) => ({ option }));

/* for the client to review, not for search engines */
export const metadata: Metadata = {
  title: "Landing page redesign preview | Soothsayer Analytics",
  robots: { index: false, follow: false },
};

export default async function PreviewPage({ params }: Props) {
  const { option } = await params;
  if (!isOption(option)) notFound();
  const copy = OPTIONS[option];

  return (
    <div className={`p-preview ${serif.variable} ${mono.variable}`}>
      <LiveHero lines={copy.hero} cases={CASES.length} />

      <section className="pv-paper" id="capabilities">
        <div className="pv-wrap">
          <h2>{copy.capabilities}</h2>
          <CapabilityBento />
          <p className="pv-note">Tile demos are illustrative.</p>
        </div>
      </section>

      <section className="pv-close" id="ask">
        <div className="pv-wrap">
          <h2>{copy.close}</h2>
          <AskForm />
          <div className="pv-faq">
            <h3>Common questions</h3>
            <Accordion name="pv-faq" items={FAQ} />
          </div>
        </div>
      </section>

      <nav className="pv-options" aria-label="Headline options for review">
        <span>Redesign preview. Headline option:</span>
        {Object.keys(OPTIONS).map((key) => (
          <Link key={key} href={`/preview/${key}`} aria-current={key === option ? "page" : undefined}>{key.toUpperCase()}</Link>
        ))}
      </nav>

      <StickyTalk target="ask" after="hero-actions" />
    </div>
  );
}
