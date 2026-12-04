import { lowerLabel } from "@/lib/utils";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { aiTools, toolCategories, type ToolCategory } from "@/config/ai-tools";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { ToolTile } from "@/components/directory/ToolTile";
import { FinderCta } from "@/components/directory/FinderCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/config/site";
import { categoryGuides } from "@/config/ai-tools-guides";
import { DirectoryGuide } from "@/components/directory/DirectoryGuide";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

const isCat = (c: string): c is ToolCategory => c in toolCategories;

export const generateStaticParams = () => Object.keys(toolCategories).map((category) => ({ category }));

export async function generateMetadata({ params }: PageProps<"/ai-tools/[category]">): Promise<Metadata> {
  const { category } = await params;
  if (!isCat(category)) return {};
  const label = toolCategories[category];
  const n = aiTools.filter((t) => t.category === category).length;
  return pageMeta({
    title: `Best AI tools for ${lowerLabel(label)} (${new Date().getFullYear()})`,
    description: `The ${n} best AI tools for ${lowerLabel(label)}, compared: what each is best for, pricing and free plans, India-ready options and how to choose.`,
    path: `/ai-tools/${category}`,
    image: "/og/ai-tools.jpg",
  });
}

export default async function CategoryPage({ params }: PageProps<"/ai-tools/[category]">) {
  const { category } = await params;
  if (!isCat(category)) notFound();
  const label = toolCategories[category];
  const tools = aiTools.filter((t) => t.category === category);
  const guide = categoryGuides[category];
  const siblings = (Object.keys(toolCategories) as ToolCategory[])
    .filter((c) => c !== category)
    .map((c) => ({ href: `/ai-tools/${c}`, label: toolCategories[c] }));
  return (
    <section className="pt-[calc(var(--nav-h)+10vh)] pb-28">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: `Best AI tools for ${label}`,
            url: `${site.url}/ai-tools/${category}`,
            itemListElement: tools.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, url: t.url })),
          },
          breadcrumbSchema([
            ["AI tools", "/ai-tools"],
            [label, `/ai-tools/${category}`],
          ]),
          faqSchema(guide.faqs),
        ]}
      />
      <div className="container-x">
        <Link href="/ai-tools" className="label-mono text-muted hover:text-text">← All AI tools</Link>
        <div className="mt-8">
          <Eyebrow>{`${tools.length} tools`}</Eyebrow>
        </div>
        <h1 className="font-display-wide mt-6 max-w-[18ch] text-[clamp(2.6rem,6vw,6rem)]">Best AI tools for {lowerLabel(label)}</h1>
        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-muted">{guide.intro}</p>
        <h2 className="sr-only">Tools</h2>
        <ul className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((t) => (
            <li key={t.id}>
              <ToolTile tool={t} />
            </li>
          ))}
        </ul>
        <DirectoryGuide label={label} tools={tools.map((tool) => ({ tool }))} guide={guide} siblings={siblings} />
        <FinderCta title={`Which ${lowerLabel(label)} tool fits your business?`} />
      </div>
    </section>
  );
}
