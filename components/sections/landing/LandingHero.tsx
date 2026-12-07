import { site } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { SystemConsole } from "./SystemConsole";
import { PixelField } from "@/components/effects/PixelField";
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

/**
 * Light editorial hero. The h1 is plain text (no split-text duplication), so search engines
 * and screen readers read the thesis exactly once.
 */
export function LandingHero() {
  return (
    <section className="theme-light relative z-10 overflow-hidden bg-bg pt-[calc(var(--nav-h)+9vh)] pb-20 md:pb-28">
      {/* The mark as a faint pixel grid; squares glow under the pointer. */}
      <PixelField className="absolute top-[var(--nav-h)] right-0 hidden h-[min(66vh,640px)] w-[min(56vw,820px)] md:block" />
      <div className="container-x relative">
        <p className="rise label-mono flex items-center gap-3 text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
          Zaiphr Labs · AI-native agency
        </p>

        <h1 className="mt-8 font-editorial text-[clamp(3rem,8.4vw,9.25rem)] leading-[0.92] tracking-[-0.035em]">
          <span className="rise block" style={{ animationDelay: "0.08s" }}>
            {site.thesis.lead}
          </span>
          <span className="rise mt-4 block text-[0.5em] leading-[1.02] tracking-[-0.018em] text-muted italic" style={{ animationDelay: "0.2s" }}>
            {/* Break after the last comma so the closing clause sits on its own line. */}
            {(() => {
              const i = site.thesis.follow.lastIndexOf(", ");
              if (i < 0) return site.thesis.follow;
              return (
                <>
                  <span className="block">{site.thesis.follow.slice(0, i + 1)}</span>
                  <span className="block">{site.thesis.follow.slice(i + 2)}</span>
                </>
              );
            })()}
          </span>
        </h1>

        <div className="rise mt-10 grid gap-8 md:grid-cols-12 md:items-end" style={{ animationDelay: "0.34s" }}>
          <p className="max-w-xl text-lg leading-relaxed text-muted md:col-span-7 md:text-xl">{site.positioning}</p>
          <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
            <Button href="/contact" size="lg">
              Book a strategy call
            </Button>
            <Button href="/services" size="lg" variant="outline">
              Explore capabilities
            </Button>
          </div>
        </div>

        <div className="rise mt-16 md:mt-20" style={{ animationDelay: "0.5s" }}>
          <SystemConsole />
          <p className="label-mono mt-4 text-[0.6rem] text-muted">Illustrative interface. A system we build and run for you, in your cloud.</p>
        </div>

        <div className="rise mt-14 md:mt-20" style={{ animationDelay: "0.65s" }}>
          <CredentialSlots slots={CREDENTIALS} />
        </div>
      </div>
    </section>
  );
}
