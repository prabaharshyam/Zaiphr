"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { useFloating } from "@/lib/use-floating";
import { cn } from "@/lib/utils";

/**
 * A small bar that keeps "Book a strategy call" one tap away for the whole page. It names the
 * section on screen, and steps aside in the hero and at the end, where the same button is in view.
 */
export function Dock() {
  const [label, setLabel] = useState("");
  const fill = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>("[data-dock]")];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setLabel((e.target as HTMLElement).dataset.dock ?? "");
      },
      { rootMargin: "-55% 0px -44% 0px" },
    );
    sections.forEach((s) => io.observe(s));

    let raf = 0;
    const draw = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (fill.current) fill.current.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const clear = useFloating();
  const shown = label !== "" && clear;
  return (
    <div
      inert={!shown}
      className={cn(
        "theme-dark fixed bottom-4 left-4 z-[60] overflow-hidden rounded-full border border-line-strong bg-bg/85 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.7)] backdrop-blur-xl transition-[opacity,translate] duration-500 ease-[var(--ease-out)] md:bottom-6 md:left-1/2 md:-translate-x-1/2",
        shown ? "opacity-100" : "pointer-events-none translate-y-6 opacity-0",
      )}
    >
      <div className="flex h-14 items-center gap-4 pr-2 pl-2 md:pl-6">
        <span className="label-mono hidden min-w-[9.5rem] text-[0.62rem] text-muted md:block">
          <span key={label} className="swap-in block">
            {label}
          </span>
        </span>
        <Button href="/contact" size="sm" magnetic={false} className="hidden md:inline-flex">
          Book a strategy call
        </Button>
        {/* Shorter on phones, to leave room for the chat button. */}
        <Button href="/contact" size="sm" magnetic={false} arrow={false} className="px-5 md:hidden">
          Book a call
        </Button>
      </div>
      <span aria-hidden className="absolute inset-x-6 bottom-0 block h-px bg-transparent">
        <span ref={fill} className="block h-full origin-left bg-accent" style={{ transform: "scaleX(0)" }} />
      </span>
    </div>
  );
}
