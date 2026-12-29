import Image from "next/image";
import { getProjects, isShipped, isLabsDemo, toCard } from "@/lib/work";
import { Button } from "@/components/ui/Button";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { cn } from "@/lib/utils";

/** Live, shipped work and the measured Labs demo. Concept work stays on /work, where it is labelled. */
export function Work() {
  const projects = getProjects()
    .filter((p) => isShipped(p) || isLabsDemo(p))
    .slice(0, 5)
    .map((p) => ({ ...toCard(p), summary: p.summary }));
  if (!projects.length) return null;
  return (
    <section data-nav-theme="light" data-dock="Selected work" aria-labelledby="work-heading" className="theme-light relative z-10 overflow-x-clip border-t border-line bg-bg py-24 md:py-36">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="label-mono text-muted">( Selected work )</p>
            <h2 id="work-heading" className="mt-6 font-editorial text-[clamp(2.7rem,6.4vw,6.6rem)] leading-[0.95] tracking-[-0.03em]">
              Shipped, live <span className="text-muted">and measured.</span>
            </h2>
          </div>
          <Button href="/work" variant="outline">
            All work
          </Button>
        </div>
      </div>
      <ol className="mx-auto mt-16 max-w-[1600px] space-y-20 px-[var(--gutter)] md:mt-24 md:space-y-36">
        {projects.map((p, i) => {
          const flip = i % 2 === 1;
          return (
            <li key={p.slug}>
              <TransitionLink href={`/work/${p.slug}`} data-cursor="View" className="group grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-12">
                <div data-fx="cover" data-side={flip ? "-1" : "1"} className={cn("md:col-span-8", flip && "md:order-2")}>
                  <div data-fx-target className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-bg-2 shadow-[0_50px_100px_-50px_rgba(10,12,16,0.55)] will-change-transform md:rounded-[2rem]">
                    <div data-fx-image className="absolute inset-0 scale-110">
                      <Image src={p.cover} alt={`${p.client}: ${p.title}`} fill sizes="(min-width: 768px) 66vw, 92vw" className="object-cover" />
                    </div>
                    {(p.owned || p.label === "Labs Demo") && (
                      <span className="label-mono absolute top-4 left-4 rounded-full bg-black/70 px-3 py-1.5 text-[0.58rem] text-white">{p.owned ? "Our own product" : "Labs demo · public data"}</span>
                    )}
                  </div>
                </div>
                <div className={cn("md:col-span-4", flip && "md:order-1")}>
                  <p className="label-mono text-muted">
                    {p.client} · {p.industry}
                  </p>
                  <h3 className="mt-4 font-editorial text-[clamp(1.9rem,3vw,3.2rem)] leading-[1.02] tracking-[-0.02em] transition-colors duration-300 group-hover:text-accent">{p.title}</h3>
                  <p className="mt-5 line-clamp-4 leading-relaxed text-muted">{p.summary}</p>
                  <span className="label-mono mt-7 inline-flex items-center gap-2">
                    View the work{" "}
                    <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </div>
              </TransitionLink>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
