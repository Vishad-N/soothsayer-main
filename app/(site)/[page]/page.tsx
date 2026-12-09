/* The pages carried over from the old site, each at its old address. Their wording is in content/pages.json. */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CapabilityArt } from "@/components/bespoke/CapabilityArt";
import { ConsultingSections, readConsulting } from "@/components/consulting/ConsultingSections";
import { PageHero } from "@/components/content/PageHero";
import { RichText } from "@/components/content/RichText";
import { Section } from "@/components/content/Sections";
import { Cta } from "@/components/Cta";
import { Divider } from "@/components/Divider";
import { GenAiSections, readGenAi } from "@/components/gen-ai/GenAiSections";
import { OnScreen } from "@/components/OnScreen";
import { EnquirySection } from "@/components/forms/EnquirySection";
import { EnquiryAside } from "@/components/predictive/EnquiryAside";
import { Examples } from "@/components/predictive/Examples";
import { OutcomeBoard } from "@/components/predictive/OutcomeBoard";
import { StrategySections, readStrategy } from "@/components/strategy/StrategySections";
import { AssistantSections, readAssistant } from "@/components/assistant/AssistantSections";
import { Button } from "@/components/ui/Button";
import { ASSISTANT_ART } from "@/lib/art/assistant";
import { CONSULTING_ART } from "@/lib/art/consulting";
import { GEN_AI_ART } from "@/lib/art/gen-ai";
import { BLUEPRINT_ART } from "@/lib/art/strategy";
import { getCases } from "@/lib/content";
import { isLegal, pageAt, parentOf, STATIC_PAGES } from "@/lib/content/pages";
import type { PageSection } from "@/lib/content/page-types";
import type { Block } from "@/lib/content/types";
import { CAPABILITIES } from "@/lib/data";
import "@/app/content.css";
import "@/components/predictive/predictive.css";
import "@/components/content/feature.css";
import "@/components/consulting/consulting.css";
import "@/components/gen-ai/gen-ai.css";
import "@/components/strategy/strategy.css";
import "@/components/assistant/assistant.css";

interface Props { params: Promise<{ page: string }> }

export const dynamicParams = false;
export const generateStaticParams = () => STATIC_PAGES.map((p) => ({ page: p.path.slice(1) }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const doc = pageAt(`/${(await params).page}`);
  if (!doc) return {};
  return { title: doc.seoTitle || `${doc.title} | Soothsayer Analytics`, description: doc.seoDescription || undefined };
}

const TITLES: Record<string, string> = {
  /* the old page's heading was set in capitals one word at a time */
  "/blockchain-for-cxos-workshop": "Blockchain for CXOs Workshop",
  "/podcasts": "SoothSight Podcast",
};

/** A short opening paragraph moves up under the page title. */
function lift(sections: PageSection[]): { lede?: string; rest: PageSection[] } {
  const [first, ...others] = sections;
  if (first?.type !== "text") return { rest: sections };
  const at = first.blocks.findIndex((b) => b._type === "block" && b.style === "normal" && !b.listItem);
  const block = first.blocks[at] as Extract<Block, { _type: "block" }> | undefined;
  const text = block?.children.map((c) => c.text).join("") ?? "";
  if (!block || at > 0 || block.markDefs.length || text.length > 320) return { rest: sections };
  const blocks = first.blocks.filter((_, i) => i !== at);
  return { lede: text, rest: blocks.length ? [{ ...first, blocks }, ...others] : others };
}

const plainText = (blocks: Block[]) =>
  blocks.flatMap((b) => (b._type === "block" ? b.children.map((c) => c.text).join("") : [])).join(" ");

export default async function ContentPage({ params }: Props) {
  const path = `/${(await params).page}`;
  const doc = pageAt(path);
  if (!doc) notFound();

  const cases = await getCases();
  const legal = isLegal(path);
  const parent = parentOf(path);
  const capability = CAPABILITIES.find((c) => c.path === path);
  const title = TITLES[path] ?? doc.title;
  const { lede, rest } = legal ? { lede: undefined, rest: doc.sections } : lift(doc.sections);
  const seed = STATIC_PAGES.indexOf(doc) * 37 + 2300;
  /* this page has its own hero diagram, and draws the examples in its text in place of the old picture */
  const predictive = path === "/predictive-analytics";
  /* these pages have their own arrangement of the same words, and a drawing in their hero */
  const genai = path === "/gen-ai-for-business-transformation" ? readGenAi(doc) : null;
  const strategy = path === "/strategy-blueprint" ? readStrategy(doc) : null;
  const consulting = path === "/data-science-consulting" ? readConsulting(doc) : null;
  const assistant = path === "/multilingual-virtual-assistant" ? readAssistant(doc) : null;
  const feature = genai ?? strategy ?? consulting ?? assistant;
  const featureArt = genai ? GEN_AI_ART : strategy ? BLUEPRINT_ART : assistant ? ASSISTANT_ART : CONSULTING_ART;

  return (
    <div className={`p-content${legal ? " p-legal" : ""}${predictive ? " p-predictive" : ""}${feature ? " p-feature" : ""}${genai ? " p-genai" : ""}${strategy ? " p-strategy" : ""}${consulting ? " p-consult" : ""}${assistant ? " p-assistant" : ""}`}>
      <PageHero title={title} seed={seed} lede={feature ? feature.lede : lede}
        crumbs={[{ label: "Home", href: "/" }, ...(parent ? [parent] : []), { label: title }]}
        art={predictive ? <OutcomeBoard /> : feature ? <OnScreen className={genai ? "feature-stage ga-stage" : "feature-stage"} markup={featureArt} /> : capability && <CapabilityArt id={capability.id} />}>
        {(predictive || feature) && <div className="ph-actions"><Button href="#enquire" kind="sky">Talk to us</Button></div>}
      </PageHero>

      <Divider kind={legal ? "ruler" : "signal"} from="deep" to="white" />

      {assistant ? <AssistantSections data={assistant} /> : genai ? <GenAiSections data={genai} /> : strategy ? <StrategySections data={strategy} /> : consulting ? <ConsultingSections data={consulting} /> : legal ? (
        <section className="s s-white">
          <div className="wrap">
            {doc.sections.map((s) => (s.type === "text" ? <RichText key={s.blocks[0]?._key} blocks={s.blocks} className="pc-read" /> : null))}
          </div>
        </section>
      ) : (
        rest.map((s, i) => {
          const words = predictive && i === 0 && s.type === "text" ? plainText(s.blocks) : "";
          return words
            ? <Examples key={i} paragraph={words} />
            : <Section key={i} section={s} index={i} cases={cases} path={path} />;
        })
      )}

      {doc.hasForm ? (
        <EnquirySection from={title} className={predictive ? "pa-enquiry" : undefined} aside={predictive && <EnquiryAside />} />
      ) : !legal && (
        <Cta title="Tell us what you want to predict, explain or improve"
          primary={{ label: "Talk to us", href: "/contact" }} />
      )}
    </div>
  );
}
