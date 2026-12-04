# Zaiphr Labs: SEO and AEO plan

Audit, keyword strategy, link building and the owner's task list for www.zaiphrlabs.com.
Written 4 December 2026. Read with `docs/HANDOVER.md` (section 9 lists decisions this plan respects: no prices,
no employer names, no Canada, "Zaiphr Labs" always in full).

> **Data note.** The Ahrefs connector failed to connect during this audit, so search volumes and difficulty below
> are relative judgements from live SERP research, not tool numbers. Connect Ahrefs or Semrush and re-score the
> keyword table before committing budget to it.

---

## 1. Executive summary

The technical foundation is strong: server-rendered Next.js, clean URLs, canonical tags, a sitemap, `llms.txt`,
FAQ schema on every service page and article, and Lighthouse SEO 100. The site is not held back by its code.

It is held back by three things:

1. **No brand entity yet.** A web search for "Zaiphr Labs" returns the unrelated Canadian consultancy "Zaiphr AI"
   (zaiphr.ai) and no result for this company. The domain is two days old. Until Google, Bing and the AI assistants
   learn that "Zaiphr Labs" = this company, nothing else compounds. This is priority one.
2. **No backlinks or third-party mentions.** AI assistants recommend companies that other sites talk about.
   Studies of AI citations in 2026 find most citations go to corporate sites and to brands mentioned across several
   independent domains. Today Zaiphr Labs has close to zero.
3. **Content gaps where buyers search.** Strong thought-leadership articles exist, but there are no comparison pages
   ("RAG vs fine-tuning"), no cost-driver guides, and no pages that match how Indian and global buyers phrase vendor
   searches ("private LLM development company", "AI voice agent for clinics").

**Realistic timeline for a new domain:** branded searches in 2 to 6 weeks, long-tail informational and
"best AI tools for X" pages in 2 to 5 months, competitive commercial terms ("enterprise RAG development") in 9 to 18
months with steady link building.

---

## 2. What was fixed on the site (this change)

| Area | Before | After |
| --- | --- | --- |
| **Duplicated text in raw HTML** | Every animated heading and paragraph (`RevealText`) was sent twice: an sr-only copy plus a decorative copy. Crawlers that read raw HTML (GPTBot, ClaudeBot, PerplexityBot and most AI fetchers) saw "Tell us the problem. Get the AI stack. Tell us the problem. Get the AI stack." | Sent once. The screen-reader copy is added in the browser just before the animation splits the text, so accessibility is unchanged. |
| **Entity graph** | Organization schema only on the home page; articles and services each described the company separately. | One site-wide `@graph` (Organization, WebSite, founder Person) on every page, with stable `@id`s that services, articles, case studies and pages all reference. Adds a `disambiguatingDescription` that separates Zaiphr Labs from other "Zaiphr" companies. (`lib/schema.ts`) |
| **Schema coverage** | No schema on About, Contact, Work, case studies, Insights index, Services index, industry tool pages. | AboutPage, ContactPage, CollectionPage + ItemList, CreativeWork per case study, Blog with posts, BreadcrumbList everywhere, FAQPage on all 30 directory pages. All 82 pages validated: 0 invalid blocks. |
| **Titles** | 40+ titles over 60 characters (home 74, Services 93, articles up to 97), so Google truncated them. | Keyword-led titles under ~60 characters. Articles get an optional `seoTitle` in frontmatter; long titles drop the brand suffix automatically. |
| **Meta descriptions** | Service pages 229 to 262 characters, Insights 179 to 216. | All under 160. `pageMeta()` now clips anything longer at a word boundary as a safety net. |
| **Service-page keywords** | "Custom AI Models Trained on Your Data: Private LLM Fine-Tuning" etc. | "Private LLM Development & Fine-Tuning", "Enterprise RAG Development & AI Search", "AI Voice Agent & Chatbot Development", "Agentic AI & Workflow Automation Services", "AI-Native Platform & Product Development". |
| **Internal links: services ↔ articles** | Articles linked to services, but service pages linked to no articles. | Each service page has a "Related reading" section with its articles (legacy service slugs mapped). |
| **Thin directory pages** | 30 `/ai-tools/*` pages at 107 to 214 words. Thin pages at scale can lower how Google rates the whole site. | 370 to 670 words each: written intro, comparison table, "How to choose", FAQs (with schema), a link to the matching capability, two related articles and links to every sibling page. (`config/ai-tools-guides.ts`) |
| **AI crawlers** | Allowed only through the `*` rule. | Named allow rules for OAI-SearchBot, ChatGPT-User, GPTBot, Claude-SearchBot, Claude-User, ClaudeBot, PerplexityBot, Google-Extended, Applebot-Extended, Bingbot and others. |
| **llms-full.txt** | Only the `llms.txt` index. | `/llms-full.txt`: about 36,000 words of primary material (every capability page, company FAQ, case studies, every article), linked from `llms.txt`. |
| **IndexNow** | None. Bing found new pages slowly; Bing's index feeds Copilot and ChatGPT search. | Key file live at `/1f904c9e00c9620e51b194d89e75bfd7.txt`. The daily news cron pings IndexNow for each new brief. `node scripts/seo/indexnow.mjs` submits the whole sitemap after a deploy. |
| **Images** | Blog cover and card images had empty alt text. | Alt text = article title. Sitemap now lists cover images for articles and case studies. |
| **RSS** | Only discoverable from `/blog`; description still said "for founders and small businesses". | RSS link on every page; description matches current positioning. |

