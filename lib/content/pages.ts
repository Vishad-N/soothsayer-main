import pages from "@/content/pages.json";
import type { PageDoc } from "./page-types";

export const STATIC_PAGES = pages as unknown as PageDoc[];
export const pageAt = (path: string) => STATIC_PAGES.find((p) => p.path === path);

/** The branch of the site each page belongs to, for its breadcrumb. */
export function parentOf(path: string): { label: string; href: string } | null {
  if (/^\/(generative-ai|pattern-recognition|predictive-analytics|optimization|unstructured-data|text-analytics-nlp|computer-vision|iot-big-data|gen-ai-for-business-transformation|multilingual-virtual-assistant|solutions)$/.test(path)) {
    return { label: "Bespoke AI", href: "/bespoke-ai" };
  }
  if (/^\/(data-science-consulting|strategy-blueprint|research-and-development|corporate-training|artificial-intelligence|education-certification|blockchain|leadership-seminar)/.test(path)) {
    return { label: "Services", href: "/services" };
  }
  return null;
}

export const isLegal = (path: string) => /^\/(terms-conditions|privacy-policy|employee-referral-program)$/.test(path);
