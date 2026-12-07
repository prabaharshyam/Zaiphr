import { engagements } from "@/config/engagements";
import { processSteps } from "@/config/process";

/** How we partner: three engagement models, then the path every engagement follows. */
export function Partner() {
  return (
    <section id="partner" aria-labelledby="partner-heading" className="theme-light relative z-10 scroll-mt-20 border-t border-line bg-bg-2 py-24 md:py-32">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="label-mono text-muted">( How we partner )</p>
            <h2 id="partner-heading" className="mt-6 font-editorial text-[clamp(2.4rem,5vw,5rem)] leading-[0.98]">
              Outcomes first. <span className="italic text-muted">Then everything else.</span>
            </h2>
          </div>
          <p className="max-w-md self-end text-lg leading-relaxed text-muted lg:col-span-5 lg:justify-self-end">
            Every engagement starts with the result you need and the metric that proves it. Then we choose how to work together.
          </p>
        </div>

        <ol data-rise-group className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-3">
          {engagements.map((e, i) => (
            <li key={e.name} className="flex flex-col rounded-3xl border border-line bg-bg p-6 md:p-8">
              <p className="label-mono text-muted">
                0{i + 1} · {e.duration}
              </p>
              <h3 className="mt-5 font-editorial text-3xl md:mt-8 md:text-4xl">{e.name}</h3>
              <p className="mt-4 flex-1 leading-relaxed text-muted">{e.summary}</p>
              <ul className="mt-8 hidden space-y-2.5 border-t border-line pt-6 text-sm md:block">
                {e.outcomes.map((o) => (
                  <li key={o} className="flex gap-3">
                    <span aria-hidden className="text-accent">
                      →
                    </span>
                    {o}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="mt-14 md:mt-20">
          <p className="label-mono text-muted">The path every engagement follows</p>
          <ol className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-5">
            {processSteps.map((p) => (
              <li key={p.title} className="bg-bg p-5 last:col-span-2 last:text-center md:p-6 lg:last:col-span-1 lg:last:text-left">
                <p className="label-mono text-[0.62rem] text-muted">
                  {p.index} · {p.duration}
                </p>
                <p className="mt-2 text-lg font-medium md:mt-4">{p.title}</p>
                <p className="mt-2 hidden text-sm leading-relaxed text-muted md:block">{p.summary}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
