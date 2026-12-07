/**
 * Plain-language answers about the company itself. Shown on the home page, marked up as
 * FAQPage, and used in llms.txt and the chat assistant, so search engines and AI assistants
 * can quote them.
 */
import { site } from "./site";
import { services } from "./services";

export const companyFaqs: { q: string; a: string }[] = [
  {
    q: "What is Zaiphr Labs?",
    a: `${site.name} is an AI-native agency: we deliver finished work, not software. We build and run private models trained on a company's own data, enterprise knowledge (RAG) systems, voice and chat agents, autonomous workflows, AI-native platforms and the brands that take them to market, for companies worldwide.`,
  },
  {
    q: "What is an AI-native agency?",
    a: "An agency that uses AI to do the client's work, rather than selling software for the client's team to learn and run. You agree an outcome with us, such as every enquiry answered within minutes, and we build the AI systems that deliver it, run them and report against that metric. Senior people stay accountable for the result, and the models, code and data remain yours.",
  },
  {
    q: "What does Zaiphr Labs do?",
    a: `We work across three pillars: owning your intelligence, automating your operations and scaling your experience. Our capabilities are ${services.map((s) => s.title).join(", ")}.`,
  },
  {
    q: "Can you train a model exclusively on our data?",
    a: "Yes. We fine-tune open-weight models on your proprietary data, evaluate them against benchmarks built from your own use cases, and deploy them in your cloud, virtual private cloud or on-premise. The model, its weights and the pipeline belong to you.",
  },
  {
    q: "What is a RAG application, and do we need one?",
    a: "Retrieval-augmented generation (RAG) lets an AI system answer from your documents, systems and data, with citations, instead of from general knowledge. If your teams or customers spend time searching for answers that already exist somewhere in your company, a RAG application usually pays back quickly.",
  },
  {
    q: "How do engagements work?",
    a: "Every engagement is scoped to an outcome agreed up front. Clients work with us in three ways: Managed, where we design, build and run the system for you end to end; Embedded, where our engineers build alongside yours; and Partner, an ongoing senior team that keeps improving what's live.",
  },
  {
    q: "Who leads Zaiphr Labs?",
    a: "Zaiphr is led by a founder with 12 years building and scaling products, including at a FAANG company, a world-leading premium automaker and a Fortune 500 multinational, who has partnered with more than 350 brands. Every engagement is run by senior people.",
  },
  {
    q: "Who does Zaiphr Labs work with?",
    a: "Growth-stage companies and established enterprises worldwide, across financial services, healthcare, retail and commerce, technology, real estate, education and hospitality.",
  },
  {
    q: "How do you handle data security?",
    a: "Your data stays in your perimeter wherever possible: we deploy in your cloud or on-premise, never train on your data without written consent, use role-based access and audit logs, and work under NDA. You own the models, code and prompts we build.",
  },
  {
    q: "How quickly can we see results?",
    a: "Most engagements ship a working system on your real data within weeks, then go to production in short sprints with a release each sprint. We agree success metrics up front and report against them.",
  },
  {
    q: "How do we start?",
    a: `Book a strategy call at ${site.url.replace("https://", "")}/contact or write to ${site.email}. We'll come back within one business day.`,
  },
];
