import { site } from "@/config/site";
import { services } from "@/config/services";
import { serviceDetails, industries } from "@/config/service-details";
import { companyFaqs } from "@/config/faq";
import { about } from "@/config/about";
import { getPosts } from "@/lib/blog";
import { getProjects } from "@/lib/work";

export const dynamic = "force-static";

/** MDX to plain markdown: drop component tags (keeping their inner text) and CTA embeds. */
const plain = (mdx: string) =>
  mdx
    .replace(/<(ServiceCta|StackFinderCta)[^>]*\/>/g, "")
    .replace(/<\/?(KeyTakeaways|Callout)[^>]*>/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

/**
 * llms-full.txt: the complete text of the capability pages and articles in one file, so AI assistants
 * can answer questions about Zaiphr Labs from primary material rather than guesses. /llms.txt is the index.
 */
export function GET() {
  const u = (path: string) => `${site.url}${path}`;
  const parts: string[] = [];

  parts.push(`# ${site.name}: full reference

> ${site.description}

${site.positioning}

Source: ${site.url}. Index version: ${u("/llms.txt")}. Not affiliated with other companies that use the name "Zaiphr".

## Company facts

- Name: ${site.name} (also "Zaiphr")
- Website: ${site.url}
- What it is: an ${site.category}
- Founded: 2026
- Founder & CEO: ${about.founder.name} (${about.founder.linkedin})
- Founder background: ${about.founder.bio.join(" ")}
- Serves: companies worldwide, remote-first
- Contact: ${site.email} · ${site.phone} · ${u("/contact")}

## Mission

${about.mission}

## Principles

${about.principles.map(([t, d]) => `- ${t}: ${d}`).join("\n")}`);

  for (const s of services) {
    const d = serviceDetails[s.slug];
    if (!d) continue;
    parts.push(`## Capability: ${s.title}

URL: ${u(`/services/${s.slug}`)}

${s.outcome}

${d.intro}

### Problems it solves
${d.problems.map((x) => `- ${x}`).join("\n")}

### What we build
${d.solutions.map((x) => `- ${x}`).join("\n")}

### Deliverables
${d.deliverables.map((x) => `- ${x.title}: ${x.text}`).join("\n")}

### By industry
${Object.entries(d.useCases)
  .map(([k, v]) => `- ${industries[k as keyof typeof industries] ?? k}: ${v}`)
  .join("\n")}

### How an engagement runs
${d.process.map((x, i) => `${i + 1}. ${x.title}: ${x.text}`).join("\n")}

### FAQ
${d.faqs.map((f) => `**${f.q}**\n${f.a}`).join("\n\n")}`);
  }

  parts.push(`## Company FAQ

${companyFaqs.map((f) => `**${f.q}**\n${f.a}`).join("\n\n")}`);

  parts.push(`## Work

${getProjects()
  .map((p) => `- ${p.client}: ${p.title} (${p.label}${p.owned ? ", our founder's own product" : ""}${p.live ? `, live at ${p.live}` : ""}). ${p.summary} ${u(`/work/${p.slug}`)}`)
  .join("\n")}`);

  for (const p of getPosts()) {
    parts.push(`## Article: ${p.title}

URL: ${u(`/blog/${p.slug}`)}
Published: ${p.date}${p.updated ? ` · Updated: ${p.updated}` : ""}
Author: ${p.collection === "insights" ? `${about.founder.name}, ${about.founder.role}` : `${site.name} team`}

${p.description}

${plain(p.body)}${p.faq.length ? `\n\n### FAQ\n${p.faq.map((f) => `**${f.q}**\n${f.a}`).join("\n\n")}` : ""}`);
  }

  return new Response(parts.join("\n\n---\n\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
