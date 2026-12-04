import { lowerLabel } from "@/lib/utils";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { finderIndustries, getTool, industryPicks } from "@/config/ai-tools";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { ToolTile } from "@/components/directory/ToolTile";
import { FinderCta } from "@/components/directory/FinderCta";
import { DirectoryGuide } from "@/components/directory/DirectoryGuide";
import { industryGuides } from "@/config/ai-tools-guides";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { site } from "@/config/site";

export const generateStaticParams = () => finderIndustries.map((i) => ({ industry: i.slug }));

export async function generateMetadata({ params }: PageProps<"/ai-tools/for/[industry]">): Promise<Metadata> {
  const { industry } = await params;
  const ind = finderIndustries.find((i) => i.slug === industry);
  if (!ind) return {};
  return pageMeta({
    title: `Best AI tools for ${lowerLabel(ind.label)} (${new Date().getFullYear()})`,
    description: `The best AI tools for ${lowerLabel(ind.label)} in ${new Date().getFullYear()}: ${industryPicks[industry]?.intro ?? "hand-picked and compared."}`,
    path: `/ai-tools/for/${industry}`,
    image: "/og/ai-tools.jpg",
  });
}

export default async function IndustryPage({ params }: PageProps<"/ai-tools/for/[industry]">) {
  const { industry } = await params;
  const ind = finderIndustries.find((i) => i.slug === industry);
  const data = industryPicks[industry];
  const guide = industryGuides[industry];
  if (!ind || !data || !guide) notFound();
  const picks = data.picks.flatMap((p) => {
    const tool = getTool(p.toolId);
    return tool ? [{ tool, note: p.useFor }] : [];
  });
  const siblings = finderIndustries.filter((i) => i.slug !== industry).map((i) => ({ href: `/ai-tools/for/${i.slug}`, label: i.label }));
  return (
    <section className="pt-[calc(var(--nav-h)+10vh)] pb-28">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: `Best AI tools for ${ind.label}`,
            url: `${site.url}/ai-tools/for/${industry}`,
            itemListElement: picks.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.tool.name, url: p.tool.url })),
          },
          breadcrumbSchema([
            ["AI tools", "/ai-tools"],
            [ind.label, `/ai-tools/for/${industry}`],
          ]),
          faqSchema(guide.faqs),
        ]}
      />
      <div className="container-x">
        <Link href="/ai-tools" className="label-mono text-muted hover:text-text">← All AI tools</Link>
        <div className="mt-8">
          <Eyebrow>{ind.label}</Eyebrow>
        </div>
        <h1 className="font-display-wide mt-6 max-w-[18ch] text-[clamp(2.6rem,6vw,6rem)]">Best AI tools for {lowerLabel(ind.label)}</h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">{data.intro}</p>
        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.picks.map((p, i) => {
            const t = getTool(p.toolId);
            return t ? (
              <li key={p.toolId} className="relative">
                <span className="label-mono absolute -top-2.5 left-5 z-10 rounded-full bg-signature px-2 py-0.5 text-[0.56rem] text-signature-ink">#{i + 1}</span>
                <ToolTile tool={t} note={p.useFor} />
              </li>
            ) : null;
          })}
        </ol>
        <DirectoryGuide label={ind.label} tools={picks} guide={guide} siblings={siblings} />
        <FinderCta title={`Get a stack tailored to your ${lowerLabel(ind.label)} business`} />
      </div>
    </section>
  );
}
