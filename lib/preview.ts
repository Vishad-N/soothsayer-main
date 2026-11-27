/* The three screens of the landing page redesign that go to the client first: hero, capabilities and close.
   Every headline here is a proposal. The grouping of the eight capabilities also needs the client's approval. */
import type { TriptychLabels } from "./canvas/triptych";
import type { IndustryKey } from "./data";

export type OptionKey = "a" | "b";

export interface HeadlineOption {
  hero: [verb: string, line: string][];
  capabilities: string;
  close: string;
}

/** Option A is the wording in the redesign plan. Option B is the alternative to compare it with. */
export const OPTIONS: Record<OptionKey, HeadlineOption> = {
  a: {
    hero: [["Explain", "Explain the unknown."], ["Predict", "Predict the future."], ["Optimize", "Optimize your business."]],
    capabilities: "What do you need to know next?",
    close: "Which decision do you want to make better?",
  },
  b: {
    hero: [["Explain", "See why it happened."], ["Predict", "See what comes next."], ["Optimize", "Choose what to do."]],
    capabilities: "Start with the question, then pick the tool.",
    close: "Bring us one decision.",
  },
};

export const isOption = (value: string): value is OptionKey => value === "a" || value === "b";

/** What the chart's axes and drivers are called for each industry. All of it is illustrative.
    Driver names are 13 characters at most, so they fit beside the chart on a phone. */
export const HERO_INDUSTRIES: readonly { name: string; labels: TriptychLabels }[] = [
  { name: "Manufacturing", labels: {
    axes: [["Furnace temperature", "Scrap rate"], ["Time", "Demand"], ["Cost", "Throughput"]],
    drivers: ["Temperature", "Line speed", "Supplier lot", "Shift"],
  } },
  { name: "Retail", labels: {
    axes: [["Discount depth", "Units sold"], ["Time", "Item demand"], ["Stock cost", "Fill rate"]],
    drivers: ["Price", "Promotion", "Season", "Weather"],
  } },
  { name: "Energy", labels: {
    axes: [["Temperature", "Load"], ["Time", "Price"], ["Cost", "Reliability"]],
    drivers: ["Weather", "Gas price", "Day type", "Outages"],
  } },
];

/** The eight capabilities under the three verbs, by id. */
export const VERB_GROUPS: readonly { verb: string; question: string; ids: string[] }[] = [
  { verb: "Explain", question: "What is going on, and why?", ids: ["pattern", "nlp", "unstructured", "vision"] },
  { verb: "Predict", question: "What is likely to happen?", ids: ["predictive", "iot"] },
  { verb: "Optimize", question: "What should we do about it?", ids: ["optimization", "generative-ai"] },
];

export const ASK_INDUSTRIES: readonly [key: IndustryKey, label: string][] = [
  ["mfg", "Manufacturing"],
  ["retail", "Supply chain and retail"],
  ["ins", "Insurance"],
  ["energy", "Energy and utilities"],
  ["health", "Healthcare"],
  ["cross", "Something else"],
];
