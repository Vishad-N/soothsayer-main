import { SURFACE, dividerMarkup, type DividerKind, type Surface } from "@/lib/art/dividers";
import { LearningCurve } from "./LearningCurve";
import { OnScreen } from "./OnScreen";

/** The transition from the section above (`from`) into the section below (`to`). */
export function Divider({ kind, from, to, flip = false }: { kind: DividerKind; from: Surface; to: Surface; flip?: boolean }) {
  const mirror = flip ? ' style="transform:scaleX(-1)"' : "";
  const markup = `<svg viewBox="0 0 1440 150" preserveAspectRatio="xMidYMax slice"${mirror}>${dividerMarkup(kind, from, to)}</svg>`;
  const divider = <OnScreen className={`dv dv-${kind}`} style={{ background: SURFACE[from] }} markup={markup} />;
  return kind === "learning" ? <LearningCurve>{divider}</LearningCurve> : divider;
}