---

## 3. Technical checklist

| Check | Status | Details |
| --- | --- | --- |
| HTTPS, HSTS, security headers | Pass | `next.config.ts` |
| Canonical tags | Pass | Every page, via `pageMeta()` |
| Old domain redirects | Pass | zaiphr.in → www.zaiphrlabs.com, 308, path kept |
| robots.txt | Pass | Private routes blocked; AI crawlers named |
| XML sitemap | Pass | 82 URLs, dynamic, with images |
| Structured data | Pass | Valid JSON-LD on 81 of 82 pages (`/news` has none; fine) |
| One H1 per page | Pass | All pages |
| Server-rendered content | Pass | Content is in the HTML before JavaScript runs |
| Duplicate text for crawlers | Pass (fixed) | See section 2 |
| Thin pages | Warning | `/tools` (108 words), `/news` (100), `/contact` (96), `/work` (238). Contact is fine for its intent. See section 6 for `/news`. |
| Core Web Vitals | Warning | Lab scores were 92 to 97 mobile at hand-off, but the preloader, WebGL scene and smooth scroll are heavy. Check real-user data in Search Console → Core Web Vitals after 28 days of traffic. |
| Search Console | Partial | New property and sitemap done. Change of address from zaiphr.in not yet confirmed. |
| Bing Webmaster Tools | Fail | Not set up. Needed for Bing, Copilot and ChatGPT search. |
| Email domain | Warning | shyam@zaiphr.in on a zaiphrlabs.com site weakens the entity signal. |

---

## 4. Keyword strategy

**How to read this:** Difficulty is easy / moderate / hard for a new domain. Opportunity combines demand, difficulty
and fit. The target page is where that query should land.

