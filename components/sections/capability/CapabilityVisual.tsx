import { SystemConsole } from "@/components/sections/landing/SystemConsole";
import { BrandBody, KnowledgeBody, Panel, PlatformBody, VoiceBody, WorkflowBody } from "@/components/sections/landing/panels";

/** The "product as proof" visual for each capability page. */
export function CapabilityVisual({ slug }: { slug: string }) {
  if (slug === "private-models") return <SystemConsole />;
  const map: Record<string, { label: string; body: React.ReactNode }> = {
    "enterprise-knowledge-ai": { label: "Knowledge AI · internal assistant", body: <KnowledgeBody /> },
    "voice-conversational-agents": { label: "Voice agent · inbound call", body: <VoiceBody /> },
    "autonomous-workflows": { label: "Workflow · invoice processing", body: <WorkflowBody /> },
    "ai-native-platforms": { label: "Platform · web & mobile", body: <PlatformBody /> },
    "brand-growth": { label: "Brand system · identity & growth", body: <BrandBody /> },
  };
  const v = map[slug];
  if (!v) return null;
  return (
    <div className="theme-dark rounded-[28px] bg-bg p-3 shadow-[0_60px_120px_-40px_rgba(10,12,16,0.45)] md:p-4">
      <Panel label={v.label}>{v.body}</Panel>
    </div>
  );
}
