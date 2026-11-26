import { industryMarkup, type SectorKey } from "@/lib/art/industry";

export function IndustryArt({ sector }: { sector: SectorKey }) {
  return <svg viewBox="0 0 400 480" aria-hidden="true" dangerouslySetInnerHTML={{ __html: industryMarkup(sector) }} />;
}
