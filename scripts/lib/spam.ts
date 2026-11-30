/** Words and scripts that do not belong on this site. A hit sends the page to a person for review. */
export const SPAM_TERMS =
  /\b(casino|betting|jackpot|judi|togel|gacor|sbobet|sportsbook|bet365|1xbet|poker|roulette|viagra|cialis|porn|escort|maxwin|slot online|slot88)\b/gi;

/** Cyrillic, Hebrew, Arabic, Thai, Japanese, Chinese and Korean. The site is written in English. */
export const FOREIGN_SCRIPT = /[Ѐ-ӿ֐-׿؀-ۿ฀-๿぀-ヿ一-鿿가-힯]/g;

export function spamHits(text: string): string[] {
  const hits = new Set((text.match(SPAM_TERMS) ?? []).map((w) => w.toLowerCase()));
  const foreign = text.match(FOREIGN_SCRIPT);
  if (foreign) hits.add(`foreign-language text (${foreign.length} characters)`);
  return [...hits];
}
