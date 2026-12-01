"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { industries, type Industry, type ServiceDetail } from "@/config/service-details";
import { cn } from "@/lib/utils";

/** Use cases by industry, as tabs. A dark surface between the light sections. */
export function Industries({ detail, title }: { detail: ServiceDetail; title: string }) {
  const keys = Object.keys(industries) as Industry[];
  const [active, setActive] = useState<Industry>(keys[0]);

  return (
    <section aria-labelledby="uc-heading" className="theme-dark relative z-10 bg-bg py-24 md:py-32">
      <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="label-mono text-muted">( By industry )</p>
          <h2 id="uc-heading" className="mt-6 font-editorial text-[clamp(2.4rem,4.6vw,4.6rem)] leading-[0.98]">
            {title} <span className="italic text-muted">across industries.</span>
          </h2>
          <div role="tablist" aria-label="Industries" className="mt-10 flex flex-wrap gap-2">
            {keys.map((k) => (
              <button
                key={k}
                role="tab"
                id={`tab-${k}`}
                aria-selected={active === k}
                aria-controls="uc-panel"
                onClick={() => setActive(k)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm transition-colors",
                  active === k ? "border-signature bg-signature text-signature-ink" : "border-line-strong hover:border-text",
                )}
              >
                {industries[k]}
              </button>
            ))}
          </div>
        </div>
        <div className="lg:col-span-7">
          <div id="uc-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="relative min-h-[16rem] overflow-hidden rounded-3xl border border-line bg-bg-2 p-8 md:p-12">
                        <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <p className="label-mono text-accent">{industries[active]}</p>
                <p className="mt-6 font-editorial text-[clamp(1.7rem,2.8vw,2.7rem)] leading-[1.12]">
                  {detail.useCases[active]}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