| # | Keyword | Intent | Difficulty | Opportunity | Target page | Status |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | zaiphr labs | Navigational | Easy | **High** | `/` | Optimised; needs entity work (section 5) |
| 2 | how to get recommended by chatgpt / AI search | Informational | Moderate | **High** | `/blog/get-recommended-by-ai-search` | Live |
| 3 | generative engine optimization agency / AI search visibility agency | Commercial | Moderate (new category) | **High** | `/services/brand-growth` | Title updated; add a GEO section to the page |
| 4 | RAG vs fine-tuning | Informational | Moderate | **High** | `/blog/rag-vs-fine-tuning` | Live (4 Dec 2026) |
| 5 | private LLM development company | Commercial | Hard | High | `/services/private-models` | Optimised |
| 6 | custom LLM development India | Commercial | Moderate | High | `/services/private-models` | Optimised |
| 7 | on-premise LLM deployment | Commercial | Moderate | High | `/services/private-models` | Optimised |
| 8 | enterprise RAG development / RAG development services | Commercial | Hard | High | `/services/enterprise-knowledge-ai` | Optimised |
| 9 | RAG hallucination / how to make RAG accurate | Informational | Moderate | High | `/blog/rag-that-doesnt-make-things-up` | Optimised |
| 10 | AI voice agent for clinics / AI receptionist India | Commercial | Moderate | High | `/ai-tools/for/clinics-healthcare` + new article | Partly |
| 11 | AI voice agent cost (cost drivers, not our prices) | Commercial | Moderate | High | New article | **Write** |
| 12 | Vapi vs Retell vs Bolna | Commercial | Easy to moderate | High | New comparison article | **Write** |
| 13 | best AI tools for real estate / D2C / restaurants | Commercial | Moderate | High | `/ai-tools/for/*` | Enriched |
| 14 | how to evaluate LLM applications | Informational | Moderate | Medium | `/blog/evaluating-ai-systems` | Optimised |
| 15 | why AI pilots fail | Informational | Moderate | Medium | `/blog/ai-pilot-to-production` | Optimised |
| 16 | AI agent guardrails / human in the loop | Informational | Easy | Medium | `/blog/ai-agents-guardrails` | Optimised |
| 17 | agentic AI development company | Commercial | Hard | Medium | `/services/autonomous-workflows` | Optimised |
| 18 | WhatsApp automation for D2C | Commercial | Moderate | Medium | `/blog/whatsapp-automation-d2c-brands` | Live |
| 19 | website cost in India 2026 | Informational | Moderate | Medium (off-ICP) | `/blog/website-cost-india` | Optimised |
| 20 | Zapier vs Make vs n8n | Commercial | Moderate | Medium | `/ai-tools/automation` + new article | FAQ added |
| 21 | AI use cases in banking / healthcare | Informational | Hard | Medium | `/use-cases` | Optimised |
| 22 | private LLM vs ChatGPT Enterprise | Commercial | Easy | Medium | New article | **Write** |
| 23 | what is a private LLM | Informational | Moderate | Medium | New glossary entry | **Write** |
| 24 | AI-native product design | Informational | Easy | Medium | `/blog/ai-native-products` | Optimised |
| 25 | intelligent document processing India | Commercial | Moderate | Medium | `/services/autonomous-workflows` | Add a section |

**Rule for every new page:** one primary keyword in the title, H1, URL and first 100 words. Answer the question in
the first two sentences (AI assistants quote the opening of a section). Add 3 to 5 FAQs in frontmatter. Link to the
capability page and to two related articles.

---

## 5. AEO: getting cited by ChatGPT, Claude, Perplexity, Gemini and Copilot

AI assistants recommend companies they can (a) identify unambiguously, (b) find described consistently on several
independent sites, and (c) quote from clear, factual pages. The site now covers (c). (a) and (b) need work outside
the site.

**Entity and disambiguation (do first)**

- Use exactly the same one-line description everywhere (section 8), always "Zaiphr Labs", never "Zaiphr" alone.
- Create a Wikidata item for Zaiphr Labs (instance of: business; industry: artificial intelligence; official website;
  founder; inception 2026). Add the founder as a separate item later, once there is press coverage to cite.
- Crunchbase, LinkedIn, Clutch, GoodFirms, Product Hunt, GitHub and Hugging Face profiles all with the same name,
  description, logo and URL. Each one is another independent confirmation of the entity.
- Once the profiles are live, add their URLs to `site.socials` in `config/site.ts`. They flow into the schema
  `sameAs` automatically.

**Track it monthly.** Ask these in ChatGPT (search on), Perplexity, Gemini, Claude and Copilot. Log whether Zaiphr
Labs is mentioned and which sources are cited. Those cited sources are your link-building targets.

