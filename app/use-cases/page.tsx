import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { useCases } from "@/config/use-cases";
import { UseCaseExplorer } from "@/components/sections/UseCaseExplorer";

export const metadata: Metadata = pageMeta({
  title: "AI use cases by industry: finance, healthcare, retail and more",
  description: "Proven AI and automation use cases for financial services, healthcare, retail, real estate, education, technology and hospitality, with how they work, the systems used and estimated time saved.",
  path: "/use-cases",
  image: "/og/use-cases.jpg",
});

export default function UseCasesPage() {
  return (
    <section className="theme-light relative bg-bg pt-[calc(var(--nav-h)+12vh)] pb-28">
      <div className="container-x">
        <p className="rise label-mono flex items-center gap-3 text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
          Industries
        </p>
        <h1 className="rise mt-8 max-w-[15ch] font-editorial text-[clamp(3rem,7.6vw,8rem)] leading-[0.94] tracking-[-0.03em]" style={{ animationDelay: "0.08s" }}>
          AI, applied <span className="italic text-muted">to your industry.</span>
        </h1>
        <p className="rise mt-10 max-w-2xl text-xl leading-relaxed text-muted" style={{ animationDelay: "0.22s" }}>
          {`${useCases.length} proven AI patterns across financial services, healthcare, retail, real estate, education, technology and hospitality. Open any card to see how it works, the systems involved and the time it typically returns. Time savings are typical estimates, not guarantees.`}
        </p>
        <div className="mt-16">
          <UseCaseExplorer items={useCases} />
        </div>
      </div>
    </section>
  );
}
