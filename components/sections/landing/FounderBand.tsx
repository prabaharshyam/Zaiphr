import Image from "next/image";
import { about } from "@/config/about";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { CountUp } from "@/components/ui/CountUp";
import { PixelTwinkle } from "@/components/effects/PixelTwinkle";

/** Credibility without client names: the founder's record, stated plainly. */
const STATS = [
  { value: "6", label: "Capabilities under one roof, from private models and AI agents to platforms and brand" },
  { value: "Day 1", label: "The success metric is agreed before anything is built" },
  { value: "0", label: "Hand-offs between strategy, engineering and growth: one senior team" },
  { value: "100%", label: "Of the models, code and IP we build is owned by you" },
];

export function FounderBand() {
  return (
    <section aria-labelledby="founder-heading" className="theme-light relative z-10 overflow-hidden border-t border-line bg-bg py-24 md:py-32">
      <PixelTwinkle className="absolute right-0 bottom-0 hidden h-[70%] w-[62%] lg:block" />
      <div className="container-x relative grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <p className="label-mono text-muted">( Leadership )</p>
          <h2 id="founder-heading" className="mt-6 font-editorial text-[clamp(2.4rem,4.6vw,4.6rem)] leading-[0.98]">
            Led by an operator, <span className="text-muted italic">not an agency.</span>
          </h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-muted">
            Our founder has spent twelve years building and scaling products, at a Fortune 500 multinational, at a world-leading
            luxury automaker and alongside more than 350 companies. Zaiphr pairs that market instinct with frontier AI
            engineering, so what we build gets adopted, not just deployed.
          </p>
          <div className="mt-10 flex items-center gap-4 border-t border-line pt-8">
            <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-line bg-bg-2">
              <Image src={about.founder.photo} alt="" fill sizes="64px" className="object-cover object-top" />
            </span>
            <div className="min-w-0">
              <p className="text-lg font-medium">{about.founder.name}</p>
              <p className="text-sm text-muted">{about.founder.role}</p>
            </div>
            <div className="ml-auto flex flex-col items-end gap-1.5">
              <TransitionLink href="/about#founder" className="label-mono text-text underline-offset-4 hover:underline">
                Meet the founder →
              </TransitionLink>
              <a href={about.founder.linkedin} target="_blank" rel="noopener noreferrer" className="label-mono text-muted underline-offset-4 hover:text-text hover:underline">
                LinkedIn ↗
              </a>
            </div>
          </div>
        </div>
        <dl data-rise-group className="grid grid-cols-2 gap-px self-end overflow-hidden rounded-3xl border border-line bg-line lg:col-span-7">
          {STATS.map((s) => (
            <div key={s.label} className="flex min-h-[9rem] flex-col justify-between bg-bg p-5 md:min-h-[12rem] md:p-8">
              <dt className="order-2 mt-4 max-w-[24ch] text-xs leading-relaxed text-muted md:mt-6 md:text-sm">{s.label}</dt>
              <dd className="order-1 font-editorial text-[clamp(1.9rem,4.4vw,4.4rem)] leading-none">
                <CountUp value={s.value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
