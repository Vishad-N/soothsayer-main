/**
 * Choices made for this design that the old site does not hold: which capability a case study shows,
 * and the departure board labels and order of the jobs. Used once, by the migration.
 */
import type { JobDoc } from "../lib/content/types.ts";

/* fragments of slugs that show each capability, as on /bespoke-ai */
export const CAPABILITY_SEED: Record<string, string[]> = {
  "generative-ai": ["enterprise-chat-gpt", "fine-tuned-llm", "multilingual-legal"],
  pattern: ["customer-segmentation-for-an-mro", "detecting-duplicate", "patient-clustering"],
  predictive: ["electricity-and-gas", "item-demand", "multivariate-revenue"],
  optimization: ["vehicle-scheduling", "ship-from-store", "inventory-optimization"],
  unstructured: ["unstructured-report", "ai-powered-invoice", "cognitive-automation"],
  nlp: ["mining-emails", "technician-notes", "confounding-characteristics"],
  vision: ["vision-based-quality", "brake-rotor", "fake-proof"],
  iot: ["big-data-environment", "grid-stability", "acetylene"],
};

/* board labels are 24 characters at most; the order is the order on the careers page */
export const JOB_SEED: readonly [slug: string, board: string, group: JobDoc["group"]][] = [
  ["prompt-engineer-michigan", "PROMPT ENGINEER", "Michigan"],
  ["data-scientist", "DATA SCIENTIST", "Michigan"],
  ["ai-intern-hyderabad", "AI INTERN", "India"],
  ["junior-ai-engineer", "JUNIOR AI ENGINEER", "India"],
  ["data-engineer", "DATA ENGINEER", "India"],
  ["data-engineer-hyderabad", "DATA ENGINEER", "India"],
  ["data-scientist-machine-learning-engineer-hyderabad", "VISION ML ENGINEER", "India"],
  ["senior-cloud-engineer", "SENIOR CLOUD ENGINEER", "India"],
  ["senior-gen-ai-engineer", "SENIOR GEN AI ENGINEER", "India"],
  ["senior-full-stack-ai-engineer", "SR FULL STACK AI ENG", "India"],
  ["senior-ai-scientist-ml-data-engineering-focus", "SENIOR AI SCIENTIST", "India"],
  ["delivery-lead-aiml-practice", "AI DELIVERY LEAD", "India"],
  ["mid-level-full-stack-developer-generative-ai-applications", "FULL STACK DEVELOPER", "India"],
  ["generative-aillm-engineer", "GEN AI LLM ENGINEER", "India"],
  ["senior-azure-full-stack-engineer-generative-ai-applications", "SR AZURE FULL STACK", "India"],
  ["senior-azure-full-stack-engineer-front-end", "SR AZURE FRONT END", "India"],
  ["senior-azure-devops-engineer-iac", "SR AZURE DEVOPS", "India"],
  ["technical-proposal-writer", "PROPOSAL WRITER", "India"],
  ["sales-representative-AI-solutions", "AI SALES REP", "UAE"],
  ["sr-power-bi-developer", "SR POWER BI DEVELOPER", "Offshore"],
  ["cloud-big-data-architect-full-time", "BIG DATA ARCHITECT", "Offshore"],
];
