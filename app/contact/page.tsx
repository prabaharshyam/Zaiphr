import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, ids, webPageSchema } from "@/lib/schema";
import { Suspense } from "react";
import { site } from "@/config/site";
import { EditorialHead } from "@/components/ui/EditorialHead";
import { ProjectBriefForm } from "@/components/contact/ProjectBriefForm";
import { CalendarEmbed } from "@/components/contact/CalendarEmbed";

export const metadata: Metadata = pageMeta({
  title: "Contact Zaiphr Labs: book a strategy call",
  description: "Book a strategy call with Zaiphr Labs, or send a brief about the outcome you want: private models, enterprise knowledge AI, agents, workflows, platforms or brand.",
  path: "/contact",
  image: "/og/contact.jpg",
});

export default function ContactPage() {
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hi Zaiphr Labs, I'd like to discuss a project.")}`;
  const calendly = `${site.calendlyUrl}?hide_gdpr_banner=1&background_color=f5f4ef&text_color=0b0c10&primary_color=4f6b00`;
  const channels = [
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
    { label: "WhatsApp", value: site.phone, href: wa, external: true },
    { label: "Call", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
  ];
  return (
    <div data-quiet className="theme-light bg-bg">
      <JsonLd
        data={[
          webPageSchema({
            type: "ContactPage",
            path: "/contact",
            name: "Contact Zaiphr Labs",
            description: "Book a strategy call with Zaiphr Labs, or send a brief about the outcome you want.",
            extra: { mainEntity: { "@id": ids.org } },
          }),
          breadcrumbSchema([["Contact", "/contact"]]),
        ]}
      />
      <section className="relative z-10 pt-[calc(var(--nav-h)+12vh)] pb-16 md:pb-20">
        <div className="container-x">
          <p className="rise label-mono flex items-center gap-3 text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            Contact
          </p>
          <h1 className="rise mt-8 max-w-[16ch] font-editorial text-[clamp(3rem,7.6vw,8rem)] leading-[0.94] tracking-[-0.03em]" style={{ animationDelay: "0.08s" }}>
            Start with the outcome. <span className="italic text-muted">We&apos;ll design the rest.</span>
          </h1>
        </div>
      </section>

      <section className="relative z-10 pb-24 md:pb-32">
        <div className="container-x grid grid-cols-1 gap-16 lg:grid-cols-12">
          <aside className="space-y-10 lg:col-span-4">
            <p className="text-lg leading-relaxed text-muted">
              Tell us the result you need. A senior partner replies within one business day with an honest view, even if
              we&apos;re not the right fit.
            </p>
            <ul className="space-y-3">
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-bg-2 p-5 transition-colors hover:border-line-strong"
                  >
                    <span>
                      <span className="label-mono block text-[0.6rem] text-muted">{c.label}</span>
                      <span className="mt-1 block text-lg">{c.value}</span>
                    </span>
                    <span aria-hidden className="grid h-10 w-10 place-items-center rounded-full border border-line-strong transition-transform group-hover:-rotate-45">
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="border-t border-line pt-6 text-sm leading-relaxed text-muted">
              <p className="label-mono text-[0.6rem]">{site.location}</p>
              <p className="mt-3">NDAs as standard. Your data stays yours from the first conversation.</p>
            </div>
          </aside>
          <div className="rounded-3xl border border-line bg-bg-2 p-6 md:p-10 lg:col-span-8">
            <Suspense fallback={<div className="min-h-[30rem]" />}>
              <ProjectBriefForm />
            </Suspense>
          </div>
        </div>
      </section>

      <section aria-labelledby="call-heading" className="relative z-10 border-t border-line bg-bg-2 py-24 md:py-32">
        <div className="container-x">
          <EditorialHead id="call-heading" label="Prefer to talk?" title="Book a 30-minute" tail="strategy call." />
          <div className="mt-12 overflow-hidden rounded-3xl border border-line bg-bg">
            <CalendarEmbed src={calendly} title="Book a call with Zaiphr Labs" />
          </div>
          <p className="mt-4 text-sm text-muted">
            Calendar not loading?{" "}
            <a href={site.calendlyUrl} target="_blank" rel="noopener noreferrer" className="text-text underline underline-offset-4">
              Open it in a new tab
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