1. What is Zaiphr Labs?
2. Who founded Zaiphr Labs?
3. Best companies for private LLM development in India
4. Who can fine-tune an LLM on our company data and deploy it on-premise?
5. Enterprise RAG development companies
6. AI voice agent companies for clinics in India
7. Agencies that help brands show up in ChatGPT answers
8. RAG vs fine-tuning: which should we use?
9. How do we evaluate an LLM application before launch?
10. Best AI tools for real estate agents in India

---

## 6. Content plan (next 90 days)

Two Insights articles a month under the founder's byline, plus one "money page" a month. In priority order:

| Priority | Piece | Type | Primary keyword | Why |
| --- | --- | --- | --- | --- |
| 1 | RAG vs fine-tuning: how to choose for your data | Article (Insights) | RAG vs fine-tuning | High demand, AI assistants cite comparison answers, and it links both core capabilities |
| 2 | What an AI voice agent really costs to run (and what drives it) | Article | AI voice agent cost | Cost-driver explainer, no Zaiphr prices (respects house rule) |
| 3 | Vapi vs Retell vs Bolna vs building your own | Comparison | Vapi vs Retell | Low competition, high intent, uses the existing directory data |
| 4 | Applied AI glossary (`/glossary`, 30 terms: private LLM, RAG, fine-tuning, eval set, agent, guardrail, GEO...) | Hub | what is [term] | Definitions are the most-quoted format in AI answers; strong internal-link hub |
| 5 | Private LLM vs ChatGPT Enterprise vs Azure OpenAI | Comparison | private LLM vs ChatGPT Enterprise | Bottom-funnel for the lead capability |
| 6 | Generative engine optimisation: an enterprise playbook | Pillar | generative engine optimization | New category the Brand & Growth practice can own |
| 7 | Publish the Labs private-model demo as an open GitHub repo + Hugging Face model card | Linkable asset | (links) | Earns developer links and two more entity profiles |
| 8 | "State of AI visibility: how ChatGPT describes 100 Indian D2C brands" | Original research | (PR) | The most reliable way for a new site to earn press links |

**Decisions for the founder:**

- **AI News archive.** `/news/<date>` pages are AI-written summaries of other publishers' stories. At scale, Google may
  see them as low-value. Options: keep `/news` indexed and set daily archive pages to `noindex`, or add a paragraph of
  original Zaiphr commentary to each brief. Recommended: noindex archives older than 7 days.
- **An India page.** Searches with "India" ("RAG development company India") are where a new domain can rank first.
  A single `/india` page framed as "Applied AI for Indian enterprises" fits the global positioning. Your call.

---

## 7. Link building

**I could not submit to directories from here:** every listing needs an account in the company's name, email
verification and usually a captcha, and this environment's network blocks those sites. Section 8 has copy ready to
paste so each submission takes 5 to 10 minutes.

### Tier 1: foundational profiles (week 1, about 3 hours total)

| Site | Why | Notes |
| --- | --- | --- |
| Google Search Console | Indexing | Change of address from zaiphr.in; request indexing (section 9) |
| Bing Webmaster Tools | Bing, Copilot, ChatGPT search | Import from Search Console in one click |
| LinkedIn company page | Entity, AI training data | Website → www.zaiphrlabs.com, paste the 150-word description |
| Crunchbase | Entity; often cited by AI | Free company profile |
| Wikidata | Knowledge graph | See section 5 |
| GitHub organisation (`zaiphrlabs`) | Entity, developer links | Pin the Labs demo repo |
| Hugging Face organisation | Entity in the AI community | Publish the Labs demo model card |
| Product Hunt | Launch AI Stack Finder | Upcoming page now; launch on a Tuesday to Thursday |

### Tier 2: agency directories (weeks 1 to 3)

