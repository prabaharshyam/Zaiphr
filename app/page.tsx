import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/config/site";
import { ids, webPageSchema } from "@/lib/schema";
import { Hero } from "@/components/home/Hero";
import { Story } from "@/components/home/Story";
import { Console } from "@/components/home/Console";
import { Outcome } from "@/components/home/Outcome";
import { Work } from "@/components/home/Work";
import { Deck } from "@/components/home/Deck";
import { Closing } from "@/components/home/Closing";
import { HomeCanvas } from "@/components/home/HomeCanvas";
import { ScrollFx } from "@/components/home/ScrollFx";
import { Dock } from "@/components/home/Dock";
import { PerfHud } from "@/components/home/PerfHud";
import { FounderBand } from "@/components/sections/landing/FounderBand";
import { Partner } from "@/components/sections/landing/Partner";
import { Trust } from "@/components/sections/landing/Trust";
import { CompanyFaq } from "@/components/sections/home/CompanyFaq";

export const revalidate = 600;

export const metadata: Metadata = pageMeta({
  title: `${site.name} | AI-Native Agency: AI Agents & Private LLMs`,
  description:
    "Zaiphr Labs is an AI-native agency. We build and run AI agents, private LLMs, enterprise RAG and automated workflows for you, in your cloud and owned by you.",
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
      <HomeCanvas />
      {process.env.VERCEL_ENV === "preview" && <PerfHud />}
      <Hero />
      <Story />
      <Console />
      <Outcome />
      <Work />
      <Deck />
      {/* data-nav-theme tells the nav which colours to use; data-dock names the section in the dock. */}
      <div data-nav-theme="light" data-dock="Leadership">
        <FounderBand />
      </div>
      <div data-nav-theme="light" data-dock="How we partner">
        <Partner />
      </div>
      <div data-nav-theme="dark" data-dock="Trust">
        <Trust />
      </div>
      <div className="theme-light" data-nav-theme="light" data-dock="Questions">
        <CompanyFaq />
      </div>
      <Closing />
      <Dock />
      <ScrollFx />
    </>
  );
}
