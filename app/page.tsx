import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/config/site";
import { ids, webPageSchema } from "@/lib/schema";
import { LandingHero } from "@/components/sections/landing/LandingHero";
import { FounderBand } from "@/components/sections/landing/FounderBand";
import { Pillars } from "@/components/sections/landing/Pillars";
import { Systems } from "@/components/sections/landing/Systems";
import { SelectedWork } from "@/components/sections/landing/SelectedWork";
import { Partner } from "@/components/sections/landing/Partner";
import { Trust } from "@/components/sections/landing/Trust";
import { ClosingCta } from "@/components/sections/landing/ClosingCta";
import { CompanyFaq } from "@/components/sections/home/CompanyFaq";

export const revalidate = 600;

export const metadata: Metadata = pageMeta({
  title: `${site.name} | Applied AI: Private LLMs, RAG & AI Agents`,
  description:
    "Zaiphr Labs is an applied AI company. We build private LLMs, enterprise RAG, AI voice agents and agentic workflows that you own, deployed in your own cloud.",
  path: "/",
  image: "/og/home.jpg",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          type: "WebPage",
          path: "/",
          name: `${site.name} | ${site.tagline}`,
          description: site.description,
          extra: { about: { "@id": ids.org }, primaryImageOfPage: `${site.url}/og/home.jpg` },
        })}
      />
      <LandingHero />
      <FounderBand />
      <Pillars />
      <Systems />
      <SelectedWork />
      <Partner />
      <Trust />
      <div className="theme-light">
        <CompanyFaq />
      </div>
      <ClosingCta />
    </>
  );
}