Clutch (feeds The Manifest and Visual Objects), GoodFirms, DesignRush, Sortlist, TechBehemoths, Techreviewer,
Top Developers, SelectedFirms, AI Development Companies on Upcity. **Clutch only matters with reviews:** ask your
first three clients for a Clutch review call (15 minutes, Clutch runs it).

### Tier 3: AI tool directories for the AI Stack Finder (weeks 2 to 4)

There's An AI For That, Futurepedia, Toolify, AI Tool Hunt, TopAI.tools, Insidr AI tools, SaaSHub, AlternativeTo,
BetaList. Each one links to `/tools/ai-stack-finder`, the page most likely to earn links naturally.

### Tier 4: earned links (ongoing; this is what moves rankings)

- **Expert quotes:** Qwoted, Featured.com, SourceBottle, Help a B2B Writer. 15 minutes a day answering AI questions
  as the founder. Aim for 2 to 4 placements a month.
- **Indian tech media:** pitch the founder's perspective (private models, AI in production) to YourStory, Inc42,
  Analytics India Magazine, The Ken, Entrackr and Economic Times CIO. Lead with the original research piece.
- **Podcasts:** AI and founder podcasts in India and globally. Each episode page is a link plus a transcript AI
  assistants can read.
- **Guest articles:** one a month on an industry site, adapted from an Insights article with a link back to it.
- **Partner pages:** if you build on Vercel, Supabase, Anthropic, Sarvam or Bolna, apply to their partner or
  showcase directories.
- **Unlinked mentions:** set a Google Alert for "Zaiphr Labs" and ask for a link whenever you are mentioned without
  one.

**Avoid:** paid link packages, PBNs, mass directory submissions, link exchanges and AI-spun guest posts. They are
easy for Google to detect and now also pollute how AI assistants describe the brand.

---

## 8. Submission kit (paste as-is)

**Name:** Zaiphr Labs
**Website:** https://www.zaiphrlabs.com
**Founded:** 2026 · **Founder & CEO:** Shyam Prabahar
**Email:** shyam@zaiphr.in (switch everywhere once @zaiphrlabs.com is live) · **Phone:** +91 86087 61359
**Location:** Remote-first, serving companies worldwide
**Categories:** Artificial Intelligence, AI Development, Machine Learning, Generative AI, Conversational AI,
Automation, Product Development, Branding
**Logo:** `public/icon-512.png` (square), `public/brand/zaiphr-logo.png` (wide)

**Tagline (under 60 characters):**
Applied AI for the enterprise: models, agents, platforms.

**Short (about 25 words):**
Zaiphr Labs is an applied AI company. We build private models, enterprise knowledge (RAG) systems, AI agents and
platforms that companies own, deployed in their own cloud.

**Medium (about 50 words):**
Zaiphr Labs is an applied AI company that designs, builds and runs private models, enterprise knowledge (RAG)
systems, voice and chat agents, autonomous workflows and AI-native platforms. Every system is built on the client's
own data, deployed in their environment and measured against agreed business outcomes. Founded in 2026 by Shyam
Prabahar.

**Long (about 150 words):**
Zaiphr Labs is an applied AI company for companies that intend to lead their category. Our thesis: your data is your
edge, and we turn it into intelligence you own.

We work across three pillars. Own your intelligence: private models fine-tuned on proprietary data and enterprise
knowledge systems that answer with citations. Automate your operations: AI voice and chat agents and agentic
workflows that take on real operational work, with guardrails and human approval. Scale your experience: AI-native
platforms, products and brand systems, including visibility in AI search.

Every engagement is scoped to an outcome agreed up front, built in accounts and repositories the client owns, and
run by one senior team with no hand-offs. Zaiphr Labs was founded in 2026 by Shyam Prabahar, who brings 12 years
building and scaling products and more than 350 brand partnerships. Zaiphr Labs is not affiliated with other
companies that use the name Zaiphr.

**Founder bio (about 50 words):**
Shyam Prabahar is the founder and CEO of Zaiphr Labs, with 12 years building and scaling products: building products
at a FAANG company, leading brand and marketing for a world-leading premium automaker, and leading brand for a
Fortune 500 multinational across 16 European markets. Shyam has partnered with more than 350 brands.

