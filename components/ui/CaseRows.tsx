import { INDUSTRIES, caseHref, type CaseStudy } from "@/lib/data";
import { ArrowIcon } from "./ArrowIcon";
import { SmartLink } from "./SmartLink";

/** List items for a `<ul className="rows">`. */
export function CaseRows({ cases, withTag = false, isHidden }: {
  cases: readonly CaseStudy[];
  withTag?: boolean;
  /** Only for use from a client component. */
  isHidden?: (c: CaseStudy) => boolean;
}) {
  return cases.map((c) => (
    <li key={c.slug} data-ind={c.industry} hidden={isHidden?.(c)}>
      <SmartLink href={caseHref(c.slug)}>
        <span>{c.title}</span>
        {withTag && <em>{INDUSTRIES[c.industry].name}</em>}
        <ArrowIcon />
      </SmartLink>
    </li>
  ));
}
