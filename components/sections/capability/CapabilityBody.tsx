import type { ServiceDetail } from "@/config/service-details";
import { EditorialHead } from "@/components/ui/EditorialHead";

/** Where it stalls, and how we move it forward. */
export function Challenge({ detail }: { detail: ServiceDetail }) {
  return (
    <section aria-labelledby="ch-heading" className="theme-light relative z-10 border-t border-line bg-bg py-24 md:py-32">
      <div className="container-x">
        <EditorialHead id="ch-heading" label="Challenge → approach" title="Where it stalls," tail="and how we move it forward." />
        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2">
          <div className="bg-bg p-8 md:p-12">
            <p className="label-mono text-muted">The challenge</p>
            <ul className="mt-8 space-y-6">
              {detail.problems.map((p) => (
                <li key={p} className="flex gap-4 text-lg leading-snug text-muted">
                  <span aria-hidden className="mt-3 h-px w-5 shrink-0 bg-muted" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-bg-2 p-8 md:p-12">
            <p className="label-mono text-accent">Our approach</p>
            <ul className="mt-8 space-y-6">
              {detail.solutions.map((s) => (
                <li key={s} className="flex gap-4 text-lg leading-snug">
                  <span aria-hidden className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-signature text-[0.65rem] text-signature-ink">
                    ✓
                  </span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/** What the engagement delivers. */
export function Delivers({ detail }: { detail: ServiceDetail }) {
  return (
    <section aria-labelledby="del-heading" className="theme-light relative z-10 border-t border-line bg-bg-2 py-24 md:py-32">
      <div className="container-x">
        <EditorialHead id="del-heading" label="What we deliver" title="Everything it takes" tail="to run in production." />
        <ul className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {detail.deliverables.map((d, i) => (
            <li key={d.title} className="flex min-h-[14rem] flex-col justify-between rounded-3xl border border-line bg-bg p-7">
              <span className="label-mono text-muted">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-xl font-medium tracking-[-0.01em]">{d.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{d.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** How delivery runs, in four steps. */
export function Steps({ detail }: { detail: ServiceDetail }) {
  return (
    <section aria-labelledby="steps-heading" className="theme-light relative z-10 border-t border-line bg-bg py-24 md:py-32">
      <div className="container-x">
        <EditorialHead id="steps-heading" label="Delivery" title="How we deliver." />
        <ol className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {detail.process.map((p, i) => (
            <li key={p.title} className="bg-bg p-8">
              <p aria-hidden className="font-editorial text-5xl text-muted italic">
                0{i + 1}
              </p>
              <h3 className="mt-10 text-2xl font-medium">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
