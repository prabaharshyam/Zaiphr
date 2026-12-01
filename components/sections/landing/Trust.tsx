import { PixelTwinkle } from "@/components/effects/PixelTwinkle";

/**
 * Enterprise trust. Claims only what we actually do; no certification badges until they're held.
 */
const POINTS = [
  { title: "Your perimeter", text: "Systems are deployed in your cloud, a virtual private cloud or on-premise. Data stays where it already lives." },
  { title: "You own it", text: "Models, weights, code, prompts and evaluation suites are yours, in your accounts and repositories from day one." },
  { title: "Never trained on without consent", text: "Your data is never used to train anything outside your engagement without your written approval." },
  { title: "Access & audit", text: "Role-based access, audit logs on every action, human approval where it matters and NDAs as standard." },
];

export function Trust() {
  return (
    <section aria-labelledby="trust-heading" className="theme-dark relative z-10 overflow-hidden bg-bg py-24 md:py-32">
      <PixelTwinkle tone="dark" density={0.007} className="absolute top-0 left-0 h-full w-[55%]" />
      <div className="container-x relative grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <p className="label-mono text-muted">( Trust )</p>
          <h2 id="trust-heading" className="mt-6 font-editorial text-[clamp(2.4rem,5vw,5rem)] leading-[0.98]">
            Your data. Your model. <span className="italic text-accent">Your control.</span>
          </h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-muted">
            Built for companies that can&apos;t afford to be careless with their data, their customers or their reputation.
          </p>
          <p className="label-mono mt-8 text-[0.62rem] text-muted">Security documentation available under NDA.</p>
        </div>
        <ul data-rise-group className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:col-span-7">
          {POINTS.map((p) => (
            <li key={p.title} className="bg-bg p-6 md:p-8">
              <span aria-hidden className="block h-px w-8 bg-accent" />
              <h3 className="mt-6 text-lg font-medium">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
