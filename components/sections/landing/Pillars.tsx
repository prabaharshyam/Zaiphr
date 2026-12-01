import { pillars, services } from "@/config/services";
import { TransitionLink } from "@/components/ui/TransitionLink";

/** Three pillars, two capabilities each. Every card leads with the outcome, not the deliverable. */
export function Pillars() {
  return (
    <section id="capabilities" aria-labelledby="pillars-heading" className="theme-light relative z-10 scroll-mt-20 border-t border-line bg-bg-2 py-24 md:py-32">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="label-mono text-muted">( Capabilities )</p>
            <h2 id="pillars-heading" className="mt-6 font-editorial text-[clamp(2.4rem,5vw,5rem)] leading-[0.98]">
              Three ways we create <span className="italic text-muted">advantage.</span>
            </h2>
          </div>
          <p className="max-w-md self-end text-lg leading-relaxed text-muted lg:col-span-5 lg:justify-self-end">
            One team across models, agents, platforms and brand, so intelligence you own becomes operations that scale and
            experiences customers choose.
          </p>
        </div>

        <div className="mt-16 space-y-6">
          {pillars.map((p) => (
            <div key={p.id} className="grid grid-cols-1 gap-4 border-t border-line pt-6 md:gap-6 md:pt-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="font-editorial text-3xl text-muted italic md:text-5xl">{p.index}</p>
                <h3 className="mt-4 text-2xl font-medium tracking-[-0.02em]">{p.title}</h3>
                <p className="mt-3 hidden max-w-sm leading-relaxed text-muted md:block">{p.summary}</p>
              </div>
              <ul data-rise-group className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:col-span-8">
                {services
                  .filter((s) => s.pillar === p.id)
                  .map((s) => (
                    <li key={s.slug}>
                      <TransitionLink
                        href={`/services/${s.slug}`}
                        data-cursor="Explore"
                        className="group flex h-full flex-col rounded-3xl border border-line bg-bg p-6 md:p-7 transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_30px_60px_-30px_rgba(10,12,16,0.25)] md:p-8"
                      >
                        <p className="label-mono text-muted">{s.index}</p>
                        <p className="mt-3 text-xl font-medium tracking-[-0.02em] md:mt-5">{s.title}</p>
                        <p className="mt-3 font-editorial text-[1.7rem] leading-[1.1] italic">{s.outcome}</p>
                        <p className="mt-4 hidden flex-1 text-sm leading-relaxed text-muted md:block">{s.summary}</p>
                        <ul className="mt-6 hidden flex-wrap gap-1.5 md:flex">
                          {s.capabilities.map((c) => (
                            <li key={c} className="rounded-full border border-line px-2.5 py-1 text-[0.72rem] text-muted">
                              {c}
                            </li>
                          ))}
                        </ul>
                        <span className="label-mono mt-5 inline-flex items-center gap-2 text-text md:mt-7">
                          Explore <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">→</span>
                        </span>
                      </TransitionLink>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
