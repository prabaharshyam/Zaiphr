import type { Metadata } from "next";
import Image from "next/image";
import { pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, ids, webPageSchema } from "@/lib/schema";
import { about } from "@/config/about";
import { EditorialHead } from "@/components/ui/EditorialHead";
import { Trust } from "@/components/sections/landing/Trust";
import { ClosingCta } from "@/components/sections/landing/ClosingCta";
import { Testimonials } from "@/components/sections/Testimonials";

export const metadata: Metadata = pageMeta({
  title: "About Zaiphr Labs: Applied AI, built on craft",
  description:
    "Zaiphr Labs is an applied AI company led by founder Shyam Prabahar: 12 years building and scaling products and 350+ brand partnerships. Meet the team.",
  path: "/about",
  image: "/og/about.jpg",
});

export default function AboutPage() {
  const { team, taste, founder } = about;
  return (
    <div className="theme-light bg-bg">
      <JsonLd
        data={[
          webPageSchema({
            type: "AboutPage",
            path: "/about",
            name: "About Zaiphr Labs",
            description: about.mission,
            extra: { mainEntity: { "@id": ids.org }, about: [{ "@id": ids.org }, { "@id": ids.founder }] },
          }),
          breadcrumbSchema([["About", "/about"]]),
        ]}
      />
      {/* Hero */}
      <section className="relative z-10 pt-[calc(var(--nav-h)+12vh)] pb-20 md:pb-28">
        <div className="container-x">
          <p className="rise label-mono flex items-center gap-3 text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            About
          </p>
          <h1 className="rise mt-8 max-w-[16ch] font-editorial text-[clamp(3rem,8vw,8.5rem)] leading-[0.94] tracking-[-0.03em]" style={{ animationDelay: "0.08s" }}>
            Applied AI, <span className="italic text-muted">built on craft.</span>
          </h1>
          <p className="rise mt-10 max-w-3xl font-editorial text-[clamp(1.6rem,2.6vw,2.4rem)] leading-[1.18]" style={{ animationDelay: "0.22s" }}>
            {about.mission}
          </p>
        </div>
      </section>

      {/* Founder */}
      <section id="founder" aria-labelledby="founder-heading" className="relative z-10 scroll-mt-20 border-t border-line bg-bg-2 py-24 md:py-32">
        <div className="container-x grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="label-mono text-muted">( The founder )</p>
            <div className="relative mt-6 aspect-[4/5] max-w-md overflow-hidden rounded-3xl border border-line bg-bg">
              <Image
                src={founder.photo}
                alt={`${founder.name}, ${founder.role} of Zaiphr Labs`}
                fill
                sizes="(min-width: 1024px) 28rem, 92vw"
                className="object-cover object-top"
                priority
              />
            </div>
            <h2 id="founder-heading" className="mt-8 font-editorial text-[clamp(2.6rem,5vw,5rem)] leading-[0.96]">
              {founder.name}
            </h2>
            <p className="mt-3 text-lg text-muted">{founder.role}</p>
            <a
              href={founder.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="label-mono mt-6 inline-flex items-center gap-2 text-text underline-offset-4 hover:underline"
            >
              LinkedIn <span aria-hidden>↗</span>
            </a>
          </div>
          <div className="space-y-6 lg:col-span-7">
            {founder.bio.map((para, i) => (
              <p key={i} className={i === 0 ? "font-editorial text-[clamp(1.6rem,2.6vw,2.4rem)] leading-[1.15]" : "text-lg leading-relaxed text-muted"}>
                {para}
              </p>
            ))}
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-4">
              {founder.stats.map((s) => (
                <div key={s.label} className="flex flex-col bg-bg p-5">
                  <dt className="order-2 mt-3 text-xs leading-snug text-muted">{s.label}</dt>
                  <dd className="order-1 font-editorial text-3xl leading-none">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Taste */}
      <section aria-labelledby="taste-heading" className="theme-dark relative z-10 bg-bg py-24 md:py-32">
        <div className="container-x">
          <EditorialHead id="taste-heading" label={taste.eyebrow} title="Anyone can build now." tail="Taste decides what's worth building." />
          <div className="mt-16 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-6 lg:col-span-5">
              {taste.body.map((para, i) => (
                <p key={i} className={i === 0 ? "text-xl leading-relaxed" : "text-lg leading-relaxed text-muted"}>
                  {para}
                </p>
              ))}
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <div className="label-mono grid grid-cols-2 gap-6 border-b border-line-strong pb-4 text-[0.62rem]">
                <span className="text-muted">Easy with AI</span>
                <span className="text-accent">Needs taste</span>
              </div>
              <ul>
                {taste.contrast.map((c) => (
                  <li key={c.easy} className="grid grid-cols-2 gap-6 border-b border-line py-5">
                    <span className="text-muted">{c.easy}</span>
                    <span className="font-medium">{c.taste}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mx-auto mt-24 max-w-4xl text-center font-editorial text-[clamp(1.8rem,3.4vw,3.2rem)] leading-[1.12]">
            {taste.closing}
          </p>
        </div>
      </section>

      {/* Values */}
      <section aria-labelledby="values-heading" className="relative z-10 py-24 md:py-32">
        <div className="container-x">
          <EditorialHead id="values-heading" label="Values" title="What we won't" tail="compromise on." />
          <ul className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
            {about.values.map((v, i) => (
              <li key={v.title} className="flex min-h-[16rem] flex-col justify-between bg-bg p-7">
                <span aria-hidden className="font-editorial text-4xl text-muted italic">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-xl font-medium">{v.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{v.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Team & principles */}
      <section aria-labelledby="team-heading" className="relative z-10 border-t border-line bg-bg-2 py-24 md:py-32">
        <div className="container-x">
          <EditorialHead id="team-heading" label="The team" title={team.headline} note={team.body} />
          <ul className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {team.crews.map((c, i) => (
              <li key={c.title} className="flex min-h-[18rem] flex-col justify-between rounded-3xl border border-line bg-bg p-7">
                <span aria-hidden className="font-editorial text-4xl text-muted italic">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-xl font-medium">{c.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{c.text}</p>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {c.tags.map((t) => (
                      <li key={t} className="rounded-full border border-line px-2.5 py-1 text-[0.72rem] text-muted">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
          <dl className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {about.principles.map(([t, d]) => (
              <div key={t} className="bg-bg p-7">
                <dt className="text-lg font-medium">{t}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Stack */}
      <section aria-labelledby="stack-heading" className="relative z-10 border-t border-line py-24 md:py-32">
        <div className="container-x">
          <EditorialHead id="stack-heading" label="Stack" title="The tools" tail="we build with." />
          <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
            {about.stack.map((g) => (
              <div key={g.group}>
                <p className="label-mono border-b border-line pb-3 text-muted">{g.group}</p>
                <ul className="mt-4 space-y-2.5">
                  {g.items.map((t) => (
                    <li key={t} className="text-lg">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
      <Trust />
      <ClosingCta />
    </div>
  );
}
