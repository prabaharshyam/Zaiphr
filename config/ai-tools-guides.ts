import type { ToolCategory } from "@/config/ai-tools";

/**
 * Editorial guidance for the /ai-tools category and industry pages: an intro, what to look for, FAQs
 * (also published as FAQPage structured data), the capability page that goes further, and related reading.
 * Keep it practical and vendor-neutral. House style: no em dashes.
 */
export interface DirectoryGuide {
  intro: string;
  choose: string[];
  faqs: { q: string; a: string }[];
  /** Capability slug for "when off-the-shelf isn't enough". */
  service: string;
  /** Blog slugs. */
  posts: string[];
}

export const categoryGuides: Record<ToolCategory, DirectoryGuide> = {
  assistants: {
    intro:
      "General AI assistants are where most teams start: drafting, summarising, research and analysis in a chat window. The leading assistants are close in raw ability, so the right pick usually comes down to where your team already works, how long the documents are, and whether answers need cited sources.",
    choose: [
      "Pick the assistant that lives inside the suite you already pay for (Google Workspace or Microsoft 365) before adding another subscription.",
      "For research that others will rely on, prefer tools that cite sources you can check.",
      "Check the business plan's data terms: whether your inputs are used for training, retention, and admin controls.",
      "If you work in Indian languages, test the assistant on real customer messages, not just English prompts.",
    ],
    faqs: [
      {
        q: "Which AI assistant is best for business use?",
        a: "There is no single winner. ChatGPT, Claude and Gemini are all strong generalists; choose by where your team works (Gemini for Google Workspace, Copilot for Microsoft 365), the length of documents you handle, and the data terms of the business plan.",
      },
      {
        q: "When should a company move beyond a general AI assistant?",
        a: "When the work depends on your own data, terminology or decisions and a general model keeps getting it wrong, or when data cannot leave your environment. That is when a knowledge system grounded in your documents or a private model fine-tuned on your data starts to pay off.",
      },
    ],
    service: "private-models",
    posts: ["how-to-choose-ai-tools-for-your-business", "private-model-or-api"],
  },
  writing: {
    intro:
      "AI writing tools turn briefs into first drafts: emails, blog posts, product descriptions, proposals and decks. The draft is the easy part. The value comes from tools that hold your brand voice, fit your review process and save editing time rather than adding it.",
    choose: [
      "Test each tool on a real brief and count the minutes of editing needed, not how impressive the first draft looks.",
      "Look for brand voice or style guide features if more than one person writes for the brand.",
      "Prefer tools that sit where the writing happens (docs, email, CMS) over another tab to copy from.",
      "Keep a human editor on anything public: AI drafts still invent facts and flatten tone.",
    ],
    faqs: [
      {
        q: "Can AI-written content rank on Google?",
        a: "Google rewards helpful content regardless of how it is produced. AI drafts that are edited by someone with real expertise, add original detail and answer the reader's question can rank; mass-produced unedited text tends not to.",
      },
      {
        q: "What is the best AI tool for marketing copy?",
        a: "For teams that need consistent brand voice across many assets, a marketing-specific tool such as Jasper or Copy.ai helps. For occasional drafting, a general assistant like ChatGPT or Claude with a good brief is often enough.",
      },
    ],
    service: "brand-growth",
    posts: ["get-recommended-by-ai-search", "brand-identity-for-startups"],
  },
  design: {
    intro:
      "AI design tools now cover social graphics, ad creative, product photography and early brand exploration. They make volume cheap, which raises the bar on taste: the hard part is choosing which output fits your brand and is safe to use commercially.",
    choose: [
      "Check the licence: some generators are trained and indemnified for commercial use, others are not.",
      "If images need readable text (posters, ads), test text rendering specifically; many models still garble it.",
      "For product photos, judge results at the size your marketplace or store displays them.",
      "Lock your brand kit (colours, fonts, logo) into the tool so the team stays consistent.",
    ],
    faqs: [
      {
        q: "Are AI-generated images safe to use in ads?",
        a: "It depends on the tool's licence and training data. Tools such as Adobe Firefly are designed for commercial use; for others, read the terms, avoid real people and trademarks, and keep records of what was generated.",
      },
      {
        q: "Can AI design a logo for my business?",
        a: "AI can produce quick logo options for early exploration, but a logo is part of a brand system: positioning, name, type and colour working together. Use AI for ideas, and invest in a designed identity once the business is proving itself.",
      },
    ],
    service: "brand-growth",
    posts: ["brand-identity-for-startups", "ai-video-ads-workflow-small-brands"],
  },
  video: {
    intro:
      "AI video and audio tools handle the slow parts of production: captions, cuts, transcripts, voice-overs and repurposing long recordings into short clips. Used well, they let a small team publish short-form video every week without a studio.",
    choose: [
      "Pick by the format you publish most: short vertical video, podcasts and long-form need different editors.",
      "Auto-captions are table stakes; check accuracy on your accents and languages.",
      "For AI avatars and voice clones, get consent in writing and disclose where your platform requires it.",
      "Measure watch time and saves, not volume: more videos only help if people watch them.",
    ],
    faqs: [
      {
        q: "What is the best AI tool for making Reels and Shorts?",
        a: "CapCut is the common starting point for fast short-form editing with auto-captions and templates. Descript suits teams that cut short clips from podcasts or long videos by editing the transcript.",
      },
      {
        q: "Can AI make video ads for a small brand?",
        a: "Yes, for iteration and volume: scripting hooks, generating variations, captions and resizing. The strongest results still start from real footage of the product or founder, with AI speeding up the edit.",
      },
    ],
    service: "brand-growth",
    posts: ["ai-video-ads-workflow-small-brands", "influencer-marketing-india-small-brands"],
  },
  voice: {
    intro:
      "AI voice agents answer and make phone calls: booking appointments, qualifying leads, confirming orders and handling routine support around the clock. A good demo is easy; a voice agent that works with real customers needs low latency, clean handoff to people and tight integration with your systems.",
    choose: [
      "Test latency on a real phone line, not in the browser: pauses over about a second feel broken to callers.",
      "Check telephony support for your country and numbers, and which languages and accents it handles well.",
      "Insist on a clear escalation path to a person and full call recordings or transcripts.",
      "Confirm consent and recording rules for automated calls in the markets you call.",
    ],
    faqs: [
      {
        q: "What does an AI voice agent cost to run?",
        a: "Most platforms charge per minute of call time, with the bill made up of telephony, speech recognition, the language model and voice synthesis. Build costs depend on integrations: an agent that books into your calendar and CRM takes more work than one that only answers questions.",
      },
      {
        q: "Can AI voice agents speak Indian languages?",
        a: "Yes. Several platforms, including Indian providers such as Sarvam AI, support Hindi, Tamil, Telugu, Kannada and other languages, as well as code-mixed speech like Hinglish. Test on real recordings of your customers before committing.",
      },
    ],
    service: "voice-conversational-agents",
    posts: ["voice-agents-in-production", "ai-voice-agents-indian-businesses"],
  },
  chat: {
    intro:
      "Chatbots on WhatsApp, Instagram and your website now handle order updates, FAQs, lead capture and bookings. Modern AI chatbots answer from your own content instead of rigid decision trees, which means they are only as good as the knowledge and guardrails behind them.",
    choose: [
      "For WhatsApp, use a provider built on the official WhatsApp Business Platform to avoid number bans.",
      "Ground answers in your own help content, and make the bot say when it does not know.",
      "Hand off to a human with the conversation history, inside the same chat.",
      "Track resolution rate and handoffs, not just message volume.",
    ],
    faqs: [
      {
        q: "Is a WhatsApp chatbot worth it for a small business?",
        a: "If a large share of customer questions arrive on WhatsApp and repeat (order status, prices, timings, bookings), yes. Start with the top five questions and a clean handoff to your team, then expand.",
      },
      {
        q: "What is the difference between a rule-based chatbot and an AI chatbot?",
        a: "Rule-based bots follow fixed menus and break on anything unexpected. AI chatbots understand free-text questions and answer from your content, but they need grounding, testing and guardrails so they do not invent answers.",
      },
    ],
    service: "voice-conversational-agents",
    posts: ["whatsapp-automation-d2c-brands", "voice-agents-in-production"],
  },
  automation: {
    intro:
      "Automation and integration tools connect the apps you already use so data moves without copy-paste: form to CRM, order to invoice, email to task. Adding AI steps lets these workflows read, classify and draft, not just move data. Agentic tools go further and decide the next step themselves.",
    choose: [
      "Map the workflow on paper first; automate the steps that are frequent, rule-like and annoying.",
      "Check that the tool has native connectors for your core systems before comparing prices.",
      "Watch per-task pricing: high-volume workflows can get expensive on some platforms.",
      "Add logging, error alerts and a human approval step wherever money or customers are involved.",
    ],
    faqs: [
      {
        q: "Zapier, Make or n8n: which should I use?",
        a: "Zapier is the easiest and has the most connectors. Make offers more control over complex branching at lower cost per operation. n8n is open source and can be self-hosted, which suits teams that want data to stay in their own environment.",
      },
      {
        q: "What is agentic AI automation?",
        a: "Traditional automation follows fixed steps. Agentic automation gives an AI model goals, tools and permissions so it can decide how to complete a task, such as triaging requests or reconciling records, with guardrails and human approval for risky actions.",
      },
    ],
    service: "autonomous-workflows",
    posts: ["ai-automation-small-business-workflows", "ai-agents-guardrails"],
  },
  crm: {
    intro:
      "AI in CRM and sales tools logs activity automatically, scores leads, drafts follow-ups and summarises deals. The payoff is a pipeline that stays up to date without reps doing data entry, so forecasts and follow-ups stop slipping.",
    choose: [
      "Choose a CRM your team will actually update; adoption matters more than feature lists.",
      "Look for automatic email and call logging so data entry does not depend on discipline.",
      "Check WhatsApp and phone integrations if that is where your customers talk to you.",
      "Make sure lead scoring is explainable, so reps trust it.",
    ],
    faqs: [
      {
        q: "What is the best CRM for a small business?",
        a: "HubSpot's free CRM is a common starting point, while Zoho CRM is popular with Indian businesses for its INR pricing and broad suite. Pick the one your team will use daily and that connects to your email, phone and WhatsApp.",
      },
      {
        q: "How does AI improve a CRM?",
        a: "It captures activity automatically, summarises conversations, suggests next steps, drafts follow-ups and flags deals at risk, so the CRM reflects reality without manual updates.",
      },
    ],
    service: "autonomous-workflows",
    posts: ["ai-automation-small-business-workflows", "choosing-ai-use-cases"],
  },
  outreach: {
    intro:
      "Prospecting and outreach tools find contacts, enrich them with company data and personalise sequences at scale. AI makes personalisation cheap, which also makes inboxes noisier, so relevance and deliverability now decide results.",
    choose: [
      "Verify data accuracy on a sample of your real target accounts before buying a plan.",
      "Protect deliverability: warm up domains, cap daily volume and use a separate sending domain.",
      "Personalise on something the prospect will recognise as researched, not on their job title alone.",
      "Respect consent and data protection rules in each market you contact.",
    ],
    faqs: [
      {
        q: "Does AI-personalised cold email still work?",
        a: "It works when the message is genuinely relevant and the list is tight. Generic AI personalisation at high volume tends to hurt deliverability and reputation, so focus on fewer, better-researched prospects.",
      },
      {
        q: "What should a B2B outreach stack include?",
        a: "A contact data source, a sequencing tool with deliverability controls, a CRM to log replies and a way to research accounts quickly. Many teams also add LinkedIn alongside email.",
      },
    ],
    service: "brand-growth",
    posts: ["ai-automation-small-business-workflows", "get-recommended-by-ai-search"],
  },
  email: {
    intro:
      "AI email marketing tools write subject lines and campaigns, segment audiences and time sends. For most businesses the biggest wins come from automated flows (welcome, abandoned cart, win-back) that run every day without anyone pressing send.",
    choose: [
      "Set up the core automated flows before investing in more campaign volume.",
      "For e-commerce, choose a platform that syncs with your store's order and product data.",
      "Check pricing at your expected list size, not today's.",
      "Track revenue or pipeline per email, not open rates, which privacy features have made unreliable.",
    ],
    faqs: [
      {
        q: "Which email flows should a business automate first?",
        a: "Welcome series, abandoned cart or browse (for e-commerce), post-purchase follow-up and win-back for lapsed customers. These run continuously and usually outperform one-off campaigns.",
      },
      {
        q: "Is WhatsApp replacing email marketing?",
        a: "In markets like India, WhatsApp often gets faster responses, but it is costlier per message and more intrusive. Most brands use both: email for richer content and lifecycle flows, WhatsApp for time-sensitive updates and conversations.",
      },
    ],
    service: "brand-growth",
    posts: ["whatsapp-automation-d2c-brands", "ai-automation-small-business-workflows"],
  },
  social: {
    intro:
      "AI social media tools plan calendars, draft captions, schedule posts and summarise what performed. They save hours of busywork; the creative idea, the hook and a recognisable point of view still decide whether anyone stops scrolling.",
    choose: [
      "Pick a scheduler that supports every platform you post on, including Reels and Shorts.",
      "Use AI for variations and repurposing, and keep a human voice on the final caption.",
      "Look for analytics that show saves, shares and watch time, not just likes.",
      "Keep approval workflows if more than one person posts for the brand.",
    ],
    faqs: [
      {
        q: "Can AI run my social media?",
        a: "AI can draft, schedule and analyse, but accounts that grow usually have a clear point of view and real people on camera. Use AI to remove the busywork so the team can spend time on ideas and engagement.",
      },
      {
        q: "What is the best AI tool for Instagram content?",
        a: "Canva for graphics and carousels, CapCut for Reels, and a scheduler such as Buffer for planning. A general assistant helps with hooks and caption drafts.",
      },
    ],
    service: "brand-growth",
    posts: ["influencer-marketing-india-small-brands", "ai-video-ads-workflow-small-brands"],
  },
  seo: {
    intro:
      "SEO and analytics tools research keywords, audit sites, track rankings and explain what drives traffic. Search now includes AI answers from ChatGPT, Perplexity and Google's AI features, so visibility also depends on whether AI systems understand and cite your brand.",
    choose: [
      "Start with free sources of truth: Google Search Console, Bing Webmaster Tools and your analytics.",
      "Use a keyword tool for demand and difficulty, then prioritise by buying intent, not volume.",
      "Track how AI assistants describe your brand for the questions buyers ask, not only blue-link rankings.",
      "Fix technical basics (indexing, speed, structured data) before producing more content.",
    ],
    faqs: [
      {
        q: "What is generative engine optimisation (GEO)?",
        a: "GEO, also called answer engine optimisation, is the practice of making a brand easy for AI assistants to understand, trust and cite: clear facts about what you do, consistent information across the web, structured data, and genuinely useful content that answers buyer questions.",
      },
      {
        q: "Do I still need SEO if people use ChatGPT?",
        a: "Yes. AI assistants often retrieve from search indexes and cite well-ranked, well-structured pages, and many buyers still search. Good SEO and AI visibility reinforce each other.",
      },
    ],
    service: "brand-growth",
    posts: ["get-recommended-by-ai-search", "brand-visibility-ai-answers"],
  },
  meetings: {
    intro:
      "AI meeting tools record, transcribe and summarise calls, then pull out decisions and action items. Their real value shows up later, when anyone can search what was agreed instead of relying on memory or scattered notes.",
    choose: [
      "Check support for the platforms you meet on (Google Meet, Zoom, Teams, phone).",
      "Test transcript accuracy on your accents, languages and jargon.",
      "Confirm consent handling: participants should know when a call is recorded.",
      "Prefer tools that push summaries and tasks into your CRM or project tool automatically.",
    ],
    faqs: [
      {
        q: "Are AI meeting notetakers accurate?",
        a: "For clear audio in English they are usually good enough for summaries and action items. Accuracy drops with crosstalk, heavy accents and technical terms, so review summaries before they become records.",
      },
      {
        q: "Is it legal to record meetings with AI?",
        a: "Recording rules vary by country and state, and many require all participants to be told or to consent. Announce recording at the start and follow your organisation's data policies.",
      },
    ],
    service: "enterprise-knowledge-ai",
    posts: ["rag-that-doesnt-make-things-up", "ai-automation-small-business-workflows"],
  },
  support: {
    intro:
      "AI customer support tools answer routine questions instantly, draft replies for agents and route tickets to the right person. The best setups resolve the simple majority automatically and give human agents full context for the rest.",
    choose: [
      "Ground the AI in your help centre and policies, and keep that content current.",
      "Start with deflection of the top repetitive questions, then expand.",
      "Make escalation to a person easy and visible to the customer.",
      "Measure resolution rate and customer satisfaction, not just tickets closed.",
    ],
    faqs: [
      {
        q: "How much of customer support can AI handle?",
        a: "It varies by business. Repetitive questions such as order status, policies and account changes are good candidates; complaints, edge cases and emotional situations should reach a person quickly.",
      },
      {
        q: "How do you stop a support chatbot giving wrong answers?",
        a: "Answer only from approved content, show sources, set the bot to say it does not know rather than guess, test it on real past tickets before launch, and review conversations regularly.",
      },
    ],
    service: "voice-conversational-agents",
    posts: ["voice-agents-in-production", "rag-that-doesnt-make-things-up"],
  },
  finance: {
    intro:
      "AI finance tools automate invoicing, payment reminders, expense capture and reconciliation. For growing businesses the quickest wins are getting paid faster and closing the books without hours of manual matching.",
    choose: [
      "Make sure the tool handles your tax rules (for example GST in India) and local payment methods.",
      "Automate payment reminders first: it is low risk and directly improves cash flow.",
      "Keep approval steps for payments and refunds; automate preparation, not authority.",
      "Check that data exports cleanly to your accountant's software.",
    ],
    faqs: [
      {
        q: "Can AI do bookkeeping for a small business?",
        a: "AI can categorise transactions, read receipts and invoices and suggest reconciliations, which removes most manual entry. An accountant should still review the books and handle tax filings.",
      },
      {
        q: "What finance task should a business automate first?",
        a: "Invoice reminders and payment follow-ups. They are repetitive, low risk and shorten the time to get paid.",
      },
    ],
    service: "autonomous-workflows",
    posts: ["ai-automation-small-business-workflows", "evaluating-ai-systems"],
  },
  documents: {
    intro:
      "Document AI tools read invoices, contracts, forms and IDs and turn them into structured data, or let you ask questions across large sets of files. Accuracy on your own documents, and what happens when the tool is unsure, matter more than headline features.",
    choose: [
      "Test on a sample of your real documents, including messy scans and handwritten fields.",
      "Look for confidence scores and a review queue for low-confidence fields.",
      "Check where documents are processed and stored if they contain personal or financial data.",
      "Plan the integration: extracted data is only useful once it lands in your systems.",
    ],
    faqs: [
      {
        q: "What is intelligent document processing?",
        a: "Intelligent document processing uses AI to classify documents, extract fields such as names, amounts and dates, validate them and pass them to business systems, replacing manual data entry.",
      },
      {
        q: "Can AI answer questions from our company documents?",
        a: "Yes, using retrieval-augmented generation (RAG): the system finds relevant passages in your documents and answers from them with citations. Accuracy depends on how documents are prepared, retrieved and tested.",
      },
    ],
    service: "enterprise-knowledge-ai",
    posts: ["rag-that-doesnt-make-things-up", "evaluating-ai-systems"],
  },
  hr: {
    intro:
      "AI HR tools screen applications, schedule interviews, answer employee questions and run payroll. They save recruiters and HR teams real time, and they also carry real risk of bias, so human judgement has to stay in the hiring decision.",
    choose: [
      "Use AI to organise and summarise candidates, not to reject them automatically.",
      "Check compliance with local employment and data protection law.",
      "For payroll, choose a provider that handles your country's statutory deductions.",
      "Give employees a self-service assistant for policy questions, grounded in your handbook.",
    ],
    faqs: [
      {
        q: "Is it safe to use AI to screen job applicants?",
        a: "It can speed up screening, but automated rejection risks bias and may be regulated in some jurisdictions. Use AI to summarise and organise applications, and keep people responsible for decisions.",
      },
      {
        q: "What HR tasks can AI automate?",
        a: "Interview scheduling, job description drafts, onboarding checklists, answering policy questions and payroll calculations are common and low risk.",
      },
    ],
    service: "autonomous-workflows",
    posts: ["ai-automation-small-business-workflows", "ai-agents-guardrails"],
  },
  web: {
    intro:
      "AI website builders and no-code tools can put a credible site online in a day. They are ideal for launches, landing pages and testing an idea; businesses that depend on their site for sales usually outgrow templates once speed, SEO and conversion start to matter.",
    choose: [
      "Check that you can edit SEO basics: titles, descriptions, URLs, redirects and structured data.",
      "Test page speed on a mid-range phone, not a desktop.",
      "Make sure you can export your content if you move platforms later.",
      "For stores, confirm payment gateways and shipping work in your market.",
    ],
    faqs: [
      {
        q: "Can I build a business website with AI?",
        a: "Yes, for a simple site. AI builders such as Framer or Wix can generate layouts and copy quickly. For a site that must rank, convert and integrate with your systems, a designed and engineered build usually pays back.",
      },
      {
        q: "Website, web app or mobile app: which do I need?",
        a: "Most businesses need a fast website first. Build a web app when customers need to log in and do something, and a mobile app when they will use it often enough to install it.",
      },
    ],
    service: "ai-native-platforms",
    posts: ["website-vs-web-app-vs-mobile-app", "website-cost-india"],
  },
  apps: {
    intro:
      "AI coding and app-building tools let developers move much faster and let non-developers prototype working software from a description. Prototypes are now cheap; production apps still need architecture, security, testing and someone accountable for running them.",
    choose: [
      "Use prompt-to-app builders to validate an idea with real users before investing in a full build.",
      "For production code, pair AI coding assistants with code review and tests.",
      "Check who owns the code and data, and whether you can export them.",
      "Plan for security and scale early if the app handles payments or personal data.",
    ],
    faqs: [
      {
        q: "Can AI build an app without developers?",
        a: "AI builders can produce working prototypes and simple internal tools without code. Apps that handle payments, personal data or many users still need engineering for security, reliability and maintenance.",
      },
      {
        q: "What is an AI-native product?",
        a: "A product designed around what AI makes possible, with AI inside the core workflow rather than a chatbot added to an existing interface. It handles uncertainty in the design and keeps people in control of important decisions.",
      },
    ],
    service: "ai-native-platforms",
    posts: ["website-vs-web-app-vs-mobile-app", "ai-native-products"],
  },
  ecommerce: {
    intro:
      "AI e-commerce tools write product descriptions, recommend products, forecast stock and automate shipping and returns. For D2C brands the biggest gains usually come from conversion on the product page and from post-purchase communication.",
    choose: [
      "Check the tool integrates with your store platform (Shopify, WooCommerce or a custom build).",
      "Prioritise checkout, delivery updates and returns: they drive repeat purchase.",
      "Use AI product copy as a draft and add real detail such as materials, sizing and use.",
      "In India, check COD handling, RTO reduction and WhatsApp order updates.",
    ],
    faqs: [
      {
        q: "How can AI increase e-commerce sales?",
        a: "By improving product pages (copy, imagery, recommendations), recovering abandoned carts, answering pre-purchase questions instantly, and keeping customers informed after purchase so they come back.",
      },
      {
        q: "Should a growing brand stay on Shopify or build a custom platform?",
        a: "Shopify covers most brands well. A custom or headless platform makes sense when the brand experience, performance, integrations or business model outgrow what themes and apps can do.",
      },
    ],
    service: "ai-native-platforms",
    posts: ["whatsapp-automation-d2c-brands", "ai-video-ads-workflow-small-brands"],
  },
  productivity: {
    intro:
      "AI productivity and project tools summarise threads, write updates, organise tasks and search across your workspace. They work best when the team already has a shared place for work; AI amplifies a good system and cannot fix a missing one.",
    choose: [
      "Pick tools that connect to where work already lives instead of adding a new silo.",
      "Look for workspace search that respects permissions.",
      "Roll out with a few concrete use cases (weekly updates, meeting follow-ups) rather than a blank licence.",
      "Review AI-generated status updates before they reach clients or leadership.",
    ],
    faqs: [
      {
        q: "Which AI tools save the most time for teams?",
        a: "Usually the ones applied to frequent, repetitive work: meeting summaries, status updates, first drafts and finding information across tools. Measure time saved on a few workflows before rolling out widely.",
      },
      {
        q: "How do you get a team to adopt AI tools?",
        a: "Start with two or three specific workflows, show the time saved, share prompts and templates, set clear rules on data use, and make one person responsible for adoption.",
      },
    ],
    service: "enterprise-knowledge-ai",
    posts: ["how-to-choose-ai-tools-for-your-business", "choosing-ai-use-cases"],
  },
  scheduling: {
    intro:
      "Scheduling and form tools let customers book, pay and share information without back-and-forth. With AI added, forms qualify leads as they arrive and bookings trigger reminders and follow-ups automatically, which reduces no-shows.",
    choose: [
      "Connect bookings to the calendar and CRM you already use.",
      "Send reminders on the channel customers read (WhatsApp or SMS in many markets).",
      "Collect only the information you need; every extra field lowers completion.",
      "Route qualified leads to a person quickly; speed to response matters.",
    ],
    faqs: [
      {
        q: "How do you reduce appointment no-shows?",
        a: "Automated reminders a day before and an hour before, easy rescheduling links, and taking a deposit for high-value slots. Reminders on WhatsApp or SMS usually get read faster than email.",
      },
      {
        q: "Can AI qualify leads from a website form?",
        a: "Yes. AI can score form answers against your criteria, enrich them with company data, route good leads to sales instantly and send a tailored reply to the rest.",
      },
    ],
    service: "autonomous-workflows",
    posts: ["ai-automation-small-business-workflows", "ai-voice-agents-indian-businesses"],
  },
};

