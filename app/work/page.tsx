import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { site } from "@/config/site";
import { getProjects, isShipped, isConcept, isLabsDemo, toCard } from "@/lib/work";
import { EditorialHead } from "@/components/ui/EditorialHead";
import { ScreeningCaller } from "@/components/work/ScreeningCaller";
import { ProjectCard } from "@/components/work/ProjectCard";

const DESC = "Live platforms Zaiphr Labs has designed and engineered, plus clearly labelled studio concepts that show how we approach problems in other industries.";

export const metadata: Metadata = pageMeta({
  title: "AI Case Studies: Shipped Platforms & Concepts",
  description: DESC,
  path: "/work",
  image: "/og/work.jpg",
});

export default function WorkPage() {
  const all = getProjects();
  const shipped = all.filter((p) => isShipped(p)).map(toCard);
  const labs = all.filter((p) => isLabsDemo(p)).map(toCard);
  const studio = all.filter((p) => isConcept(p)).map(toCard);
  return (
    <div className="theme-light bg-bg">
      <JsonLd
        data={[
          webPageSchema({
            type: "CollectionPage",
            path: "/work",
            name: "Work: case studies by Zaiphr Labs",
            description: DESC,
            extra: {
              mainEntity: {
                "@type": "ItemList",
                itemListElement: all.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: `${p.client}: ${p.title}`, url: `${site.url}/work/${p.slug}` })),
              },
            },
          }),
          breadcrumbSchema([["Work", "/work"]]),
        ]}
      />
      <section className="relative z-10 pt-[calc(var(--nav-h)+12vh)] pb-16 md:pb-20">
        <div className="container-x">
          <p className="rise label-mono flex items-center gap-3 text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            Work
          </p>
          <h1 className="rise mt-8 max-w-[14ch] font-editorial text-[clamp(3rem,7.6vw,8rem)] leading-[0.94] tracking-[-0.03em]" style={{ animationDelay: "0.08s" }}>
            Work that ships. <span className="italic text-muted">Labelled honestly.</span>
          </h1>
        </div>
      </section>

      {shipped.length > 0 && (
        <section aria-labelledby="shipped-heading" className="relative z-10 border-t border-line py-24 md:py-28">
          <div className="container-x">
            <EditorialHead id="shipped-heading" label="Shipped" title="Live" tail="and in use." note="Our founder's own products, designed and built by Zaiphr Labs. Each links to the live product." />
            <ul className="mt-14 grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-2">
              {shipped.map((p) => (
                <li key={p.slug}>
                  <ProjectCard p={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section aria-labelledby="next-heading" className="relative z-10 border-t border-line bg-bg-2 py-24 md:py-28">
        <div className="container-x">
          <EditorialHead id="next-heading" label="In development" title="What we're" tail="building next." />
          <div className="mt-14">
            <ScreeningCaller />
          </div>
        </div>
      </section>

      {labs.length > 0 && (
        <section aria-labelledby="labs-heading" className="relative z-10 border-t border-line py-24 md:py-28">
          <div className="container-x">
            <EditorialHead
              id="labs-heading"
              label="Labs"
              title="Measured,"
              tail="not mocked up."
              note="Real systems we build and benchmark in our labs on public data, with every number reproducible."
            />
            <ul className="mt-14 grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-2">
              {labs.map((p) => (
                <li key={p.slug}>
                  <ProjectCard p={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {studio.length > 0 && (
        <section aria-labelledby="studio-heading" className="relative z-10 border-t border-line bg-bg-2 py-24 md:py-28">
          <div className="container-x">
            <EditorialHead
              id="studio-heading"
              label="Studio"
              title="Concepts and"
              tail="showcase builds."
              note="Self-initiated work for fictional brands, showing how we'd approach problems in other industries. Figures in these case studies are design targets, never claimed results."
            />
            <ul className="mt-14 grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {studio.map((p) => (
                <li key={p.slug}>
                  <ProjectCard p={p} sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 92vw" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </div>
  );
}
