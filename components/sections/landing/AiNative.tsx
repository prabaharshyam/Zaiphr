import { Button } from "@/components/ui/Button";

/** What buying an AI tool asks of a client, against what working with an AI-native agency asks. */
const COMPARE: [string, string][] = [
  ["You choose the software", "You name the outcome"],
  ["Your team learns, configures and maintains it", "We build it, connect it to your systems and run it"],
  ["You find out later whether it worked", "The success metric is agreed on day one and reported monthly"],
  ["Another subscription for every problem", "One senior team across models, agents, platforms and brand"],
  ["The vendor owns the platform", "You own the models, code and data we build"],
];

/** Examples of finished work, described as the result the client sees. No figures are claimed. */
const DONE = [
  { kicker: "Customer enquiries", result: "Every enquiry answered in minutes, day and night", how: "Voice and chat agents that qualify leads and book the call." },
  { kicker: "Back office", result: "Documents read, checked and filed before your team logs in", how: "Autonomous workflows with a person approving the exceptions." },
  { kicker: "Company knowledge", result: "Answers from your own documents, with the source attached", how: "Private knowledge systems inside your cloud." },
];

/** The positioning band under the hero: an AI-native agency sells the work, not the tool. */
export function AiNative() {
  return (
    <section id="ai-native" aria-labelledby="ai-native-heading" className="theme-dark relative z-10 scroll-mt-20 overflow-hidden bg-bg py-24 md:py-32">
      <div aria-hidden className="pointer-events-none absolute -top-40 -left-40 h-[40vw] w-[40vw] rounded-full bg-[radial-gradient(circle,rgba(200,255,46,0.1),transparent_65%)]" />
      <div className="container-x relative">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="label-mono text-muted">( The AI-native agency )</p>
            <h2 id="ai-native-heading" className="mt-6 font-editorial text-[clamp(2.4rem,5vw,5rem)] leading-[0.98]">
              You don&apos;t need another AI tool. <span className="italic text-accent">You need it done.</span>
            </h2>
          </div>
          <p className="max-w-md self-end text-lg leading-relaxed text-muted lg:col-span-5 lg:justify-self-end">
            Most AI products hand you a login, a learning curve and a new job: running the software. We work the other way. You
            tell us the result you need, and we build the AI systems that deliver it, run them for you and report the numbers.
          </p>
        </div>

        <div className="mt-16 overflow-hidden rounded-3xl border border-line">
          <div className="grid grid-cols-2 border-b border-line bg-bg-2">
            <p className="label-mono p-4 text-[0.62rem] text-muted md:p-6 md:text-xs">Buying an AI tool</p>
            <p className="label-mono border-l border-line p-4 text-[0.62rem] text-accent md:p-6 md:text-xs">Working with Zaiphr</p>
          </div>
          <dl data-rise-group>
            {COMPARE.map(([tool, us]) => (
              <div key={us} className="grid grid-cols-2 border-b border-line last:border-b-0">
                <dt className="p-4 text-sm leading-snug text-muted md:p-6 md:text-base">{tool}</dt>
                <dd className="flex gap-2.5 border-l border-line p-4 text-sm leading-snug font-medium md:gap-3 md:p-6 md:text-lg">
                  <span aria-hidden className="text-accent">
                    →
                  </span>
                  <span className="min-w-0">{us}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-14 md:mt-20">
          <p className="label-mono text-muted">What done for you looks like</p>
          <ul data-rise-group className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {DONE.map((d) => (
              <li key={d.kicker} className="flex flex-col rounded-3xl border border-line bg-bg-2 p-6 md:p-8">
                <p className="label-mono text-[0.62rem] text-muted">{d.kicker}</p>
                <p className="mt-4 font-editorial text-[1.7rem] leading-[1.1] md:mt-6 md:text-[2rem]">{d.result}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted">{d.how}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-4 md:mt-16">
          <Button href="/contact" size="lg">
            Tell us the outcome
          </Button>
          <p className="text-sm text-muted">Senior-led, built in your cloud, owned by you.</p>
        </div>
      </div>
    </section>
  );
}
