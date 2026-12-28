import { Panel, ScreeningBody } from "@/components/sections/landing/panels";
import { Button } from "@/components/ui/Button";

/**
 * The AI screening caller: a voice agent we are building, not a shipped or client project. Keep it labelled
 * "In development" and free of results until it is live; then give it a case study in content/work instead.
 */
export function ScreeningCaller() {
  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <p className="label-mono flex flex-wrap items-center gap-3 text-muted">
          <span className="rounded-full border border-line-strong px-2.5 py-1 text-[0.6rem] text-text">In development</span>
          AI screening caller
        </p>
        <h3 className="mt-6 font-editorial text-[clamp(1.9rem,3vw,3.2rem)] leading-[1.02] tracking-[-0.02em]">An AI caller for first-round interviews</h3>
        <p className="mt-5 text-lg leading-relaxed text-muted">
          We&apos;re building an AI voice agent that phones applicants for companies, runs a short first interview and does the
          simple filtering. The aim is to cut the cost of early screening, so recruiters can spend their time on the
          candidates who fit.
        </p>
        <div className="mt-8">
          <Button href="/contact?service=voice-conversational-agents" variant="outline">
            Ask about the screening caller
          </Button>
        </div>
      </div>
      <div className="min-w-0 lg:col-span-7">
        <div className="theme-dark rounded-[28px] bg-bg p-3 md:p-4">
          <Panel label="Voice agent · screening call" status="In development">
            <ScreeningBody />
          </Panel>
        </div>
        <p className="label-mono mt-4 text-[0.6rem] text-muted">Illustrative interface. Not in use by any company yet.</p>
      </div>
    </div>
  );
}
