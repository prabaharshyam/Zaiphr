"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { TransitionLink } from "./TransitionLink";
import { Magnetic } from "./Magnetic";

type Variant = "primary" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

interface Props {
  children: ReactNode;
  href?: string;
  /** Open href in a new tab as a plain link (for other sites). */
  external?: boolean;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: Variant;
  size?: Size;
  magnetic?: boolean;
  arrow?: boolean;
  className?: string;
  disabled?: boolean;
  "aria-label"?: string;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-signature text-signature-ink hover:brightness-95",
  ghost: "glass text-text hover:border-line-strong hover:bg-surface-2",
  outline: "border border-line-strong text-text hover:border-accent hover:text-accent",
};
const sizes: Record<Size, string> = {
  sm: "h-10 pl-4 pr-1.5 text-[0.8rem] gap-3",
  md: "h-12 pl-5 pr-2 text-sm gap-4",
  lg: "h-14 pl-7 pr-2 text-base gap-5",
};

function Arrow({ size }: { size: Size }) {
  const dim = size === "sm" ? "h-7 w-7" : size === "md" ? "h-8 w-8" : "h-10 w-10";
  return (
    <span
      aria-hidden
      className={cn(
        "grid shrink-0 place-items-center rounded-full [background:color-mix(in_oklab,currentColor_12%,transparent)]",
        dim,
      )}
    >
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        <path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    </span>
  );
}

export function Button({
  children,
  href,
  external = false,
  onClick,
  type = "button",
  variant = "primary",
  size = "md",
  magnetic = false,
  arrow = true,
  className,
  disabled,
  ...aria
}: Props) {
  const classes = cn(
    "group relative inline-flex items-center rounded-full font-medium tracking-[-0.01em] whitespace-nowrap",
    "transition-[background-color,border-color,color,box-shadow] duration-300",
    "disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    !arrow && "pr-5",
    className,
  );
  const inner = (
    <>
      <span>{children}</span>
      {arrow && <Arrow size={size} />}
    </>
  );

  const el = href && external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...aria}>
      {inner}
    </a>
  ) : href ? (
    <TransitionLink href={href} className={classes} {...aria}>
      {inner}
    </TransitionLink>
  ) : (
    <button type={type} onClick={onClick} className={classes} disabled={disabled} {...aria}>
      {inner}
    </button>
  );

  return magnetic ? <Magnetic>{el}</Magnetic> : el;
}
