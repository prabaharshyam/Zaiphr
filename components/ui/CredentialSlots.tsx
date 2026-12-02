"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/lib/hooks";

/**
 * Fixed slots whose contents cross-fade in turn, one slot at a time (the rotating logo
 * wall on reducto.ai). Holds text credentials today; swap in permissioned client logos later.
 */
export function CredentialSlots({ slots, interval = 2600 }: { slots: { kicker: string; value: string }[][]; interval?: number }) {
  const [tick, setTick] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => setTick((t) => t + 1), interval);
    return () => window.clearInterval(id);
  }, [interval, reduced]);

  return (
    <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4">
      {slots.map((items, s) => {
        // Each tick advances one slot, so changes ripple across the row.
        const turns = Math.floor((tick + slots.length - 1 - s) / slots.length);
        const item = items[turns % items.length];
        return (
          <li key={s} className="relative h-[8.25rem] overflow-hidden bg-bg px-5 py-5 sm:h-[7rem] md:h-[7.5rem] md:px-7 md:py-6">
            <div key={turns} className="swap-in">
              <p className="label-mono text-[0.6rem] text-muted">{item.kicker}</p>
              <p className="mt-2.5 font-editorial text-[1.35rem] leading-[1.1] md:mt-3 md:text-[1.7rem]">{item.value}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
