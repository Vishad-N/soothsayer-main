import type { ReactNode } from "react";
import { SmartLink } from "./SmartLink";

export type ButtonKind = "solid" | "sky" | "line";

/** The liquid pill button. The fill rises on hover (see .btn in globals.css). */
export function Button({ href, kind = "solid", newTab, children }: { href: string; kind?: ButtonKind; newTab?: boolean; children: ReactNode }) {
  return (
    <SmartLink className={`btn btn-${kind}`} href={href} newTab={newTab}>
      <span>{children}</span>
    </SmartLink>
  );
}
