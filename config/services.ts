/**
 * The six Zaiphr capabilities, grouped into three pillars. Order here = order on the site.
 * `form` names the shape the 3D core morphs into for this service.
 */
export type ServiceForm =
  | "graph"
  | "wave"
  | "grid"
  | "phone"
  | "glyph"
  | "film"
  | "orbit";

export type PillarId = "intelligence" | "operations" | "experience";

/** The three pillars the capabilities sit under. Order here = order on the site. */
export const pillars: { id: PillarId; index: string; title: string; verb: string; summary: string }[] = [
  {
    id: "intelligence",
    index: "I",
    title: "Own your intelligence",
    verb: "Own",
    summary: "Private models and knowledge systems built on your data, deployed in your environment, owned by you.",
  },
  {
    id: "operations",
    index: "II",
    title: "Automate your operations",
    verb: "Automate",
    summary: "Agents and workflows that take on real operational work, measured against the outcomes you care about.",
  },
  {
    id: "experience",
    index: "III",
    title: "Scale your experience",
    verb: "Scale",
    summary: "The platforms, products and brand your customers and teams run on, engineered for category leadership.",
  },
];

export interface Service {
  slug: string;
  index: string;
  pillar: PillarId;
  title: string;
  short: string;
  /** One outcome line: what the client gets, not what we do. */
  outcome: string;
  summary: string;
  form: ServiceForm;
  capabilities: string[];
}

export const services: Service[] = [
  {
    slug: "private-models",
    index: "01",
    pillar: "intelligence",
    title: "Private Models",
    short: "Models",
    outcome: "A model that knows your business, and belongs only to you.",
    summary:
      "Models fine-tuned exclusively on your data, evaluated against your own benchmarks and deployed in your cloud or on-premise.",
    form: "orbit",
    capabilities: ["Fine-tuning on proprietary data", "Custom evaluation suites", "Private & on-prem deployment", "Continuous improvement"],
  },
  {
    slug: "enterprise-knowledge-ai",
    index: "02",
    pillar: "intelligence",
    title: "Enterprise Knowledge AI",
    short: "Knowledge",
    outcome: "Every answer grounded in your own data, with sources.",
    summary:
      "Retrieval-augmented (RAG) applications that let teams and customers query your documents, systems and data, accurately and with citations.",
    form: "grid",
    capabilities: ["RAG applications", "Enterprise search", "Data pipelines & governance", "Accuracy evaluation"],
  },
  {
    slug: "voice-conversational-agents",
    index: "03",
    pillar: "operations",
    title: "Voice & Conversational Agents",
    short: "Agents",
    outcome: "Every customer conversation answered, around the clock.",
    summary:
      "AI callers and chat agents that answer, qualify, book and resolve across phone, WhatsApp and web, in your customers' languages.",
    form: "wave",
    capabilities: ["AI voice agents", "Chat & WhatsApp agents", "Contact-centre automation", "Multilingual"],
  },
  {
    slug: "autonomous-workflows",
    index: "04",
    pillar: "operations",
    title: "Autonomous Workflows",
    short: "Workflows",
    outcome: "Operations that run themselves, and keep improving.",
    summary:
      "Agentic automation and process optimisation that removes manual work across the systems your teams already use.",
    form: "graph",
    capabilities: ["Agentic workflows", "Process optimisation", "Document intelligence", "Systems integration"],
  },
  {
    slug: "ai-native-platforms",
    index: "05",
    pillar: "experience",
    title: "AI-Native Platforms",
    short: "Platforms",
    outcome: "The digital platforms your customers and teams run on.",
    summary:
      "Commerce platforms, web and mobile products and internal tools, engineered to production standard with AI built in.",
    form: "phone",
    capabilities: ["Commerce platforms", "Web & mobile products", "Internal tools & portals", "Cloud & MLOps"],
  },
  {
    slug: "brand-growth",
    index: "06",
    pillar: "experience",
    title: "Brand & Growth Systems",
    short: "Growth",
    outcome: "Brands built for category leadership, and the engines that grow them.",
    summary:
      "Positioning, naming, identity and AI-assisted growth marketing, to take what you build to market and win it.",
    form: "film",
    capabilities: ["Positioning & naming", "Brand identity", "AI-assisted content", "Performance marketing"],
  },
];

/** Old service URLs, kept as permanent redirects so links and search results keep working. */
export const legacyServiceSlugs: Record<string, string> = {
  "ai-strategy": "private-models",
  "ai-agents-automation": "autonomous-workflows",
  "conversational-ai": "voice-conversational-agents",
  "data-knowledge-ai": "enterprise-knowledge-ai",
  "ai-product-engineering": "ai-native-platforms",
  "ai-enablement": "enterprise-knowledge-ai",
  "ai-automations": "autonomous-workflows",
  "ai-voice-agents": "voice-conversational-agents",
  websites: "ai-native-platforms",
  "mobile-web-apps": "ai-native-platforms",
  "branding-marketing": "brand-growth",
  "media-ads": "brand-growth",
  "influencer-marketing": "brand-growth",
};

export const getService = (slug: string) => services.find((s) => s.slug === slug);
