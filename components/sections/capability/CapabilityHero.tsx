import { pillars, type Service } from "@/config/services";
import type { ServiceDetail } from "@/config/service-details";
import { Button } from "@/components/ui/Button";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { CapabilityVisual } from "./CapabilityVisual";

export function CapabilityHero({ service, detail }: { service: Service; detail: ServiceDetail }) {
  const pillar = pillars.find((p) => p.id === service.pillar);
  return (
    <section className="theme-light relative z-10 bg-bg pt-[calc(var(--nav-h)+9vh)] pb-20 md:pb-28">
      <div className="container-x">
        <nav aria-label="Breadcrumb" className="rise label-mono flex flex-wrap items-center gap-2 text-muted">
          <TransitionLink href="/services" className="hover:text-text">
            Capabilities
          </TransitionLink>
          <span aria-hidden>/</span>
          <span>
            {pillar?.index} · {pillar?.title}
          </span>
        </nav>

        <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h1 className="rise font-editorial text-[clamp(3rem,7.2vw,7.5rem)] leading-[0.94] tracking-[-0.03em]" style={{ animationDelay: "0.08s" }}>
              {service.title}
            </h1>
            <p className="rise mt-5 max-w-[26ch] font-editorial text-[clamp(1.6rem,2.8vw,2.6rem)] leading-[1.08] text-muted italic" style={{ animationDelay: "0.18s" }}>
              {service.outcome}
            </p>
          </div>
          <div className="rise lg:col-span-5" style={{ animationDelay: "0.3s" }}>
            <p className="text-lg leading-relaxed text-muted">{detail.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={`/contact?service=${service.slug}`} size="lg">
                Book a strategy call
              </Button>
              <Button href="#partner" size="lg" variant="outline">
                How we partner
              </Button>
            </div>
          </div>
        </div>

        <div className="rise mt-16 md:mt-20" style={{ animationDelay: "0.45s" }}>
          <CapabilityVisual slug={service.slug} />
          <p className="label-mono mt-4 text-[0.6rem] text-muted">Illustrative interface.</p>
        </div>
      </div>
    </section>
  );
}
