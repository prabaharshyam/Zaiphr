import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote-client/rsc";
import { site } from "@/config/site";
import { about } from "@/config/about";
import { formatPostDate, getPost, getPosts, relatedPosts } from "@/lib/blog";
import { mdxOptions } from "@/lib/mdx";
import { blogComponents } from "@/components/blog/mdx";
import { Toc } from "@/components/blog/Toc";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { Share } from "@/components/blog/Share";
import { PostCard } from "@/components/blog/PostCard";
import { Faq } from "@/components/sections/service/Faq";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, faqSchema, ids } from "@/lib/schema";
import { legacyServiceSlugs } from "@/config/services";
import { TransitionLink } from "@/components/ui/TransitionLink";

export const generateStaticParams = () => getPosts().map((p) => ({ slug: p.slug }));
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  // Search results show ~60 characters: short titles get the brand suffix, long ones stand alone.
  const title = p.seoTitle ?? p.title;
  return pageMeta({
    title,
    absoluteTitle: title.length > 46,
    description: p.description,
    path: `/blog/${p.slug}`,
    image: p.cover,
    imageSize: { width: 1600, height: 900 },
    type: "article",
    article: { publishedTime: p.date, modifiedTime: p.updated ?? p.date, tags: p.tags },
  });
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const url = `${site.url}/blog/${post.slug}`;
  const related = relatedPosts(post);
  // Flagship Insights are authored by the founder; Labs field guides by the team.
  const founder = post.collection === "insights" ? about.founder : null;

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: post.title,
      ...(post.seoTitle ? { alternativeHeadline: post.seoTitle } : {}),
      description: post.description,
      image: { "@type": "ImageObject", url: `${site.url}${post.cover}`, width: 1600, height: 900 },
      datePublished: post.date,
      dateModified: post.updated ?? post.date,
      author: founder
        ? { "@type": "Person", "@id": ids.founder, name: founder.name, jobTitle: founder.role, url: `${site.url}/about#founder`, image: `${site.url}${founder.photo}`, sameAs: [founder.linkedin] }
        : { "@type": "Organization", "@id": ids.org, name: site.name, url: site.url },
      publisher: { "@type": "Organization", "@id": ids.org, name: site.name, url: site.url, logo: { "@type": "ImageObject", url: `${site.url}/icon-512.png` } },
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      isPartOf: { "@id": ids.website },
      inLanguage: "en",
      wordCount: post.words,
      timeRequired: `PT${post.minutes}M`,
      keywords: post.tags.join(", "),
      articleSection: post.category,
      about: { "@id": `${site.url}/services/${legacyServiceSlugs[post.service] ?? post.service}#service` },
    },
    breadcrumbSchema([
      post.collection === "labs" ? ["Labs", "/labs"] : ["Insights", "/blog"],
      [post.title, `/blog/${post.slug}`],
    ]),
    ...(post.faq.length
      ? [faqSchema(post.faq)]
      : []),
  ];

  return (
    <article id="post" className="theme-light relative bg-bg pb-24">
      <ReadingProgress target="post-body" />
      <JsonLd data={schema} />

      <header className="container-x pt-[calc(var(--nav-h)+8vh)] pb-12">
        <nav aria-label="Breadcrumb" className="label-mono text-[0.65rem] text-muted">
          {post.collection === "labs" ? (
            <TransitionLink href="/labs#field-guides" className="hover:text-text">Labs · Field guides</TransitionLink>
          ) : (
            <TransitionLink href="/blog" className="hover:text-text">Insights</TransitionLink>
          )}
          <span className="mx-2">/</span>
          <span className="text-accent">{post.category}</span>
        </nav>
        <h1 className="font-editorial mt-8 max-w-[22ch] text-[clamp(2.6rem,5.8vw,5.6rem)] leading-[1]">{post.title}</h1>
        <p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted">{post.description}</p>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
          <p className="label-mono text-[0.65rem] text-muted">
            {founder ? (
              <TransitionLink href="/about#founder" className="inline-flex items-center gap-2 align-middle text-text hover:underline">
                <span className="relative inline-block h-6 w-6 overflow-hidden rounded-full border border-line">
                  <Image src={founder.photo} alt="" fill sizes="24px" className="object-cover object-top" />
                </span>
                {founder.name}
              </TransitionLink>
            ) : (
              <>{site.name} team</>
            )}{" "}
            · <time dateTime={post.date}>{formatPostDate(post.date)}</time> · {post.minutes} min read
            {post.updated && <> · Updated <time dateTime={post.updated}>{formatPostDate(post.updated)}</time></>}
          </p>
          <Share url={url} title={post.title} />
        </div>
      </header>

      <div className="container-x">
        <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-line">
          <Image src={post.cover} alt={post.title} fill priority sizes="(min-width: 1400px) 1320px, 100vw" className="object-cover" />
        </div>
      </div>

      <div className="container-x mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-[calc(var(--nav-h)+2rem)]">
            <Toc headings={post.headings} />
          </div>
        </aside>
        <div id="post-body" className="prose-zl min-w-0 lg:col-span-8 lg:col-start-5 xl:col-span-7 xl:col-start-5">
          <MDXRemote source={post.body} options={mdxOptions} components={blogComponents} />
        </div>
      </div>

      {founder && (
        <section aria-label="About the author" className="container-x mt-16 grid grid-cols-1 lg:grid-cols-12">
          <div className="flex items-start gap-5 rounded-3xl border border-line bg-bg-2 p-6 md:p-8 lg:col-span-8 lg:col-start-5 xl:col-span-7">
            <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-line">
              <Image src={founder.photo} alt={founder.name} fill sizes="64px" className="object-cover object-top" />
            </span>
            <div>
              <p className="label-mono text-[0.6rem] text-muted">Written by</p>
              <p className="mt-1 text-lg font-medium">
                {founder.name} <span className="text-muted">· {founder.role}, {site.name}</span>
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Twelve years building and scaling products, including at a FAANG company, a world-leading premium automaker and a
                Fortune 500 multinational, and 350+ brands since. Now building private models, agents and platforms companies own.
              </p>
              <p className="mt-4 flex gap-5">
                <TransitionLink href="/about#founder" className="label-mono text-text underline-offset-4 hover:underline">
                  About →
                </TransitionLink>
                <a href={founder.linkedin} target="_blank" rel="noopener noreferrer" className="label-mono text-muted underline-offset-4 hover:text-text hover:underline">
                  LinkedIn ↗
                </a>
              </p>
            </div>
          </div>
        </section>
      )}

      {post.faq.length > 0 && (
        <section aria-labelledby="post-faq" className="container-x mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8 lg:col-start-5 xl:col-span-7">
            <h2 id="post-faq" className="font-editorial text-[clamp(2rem,3.4vw,3rem)]">Questions people ask</h2>
            <div className="mt-8">
              <Faq items={post.faq} />
            </div>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section aria-labelledby="related" className="mt-28 border-t border-line pt-20">
          <div className="container-x">
            <div className="flex items-end justify-between gap-6">
              <h2 id="related" className="font-editorial text-[clamp(2rem,3.4vw,3rem)]">Keep reading</h2>
              <TransitionLink href={post.collection === "labs" ? "/labs#field-guides" : "/blog"} className="label-mono text-muted hover:text-accent">
                {post.collection === "labs" ? "All field guides →" : "All insights →"}
              </TransitionLink>
            </div>
            <ul className="mt-12 grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <PostCard
                    post={{ slug: r.slug, title: r.title, description: r.description, category: r.category, date: r.date, dateLabel: formatPostDate(r.date), minutes: r.minutes, cover: r.cover }}
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </article>
  );
}
