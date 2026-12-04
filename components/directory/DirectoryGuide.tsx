import Link from "next/link";
import { pricingLabel, type AiTool } from "@/config/ai-tools";
import { getService } from "@/config/services";
import { getPost } from "@/lib/blog";
import type { DirectoryGuide as Guide } from "@/config/ai-tools-guides";

/**
 * The editorial layer under a directory page: a comparison table built from the catalogue, what to look
 * for, FAQs, where to go further and sibling pages. Gives each page enough substance to be worth
 * ranking and citing, and links the directory into the rest of the site.
 */
export function DirectoryGuide({
  label,
  tools,
  guide,
  siblings,
}: {
  label: string;
  tools: { tool: AiTool; note?: string }[];
  guide: Partial<Pick<Guide, "choose">> & Pick<Guide, "faqs" | "service" | "posts">;
  siblings: { href: string; label: string }[];
}) {
  const service = getService(guide.service);
  const posts = guide.posts.map((s) => getPost(s)).filter((p) => p !== undefined);
  return (
    <div className="mt-24 grid grid-cols-1 gap-20">
      <section aria-labelledby="compare-heading">
        <h2 id="compare-heading" className="font-display-tight text-[clamp(1.8rem,3.4vw,3rem)]">
          {label} AI tools compared
        </h2>
        <div className="mt-8 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[640px] text-left text-[0.95rem]">
            <thead className="label-mono text-[0.6rem] text-muted">
              <tr className="border-b border-line">
                <th scope="col" className="px-5 py-4 font-normal">Tool</th>
                <th scope="col" className="px-5 py-4 font-normal">Best for</th>
                <th scope="col" className="px-5 py-4 font-normal">Pricing</th>
                <th scope="col" className="px-5 py-4 font-normal">Setup</th>
              </tr>
            </thead>
            <tbody>
              {tools.map(({ tool, note }) => (
                <tr key={tool.id} className="border-b border-line last:border-0 align-top">
                  <th scope="row" className="px-5 py-4 font-medium">
                    <a href={tool.url} target="_blank" rel="noopener noreferrer" className="hover:text-signature">
                      {tool.name}
                    </a>
                  </th>
                  <td className="px-5 py-4 text-muted">
                    {note ?? tool.tagline}
                    {tool.india && <span className="mt-1 block text-xs text-signature">India: {tool.india}</span>}
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">{pricingLabel[tool.pricing]}</td>
                  <td className="px-5 py-4 capitalize">{tool.difficulty}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {guide.choose && guide.choose.length > 0 && (
        <section aria-labelledby="choose-heading" className="max-w-3xl">
          <h2 id="choose-heading" className="font-display-tight text-[clamp(1.8rem,3.4vw,3rem)]">
            How to choose
          </h2>
          <ol className="mt-8 grid gap-5">
            {guide.choose.map((c, i) => (
              <li key={c} className="flex gap-4 text-lg leading-relaxed">
                <span className="label-mono mt-1.5 shrink-0 text-signature">{String(i + 1).padStart(2, "0")}</span>
                <span>{c}</span>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section aria-labelledby="dir-faq-heading" className="max-w-3xl">
        <h2 id="dir-faq-heading" className="font-display-tight text-[clamp(1.8rem,3.4vw,3rem)]">
          Questions, answered
        </h2>
        <div className="mt-8 border-t border-line">
          {guide.faqs.map((f) => (
            <details key={f.q} className="group border-b border-line" open>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-medium md:text-xl">
                <h3>{f.q}</h3>
                <span aria-hidden className="text-signature transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="pb-7 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {(service || posts.length > 0) && (
        <section aria-labelledby="further-heading">
          <h2 id="further-heading" className="font-display-tight text-[clamp(1.8rem,3.4vw,3rem)]">
            Going further
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {service && (
              <Link href={`/services/${service.slug}`} className="glass group rounded-2xl p-6">
                <p className="label-mono text-[0.6rem] text-signature">When off-the-shelf isn&apos;t enough</p>
                <p className="mt-3 text-xl font-medium group-hover:text-signature">{service.title} →</p>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{service.outcome}</p>
              </Link>
            )}
            {posts.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="glass group rounded-2xl p-6">
                <p className="label-mono text-[0.6rem] text-muted">Read · {p.minutes} min</p>
                <p className="mt-3 text-xl leading-snug font-medium group-hover:text-signature">{p.title}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <nav aria-labelledby="more-heading">
        <h2 id="more-heading" className="label-mono text-muted">
          More AI tool guides
        </h2>
        <ul className="mt-5 flex flex-wrap gap-2">
          {siblings.map((s) => (
            <li key={s.href}>
              <Link href={s.href} className="label-mono inline-block rounded-full border border-line-strong px-3.5 py-2 text-[0.62rem] hover:border-signature hover:text-signature">
                {s.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
