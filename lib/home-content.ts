/* The wording of the home page below the hero, word for word from soothsayeranalytics.com as read on
   1 December 2026. The redesign changes how it looks, never what it says: the odd spellings
   ("nota slogan", "Al's Impact", "Dr Lloyd colegrove", "Forecasting to Fulfillment") are the live
   site's. Change a line here only when the client changes it. */
import { CAPABILITIES, CLIENTS_AMERICAS, CLIENTS_EMEA, type Capability } from "./data";

export type Item = [title: string, text: string];

/* every client logo the live home page shows, in its alphabetical order */
export const HOME_CLIENTS: readonly string[] = [...CLIENTS_AMERICAS, ...CLIENTS_EMEA]
  .map((name) => (name === "American Signature" ? "American Signature Furniture" : name))
  .sort((a, b) => a.localeCompare(b));

/* names and descriptions as the home page prints them; ids and paths are the site's own */
const CAPABILITY_COPY: Record<string, Item> = {
  "generative-ai": ["Generative AI", "We deploy custom-tuned GenAI solutions with Agentic AI, Advanced RAG, and autonomous agents that automate workflows, boost productivity, and deliver intelligent, context-rich experiences & dynamic decision making."],
  pattern: ["Pattern Recognition", "Identify & analyze patterns within data to uncover insights, trends, and anomalies—enhancing decision-making and strategic planning."],
  predictive: ["Predictive Analytics", "Leverage historical data and machine learning to forecast future outcomes and trends, enabling proactive strategies and risk management."],
  optimization: ["Optimization", "Maximize efficiency and performance by applying AI algorithms to improve processes, resource allocation, and overall operational effectiveness."],
  unstructured: ["Unstructured Data", "Extract meaningful insights from unstructured data sources such as text, images, and videos, turning raw information into valuable business intelligence."],
  nlp: ["Text Analytics & NLP", "Analyze and interpret textual data using natural language processing to gain insights, understand sentiment, and automate language-based tasks."],
  vision: ["Computer Vision", "Utilize AI to interpret and analyze visual information from images and videos, supporting applications like object recognition, quality control, and more."],
  iot: ["IoT & Big Data", "Harness the power of IoT devices and big data analytics to monitor, analyze, and optimize operations across connected systems and vast data sets."],
};

export const HOME_CAPABILITIES: readonly Capability[] = CAPABILITIES.map((c) => {
  const [name, summary] = CAPABILITY_COPY[c.id];
  return { ...c, name, summary };
});

export const BESPOKE: readonly Item[] = [
  ["Customized Development", "Tailor-made AI solutions that align with your specific business goals and requirements."],
  ["ROI Focused", "Emphasis on delivering high returns on investment through strategic AI applications."],
  ["Seamless Integration", "Ensure that AI systems are smoothly integrated and fully utilized within your existing processes."],
];

export const STRATEGY: readonly Item[] = [
  ["Data-Driven Strategy", "Develop and implement strategies based on thorough data analysis and insights."],
  ["Long-Term Roadmaps", "Design detailed, multi-year plans to guide Data Science initiatives and address evolving challenges."],
  ["Solution Architecture", "Construct scalable and effective frameworks to solve complex AI-related problems."],
];

export const DOCUMENT_STEPS: readonly Item[] = [
  ["Intelligent Ingestion", "Automated real-time document capture"],
  ["Smart Classification", "Adaptive AI document categorization"],
  ["Context-Aware Extraction", "Accurate GenAI driven field-level data parsing"],
  ["Validation or Processing", "Custom post processing and workflows"],
  ["ERP Integration", "Seamless system-ready data output"],
];

export const RESPONSIBLE: readonly [letter: string, name: string, text: string][] = [
  ["D", "Data", "Curated, labeled, bias-aware datasets"],
  ["A", "Architecture", "Efficient, purpose-built systems"],
  ["R", "Responsibility", "Clear ownership and oversight"],
  ["W", "Workflow", "Embedded escalation and feedback"],
  ["I", "Integration", "Interpretable, human-centered AI"],
  ["N", "Nexus", "Cultural fluency and responsible adoption"],
];

export const EPISODES: readonly { title: string; guest: string; role: string; href: string }[] = [
  { title: "AI, Personalized Learning, and the Future of Work", guest: "Dr. Soumitra Dutta", role: "Dean, Saïd Business School, University of Oxford", href: "https://www.youtube.com/watch?v=krfml0ePDzU&list=PL-U2olRYqY_-f_Mnh7leX-ALjyVFzlksx&index=19" },
  { title: "Sports Analytics: Beyond the Box Score", guest: "Paul Bessire", role: "Chief Data Officer, Coterie Insurance", href: "https://www.youtube.com/watch?v=RSIpfbiC8Ug" },
  { title: "Al's Impact & The Regulatory Response", guest: "Julian Morris", role: "Senior Fellow, Reason Foundation, Senior Scholar, ICLE", href: "https://www.youtube.com/watch?v=esevuq0zR4M&feature=youtu.be" },
  { title: "AI in Chemical Manufacturing", guest: "Dr Lloyd colegrove", role: "Director, Data Services & Fundamental Problem Solving, Dow Chemical (retired)", href: "https://www.youtube.com/watch?v=i9s4V7prMOA&feature=youtu.be" },
];
