import { getProjects, isClientWork, isLabsDemo, toCard } from "@/lib/work";
import { ProjectCard } from "@/components/work/ProjectCard";
import { Button } from "@/components/ui/Button";

/** Live, shipped work only; concept work lives on /work, clearly labelled. */
export function SelectedWork() {
  // Shipped client work only: concept and showcase builds stay on /work, where they're labelled.
  const projects = getProjects()
    .filter((p) => isClientWork(p) || isLabsDemo(p))
    .slice(0, 4)
    .map(toCard);
  if (!projects.length) return null;
  return (
    <section aria-labelledby="work-heading" className="theme-light relative z-10 border-t border-line bg-bg py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="label-mono text-muted">( Selected work )</p>
            <h2 id="work-heading" className="mt-6 font-editorial text-[clamp(2.4rem,5vw,5rem)] leading-[0.98]">
              Shipped, live <span className="italic text-muted">and measured.</span>
            </h2>
          </div>
          <Button href="/work" variant="outline">
            All work
          </Button>
        </div>
        <div data-rise-group className="mt-14 grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.slug} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
