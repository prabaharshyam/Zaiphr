import { KnowledgeBody, Panel, VoiceBody, WorkflowBody } from "./panels";

/** "Built to run, not to demo": illustrative interfaces of the kinds of systems we ship. */
export function Systems() {
  return (
    <section aria-labelledby="systems-heading" className="theme-dark relative z-10 bg-bg py-24 md:py-32">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="label-mono text-muted">( In production )</p>
            <h2 id="systems-heading" className="mt-6 font-editorial text-[clamp(2.4rem,5vw,5rem)] leading-[0.98]">
              Built to run, <span className="italic text-muted">not to demo.</span>
            </h2>
          </div>
          <p className="max-w-md self-end text-lg leading-relaxed text-muted lg:col-span-5 lg:justify-self-end">
            Most AI never leaves the pilot. Ours is integrated with your systems, measured against your metrics and watched in
            production from day one.
          </p>
        </div>

        <div className="-mx-[var(--gutter)] mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-2 md:mx-0 md:mt-16 md:grid md:snap-none md:grid-cols-1 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3 [&>*]:w-[84vw] [&>*]:shrink-0 [&>*]:snap-start md:[&>*]:w-auto">
          <Panel label="Voice agent · inbound call" title="Voice & conversational agents">
            <VoiceBody />
          </Panel>

          <Panel label="Knowledge AI · internal assistant" title="Enterprise knowledge AI">
            <KnowledgeBody />
          </Panel>

          <Panel label="Workflow · invoice processing" title="Autonomous workflows">
            <WorkflowBody />
          </Panel>
        </div>
        <p className="label-mono mt-5 text-[0.6rem] text-muted">Illustrative interfaces of the systems we build.<span className="md:hidden"> Swipe for more →</span></p>
      </div>
    </section>
  );
}
