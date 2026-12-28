/**
 * Long-form content for each capability page. Edit freely.
 * We don't publish prices: engagements are scoped and priced after a discovery conversation
 * (see config/engagements.ts).
 */

export const industries = {
  finance: "Financial services",
  healthcare: "Healthcare",
  retail: "Retail & e-commerce",
  realEstate: "Real estate",
  education: "Education",
  technology: "Technology & SaaS",
  hospitality: "Hospitality",
} as const;
export type Industry = keyof typeof industries;

export interface ServiceDetail {
  headline: string;
  intro: string;
  /** What leaders are up against. */
  problems: string[];
  /** How we approach it. */
  solutions: string[];
  deliverables: { title: string; text: string }[];
  useCases: Record<Industry, string>;
  process: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
}

export const serviceDetails: Record<string, ServiceDetail> = {
  "private-models": {
    headline: "A model that knows your business, and belongs only to you.",
    intro:
      "General models know the internet. Yours should know your products, your customers and your way of working. We fine-tune models exclusively on your data, prove them against your own benchmarks and deploy them where your data already lives.",
    problems: [
      "General-purpose models that sound fluent but miss the specifics of your domain",
      "Sensitive data you can't, or shouldn't, send to a third-party API",
      "Per-token costs and latency that grow faster than the value delivered",
      "No way to measure whether a model is actually good at your work",
    ],
    solutions: [
      "Open-weight models fine-tuned on your proprietary data, for your tasks",
      "Evaluation suites built from your real cases, so quality is measured, not assumed",
      "Deployment in your cloud, VPC or on-premise, with weights you own",
      "A pipeline that keeps improving the model as new data and feedback arrive",
    ],
    deliverables: [
      { title: "Data readiness & curation", text: "Your data audited, cleaned, de-identified where needed and turned into training and evaluation sets." },
      { title: "Model selection", text: "The right open-weight base model for your task, size, latency and cost constraints, chosen on evidence." },
      { title: "Fine-tuning", text: "Supervised and preference fine-tuning on your data, with every run tracked and reproducible." },
      { title: "Custom evaluation suite", text: "Benchmarks built from your own use cases and graded against the outcomes your business cares about." },
      { title: "Private deployment", text: "Serving in your environment with the throughput and latency your product needs, and full access control." },
      { title: "Continuous improvement", text: "Production feedback turned into new training data, so the model gets better the more it's used." },
    ],
    useCases: {
      finance: "A model fine-tuned on internal credit memos and policies that drafts first-pass assessments in the bank's own format.",
      healthcare: "A clinical-documentation model trained on de-identified notes, deployed on-premise to keep patient data in the hospital.",
      retail: "A product model trained on catalogue, reviews and support history that writes listings and answers in the brand's voice.",
      realEstate: "A model that reads leases and title documents in the firm's jurisdictions and flags non-standard clauses.",
      education: "A tutoring model tuned on the institution's curriculum and marking rubrics, aligned to how its teachers assess.",
      technology: "A support and code-assist model trained on product docs, tickets and the codebase, served inside the company's VPC.",
      hospitality: "A guest-service model trained on the group's standards, menus and policies across every property.",
    },
    process: [
      { title: "Define", text: "The task, the quality bar and the evaluation set, agreed before any training starts." },
      { title: "Prepare", text: "Data curated, labelled and split; the baseline measured so improvement is visible." },
      { title: "Train & evaluate", text: "Iterative fine-tuning runs, each scored against your benchmarks until the bar is met." },
      { title: "Deploy & improve", text: "Served in your environment, monitored in production and retrained on real usage." },
    ],
    faqs: [
      { q: "Why train our own model instead of using an API?", a: "When your domain is specialised, your data is sensitive, or your volume is high, a model tuned for your task is often more accurate, cheaper to run and fully under your control. We'll tell you plainly if an off-the-shelf model is the better choice." },
      { q: "Who owns the model?", a: "You do: the weights, the training pipeline, the evaluation suite and the data. Nothing we build for you is reused for anyone else." },
      { q: "Where does our data go?", a: "Wherever possible it never leaves your environment. We can train and serve in your cloud account, a virtual private cloud or on-premise hardware." },
      { q: "How much data do we need?", a: "Less than most teams expect for a focused task, provided it's representative and good quality. A short data-readiness review tells us what you have and what's missing." },
      { q: "How do we know it's working?", a: "Every model is measured against an evaluation set built from your real cases, compared with the baseline, before and after it goes live." },
    ],
  },

  "enterprise-knowledge-ai": {
    headline: "Every answer grounded in your own data, with sources.",
    intro:
      "Your company already knows the answers. They're buried in documents, tickets, wikis and systems. We build retrieval-augmented (RAG) applications that find them in seconds, cite where they came from and respect who is allowed to see what.",
    problems: [
      "Teams spending hours searching for answers that already exist somewhere",
      "Chatbots that answer confidently from general knowledge, and get it wrong",
      "Knowledge spread across drives, wikis, tickets and databases that don't talk",
      "Access rules that a generic AI tool ignores",
    ],
    solutions: [
      "RAG applications that answer only from your approved sources, with citations",
      "Connectors and pipelines that keep the index current as your content changes",
      "Permission-aware retrieval, so people only see what they're entitled to",
      "Accuracy measured continuously against real questions from your teams",
    ],
    deliverables: [
      { title: "Knowledge audit", text: "Every source mapped: what it holds, who owns it, how fresh it is and who may access it." },
      { title: "Ingestion pipelines", text: "Connectors for documents, wikis, tickets, CRMs and databases, with chunking and metadata done properly." },
      { title: "Retrieval & ranking", text: "Hybrid search, re-ranking and query understanding tuned to how your people actually ask." },
      { title: "Answer experience", text: "Assistants inside the tools your teams already use, or customer-facing, with sources on every answer." },
      { title: "Accuracy evaluation", text: "A test set of real questions, scored for correctness, grounding and refusal when the answer isn't there." },
      { title: "Governance", text: "Access controls, audit logs and content policies, so the system is safe to roll out widely." },
    ],
    useCases: {
      finance: "A policy and procedure assistant that answers operations and compliance questions with links to the exact clause.",
      healthcare: "A protocol assistant that gives clinical and admin staff sourced answers from approved guidelines.",
      retail: "A product-knowledge assistant for store and support teams, grounded in catalogue, policies and supplier data.",
      realEstate: "Instant answers across project documents, approvals and contracts for sales and site teams.",
      education: "A student and staff assistant grounded in handbooks, regulations and course material.",
      technology: "An engineering and support copilot that answers from docs, tickets and runbooks, with links.",
      hospitality: "An operations assistant that answers SOP, menu and policy questions for every property.",
    },
    process: [
      { title: "Map", text: "Sources, owners, access rules and the questions that matter most are agreed." },
      { title: "Index", text: "Pipelines built, content cleaned and structured, permissions carried through." },
      { title: "Tune", text: "Retrieval and answers tuned against real questions until accuracy meets the bar." },
      { title: "Roll out", text: "Launched to a pilot group, measured, then extended across the organisation." },
    ],
    faqs: [
      { q: "What is RAG?", a: "Retrieval-augmented generation. Instead of answering from general training, the system first finds the relevant passages in your own content, then writes an answer from them, with citations." },
      { q: "Will it make things up?", a: "We design for grounded answers: the system answers from retrieved sources, shows them, and says so when the answer isn't in your content. Accuracy is measured on a real test set before launch." },
      { q: "Does it respect our permissions?", a: "Yes. Access rules from your source systems are carried into retrieval, so people only see answers drawn from content they're allowed to read." },
      { q: "Which systems can it connect to?", a: "Common ones include document drives, SharePoint and Confluence-style wikis, ticketing, CRMs and SQL databases. Custom systems are connected through their APIs." },
      { q: "Can it be combined with a private model?", a: "Yes. A private model fine-tuned on your domain, plus retrieval over your live data, is often the strongest setup." },
    ],
  },

  "voice-conversational-agents": {
    headline: "Every customer conversation answered, around the clock.",
    intro:
      "Missed calls and slow replies are lost revenue. We build AI voice and chat agents that answer instantly, qualify, book, resolve and hand over to a person when it matters, across phone, WhatsApp and web, in your customers' languages.",
    problems: [
      "Calls and messages missed after hours, at peak times and on holidays",
      "Skilled people spending their day on repetitive questions and bookings",
      "Leads that go cold because nobody followed up fast enough",
      "Inconsistent answers depending on who picks up",
    ],
    solutions: [
      "Voice agents that answer every call in natural conversation, day and night",
      "Chat and WhatsApp agents that resolve, book and take payments where your customers already are",
      "Instant lead qualification and follow-up, written straight into your CRM",
      "Clean hand-offs to your team with full context, so nobody repeats themselves",
    ],
    deliverables: [
      { title: "Conversation design", text: "Call and chat flows designed from your real conversations, including the edge cases." },
      { title: "Voice agents", text: "Inbound and outbound callers with natural speech, interruptions handled and calls recorded and summarised." },
      { title: "Chat & WhatsApp agents", text: "Agents on your website, WhatsApp and messaging channels, grounded in your policies and catalogue." },
      { title: "Systems integration", text: "Bookings, CRM, payments and ticketing connected, so the agent can actually do things." },
      { title: "Human hand-off", text: "Escalation rules and warm transfers with a summary, to the right person at the right time." },
      { title: "Quality monitoring", text: "Every conversation scored, with dashboards for resolution, conversion and customer satisfaction." },
    ],
    useCases: {
      finance: "A voice agent that handles balance, payment and document queries and books advisor calls, with full audit trails.",
      healthcare: "Appointment booking, rescheduling and reminders by phone and WhatsApp for clinic networks, around the clock.",
      retail: "Order tracking, returns and product questions resolved on WhatsApp and web chat, with hand-off for complex cases.",
      realEstate: "Instant callback on every enquiry, qualification on budget and timeline, and site visits booked into the calendar.",
      education: "Admissions enquiries answered and counselling sessions booked, in multiple languages.",
      technology: "First-line support that resolves common issues and opens well-written tickets for the rest.",
      hospitality: "Reservations, changes and guest requests taken by phone and chat for every property.",
    },
    process: [
      { title: "Listen", text: "Real calls and chats analysed to find the conversations worth automating." },
      { title: "Design", text: "Flows, voice, tone and escalation rules agreed with your team." },
      { title: "Build & integrate", text: "The agent connected to your systems and tested on real scenarios." },
      { title: "Launch & tune", text: "Rolled out in stages, monitored conversation by conversation and improved weekly." },
    ],
    faqs: [
      { q: "Can we see a voice agent you've built?", a: "Yes. Zarina, the AI mock interviewer we built for Xplaind, is live: it asks questions out loud, follows up, scores the candidate and writes a detailed report. We're also developing an AI caller that runs first-round screening interviews for companies." },
      { q: "Will customers know they're talking to AI?", a: "We recommend being transparent. Well-designed agents are fast and helpful enough that most customers simply care that their problem got solved." },
      { q: "Which languages are supported?", a: "Most major world languages, including mixed-language conversations. We test with real speakers before launch." },
      { q: "What happens when the agent can't help?", a: "It hands over to a person, by transfer or callback, with a summary of the conversation, according to rules you set." },
      { q: "Can it work with our phone system and CRM?", a: "Yes. We integrate with common telephony providers, WhatsApp Business, CRMs, calendars and ticketing tools." },
      { q: "How is quality controlled?", a: "Every conversation is logged and scored. We review them weekly and keep improving the agent against agreed metrics." },
    ],
  },

  "autonomous-workflows": {
    headline: "Operations that run themselves, and keep improving.",
    intro:
      "Your best people shouldn't be copying data between systems. We find the work that slows your operation down, then build agentic workflows that do it reliably inside the tools your teams already use, with humans in the loop where judgement matters.",
    problems: [
      "Skilled teams buried in data entry, reconciliation and follow-ups",
      "Processes that depend on a few people who know how things really work",
      "Documents, emails and forms that still get read and re-keyed by hand",
      "Automation attempts that broke the first time something unusual happened",
    ],
    solutions: [
      "Process discovery that finds where time and money actually leak",
      "Agentic workflows that read, decide and act across your systems",
      "Document intelligence for invoices, contracts, forms and email",
      "Exception handling and human approval built in, so nothing fails silently",
    ],
    deliverables: [
      { title: "Process discovery", text: "Workflows mapped with the people who run them, ranked by time, cost and error rate." },
      { title: "Workflow redesign", text: "Processes simplified before they're automated, so you don't automate waste." },
      { title: "Agentic automation", text: "AI agents that take on multi-step work across email, documents, CRMs, ERPs and spreadsheets." },
      { title: "Document intelligence", text: "Extraction and validation from invoices, contracts, KYC files and forms, at high accuracy." },
      { title: "Integrations", text: "Your systems connected through APIs, with logging and retries, built to survive real conditions." },
      { title: "Operations dashboard", text: "Every run visible: what happened, what was escalated and the time returned to the team." },
    ],
    useCases: {
      finance: "Loan and KYC document processing with extraction, checks and exceptions routed to an analyst.",
      healthcare: "Referral intake, insurance pre-authorisation paperwork and claims follow-up automated end to end.",
      retail: "Order exceptions, supplier communications and inventory reconciliation handled automatically.",
      realEstate: "Lead routing, document collection and approval tracking from enquiry to handover.",
      education: "Admissions document checks, fee follow-ups and student communications automated.",
      technology: "Ticket triage, customer onboarding and billing operations run by agents with human approval.",
      hospitality: "Reservations reconciliation, supplier ordering and guest-feedback routing across properties.",
    },
    process: [
      { title: "Discover", text: "We shadow the work, measure it and pick the workflows with the highest return." },
      { title: "Redesign", text: "The process is simplified and the human checkpoints agreed." },
      { title: "Automate", text: "Agents and integrations built, tested on real cases and run in parallel with the team." },
      { title: "Optimise", text: "Monitored in production, exceptions reduced and new workflows added." },
    ],
    faqs: [
      { q: "How is this different from traditional automation?", a: "Rule-based automation breaks on anything unexpected. Agentic workflows can read unstructured inputs, make bounded decisions and escalate the rest, so they handle real-world variety." },
      { q: "Do we need to replace our systems?", a: "No. We work with the tools you already use, connected through their APIs." },
      { q: "What if the AI gets something wrong?", a: "Confidence thresholds, validation rules and human approval steps catch issues before they matter, and every action is logged." },
      { q: "Which processes should we start with?", a: "High-volume, rules-heavy work with clear inputs and outputs. Our discovery ranks them by return so you start where it counts." },
      { q: "Who maintains the workflows?", a: "We can operate them for you, or hand over with documentation and training so your team runs them." },
    ],
  },

  "ai-native-platforms": {
    headline: "The digital platforms your customers and teams run on.",
    intro:
      "Your platform is where your brand, your product and your revenue meet. We design and engineer commerce platforms, web and mobile products and internal tools to production standard, with AI built into how they work, not bolted on.",
    problems: [
      "Digital experiences that look dated next to category leaders",
      "Platforms that are slow, fragile or impossible to change quickly",
      "Products where AI is a chat bubble rather than part of the experience",
      "Separate vendors for design, engineering and AI that never quite align",
    ],
    solutions: [
      "Product strategy and design that start from the outcome you need",
      "Engineering to production standard: fast, secure, accessible and observable",
      "AI woven into search, personalisation, support and operations",
      "One senior team from first sketch to launch and beyond",
    ],
    deliverables: [
      { title: "Product strategy & UX", text: "Research, journeys and prototypes that are tested with real users before anything is built." },
      { title: "Commerce platforms", text: "High-converting storefronts and B2B commerce, with payments, catalogue and operations connected." },
      { title: "Web & mobile products", text: "Customer-facing web apps and native-quality mobile apps, designed to be used every day." },
      { title: "Internal tools & portals", text: "Dashboards, portals and back-office tools that make your teams faster." },
      { title: "AI features", text: "Search, recommendations, assistants and automation designed into the core experience." },
      { title: "Cloud & operations", text: "Infrastructure, monitoring, analytics and security, with release processes your team can own." },
    ],
    useCases: {
      finance: "A customer onboarding and servicing app with document capture, AI-assisted support and secure messaging.",
      healthcare: "A patient app for booking, records and follow-ups, with a staff portal behind it.",
      retail: "A flagship commerce platform with AI search, personalised merchandising and fast checkout.",
      realEstate: "A property platform with intelligent search, virtual tours and a buyer portal through to handover.",
      education: "A learning platform with personalised paths, assessments and an AI tutor.",
      technology: "A SaaS product rebuilt for speed and scale, with AI features customers actually use.",
      hospitality: "A direct-booking platform and guest app that reduce dependence on third-party channels.",
    },
    process: [
      { title: "Frame", text: "Outcomes, users and constraints agreed; the product strategy set." },
      { title: "Design", text: "Journeys and interfaces prototyped and tested with real users." },
      { title: "Engineer", text: "Built in short sprints with a working release each sprint." },
      { title: "Launch & grow", text: "Launched with monitoring and analytics, then improved on real usage." },
    ],
    faqs: [
      { q: "Do you build for web and mobile?", a: "Yes. We build web platforms and iOS and Android apps, often sharing one codebase where it makes sense." },
      { q: "Who owns the code?", a: "You do. Everything is built in your repositories and accounts from day one." },
      { q: "Can you work with our existing platform?", a: "Yes. We modernise in stages where a full rebuild isn't the right call." },
      { q: "How do you approach performance and security?", a: "Performance budgets, accessibility standards, security reviews and monitoring are part of the definition of done, not extras." },
      { q: "Do you support the platform after launch?", a: "Yes, through a Partner engagement, or we hand over with documentation and training for your team." },
    ],
  },

  "brand-growth": {
    headline: "Brands built for category leadership, and the engines that grow them.",
    intro:
      "Great technology still has to win a market. Led by a founder with 12 years building and scaling products and 350+ brand partnerships, we build the positioning, name and identity that make you the obvious choice, then the AI-assisted growth engine that scales it.",
    problems: [
      "A product that's better than the competition, but doesn't look or sound it",
      "Positioning that tries to say everything and ends up saying nothing",
      "Marketing that produces a lot of content and very little growth",
      "A brand that doesn't hold together across markets and channels",
    ],
    solutions: [
      "Positioning grounded in research and a clear point of view",
      "Names and identities built to be distinctive, memorable and ownable",
      "Brand systems that scale across products, markets and channels",
      "AI-assisted content and performance marketing tied to revenue metrics",
    ],
    deliverables: [
      { title: "Research & positioning", text: "Category, competitor and customer research turned into a positioning you can defend." },
      { title: "Naming & verbal identity", text: "Names screened for language, trademark and domain, plus the tone of voice and messaging." },
      { title: "Visual identity", text: "Logo, colour, type, motion and imagery, designed as a system that scales." },
      { title: "Brand guidelines", text: "Clear guidelines and master assets so every team and partner stays consistent." },
      { title: "AI-assisted content", text: "Content and creative produced faster with AI workflows, to a standard set by people." },
      { title: "Performance & growth", text: "Paid, organic and lifecycle programmes measured against pipeline and revenue." },
    ],
    useCases: {
      finance: "Repositioning a financial-services brand for a younger, digital-first audience without losing trust.",
      healthcare: "A unified brand across a growing network of hospitals and clinics.",
      retail: "Naming, identity and packaging for a new consumer brand, plus the launch campaign.",
      realEstate: "A developer brand that commands a premium, carried through every project and sales gallery.",
      education: "A clear, credible brand for an institution competing for students internationally.",
      technology: "Category-defining positioning and identity for an AI product ahead of launch.",
      hospitality: "A brand system for a hospitality group scaling across cities and formats.",
    },
    process: [
      { title: "Research", text: "Market, competitors and customers studied; the opportunity found." },
      { title: "Position", text: "Positioning, name and story agreed before design begins." },
      { title: "Design", text: "The identity system designed and applied to real touchpoints." },
      { title: "Grow", text: "Launch and growth programmes run and measured against agreed metrics." },
    ],
    faqs: [
      { q: "Do you only work with AI companies?", a: "No. We build brands for companies in every category. Our AI capabilities simply make the growth engine faster and more measurable." },
      { q: "Can you rename our company or product?", a: "Yes. Naming includes linguistic and cultural screening, a preliminary trademark search and domain checks across markets." },
      { q: "Do we own the brand assets?", a: "Yes. On completion, all rights to the final, approved assets transfer to you." },
      { q: "How do you measure marketing?", a: "Against pipeline, revenue and cost of acquisition, agreed up front, not vanity metrics." },
      { q: "Can you work alongside our in-house team?", a: "Yes. Many clients use us to set the strategy and system, then their team runs it with our support." },
    ],
  },
};
