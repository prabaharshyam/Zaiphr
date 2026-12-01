import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import { getService, services } from "@/config/services";
import { serviceDetails } from "@/config/service-details";
import { site } from "@/config/site";
import { getProjects, isConcept, toCard } from "@/lib/work";
import { CapabilityHero } from "@/components/sections/capability/CapabilityHero";
import { Challenge, Delivers, Steps } from "@/components/sections/capability/CapabilityBody";
import { Industries } from "@/components/sections/capability/Industries";
import { Partner } from "@/components/sections/landing/Partner";
import { Trust } from "@/components/sections/landing/Trust";
import { Faq } from "@/components/sections/service/Faq";
import { ProjectCard } from "@/components/work/ProjectCard";
import { EditorialHead } from "@/components/ui/EditorialHead";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { JsonLd } from "@/components/seo/JsonLd";
import { Terminal } from "@/components/ui/Terminal";
import { demoRunCommand, demoRunLines } from "@/lib/labs";

/** Search-friendly titles: what people type, plus where we work. */
const seoTitles: Record<string, string> = {
  "private-models": "Custom AI Models Trained on Your Data: Private LLM Fine-Tuning",
  "enterprise-knowledge-ai": "Enterprise RAG Applications & Knowledge AI",
  "voice-conversational-agents": "AI Voice Agents, Callers & Chatbots",
  "autonomous-workflows": "Agentic Workflow Automation & Process Optimisation",
  "ai-native-platforms": "AI-Native Platforms: Commerce, Web & Mobile Products",
  "brand-growth": "Brand Strategy, Naming & AI-Powered Growth",
};

export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  const d = serviceDetails[slug];
  if (!s || !d) return {};
  return pageMeta({
    title: seoTitles[s.slug] ?? s.title,
    description: d.intro,
    path: `/services/${s.slug}`,
    image: `/og/service-${s.slug}.jpg`,
  });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  const detail = serviceDetails[slug];
  if (!service || !detail) notFound();

  const i = services.findIndex((s) => s.slug === slug);
  const next = services[(i + 1) % services.length];
  // Only shipped client work: concept builds are shown on /work, where they're labelled.
  const projects = getProjects()
    .filter((p) => p.services.includes(slug) && !isConcept(p))
    .map(toCard);

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: service.title,
            description: detail.intro,
            serviceType: service.title,
            url: `${site.url}/services/${service.slug}`,
            provider: { "@type": "Organization", "@id": `${site.url}/#org`, name: site.name, url: site.url },
            areaServed: "Worldwide",
            category: "Applied AI",
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: site.url },
              { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
              { "@type": "ListItem", position: 3, name: service.title, item: `${site.url}/services/${service.slug}` },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: detail.faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ]}
      />
      <CapabilityHero service={service} detail={detail} />
      <Challenge detail={detail} />
      <Delivers detail={detail} />
      <Industries detail={detail} title={service.title} />
      <Steps detail={detail} />

      {service.slug === "private-models" && (
        <section aria-labelledby="run-heading" className="theme-light relative z-10 border-t border-line bg-bg-2 py-24 md:py-32">
          <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="label-mono text-muted">( Zaiphr Labs )</p>
              <h2 id="run-heading" className="mt-6 font-editorial text-[clamp(2.4rem,4.4vw,4.4rem)] leading-[0.98]">
                Measured, <span className="italic text-muted">not mocked up.</span>
              </h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
                The same small open model, before and after training on a bank&apos;s support queries. Four CPU cores, no data
                leaving the machine, every figure reproducible.
              </p>
              <TransitionLink href="/work/private-model-demo" className="label-mono mt-8 inline-block text-text underline-offset-4 hover:underline">
                Read the Labs demo →
              </TransitionLink>
            </div>
            <div className="lg:col-span-7">
              <Terminal title="labs / private-model-demo · measured run" lines={demoRunLines} copy={demoRunCommand} />
            </div>
          </div>
        </section>
      )}

      {projects.length > 0 && (
        <section aria-labelledby="sw-heading" className="theme-light relative z-10 border-t border-line bg-bg py-24 md:py-32">
          <div className="container-x">
            <EditorialHead id="sw-heading" label="Proof" title="Shipped" tail="and measured." />
            <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-2">
              {projects.map((p) => (
                <ProjectCard key={p.slug} p={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Partner />
      <Trust />

      <section aria-labelledby="faq-heading" className="theme-light relative z-10 bg-bg py-24 md:py-32">
        <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label-mono text-muted">( FAQ )</p>
            <h2 id="faq-heading" className="mt-6 font-editorial text-[clamp(2.4rem,4.4vw,4.4rem)] leading-[0.98]">
              Questions, <span className="italic text-muted">answered.</span>
            </h2>
          </div>
          <div className="lg:col-span-8">
            <Faq items={detail.faqs} />
          </div>
        </div>
      </section>

      <section className="theme-light relative z-10 border-t border-line bg-bg-2">
        <TransitionLink href={`/services/${next.slug}`} data-cursor="Next" className="group container-x block py-20 md:py-28">
          <p className="label-mono text-muted">Next capability · {next.index}</p>
          <p className="mt-5 font-editorial text-[clamp(2.4rem,7vw,7rem)] leading-[0.95] transition-colors group-hover:text-accent">
            {next.title} <span aria-hidden>→</span>
          </p>
          <p className="mt-4 max-w-xl text-lg text-muted italic">{next.outcome}</p>
        </TransitionLink>
      </section>
    </>
  );
}