export const industryGuides: Record<string, Omit<DirectoryGuide, "intro" | "choose">> = {
  "real-estate": {
    faqs: [
      { q: "How is AI used in real estate?", a: "For instant lead response, qualifying buyers by budget and location, scheduling site visits, writing listings, and following up with prospects over WhatsApp and phone until they are ready to visit." },
      { q: "Can an AI agent qualify property leads?", a: "Yes. A voice or WhatsApp agent can respond within seconds, ask budget, location and timeline questions, book a site visit and pass qualified leads to the sales team with a summary." },
    ],
    service: "voice-conversational-agents",
    posts: ["ai-voice-agents-indian-businesses", "ai-automation-small-business-workflows"],
  },
  "d2c-ecommerce": {
    faqs: [
      { q: "Which AI tools should a D2C brand start with?", a: "Product photography and copy tools for the store, WhatsApp automation for order updates and cart recovery, and an email platform with automated flows. Then add analytics to see which channels drive repeat purchase." },
      { q: "How do D2C brands use WhatsApp automation?", a: "For order confirmations, delivery updates, COD confirmation, abandoned cart recovery, back-in-stock alerts and support, all on the official WhatsApp Business Platform." },
    ],
    service: "ai-native-platforms",
    posts: ["whatsapp-automation-d2c-brands", "ai-video-ads-workflow-small-brands"],
  },
  "clinics-healthcare": {
    faqs: [
      { q: "How can clinics use AI safely?", a: "For administrative work: appointment booking, reminders, answering questions about timings and services, and drafting notes for clinician review. Medical advice and diagnosis should stay with qualified professionals, and patient data needs strict protection." },
      { q: "Can an AI receptionist book clinic appointments?", a: "Yes. A voice or chat agent can answer calls and messages around the clock, book and reschedule into the clinic's calendar and send reminders, with urgent cases routed to staff." },
    ],
    service: "voice-conversational-agents",
    posts: ["voice-agents-in-production", "ai-voice-agents-indian-businesses"],
  },
  "education-coaching": {
    faqs: [
      { q: "How are coaching institutes using AI?", a: "To answer admission enquiries instantly, follow up with leads, create practice material, give students an AI tutor grounded in the course content, and automate fee reminders." },
      { q: "Can AI tutors replace teachers?", a: "No. AI tutors are useful for practice, explanations and instant answers between classes, but motivation, judgement and feedback still come from teachers." },
    ],
    service: "enterprise-knowledge-ai",
    posts: ["rag-that-doesnt-make-things-up", "ai-automation-small-business-workflows"],
  },
  "saas-startups": {
    faqs: [
      { q: "What AI tools should an early-stage startup use?", a: "An AI coding assistant for the engineering team, a CRM with automatic logging, a support tool that answers from your docs, and analytics. Keep the stack small and add tools when a workflow clearly needs one." },
      { q: "Should a SaaS startup build AI features into its product?", a: "When AI makes the core job meaningfully faster or better for users. Design around the model's strengths and limits rather than adding a generic chat box." },
    ],
    service: "ai-native-platforms",
    posts: ["ai-native-products", "choosing-ai-use-cases"],
  },
  "restaurants-cafes": {
    faqs: [
      { q: "How can restaurants use AI?", a: "For reservations and order-taking on phone and WhatsApp, menu descriptions and photos, review responses, social content and demand forecasting to reduce waste." },
      { q: "Can AI help a restaurant get more direct orders?", a: "Yes, by making direct ordering easy on your own website and WhatsApp, following up with past customers and running loyalty offers, which reduces reliance on commission-based delivery apps." },
    ],
    service: "voice-conversational-agents",
    posts: ["whatsapp-automation-d2c-brands", "ai-automation-small-business-workflows"],
  },
  "agencies-services": {
    faqs: [
      { q: "How are agencies using AI?", a: "For research, first drafts of copy and design, meeting notes, reporting and proposal writing, freeing senior time for strategy and client relationships." },
      { q: "Will AI replace marketing agencies?", a: "It is replacing routine production work. Agencies that sell judgement, taste, strategy and results, and use AI to deliver faster, are well placed." },
    ],
    service: "autonomous-workflows",
    posts: ["ai-automation-small-business-workflows", "how-to-choose-ai-tools-for-your-business"],
  },
  "retail-local": {
    faqs: [
      { q: "How can a local business use AI?", a: "To answer customer messages on WhatsApp and Instagram, manage Google Business Profile reviews, create social posts, run simple promotions and keep stock and billing organised." },
      { q: "What is the cheapest way for a small shop to start with AI?", a: "Free plans of a general assistant for writing and Canva for graphics, plus WhatsApp Business quick replies. Add paid tools only when a specific task is taking too much time." },
    ],
    service: "voice-conversational-agents",
    posts: ["how-to-choose-ai-tools-for-your-business", "whatsapp-automation-d2c-brands"],
  },
};
