import { CAPABILITIES, CASES, TRAINING, caseUrl, live } from "./data";
import { INDUSTRY_LINKS, PAGES } from "./routes";

export interface SearchEntry { title: string; href: string; kind: string }

const LIVE_PAGES: [string, string][] = [
  ["ESG analytics", "/solutions"], ["Gen AI for business transformation", "/gen-ai-for-business-transformation"],
  ["Multilingual virtual assistant", "/multilingual-virtual-assistant"], ["AI consulting", "/data-science-consulting"],
  ["Strategy and blueprint", "/strategy-blueprint"], ["Research and development", "/research-and-development"],
  ["Corporate training", "/corporate-training"], ["Blog", "/blog"], ["Media", "/media"], ["Videos", "/videos"],
  ["Podcasts", "/podcasts"], ["Events", "/events"], ["Philanthropy", "/philanthropy/"],
  ["Employee referral program", "/employee-referral-program"], ["Privacy policy", "/privacy-policy"],
  ["Terms and conditions", "/terms-conditions"],
];

const INDEX: readonly SearchEntry[] = [
  ...PAGES.map((p) => ({ title: p.label, href: p.href, kind: "Page" })),
  ...INDUSTRY_LINKS.map((l) => ({ title: l.name, href: l.href, kind: "Industry" })),
  ...CAPABILITIES.map((c) => ({ title: c.name, href: `/bespoke-ai#${c.id}`, kind: "Capability" })),
  ...LIVE_PAGES.map(([title, path]) => ({ title, href: live(path), kind: "Live page" })),
  ...TRAINING.map((t) => ({ title: t.title, href: live(t.path), kind: "Training" })),
  ...CASES.map((c) => ({ title: c.title, href: caseUrl(c.slug), kind: "Case study" })),
];

/** Every word typed has to appear in the title or the kind. */
export function search(query: string, limit = 40) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return INDEX.filter((e) => {
    const text = `${e.title} ${e.kind}`.toLowerCase();
    return words.every((w) => text.includes(w));
  }).slice(0, limit);
}
