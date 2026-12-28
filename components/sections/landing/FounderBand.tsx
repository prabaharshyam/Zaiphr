import Image from "next/image";
import { about } from "@/config/about";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { CountUp } from "@/components/ui/CountUp";
import { PixelTwinkle } from "@/components/effects/PixelTwinkle";
import { CredentialSlots } from "@/components/ui/CredentialSlots";

/** Credentials without names. Each slot cycles; replace with permissioned client logos later. */
const CREDENTIALS = [
  [
    { kicker: "Building products & scaling", value: "12 years" },
    { kicker: "Partnered with", value: "350+ brands" },
  ],
  [
    { kicker: "Built products at", value: "A FAANG company" },
    { kicker: "Brand lead in Europe", value: "16 markets" },
  ],
  [
    { kicker: "Premium automaker", value: "World-leading" },
    { kicker: "Multinational", value: "Fortune 500" },
  ],
  [
    { kicker: "Every engagement", value: "Senior-led, end to end" },
    { kicker: "Labs accuracy", value: "62% → 89.5%" },
    { kicker: "Deployed in", value: "Your cloud, your VPC" },
  ],
];

/** Credibility without client names: the founder's record, stated plainly. */
const STATS = [
  { value: "6", label: "Capabilities under one roof, from private models and AI agents to platforms and brand" },
  { value: "Day 1", label: "The success metric is agreed before anything is built" },
  { value: "0", label: "Hand-offs between strategy, engineering and growth: one senior team" },
  { value: "100%", label: "Of the models, code and IP we build is owned by you" },
];

const pill =
  "label-mono inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 text-[0.68rem] transition-[opacity,background-color] duration-200";

/** Stroke arrow drawn on the text's centre line, so it sits level with the label at any size. */
function ArrowIcon({ d }: { d: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

export function FounderBand() {
  return (
    <section aria-labelledby="founder-heading" className="theme-light relative z-10 overflow-hidden border-t border-line bg-bg py-24 md:py-32">
      <PixelTwinkle className="absolute right-0 bottom-0 hidden h-[70%] w-[62%] lg:block" />
      <div className="container-x relative grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <p className="label-mono text-muted">( Leadership )</p>
          <h2 id="founder-heading" className="mt-6 font-editorial text-[clamp(2.7rem,5vw,5.2rem)] leading-[0.96] tracking-[-0.03em]">
            Led by an operator, <span className="text-muted italic">not account managers.</span>
          </h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-muted">
            Our founder has spent twelve years building and scaling products: at a FAANG company, at a world-leading premium
            automaker, at a Fortune 500 multinational and alongside more than 350 companies. Zaiphr pairs that market instinct
            with frontier AI engineering, so what we build gets adopted, not just deployed.
          </p>
          <div className="mt-10 flex max-w-md flex-col gap-6 border-t border-line pt-8">
            <div className="flex items-center gap-4">
              <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-line bg-bg-2">
                <Image src={about.founder.photo} alt="" fill sizes="64px" className="object-cover object-top" />
              </span>
              <div className="min-w-0">
                <p className="text-lg leading-tight font-medium">{about.founder.name}</p>
                <p className="mt-1 text-sm text-muted">{about.founder.role}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <TransitionLink href="/about#founder" className={`${pill} bg-text text-bg hover:opacity-85`}>
                Meet the founder
                <ArrowIcon d="M3 8h10M9 4l4 4-4 4" />
              </TransitionLink>
              <a href={about.founder.linkedin} target="_blank" rel="noopener noreferrer" className={`${pill} border border-line-strong text-text hover:bg-text/5`}>
                LinkedIn
                <ArrowIcon d="M5 11l6-6M6 5h5v5" />
              </a>
            </div>
          </div>
        </div>
        <dl data-rise-group className="grid grid-cols-2 gap-px self-end overflow-hidden rounded-3xl border border-line bg-line lg:col-span-7">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col bg-bg p-5 md:min-h-[12rem] md:p-8">
              <dt className="order-2 mt-4 max-w-[24ch] text-xs leading-relaxed text-muted md:mt-8 md:text-sm">{s.label}</dt>
              <dd className="order-1 font-editorial text-[clamp(1.9rem,4.4vw,4.4rem)] leading-none">
                <CountUp value={s.value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="container-x relative mt-14 md:mt-20">
        <CredentialSlots slots={CREDENTIALS} />
      </div>
    </section>
  );
}
