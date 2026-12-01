"use client";

import Link, { type LinkProps } from "next/link";
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";
import { isExternal } from "@/lib/utils";

type Props = LinkProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> & { children: ReactNode };

/** Drop-in replacement for next/link (external URLs open in a new tab). */
export function TransitionLink({ href, onClick, children, target, ...rest }: Props) {
  const url = typeof href === "string" ? href : (href.pathname ?? "/");

  if (isExternal(url)) {
    return (
      <a
        href={url}
        target={target ?? "_blank"}
        rel="noopener noreferrer"
        onClick={onClick}
        {...rest}
      >
        {children}
      </a>
    );
  }

  // Minimal motion: no page-wipe transition, just standard client-side navigation.
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
  };

  return (
    <Link href={href} onClick={handle} target={target} {...rest}>
      {children}
    </Link>
  );
}