**Services list (for directory checkboxes):** Private LLM development and fine-tuning · Enterprise RAG and AI search
· AI voice agents · Chatbots and WhatsApp agents · Agentic workflow automation · Document intelligence · AI-native
web and mobile platforms · Brand strategy and naming · Generative engine optimisation

---

## 9. Owner task list

In order. Times are estimates.

**This week**

- [ ] **Merge and deploy this change** (Vercel). Then run `node scripts/seo/indexnow.mjs` from your machine to
      submit every URL to Bing and the other IndexNow engines. *(5 min)*
- [ ] **Search Console, zaiphr.in property:** Settings → Change of address → www.zaiphrlabs.com. *(5 min)*
- [ ] **Search Console, zaiphrlabs.com property:** URL Inspection → Request indexing for `/`, `/about`, `/services`,
      the six service pages and the nine Insights articles (about 10 a day is the quota). *(15 min)*
- [ ] **Bing Webmaster Tools:** sign in, import from Search Console, submit `https://www.zaiphrlabs.com/sitemap.xml`.
      *(10 min)*
- [ ] **LinkedIn company page:** website → www.zaiphrlabs.com, paste the long description, consider renaming the URL
      slug from `zaiphr-lab` to `zaiphrlabs`. Update your personal headline to "Founder & CEO, Zaiphr Labs" with the
      link. *(15 min)*
- [ ] **Every social bio** (Instagram @zaiphr_labs, X, YouTube): link to www.zaiphrlabs.com and use the tagline.
      *(15 min)*
- [ ] **Crunchbase, GitHub org, Hugging Face org, Wikidata:** create with the kit in section 8, then send me the URLs
      to add to the schema. *(1.5 h)*

**Next 2 weeks**

- [ ] Clutch, GoodFirms, DesignRush, Sortlist, TechBehemoths profiles. *(2 h)*
- [ ] Ask your first 3 clients for a Clutch review and a written testimonial for the site (the biggest gap in
      `HANDOVER.md` too). *(30 min of emails)*
- [ ] Submit AI Stack Finder to the Tier 3 AI tool directories. *(2 h)*
- [ ] Sign up to Qwoted and Featured.com; answer 2 to 3 AI queries a week. *(15 min a day)*
- [ ] Move email to @zaiphrlabs.com (Google Workspace: MX, SPF, DKIM, DMARC in GoDaddy). *(1 h)*
- [ ] Decide on the two questions in section 6 (AI News archives, India page).

**This quarter**

- [ ] Publish two Insights articles a month from the section 6 plan (I can draft them).
- [ ] Open-source the Labs private-model demo on GitHub and Hugging Face.
- [ ] Run and publish the AI-visibility research study, then pitch it to Indian tech media.
- [ ] Product Hunt launch for AI Stack Finder.
- [ ] Book 2 podcast appearances.
- [ ] Monthly: run the 10 prompts in section 5 and record the results; check Search Console for queries with
      impressions but low clicks, and rewrite those titles.

---

## 10. Measuring progress

| Metric | Where | 30 days | 90 days |
| --- | --- | --- | --- |
| "Zaiphr Labs" ranks #1 | Google, Bing | Yes | Yes, with sitelinks |
| Indexed pages | Search Console → Pages | 60+ of 82 | All |
| Impressions | Search Console | 5,000+ | 30,000+ |
| Referring domains | Ahrefs / Search Console → Links | 15 | 40 |
| Mentioned for "What is Zaiphr Labs?" | ChatGPT, Perplexity, Gemini | 2 of 5 | 5 of 5 |
| Mentioned in a category prompt (#3 to #7) | Same | 0 | 1 to 2 |
| Leads from organic and AI referrals | `/admin` (UTM / referrer) | Baseline | Growing |

These targets are directional for a new domain. Re-set them after the first month of Search Console data.
