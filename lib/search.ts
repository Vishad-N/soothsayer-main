import { CAPABILITIES, TRAINING } from "./data";
import { INDUSTRY_LINKS, PAGES } from "./routes";

export interface SearchEntry { title: string; href: string; kind: string }

const MORE_PAGES: [string, string][] = [
  ["ESG analytics", "/solutions"], ["Gen AI for business transformation", "/gen-ai-for-business-transformation"],
  ["Multilingual virtual assistant", "/multilingual-virtual-assistant"], ["AI consulting", "/data-science-consulting"],
  ["Strategy and blueprint", "/strategy-blueprint"], ["Research and development", "/research-and-development"],
  ["Corporate training", "/corporate-training"], ["Blog", "/blog"], ["Media", "/media"], ["Videos", "/videos"],
  ["Podcasts", "/podcasts"], ["Philanthropy", "/philanthropy"],
  ["Employee referral program", "/employee-referral-program"], ["Privacy policy", "/privacy-policy"],
  ["Terms and conditions", "/terms-conditions"],
];

const FIXED: readonly SearchEntry[] = [
  ...PAGES.map((p) => ({ title: p.label, href: p.href, kind: "Page" })),
  ...INDUSTRY_LINKS.map((l) => ({ title: l.name, href: l.href, kind: "Industry" })),
  ...CAPABILITIES.map((c) => ({ title: c.name, href: c.path, kind: "Capability" })),
  ...MORE_PAGES.map(([title, href]) => ({ title, href, kind: "Page" })),
  ...TRAINING.map((t) => ({ title: t.title, href: t.path, kind: "Training" })),
];

/** Every word typed has to appear in the title or the kind. `published` is what editors have added. */
export function search(published: readonly SearchEntry[], query: string, limit = 40) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return [...FIXED, ...published].filter((e) => {
    const text = `${e.title} ${e.kind}`.toLowerCase();
    return words.every((w) => text.includes(w));
  }).slice(0, limit);
}
