import Image from "next/image";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { cn } from "@/lib/utils";

export interface ProjectCardData {
  slug: string;
  client: string;
  title: string;
  label: string;
  owned?: boolean;
  industry: string;
  cover: string;
  accent: string;
  service: string;
}

export function ProjectCard({ p, className, sizes = "(min-width: 1024px) 45vw, 92vw" }: { p: ProjectCardData; className?: string; sizes?: string }) {
  return (
    <TransitionLink href={`/work/${p.slug}`} data-cursor="View" className={cn("group block", className)}>
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-bg-2">
        <Image
          src={p.cover}
          alt={`${p.client}: ${p.title}${/Concept|Showcase/.test(p.label) ? " (concept design)" : ""}`}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out)] group-hover:scale-[1.04]"
        />
        {(p.owned || /Concept|Showcase|Labs/.test(p.label)) && (
          <span className="label-mono absolute top-3 left-3 rounded-full bg-black/60 px-2.5 py-1 text-[0.56rem] text-white backdrop-blur">
            {p.owned ? "Our own product" : p.label === "Showcase Build" ? "Showcase build" : p.label === "Labs Demo" ? "Labs demo · public data" : "Concept"}
          </span>
        )}
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-x-100"
          style={{ background: p.accent }}
        />
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <p className="label-mono text-muted">{p.client}</p>
          <h3 className="mt-2 text-xl font-medium tracking-[-0.01em] transition-colors group-hover:text-accent md:text-2xl">
            {p.title}
          </h3>
        </div>
        <div className="hidden shrink-0 flex-col items-end gap-1.5 sm:flex">
          <span className="label-mono rounded-full border border-line-strong px-2.5 py-1 text-[0.6rem] text-text/80">{p.service}</span>
          <span className="label-mono text-[0.6rem] text-muted">{p.industry}</span>
        </div>
      </div>
    </TransitionLink>
  );
}
