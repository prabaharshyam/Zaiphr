import { Fragment } from "react";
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

const LINE = ["You", "don't", "need", "another", "AI", "tool."];
const TURN = ["You", "need", "it", "done."];

/** The positioning: an AI-native agency sells the work, not the tool. A light sheet that slides over the dark opening. */
export function Outcome() {
  return (
    <section id="ai-native" data-nav-theme="light" data-dock="The AI-native agency" aria-labelledby="ai-native-heading" className="theme-light relative z-10 scroll-mt-20 rounded-t-[2rem] bg-bg pt-24 pb-24 md:rounded-t-[3.5rem] md:pt-40 md:pb-32">
      <div className="container-x">
        <p className="label-mono text-muted">( The AI-native agency )</p>
        <h2 id="ai-native-heading" data-fx="words" data-r-done="1" className="mt-8 max-w-[14ch] font-editorial text-[clamp(3rem,9vw,10rem)] leading-[0.92] tracking-[-0.04em]">
          {LINE.map((w, i) => (
            <Fragment key={i}>
              <span data-w>{w}</span>{" "}
            </Fragment>
          ))}
          <span className="text-accent">
            {TURN.map((w, i) => (
              <Fragment key={i}>
                <span data-w>{w}</span>
                {i < TURN.length - 1 && " "}
              </Fragment>
            ))}
          </span>
        </h2>
        <p className="mt-10 max-w-xl text-lg leading-relaxed text-muted md:mt-14 md:ml-auto md:text-xl">
          Most AI products hand you a login, a learning curve and a new job: running the software. We work the other way. You tell
          us the result you need, and we build the AI systems that deliver it, run them for you and report the numbers.
        </p>

        <div className="mt-16 md:mt-28">
          <div className="grid grid-cols-2 gap-x-3 md:gap-x-6">
            <p className="label-mono pb-4 text-[0.62rem] text-muted md:text-xs">Buying an AI tool</p>
            <p className="label-mono pb-4 text-[0.62rem] text-accent md:text-xs">Working with Zaiphr</p>
          </div>
          <dl className="flip-list space-y-2 md:space-y-3">
            {COMPARE.map(([tool, us]) => (
              <div key={us} data-fx="flip" className="grid grid-cols-2 gap-x-3 md:gap-x-6">
                <dt className="flex items-center rounded-2xl border border-line px-4 py-4 text-sm leading-snug text-muted md:rounded-3xl md:px-8 md:py-7 md:text-lg">{tool}</dt>
                <dd className="flip theme-dark flex items-center gap-3 rounded-2xl bg-bg px-4 py-4 text-sm leading-snug font-medium md:rounded-3xl md:px-8 md:py-7 md:text-xl">
                  <span aria-hidden className="hidden h-2 w-2 shrink-0 bg-accent md:block" />
                  <span className="min-w-0">{us}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-20 md:mt-32">
          <p className="label-mono text-muted">What done for you looks like</p>
          <ul data-rise-group className="mt-6 grid grid-cols-1 border-t border-line md:grid-cols-3">
            {DONE.map((d) => (
              <li key={d.kicker} className="flex flex-col border-b border-line py-8 md:border-r md:border-b-0 md:px-8 md:py-10 md:first:pl-0 md:last:border-r-0 md:last:pr-0">
                <p className="label-mono text-[0.62rem] text-muted">{d.kicker}</p>
                <p className="mt-4 font-editorial text-[1.9rem] leading-[1.05] md:mt-10 md:text-[2.5rem]">{d.result}</p>
                <p className="mt-4 max-w-[22rem] leading-relaxed text-muted">{d.how}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4 md:mt-16">
          <Button href="/contact" size="lg">
            Tell us the outcome
          </Button>
          <p className="text-sm text-muted">Senior-led, built in your cloud, owned by you.</p>
        </div>
      </div>
    </section>
  );
}
