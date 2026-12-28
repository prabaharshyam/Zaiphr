import Image from "next/image";
import type { Project } from "@/lib/work";
import { EditorialHead } from "@/components/ui/EditorialHead";
import { Button } from "@/components/ui/Button";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { ScreeningCaller } from "@/components/work/ScreeningCaller";

/** The voice agents we have built or are building, near the top of the voice capability page. */
export function VoicePortfolio({ project }: { project: Project }) {
  return (
    <section id="voice-agents" aria-labelledby="va-heading" className="theme-light relative z-10 scroll-mt-20 border-t border-line bg-bg py-24 md:py-32">
      <div className="container-x">
        <EditorialHead id="va-heading" label="Our voice agents" title="One live," tail="one on the way." />

        <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <TransitionLink href={`/work/${project.slug}`} data-cursor="View" className="group block lg:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-bg-2 md:rounded-3xl">
              <Image
                src={project.cover}
                alt="Zarina, the AI mock interviewer, on the Xplaind site and on a phone call screen"
                fill
                sizes="(min-width: 1024px) 56vw, 92vw"
                className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out)] group-hover:scale-[1.04]"
              />
            </div>
          </TransitionLink>
          <div className="lg:col-span-5">
            <p className="label-mono flex flex-wrap items-center gap-3 text-muted">
              <span className="rounded-full border border-line-strong px-2.5 py-1 text-[0.6rem] text-accent">Live</span>
              {project.client}
            </p>
            <h3 className="mt-6 font-editorial text-[clamp(1.9rem,3vw,3.2rem)] leading-[1.02] tracking-[-0.02em]">{project.title}</h3>
            <p className="mt-5 text-lg leading-relaxed text-muted">{project.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={`/work/${project.slug}`}>Read the case study</Button>
              {project.live && (
                <Button href={project.live} external variant="outline">
                  See it on Xplaind
                </Button>
              )}
            </div>
          </div>
        </div>

        <div className="mt-20 border-t border-line pt-16 md:mt-28 md:pt-24">
          <ScreeningCaller />
        </div>
      </div>
    </section>
  );
}
