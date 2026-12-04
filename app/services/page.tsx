import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/config/site";
import { services } from "@/config/services";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { Pillars } from "@/components/sections/landing/Pillars";
import { Partner } from "@/components/sections/landing/Partner";
import { Trust } from "@/components/sections/landing/Trust";
import { ClosingCta } from "@/components/sections/landing/ClosingCta";

export const metadata: Metadata = pageMeta({
  title: "AI Development Services: LLMs, RAG & Agents",
  description:
    "Applied AI services: private LLM fine-tuning, enterprise RAG, AI voice and chat agents, agentic workflow automation, AI-native platforms and brand growth.",
  path: "/services",
  image: "/og/services.jpg",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            type: "CollectionPage",
            path: "/services",
            name: "Applied AI services from Zaiphr Labs",
            description: "Private models, enterprise knowledge AI, voice and conversational agents, autonomous workflows, AI-native platforms and brand and growth systems.",
            extra: {
              mainEntity: {
                "@type": "ItemList",
                itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.title, url: `${site.url}/services/${s.slug}` })),
              },
            },
          }),
          breadcrumbSchema([["Services", "/services"]]),
        ]}
      />
      <section className="theme-light relative z-10 bg-bg pt-[calc(var(--nav-h)+12vh)] pb-16 md:pb-24">
        <div className="container-x">
          <p className="rise label-mono flex items-center gap-3 text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            Capabilities
          </p>
          <h1 className="rise mt-8 max-w-[18ch] font-editorial text-[clamp(3rem,7.6vw,8rem)] leading-[0.94] tracking-[-0.03em]" style={{ animationDelay: "0.1s" }}>
            Intelligence you own, <span className="italic text-muted">operations that scale.</span>
          </h1>
          <p className="rise mt-10 max-w-2xl text-lg leading-relaxed text-muted md:text-xl" style={{ animationDelay: "0.25s" }}>
            From private models trained on your data to the platforms and brand your customers see, one senior team designs,
            builds and runs it, measured against the outcomes you care about.
          </p>
        </div>
      </section>
      <Pillars />
      <Partner />
      <Trust />
      <ClosingCta />
    </>
  );
}
