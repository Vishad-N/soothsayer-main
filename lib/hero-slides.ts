/* The six slides of the live site's home hero, in its order and words (read 1 December 2026), each with
   the page its "Learn more" opened (as this site addresses it). The wording is only broken into three
   lines here; change a word only when the client does. */
export interface Slide { lines: [string, string, string]; href: string }

export const SLIDES: readonly Slide[] = [
  { lines: ["Explain the unknown.", "Predict the future.", "Optimize your business."], href: "/services" },
  { lines: ["Lead your enterprise to", "the next level by", "unleashing Generative AI"], href: "/gen-ai-for-business-transformation" },
  { lines: ["Build ROI driven", "solutions that work", "and get utilized"], href: "/bespoke-ai" },
  { lines: ["Design Data Science", "roadmaps", "& solutions"], href: "/strategy-blueprint" },
  { lines: ["Leverage our decades", "of experience", "in Data Science"], href: "/data-science-consulting" },
  { lines: ["Get started on", "the Data Science", "journey"], href: "/contact" },
];

export const sentence = (slide: Slide) => slide.lines.join(" ");
