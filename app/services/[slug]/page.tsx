import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import { getService, legacyServiceSlugs, services } from "@/config/services";
import { serviceDetails } from "@/config/service-details";
import { site } from "@/config/site";
import { getProject, getProjects, isConcept, toCard } from "@/lib/work";
import { CapabilityHero } from "@/components/sections/capability/CapabilityHero";
import { Challenge, Delivers, Steps } from "@/components/sections/capability/CapabilityBody";
import { VoicePortfolio } from "@/components/sections/capability/VoicePortfolio";
import { Industries } from "@/components/sections/capability/Industries";
import { Partner } from "@/components/sections/landing/Partner";
import { Trust } from "@/components/sections/landing/Trust";
import { Faq } from "@/components/sections/service/Faq";
import { ProjectCard } from "@/components/work/ProjectCard";
import { EditorialHead } from "@/components/ui/EditorialHead";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { PostCard } from "@/components/blog/PostCard";
import { getPosts, formatPostDate } from "@/lib/blog";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, faqSchema, ids } from "@/lib/schema";
import { Terminal } from "@/components/ui/Terminal";
import { demoRunCommand, demoRunLines } from "@/lib/labs";

/** Search titles: lead with the term buyers search for; kept under ~60 characters with the brand. */
const seoTitles: Record<string, string> = {
  "private-models": "Private LLM Development & Fine-Tuning",
  "enterprise-knowledge-ai": "Enterprise RAG Development & AI Search",
  "voice-conversational-agents": "AI Voice Agent & Chatbot Development",
  "autonomous-workflows": "Agentic AI & Workflow Automation Services",
  "ai-native-platforms": "AI-Native Platform & Product Development",
  "brand-growth": "Brand Strategy, Naming & AI-Powered Growth",
};

/** Search snippets (under 160 characters). The longer intro stays on the page and in schema. */
const metaDescriptions: Record<string, string> = {
  "private-models":
    "Private LLM development: we fine-tune models on your proprietary data, test them on your own benchmarks and deploy them in your cloud or on-premise.",
  "enterprise-knowledge-ai":
    "Enterprise RAG and AI search built on your documents and systems: accurate, cited answers for teams and customers, with access controls and accuracy tests.",
  "voice-conversational-agents":
    "AI voice agents and chatbots that answer, qualify, book and resolve across phone, WhatsApp and web, in your customers' languages, with human handoff.",
  "autonomous-workflows":
    "Agentic AI workflow automation that removes manual work across the systems your teams already use, with guardrails, human approval and measured results.",
  "ai-native-platforms":
    "AI-native platforms: commerce, web and mobile products and internal tools, engineered to production standard with AI built into the core of the product.",
  "brand-growth":
    "Brand strategy, naming and identity plus AI-powered growth systems, including visibility in ChatGPT and AI search, so buyers see you as the obvious choice.",
};

export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  const d = serviceDetails[slug];
  if (!s || !d) return {};
  return pageMeta({
    title: seoTitles[s.slug] ?? s.title,
    description: metaDescriptions[s.slug] ?? d.intro,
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
  // Articles about this capability (older posts may still name a pre-repositioning service slug).
  const reading = getPosts()
    .filter((p) => (legacyServiceSlugs[p.service] ?? p.service) === slug)
    .sort((a, b) => (a.collection === b.collection ? 0 : a.collection === "insights" ? -1 : 1))
    .slice(0, 3);
  // The voice page opens with its own portfolio section, so its feature project isn't repeated further down.
  const voiceFeature = slug === "voice-conversational-agents" ? getProject("zarina-ai") : undefined;
  // Only shipped client work: concept builds are shown on /work, where they're labelled.
  const projects = getProjects()
    .filter((p) => p.services.includes(slug) && !isConcept(p) && p.slug !== voiceFeature?.slug)
    .map(toCard);

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${site.url}/services/${service.slug}#service`,
            name: service.title,
            alternateName: seoTitles[service.slug],
            description: detail.intro,
            serviceType: seoTitles[service.slug] ?? service.title,
            url: `${site.url}/services/${service.slug}`,
            provider: { "@id": ids.org },
            areaServed: "Worldwide",
            category: "Applied AI",
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: `${service.title} capabilities`,
              itemListElement: service.capabilities.map((c) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: c } })),
            },
          },
          breadcrumbSchema([
            ["Services", "/services"],
            [service.title, `/services/${service.slug}`],
          ]),
          faqSchema(detail.faqs),
        ]}
      />
      <CapabilityHero service={service} detail={detail} />
      {voiceFeature && <VoicePortfolio project={voiceFeature} />}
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

      {reading.length > 0 && (
        <section aria-labelledby="reading-heading" className="theme-light relative z-10 border-t border-line bg-bg py-24 md:py-32">
          <div className="container-x">
            <EditorialHead id="reading-heading" label="Insights" title="Related" tail="reading." />
            <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-3">
              {reading.map((r) => (
                <PostCard
                  key={r.slug}
                  post={{ slug: r.slug, title: r.title, description: r.description, category: r.category, date: r.date, dateLabel: formatPostDate(r.date), minutes: r.minutes, cover: r.cover }}
                />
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
