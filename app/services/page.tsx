import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Pillars } from "@/components/sections/landing/Pillars";
import { Partner } from "@/components/sections/landing/Partner";
import { Trust } from "@/components/sections/landing/Trust";
import { ClosingCta } from "@/components/sections/landing/ClosingCta";

export const metadata: Metadata = pageMeta({
  title: "Capabilities: Private Models, RAG, AI Agents, Automation, Platforms & Brand",
  description:
    "Six capabilities in three pillars: private models trained on your data and enterprise knowledge (RAG) AI; voice and chat agents and autonomous workflows; AI-native platforms and brand and growth systems.",
  path: "/services",
  image: "/og/services.jpg",
});

export default function ServicesPage() {
  return (
    <>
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
