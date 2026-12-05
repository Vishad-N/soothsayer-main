/* The six industry pages: the copy from the client document joined to the choices about how each is shown. */
import type { DividerKind } from "./art/dividers";
import type { SectorKey } from "./art/industry";
import { caseHref, type CaseStudy } from "./data";
import { INDUSTRY_COPY, type IndustryCopy } from "./industry-copy";

export interface Story { sector?: string; headline: string; body?: string; href?: string }
/** A story before its case study has been looked up. */
type PlannedStory = Omit<Story, "headline" | "href"> & { headline?: string; slug?: string };

export interface Industry extends Omit<IndustryCopy, "stories"> {
  href: string;
  /** Picks the line drawing on the hub and the diagram in the hero. */
  key: SectorKey;
  /** The divider under the hero, so neighbouring pages do not open the same way. */
  divider: DividerKind;
  /** The document calls the bullets capability categories, except where they report results. */
  bullets: "capabilities" | "results";artLabel: string;
  /** The words picked out in a headline that has no second sentence. They must end the headline. */
  mark?: string;
  stories: PlannedStory[];
}

/* The document marks its stories as candidates to be confirmed and linked. Only the stories whose subject
   plainly matches a study in the library are linked; confirm these and add the rest when they are agreed. */
const STORY_LINKS: Record<string, string> = {
  "energy/Transmission": "ai-driven-dynamic-grid-stability-check-for-a-large-power-utility",
  "retail/Food Distribution": "demand-forecasting-for-a-large-distributor-of-school-meals",
  "insurance/Auto Claims Fraud": "fake-proof-of-purchase-detection-for-a-large-auto-service-provider",
};

/* The document gives no stories for Manufacturing ("Show case studies here"), so these are existing
   library studies, one or two for each of the areas the page describes. */
const MANUFACTURING_STUDIES = [
  "acetylene-slippage-optimization-for-an-olefin-plant-through-real-time-monitoring-and-predictive-analytics",
  "mro-spare-parts-deduplication-for-a-multinational-chemical-manufacturer",
  "deep-learning-vision-based-quality-inspection-for-a-leading-appliance-manufacturer",
  "ai-based-comprehensive-brake-rotor-degradation-assessment-crack-detection-using-computer-vision-for-automotive-testing",
  "predicting-optimum-parameters-for-straightening-machines-for-manufacturing-oil-drilling-pipes",
  "multilingual-legal-assistance-chatbot-for-largest-system-supplier-for-food-beverage-and-pharmaceutical-sectors",
];

type Look = Pick<Industry, "key" | "divider" | "bullets" | "artLabel" | "mark">;

const LOOKS: Record<string, Look> = {
  manufacturing: { key: "mfg", divider: "signal", bullets: "results", mark: "better decisions.", artLabel: "Diagram: a process reading is forecast to cross its limit, giving warning ahead of time." },
  energy: { key: "energy", divider: "network", bullets: "capabilities", artLabel: "Diagram: many grid cases are screened and a few are set aside for an engineer to review." },
  retail: { key: "retail", divider: "histogram", bullets: "capabilities", mark: "reaches the shelf.", artLabel: "Diagram: a demand forecast with its range, compared with last year's plan." },
  finance: { key: "finance", divider: "steps", bullets: "capabilities", mark: "reaches the ledger.", artLabel: "Diagram: incoming documents are matched to the ledger and the one that disagrees goes to a person." },
  insurance: { key: "ins", divider: "halftone", bullets: "capabilities", mark: "reaches the claim file.", artLabel: "Diagram: documents in different formats are assembled into one checked file, then routed." },
  healthcare: { key: "health", divider: "contour", bullets: "results", mark: "reaches the care team.", artLabel: "Diagram: record system logs become a view of where clinical time goes." },
};

export const INDUSTRY_PAGES: readonly Industry[] = INDUSTRY_COPY.map((copy) => ({
  ...copy,
  ...LOOKS[copy.slug],
  href: `/industries/${copy.slug}`,
  stories: copy.slug === "manufacturing"
    ? MANUFACTURING_STUDIES.map((slug) => ({ slug }))
    : copy.stories.map((s) => ({ ...s, slug: STORY_LINKS[`${copy.slug}/${s.sector}`] })),
}));

/** Joins each story to its case study. A story with no words of its own needs a published study. */
export const storiesFor = (industry: Industry, cases: readonly CaseStudy[]): Story[] =>
  industry.stories.flatMap(({ slug, headline, ...story }) => {
    const found = slug ? cases.find((c) => c.slug === slug) : undefined;
    const title = headline ?? found?.title;
    return title ? [{ ...story, headline: title, href: found ? caseHref(found.slug) : undefined }] : [];
  });

export const industryBySlug = (slug: string) => INDUSTRY_PAGES.find((i) => i.slug === slug);
