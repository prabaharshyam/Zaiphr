import type { ReactNode } from "react";
import { pillars, services } from "@/config/services";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { BrandBody, KnowledgeBody, ModelBody, Panel, PlatformBody, VoiceBody, WorkflowBody } from "@/components/sections/landing/panels";

const PANELS: Record<string, { label: string; body: ReactNode }> = {
  "private-models": { label: "Private model · evaluation", body: <ModelBody /> },
  "enterprise-knowledge-ai": { label: "Knowledge AI · internal assistant", body: <KnowledgeBody /> },
  "voice-conversational-agents": { label: "Voice agent · inbound call", body: <VoiceBody /> },
  "autonomous-workflows": { label: "Workflow · invoice processing", body: <WorkflowBody /> },
  "ai-native-platforms": { label: "Platform · web & mobile", body: <PlatformBody /> },
  "brand-growth": { label: "Brand system · identity & growth", body: <BrandBody /> },
};

/** The six capabilities as a deck: each card slides over the last, which tips back out of the way. */
export function Deck() {
  return (
    <section id="capabilities" data-nav-theme="dark" data-dock="Capabilities" aria-labelledby="capabilities-heading" className="theme-dark relative z-10 scroll-mt-20 bg-bg pt-24 pb-28 md:pt-36 md:pb-44">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="label-mono text-muted">( Capabilities )</p>
            <h2 id="capabilities-heading" className="mt-6 font-editorial text-[clamp(2.7rem,6.4vw,6.6rem)] leading-[0.95] tracking-[-0.03em]">
              Three ways we create <span className="text-muted">advantage.</span>
            </h2>
          </div>
          <p className="max-w-md self-end text-lg leading-relaxed text-muted lg:col-span-5 lg:justify-self-end">
            One team across models, agents, platforms and brand, so intelligence you own becomes operations that scale and
            experiences customers choose.
          </p>
        </div>
      </div>

      <ol className="mx-auto mt-14 max-w-[1600px] space-y-6 px-[var(--gutter)] md:mt-24 md:space-y-10">
        {services.map((s, i) => {
          const pillar = pillars.find((p) => p.id === s.pillar);
          const panel = PANELS[s.slug];
          return (
            <li key={s.slug} data-fx="deck" data-index={i} className="deck-card">
              <div data-fx-target className="relative origin-top overflow-hidden rounded-[1.75rem] border border-line-strong bg-[#0d1017] will-change-transform md:rounded-[2.5rem]">
                <TransitionLink href={`/services/${s.slug}`} data-cursor="Explore" className="group grid grid-cols-1 gap-8 p-6 md:min-h-[min(70svh,40rem)] md:grid-cols-12 md:gap-12 md:p-12">
                  <div className="flex flex-col md:col-span-6">
                    <p className="label-mono flex items-center justify-between text-[0.66rem] text-muted">
                      <span>
                        {s.index} · {pillar?.title}
                      </span>
                    </p>
                    <h3 className="mt-6 text-lg font-medium tracking-[-0.01em] text-accent md:mt-10 md:text-xl">{s.title}</h3>
                    <p className="mt-3 max-w-[16em] font-editorial text-[clamp(2rem,3.7vw,4rem)] leading-[1] tracking-[-0.025em]">{s.outcome}</p>
                    <p className="mt-5 hidden max-w-md leading-relaxed text-muted md:block">{s.summary}</p>
                    <div className="mt-6 flex flex-1 flex-col justify-end gap-6">
                      <ul className="hidden flex-wrap gap-1.5 md:flex">
                        {s.capabilities.map((c) => (
                          <li key={c} className="rounded-full border border-line-strong px-3 py-1.5 text-[0.75rem] text-text/80">
                            {c}
                          </li>
                        ))}
                      </ul>
                      <span className="label-mono inline-flex items-center gap-2">
                        Explore{" "}
                        <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
                          →
                        </span>
                      </span>
                    </div>
                  </div>
                  <div className="min-w-0 md:col-span-6 md:self-center">
                    <Panel label={panel.label}>{panel.body}</Panel>
                  </div>
                </TransitionLink>
                <div data-fx-shade aria-hidden className="pointer-events-none absolute inset-0 bg-bg opacity-0" />
              </div>
            </li>
          );
        })}
      </ol>
      <p className="label-mono container-x mt-8 text-[0.6rem] text-muted">Illustrative interfaces of the systems we build.</p>
    </section>
  );
}
