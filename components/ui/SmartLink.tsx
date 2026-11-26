import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

type Props = Omit<ComponentPropsWithoutRef<"a">, "href"> & { href: string };

/** Routes go through Next.js, other sites open in a new tab, everything else is a plain anchor. */
export function SmartLink({ href, children, ...rest }: Props) {
  if (href.startsWith("/")) return <Link href={href} {...rest}>{children}</Link>;
  if (href.startsWith("http")) return <a href={href} target="_blank" rel="noopener" {...rest}>{children}</a>;
  return <a href={href} {...rest}>{children}</a>;
}
