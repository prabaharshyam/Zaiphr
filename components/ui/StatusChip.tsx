"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/utils";

/** A small status pill whose label cycles with a shimmer ("Ingesting…" → "Evaluating…"). */
export function StatusChip({ steps, interval = 2400, className }: { steps: string[]; interval?: number; className?: string }) {
  const [i, setI] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % steps.length), interval);
    return () => window.clearInterval(id);
  }, [steps.length, interval, reduced]);
  return (
    <span className={cn("label-mono inline-flex items-center gap-2 rounded-full border border-line-strong px-3 py-1 text-[0.6rem] text-text", className)}>
      <span aria-hidden className="relative flex h-1.5 w-1.5">
        <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-60" />
        <span className="relative h-1.5 w-1.5 rounded-full bg-accent" />
      </span>
      <span key={i} className="swap-in shimmer">
        {steps[i]}
      </span>
    </span>
  );
}
