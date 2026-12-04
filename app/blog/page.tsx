import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/config/site";
import { breadcrumbSchema, ids } from "@/lib/schema";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { BLOG_CATEGORIES, formatPostDate, getPosts, type Post } from "@/lib/blog";
import { NewsletterForm } from "@/components/layout/NewsletterForm";
import { PostCard, type PostCardData } from "@/components/blog/PostCard";
import { BlogIndex } from "@/components/blog/BlogIndex";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Insights: field notes on applied AI",
    description: "Perspectives from Zaiphr Labs on private models, enterprise knowledge AI, agents, automation, platforms and growth. Practical, evidence-led, no hype.",
    path: "/blog",
    image: "/og/blog.jpg",
  }),
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/blog/rss.xml" } },
};

const toCard = (p: Post): PostCardData => ({
  slug: p.slug,
  title: p.title,
  description: p.description,
  category: p.category,
  date: p.date,
  dateLabel: formatPostDate(p.date),
  minutes: p.minutes,
  cover: p.cover,
});

export default function BlogPage() {
  const posts = getPosts("insights");
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const rest = posts.filter((p) => p !== featured);
  const categories = BLOG_CATEGORIES.filter((c) => rest.some((p) => p.category === c));

  return (
    <div className="theme-light bg-bg">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Blog",
            "@id": `${site.url}/blog#blog`,
            name: "Zaiphr Labs Insights",
            description: "Field notes on applied AI: private models, enterprise knowledge AI, agents, automation, platforms and growth.",
            url: `${site.url}/blog`,
            publisher: { "@id": ids.org },
            isPartOf: { "@id": ids.website },
            inLanguage: "en",
            blogPost: posts.map((p) => ({
              "@type": "BlogPosting",
              "@id": `${site.url}/blog/${p.slug}#article`,
              headline: p.title,
              url: `${site.url}/blog/${p.slug}`,
              datePublished: p.date,
              dateModified: p.updated ?? p.date,
            })),
          },
          breadcrumbSchema([["Insights", "/blog"]]),
        ]}
      />
      <section className="relative z-10 pt-[calc(var(--nav-h)+12vh)] pb-16">
        <div className="container-x">
          <p className="rise label-mono flex items-center gap-3 text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            Insights
          </p>
          <h1 className="rise mt-8 max-w-[14ch] font-editorial text-[clamp(3rem,7.6vw,8rem)] leading-[0.94] tracking-[-0.03em]" style={{ animationDelay: "0.08s" }}>
            Field notes <span className="italic text-muted">on applied AI.</span>
          </h1>
          <p className="rise mt-8 max-w-2xl text-lg leading-relaxed text-muted" style={{ animationDelay: "0.22s" }}>
            Practical perspectives on private models, knowledge systems, agents, automation and growth, written for leaders
            who&apos;d rather build than read about building.
          </p>
        </div>
      </section>

      {featured && (
        <section aria-label="Featured post" className="pb-24">
          <div className="container-x">
            <h2 className="label-mono mb-6 text-muted">Featured</h2>
            <PostCard post={toCard(featured)} large priority />
          </div>
        </section>
      )}

      {rest.length > 0 && (
        <section aria-labelledby="all-posts" className="border-t border-line py-20">
          <div className="container-x">
            <h2 id="all-posts" className="sr-only">All posts</h2>
            <BlogIndex posts={rest.map(toCard)} categories={[...categories]} />
          </div>
        </section>
      )}

      <section aria-labelledby="blog-digest" className="border-t border-line bg-bg-2 py-20">
        <div className="container-x grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="label-mono text-muted">( The AI Digest )</p>
            <h2 id="blog-digest" className="mt-6 font-editorial text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.02]">
              The AI news that matters for business, <span className="italic text-muted">every morning.</span>
            </h2>
          </div>
          <NewsletterForm className="max-w-md lg:col-span-5" />
        </div>
      </section>
    </div>
  );
}
