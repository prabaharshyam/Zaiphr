"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/utils";

export type TermLine = { text: string; kind?: "cmd" | "out" | "ok" | "hi" | "dim" };

/**
 * A small terminal that types its commands and prints their output once it scrolls into
 * view, ending on a blinking caret (after the install snippet on reducto.ai). The copy
 * button copies `copy`. The full transcript is in the DOM from the start for screen readers.
 */
export function Terminal({ title, lines, copy, className }: { title: string; lines: TermLine[]; copy?: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  // shown = number of fully shown lines; typed = chars typed of the line at `shown` (commands only)
  const [shown, setShown] = useState(lines.length);
  const [typed, setTyped] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !("IntersectionObserver" in window)) return;
    setShown(0);
    setTyped(0);
    let timer = 0;
    const run = (i: number, c: number) => {
      if (i >= lines.length) return;
      const l = lines[i];
      if (l.kind === "cmd" && c < l.text.length) {
        setTyped(c + 1);
        timer = window.setTimeout(() => run(i, c + 1), 26 + Math.random() * 40);
        return;
      }
      setShown(i + 1);
      setTyped(0);
      const nextIsCmd = lines[i + 1]?.kind === "cmd";
      timer = window.setTimeout(() => run(i + 1, 0), l.kind === "cmd" ? 380 : nextIsCmd ? 650 : 140);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        timer = window.setTimeout(() => run(0, 0), 300);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, [lines]);

  const onCopy = async () => {
    if (!copy) return;
    try {
      await navigator.clipboard.writeText(copy);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable */
    }
  };

  const color = (k?: TermLine["kind"]) =>
    k === "cmd" ? "text-text" : k === "ok" ? "text-accent" : k === "hi" ? "text-accent font-medium" : k === "dim" ? "text-muted/80" : "text-text/75";

  const done = shown >= lines.length;
  return (
    <div ref={ref} className={cn("theme-dark overflow-hidden rounded-3xl border border-black/10 bg-bg text-text shadow-[0_40px_90px_-40px_rgba(10,12,16,0.45)]", className)}>
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3">
        <div className="flex items-center gap-2" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <p className="label-mono truncate text-[0.6rem] text-muted">{title}</p>
        {copy ? (
          <button
            type="button"
            onClick={onCopy}
            className="label-mono rounded-full border border-line-strong px-3 py-1 text-[0.58rem] text-muted transition-colors hover:text-text"
            aria-label={copied ? "Copied" : "Copy command"}
          >
            {copied ? "Copied ✓" : "Copy"}
          </button>
        ) : (
          <span />
        )}
      </div>
      <pre className="sr-only">{lines.map((l) => (l.kind === "cmd" ? `$ ${l.text}` : l.text)).join("\n")}</pre>
      <div aria-hidden className="min-h-[15rem] overflow-x-auto px-5 py-5 font-mono text-[0.72rem] leading-[1.75] md:px-6 md:text-[0.8rem]">
        {lines.map((l, i) => {
          if (i > shown) return null;
          const partial = i === shown;
          if (partial && l.kind !== "cmd") return null;
          const text = partial ? l.text.slice(0, typed) : l.text;
          return (
            <div key={i} className={cn("whitespace-pre", color(l.kind))}>
              {l.kind === "cmd" && <span className="text-accent">$ </span>}
              {text}
              {partial && <span className="caret ml-px inline-block h-[1.05em] w-[0.55em] translate-y-[0.18em] bg-accent" />}
            </div>
          );
        })}
        {done && (
          <div>
            <span className="text-accent">$ </span>
            <span className="caret inline-block h-[1.05em] w-[0.55em] translate-y-[0.18em] bg-accent" />
          </div>
        )}
      </div>
    </div>
  );
}
