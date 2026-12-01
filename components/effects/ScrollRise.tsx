"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { prefersReducedMotion } from "@/lib/hooks";

/**
 * Soft rise-on-scroll for section content (a 10px fade-up, Reducto-style). Purely additive:
 * it only touches content that is below the fold when the page loads, never the hero, and
 * removes itself from each element once it has played, so hover transitions are unaffected.
 *  - Every direct child of a section's .container-x rises as one block.
 *  - Children of [data-rise-group] rise one after another.
 */
const TARGETS = "main section:not(:first-of-type) .container-x > *, main section:not(:first-of-type) .container-x[data-rise-self], [data-rise-group] > *";

export function ScrollRise() {
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) return;
    document.documentElement.classList.add("rise-on");

    const pending = new Set<HTMLElement>();
    const reveal = (shown: HTMLElement[]) => {
      let g = 0;
      for (const el of shown) {
        if (!pending.delete(el)) continue;
        io.unobserve(el);
        if (el.parentElement?.hasAttribute("data-rise-group")) el.style.setProperty("--rd", `${Math.min(g++, 6) * 0.08}s`);
        el.classList.add("r-in");
        const done = () => {
          el.removeAttribute("data-r");
          el.classList.remove("r-in");
          el.style.removeProperty("--rd");
        };
        el.addEventListener("transitionend", (e) => e.target === el && done());
        window.setTimeout(done, 1800);
      }
    };
    const io = new IntersectionObserver((entries) => reveal(entries.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement)), {
      rootMargin: "0px 0px -8% 0px",
      threshold: 0.01,
    });
    // A fast fling or an anchor jump can skip an element entirely; reveal anything already passed.
    let raf = 0;
    const onScroll = () => {
      if (raf || !pending.size) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        reveal([...pending].filter((el) => el.getBoundingClientRect().top < window.innerHeight * 0.92));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const scan = () => {
      const vh = window.innerHeight;
      document.querySelectorAll<HTMLElement>(TARGETS).forEach((el) => {
        if (el.dataset.rDone) return;
        el.dataset.rDone = "1";
        if (el.classList.contains("rise") || el.closest(".rise")) return;
        const r = el.getBoundingClientRect();
        if (r.height === 0 || r.top < vh * 0.92) return; // already in view: never hide it
        el.setAttribute("data-r", "");
        pending.add(el);
        io.observe(el);
      });
    };

    const t1 = window.setTimeout(scan, 80);
    const t2 = window.setTimeout(scan, 900); // after page-transition swaps
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      document.querySelectorAll<HTMLElement>("[data-r]").forEach((el) => el.removeAttribute("data-r"));
    };
  }, [pathname]);

  return null;
}
