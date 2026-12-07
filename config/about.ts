export const about = {
  /** No employer or client names: roles are described, not named. */
  founder: {
    name: "Shyam Prabahar",
    role: "Founder & CEO",
    photo: "/team/shyam-prabahar.jpg",
    linkedin: "https://www.linkedin.com/in/shyam-prabahar/",
    bio: [
      "Twelve years building and scaling products that lead their categories, now building the AI that runs them.",
      "Shyam has built products at a FAANG company, led brand and marketing for a world-leading premium automaker, and led brand for a Fortune 500 multinational across 16 European markets. Shyam has also partnered with more than 350 brands, from first-time founders to established enterprises across India, the Gulf, Europe and the US.",
      "Zaiphr exists because the companies that win the next decade will own their intelligence: models trained on their data, agents that run their operations and brands customers choose. Shyam leads every engagement personally.",
    ],
    stats: [
      { value: "12", label: "Years building products & scaling" },
      { value: "350+", label: "Brands partnered with" },
      { value: "FAANG", label: "Building products at a FAANG company" },
      { value: "Global", label: "Brand & marketing, world-leading premium automaker" },
    ],
  },
  mission:
    "Zaiphr is an AI-native agency: clients bring us an outcome, not a software project, and we do the work. The companies that lead the next decade will own their intelligence: models trained on their own data, agents that run their operations, and platforms and brands their customers choose. We exist to build that for them, and to make sure it works in production, not just in a demo.",
  values: [
    { title: "Ship weekly", text: "Momentum beats perfect plans. You'll see something working every week, not a big reveal at the end." },
    { title: "Honest by default", text: "Clear scope, realistic timelines, labelled concept work, and a straight answer when something isn't worth building." },
    { title: "Systems over hacks", text: "We build systems that compound: documented, monitored, governed and owned by you, not one-off experiments." },
    { title: "Own the outcome", text: "We measure success in hours returned, costs avoided and revenue moved, not in deliverables shipped." },
    { title: "Taste matters", text: "AI makes average easy. We care about craft, so what we ship feels unmistakably premium." },
  ],
  principles: [
    ["Your accounts, your code", "Everything is built in tools and repositories you own from day one."],
    ["Outcome-scoped", "Every engagement is scoped to a result agreed up front, and reported against after launch."],
    ["Senior hands only", "The people you meet on the call are the people who build."],
    ["Privacy by design", "Your data stays in your perimeter, is never trained on without consent, and every action is logged."],
  ],
  team: {
    headline: "One senior team, accountable end to end.",
    body: "Researchers, engineers, designers and growth operators work as one team on every engagement. No account managers relaying messages and no hand-offs between agencies: the people who scope your system are the people who build it, run it and report on it.",
    crews: [
      {
        title: "AI research & engineering",
        text: "Model fine-tuning, retrieval systems, agents and the infrastructure to run them reliably in production.",
        tags: ["Fine-tuning", "RAG", "Agents"],
      },
      {
        title: "Product & platform",
        text: "Product strategy, design and full-stack engineering for platforms customers and teams use every day.",
        tags: ["Product", "Design", "Engineering"],
      },
      {
        title: "Brand & content",
        text: "Positioning, naming, identity and AI-assisted content that make companies the obvious choice in their category.",
        tags: ["Positioning", "Identity", "Content"],
      },
      {
        title: "Growth & analytics",
        text: "Performance, lifecycle and measurement, tied to pipeline and revenue rather than vanity metrics.",
        tags: ["Performance", "Lifecycle", "Analytics"],
      },
    ],
  },
  /** The "Taste" manifesto on /about. */
  taste: {
    eyebrow: "Taste",
    headline: "Anyone can build now. Taste decides what's worth building.",
    body: [
      "AI has made code, copy and design almost free to produce. A few prompts get you a website, an app, a logo or an ad by lunchtime. Across the industry, the people building the most-used AI products keep landing on the same word for what's left: taste.",
      "Taste is knowing which feature to cut, which word lands, which frame holds attention for one more second, and when \"good enough\" is quietly costing you customers. It's the hundred small decisions nobody notices and everybody feels.",
      "It's what we hire for, argue about and refuse to compromise on. We use AI to move fast. We use taste to decide where to go.",
    ],
    contrast: [
      { easy: "Generate a hundred logos", taste: "Pick the one people still remember next year" },
      { easy: "Ship a website in a day", taste: "Know why visitors leave in the first three seconds" },
      { easy: "Write a thousand words", taste: "Find the ten that actually get read" },
      { easy: "Build every feature", taste: "Choose the three that matter, and cut the rest" },
      { easy: "Automate any process", taste: "Know which ones should stay human" },
    ],
    practices: [
      { title: "Opinions, out loud", text: "We tell you what we'd do and why, including when your first idea isn't the strongest one." },
      { title: "The first draft is never the work", text: "AI gives us a fast starting point. Editing, rethinking and refining is where the value is." },
      { title: "Details are the product", text: "Spacing, timing, tone, the way a button responds. Small things add up to whether something feels premium." },
      { title: "Study the best", text: "We pull apart great products, films and brands to understand why they work, not just what they look like." },
      { title: "Taste with a purpose", text: "Beautiful work that doesn't convert is decoration. Everything we make has a job to do, and we measure it." },
    ],
    closing: "Everyone has the same tools now. What you do with them is the difference.",
  },
  stack: [
    { group: "Models", items: ["Open-weight LLMs", "Claude", "OpenAI", "Gemini", "Speech & voice models"] },
    { group: "Training & evaluation", items: ["PyTorch", "Hugging Face", "vLLM", "Custom eval harnesses", "Experiment tracking"] },
    { group: "Retrieval & agents", items: ["Vector databases", "Hybrid search", "Agent frameworks", "Tool calling", "Observability"] },
    { group: "Platforms & cloud", items: ["AWS · GCP · Azure", "Kubernetes", "Next.js", "React Native", "Postgres"] },
    { group: "Brand & growth", items: ["Figma", "After Effects", "Analytics", "Performance media", "CRM & lifecycle"] },
  ],
};
