import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

type Props = Omit<ComponentPropsWithoutRef<"a">, "href"> & {
  href: string;
  /** Links to other sites open in a new tab unless this is false. */
  newTab?: boolean;
};

/** Pages of this site go through Next.js. Other sites open in a new tab. Everything else is a plain link. */
export function SmartLink({ href, children, newTab, ...rest }: Props) {
  /* files kept at their old addresses are not pages, so the router must not handle them */
  const file = /\.[a-z0-9]{2,5}([?#]|$)/i.test(href);
  const external = /^https?:/i.test(href);
  if (href.startsWith("/") && !file) {
    return <Link href={href} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>{children}</Link>;
  }
  const blank = newTab ?? external;
  return <a href={href} {...(blank ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>{children}</a>;
}
