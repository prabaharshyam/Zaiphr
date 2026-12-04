"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/hooks";
import { onReady } from "@/lib/ready";
import { cn } from "@/lib/utils";

interface Props {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  /** lines = masked line slide, chars = per-character rise, words = soft word fade. */
  split?: "lines" | "chars" | "words";
  /** "scroll" plays when in view; "ready" plays after the preloader. */
  trigger?: "scroll" | "ready";
  delay?: number;
  stagger?: number;
  /** Put ids here, not on a child: splitting would duplicate a child's id. */
  id?: string;
}

export function RevealText({
  as: Tag = "div",
  children,
  className,
  split = "lines",
  trigger = "scroll",
  delay = 0,
  stagger,
  id,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const visual = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      const art = visual.current;
      if (!el || !art) return;
      const reveal = () => el.classList.add("is-revealed");

      if (prefersReducedMotion()) {
        reveal();
        gsap.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, delay });
        return;
      }

      let cleanupReady = () => {};
      // The server sends the copy once, so crawlers and AI readers see each line a single time.
      // Before splitting, add a plain sr-only copy for screen readers and hide the split one.
      const sr = art.cloneNode(true) as HTMLSpanElement;
      sr.className = "sr-only";
      sr.querySelectorAll("[id]").forEach((n) => n.removeAttribute("id"));
      el.insertBefore(sr, art);
      art.setAttribute("aria-hidden", "true");
      const s = SplitText.create(art, {
        type: split === "chars" ? "lines,words,chars" : split === "words" ? "lines,words" : "lines",
        mask: "lines",
        linesClass: "split-line",
        aria: "none",
        autoSplit: true,
        onSplit(self) {
          const targets = split === "chars" ? self.chars : split === "words" ? self.words : self.lines;
          gsap.set(targets, { yPercent: 110 });
          reveal();
          const play = () =>
            gsap.to(targets, {
              yPercent: 0,
              duration: split === "chars" ? 0.9 : 1.1,
              ease: "expo.out",
              stagger: stagger ?? (split === "chars" ? 0.018 : split === "words" ? 0.03 : 0.08),
              delay,
              scrollTrigger:
                trigger === "scroll" ? { trigger: el, start: "top 88%", once: true } : undefined,
            });
          if (trigger === "ready") {
            cleanupReady();
            let tween: gsap.core.Tween | undefined;
            cleanupReady = onReady(() => {
              tween = play();
            });
            return tween;
          }
          return play();
        },
      });
      return () => {
        cleanupReady();
        s.revert();
        sr.remove();
        art.removeAttribute("aria-hidden");
      };
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} data-reveal className={cn(className)}>
      <span ref={visual} className="block">
        {children}
      </span>
    </Tag>
  );
}
