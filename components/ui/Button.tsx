import type { ReactNode } from "react";
import { SmartLink } from "./SmartLink";

export type ButtonKind = "solid" | "sky" | "line";

/** The liquid pill button. The fill rises on hover (see .btn in globals.css). */
export function Button({ href, kind = "solid", children }: { href: string; kind?: ButtonKind; children: ReactNode }) {
  return (
    <SmartLink className={`btn btn-${kind}`} href={href}>
      <span>{children}</span>
    </SmartLink>
  );
}
