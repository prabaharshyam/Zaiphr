"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/hooks";

/**
 * Rolls a figure up from zero the first time it scrolls into view ("350+", "89.5%", "5 ms").
 * Server-renders the final value, so crawlers, no-JS and reduced-motion users see it as-is.
 * Values that don't start with a number ("Fortune 500", "Global") render unchanged.
 */
export function CountUp({ value, duration = 1600, className }: { value: string; duration?: number; className?: string }) {
  const m = value.match(/^([\d,]*\.?\d+)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!m || !el || prefersReducedMotion() || !("IntersectionObserver" in window)) return;
    const target = parseFloat(m[1].replace(/,/g, ""));
    const decimals = (m[1].split(".")[1] ?? "").length;
    const grouped = m[1].includes(",");
    const fmt = (n: number) =>
      (grouped ? n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) : n.toFixed(decimals)) + m[2];
    // Already on screen at load: leave the real value alone.
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    setText(fmt(0));
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - t0) / duration);
          const eased = 1 - Math.pow(1 - p, 4);
          setText(p < 1 ? fmt(target * eased) : value);
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      setText(value);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration]);

  if (!m) return <span className={className}>{value}</span>;
  return (
    <span className={className}>
      <span className="sr-only">{value}</span>
      <span aria-hidden className="tabular-nums">
        {text}
      </span>
    </span>
  );
}
