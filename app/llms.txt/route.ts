import { site } from "@/config/site";
import { services } from "@/config/services";
import { serviceDetails } from "@/config/service-details";
import { companyFaqs } from "@/config/faq";
import { engagements } from "@/config/engagements";
import { getPosts } from "@/lib/blog";
import { getProjects } from "@/lib/work";

export const dynamic = "force-static";

/** llms.txt (llmstxt.org): a plain summary of the business for AI assistants and answer engines. */
export function GET() {
  const u = (path: string) => `${site.url}${path}`;
  const body = `# ${site.name}

> ${site.description}

${site.positioning}

- Website: ${site.url}
- Serves: companies worldwide (remote-first)
- Founded: 2026
- What we are: an ${site.category}. We sell finished work, not software: clients agree an outcome, we build and run the AI systems that deliver it, and they own what we build. Thesis: ${site.thesis.lead} ${site.thesis.follow}
- Leadership: a founder with 12 years building and scaling products (a FAANG company, a world-leading premium automaker, and a Fortune 500 multinational across 16 European markets) and 350+ brand partnerships
- Email: ${site.email}
- Phone / WhatsApp: ${site.phone}
- Book a strategy call: ${u("/contact")}
- Not affiliated with other companies that use the name "Zaiphr".
- Full text of every capability page and article: ${u("/llms-full.txt")}

## Capabilities

${services
  .map((s) => `- [${s.title}](${u(`/services/${s.slug}`)}): ${s.summary} ${serviceDetails[s.slug]?.intro ?? ""}`)
  .join("\n")}

## How we engage

Every engagement is scoped to an outcome agreed up front.

${engagements.map((e) => `- ${e.name} (${e.duration}): ${e.summary}`).join("\n")}

## Questions and answers

${companyFaqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Labs: our own products

- [AI Stack Finder](${u("/tools/ai-stack-finder")}): describe a business problem and get a recommended set of AI tools, how they connect and what they cost.
- [AI tools directory](${u("/ai-tools")}): hand-picked AI tools for business teams, by category and industry.
- [AI News](${u("/news")}): a daily brief of the AI stories that matter for business leaders.

## Work

${getProjects()
  .map((p) => `- [${p.client}](${u(`/work/${p.slug}`)})${p.live ? ` (${p.owned ? "our founder's own product, " : ""}live site: ${p.live})` : " (concept project, fictional brand)"}: ${p.summary}`)
  .join("\n")}

## Insights

${getPosts()
  .map((p) => `- [${p.title}](${u(`/blog/${p.slug}`)}): ${p.description}`)
  .join("\n")}

## Key pages

- [About](${u("/about")})
- [Services](${u("/services")})
- [Labs](${u("/labs")})
- [Industries and use cases](${u("/use-cases")})
- [Contact](${u("/contact")})
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
