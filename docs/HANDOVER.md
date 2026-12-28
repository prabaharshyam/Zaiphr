# Zaiphr Labs: handover

Everything built for Zaiphr Labs in this workstream: the website rebuild, the content, the motion system, the Labs demo and
the brand and sales deliverables. Read this before changing the site. Section 9 lists the decisions that are easy to undo by
accident.

Last updated: 4 December 2026.

---

## 1. At a glance

| | |
| --- | --- |
| **Company** | Zaiphr Labs, an AI-native agency (positioning adopted 7 December 2026; previously "an applied AI company"). Founder & CEO: Shyam Prabahar ([LinkedIn](https://www.linkedin.com/in/shyam-prabahar/)) |
| **Positioning** | "Applied AI for the Enterprise." Thesis: *Your data is your edge. We turn it into intelligence you own.* |
| **Audience** | Enterprises and ambitious mid-market companies, worldwide. No prices on the site. |
| **Benchmark** | appliedcompute.com for tone and design, reducto.ai for motion |
| **Live site** | https://www.zaiphrlabs.com (zaiphrlabs.com, zaiphr.in and www.zaiphr.in redirect to it). Email stays shyam@zaiphr.in. |
| **Repository** | `prabaharshyam/Zaiphr`, deployed on Vercel (team `zaiphr`, project `zaiphr`). `main` is the live site. |
| **Stack** | Next.js 16.4.6 (App Router), React 19, TypeScript, Tailwind CSS 4, GSAP + SplitText, Lenis, Framer Motion, Supabase, Resend, Claude API |
| **Fonts** | Newsreader (editorial serif), Inter (UI), Archivo (wordmark, local), Geist Mono (labels) |
| **Quality at hand-off** | Lighthouse (local production build, homepage): Performance 92–97 mobile / 94 desktop; Accessibility, Best Practices and SEO all 100. No console errors on 17 key routes on desktop and iPhone. `npm audit`: 0 vulnerabilities. |

---

## 2. Timeline of the work

1. **Kalni proposal and company profile.** A cost proposal for Kalni, a premium café chain in India (₹7,00,000 + 18% GST,
   paid 50/30/20), plus a Zaiphr company profile in two versions: one with brand visuals and one with logos only. Files are in
   `deliverables/kalni/`.
2. **Marketing reel.** A 32-second 9:16 reel for Instagram and YouTube. Former employers are described, never named
   ("Fortune 500 multinational", "world-leading luxury automaker"). Files are in `deliverables/reel/`.
3. **Logo and Instagram bio.** A 1:1 logo on black with "AI" in brand lime: `deliverables/logo/Zaiphr-Logo_1x1_dark.png`.
4. **Website evaluation (scored 6.4/10)**, followed by a plan to reach the Applied Compute standard. The decisions agreed:
   - **Thesis A:** private models and owned intelligence lead the story.
   - **Three pillars:** Intelligence you own, Operations that run themselves, Experiences customers choose.
   - **Design C:** a light editorial look with dark "system" panels.
   - **Global audience.** No prices, credentials without client or employer names, and services framed as enterprise outcomes.
5. **Rebuild (phase 2):** done on the preview branch, with the live site untouched until approval. The work, in order:
   - New homepage, capability pages, About, Work, Contact, Insights and Labs.
   - The founder added (name, title, photo, LinkedIn).
   - Insights articles, with the older India and SMB posts moved to Labs. The founder is credited as author.
   - Next.js upgraded to 16.4.6.
6. **Type and motion:**
   - Fonts changed to Newsreader + Inter.
   - An Applied Compute-style pixel logo that glows under the cursor.
   - Xplaind case study updated to its new UI.
7. **Second evaluation (about 8.4/10).** Then three items from it:
   - A private-model Labs demo with real, measured results.
   - A shorter homepage on mobile.
   - Lighthouse fixes.
8. **Reducto-inspired motion:** eight minimal animations, all additions (none removed). Then the leadership figures and the
   credential row were reworded.
9. **Merged to live** together with the separate Instagram reels work that was already on `main` (see section 8).
10. **This handover document** was written and the experience wording was aligned everywhere to "12 years building and
    scaling products" (1 December 2026).
11. **Naming decision:** keep "Zaiphr", file the trademark in India, and don't target Canada (see section 9).
12. **New domain (2 December 2026):** zaiphrlabs.com bought at GoDaddy and made the main address, www.zaiphrlabs.com.
    zaiphr.in and the bare zaiphrlabs.com redirect to it. The setup and its pitfalls are in section 3, "Domain and DNS".
    The founder then added the new site to Google Search Console and submitted the sitemap.
13. **Five new Insights articles** (2 December 2026), covering the capabilities the first four didn't. All five list the
    founder as author and link to their capability page:
    - `evaluating-ai-systems`: how to evaluate an AI system before the business relies on it (Private Models)
    - `ai-agents-guardrails`: permissions, guardrails and human approval for agents (Autonomous Workflows)
    - `choosing-ai-use-cases`: a scorecard for picking the first AI use case (Autonomous Workflows)
    - `ai-native-products`: designing products around the model, not a chat box (AI-Native Platforms)
    - `brand-visibility-ai-answers`: keeping a brand visible in AI search (Brand & Growth)

    The blog-cover generator now prints "zaiphrlabs.com/blog", and all 19 covers were re-rendered.
14. **Leadership section, mobile fix.**
    - The founder links are now two equal buttons, "Meet the founder" (solid) and "LinkedIn" (outline), with drawn arrow
      icons level with the text.
    - The four figures' descriptions start at the same height in every card.
    - The hero credential boxes are taller on phones, and every credential was checked to fit at iPhone SE, iPhone 14 Pro,
      tablet and desktop widths.
15. **Founder background wording** (2 December 2026): "a FAANG company", "a world-leading premium automaker" and "a
    Fortune 500 multinational", everywhere the founder is described. See section 9 for why these exact words.
16. **SEO and AEO pass (4 December 2026).** See [`docs/SEO-AEO-PLAN.md`](SEO-AEO-PLAN.md) for the audit, keyword map,
    link-building plan and the founder's task list. On the site: animated text is sent once in the HTML, one
    site-wide schema graph (`lib/schema.ts`), keyword-led titles and descriptions under SERP limits (articles take an
    optional `seoTitle`), "Related reading" on service pages, guides and FAQs on all 30 `/ai-tools` pages
    (`config/ai-tools-guides.ts`), named AI crawlers in `robots.txt`, `/llms-full.txt`, and IndexNow
    (`lib/indexnow.ts`, `scripts/seo/indexnow.mjs`).

---

## 3. Running the project

```bash
npm install
cp .env.example .env.local      # fill in keys as needed
npm run dev                     # http://localhost:3000
npm run build && npm run start  # production build
npm run lint && npm run typecheck
```

> **Note:** `AGENTS.md` warns that this Next.js version differs from older docs. Check
> `node_modules/next/dist/docs/` before using an unfamiliar API.

### Environment variables (set in Vercel → Settings → Environment Variables)

| Variable | Used for |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` | Leads, subscribers and saved news (Supabase; schema in `supabase/migrations/`) |
| `RESEND_API_KEY`, `RESEND_API_URL`, `EMAIL_FROM`, `LEAD_NOTIFY_EMAIL` | Lead notifications and newsletter email |
| `ANTHROPIC_API_KEY`, `CHAT_MODEL`, `NEWS_MODEL`, `STACK_FINDER_MODEL`, `STACK_FINDER_EFFORT` | "Ask Zaiphr AI" chat, AI news digest and the AI Stack Finder tool |
| `ADMIN_PASSWORD` | `/admin` |
| `CRON_SECRET` | `/api/cron/news` (scheduled in `vercel.json` for 00:30 UTC daily) |
| `IP_HASH_SALT` | Rate limiting and analytics hashing |

### Domain and DNS

www.zaiphrlabs.com is the main address. zaiphrlabs.com, zaiphr.in and www.zaiphr.in redirect to it permanently (308),
keeping the page path and query (zaiphr.in/about → www.zaiphrlabs.com/about). Keep renewing zaiphr.in so old links never
break. Email stays on shyam@zaiphr.in.

| Piece | Where | Setting |
| --- | --- | --- |
| zaiphrlabs.com DNS | GoDaddy, with GoDaddy's own nameservers | `A @ → 216.150.1.1` and `CNAME www → a6bc740e97a68362.vercel-dns-017.com` |
| zaiphrlabs.com → www | Vercel → Project → Settings → Domains | 308 domain redirect; `www.zaiphrlabs.com` is the primary domain |
| zaiphr.in and www.zaiphr.in → www.zaiphrlabs.com | `next.config.ts` (`redirects()`, host match) | 308, path and query kept. `zaiphr.in` goes via `www.zaiphr.in` first (one extra hop). |
| TLS certificate | Vercel | Covers zaiphrlabs.com and www.zaiphrlabs.com, renews automatically |
| Site URL (canonical, sitemap, Open Graph, `robots.txt`) | Vercel env `NEXT_PUBLIC_SITE_URL` | `https://www.zaiphrlabs.com`, with the same fallback in `config/site.ts` |
| Google Search Console | Founder's account | www.zaiphrlabs.com added; `https://www.zaiphrlabs.com/sitemap.xml` submitted |

Pitfalls found on the way:

- **Don't switch the nameservers to Vercel.** It was tried first: Vercel confirmed the nameservers but never activated
  its DNS hosting for the domain, so the domain stopped resolving. GoDaddy DNS with the two records above works.
- **Don't add forwarding in GoDaddy.** GoDaddy's "connect domain" prompt sets up forwarding, which overrides the records.
- **Search Console needs the full URL** (`https://www.zaiphrlabs.com/sitemap.xml`), inside the zaiphrlabs.com property.
  Submitting it in the old zaiphr.in property fails.
- Optional: set `zaiphr.in` and `www.zaiphr.in` to redirect to www.zaiphrlabs.com in Vercel → Settings → Domains. It saves
  the extra hop and would let the `next.config.ts` rule be removed.

### When a push doesn't deploy

On 2 December 2026, Vercel missed two pushes (one to the preview branch, one to `main`) and no build started. If a change
doesn't appear within about five minutes:

1. Check Vercel → Deployments for a build of that commit.
2. If there's none, start one from the dashboard: Deployments → Create Deployment, pick the branch and commit. The Vercel
   MCP `create_deployment` tool does the same with a `gitSource` for the commit, and `target: "production"` for `main`.
3. If it keeps happening, reconnect the GitHub repository in Vercel → Project → Settings → Git.

### Previews

- Every push to a branch creates a Vercel preview.
- Previews are protected, so share them with a Vercel share link (Vercel → deployment → Share, or the Vercel MCP
  `get_access_to_vercel_url`). Share links expire in about 23 hours.
- The branch alias `zaiphr-git-<branch>-zaiphr.vercel.app` always points at the latest build of that branch.

---

## 4. Site map and where things live

| Route | File | Notes |
| --- | --- | --- |
| `/` | `app/page.tsx` | Sections in `components/sections/landing/` (order below). JSON-LD for the organisation and the founder. |
| `/services` | `app/services/page.tsx` | Three pillars, six capabilities |
| `/services/[slug]` | `app/services/[slug]/page.tsx` | Six capability pages. Copy is in `config/service-details.ts`. The Private Models page also has the Labs terminal section, and the Voice page opens with `VoicePortfolio` (`#voice-agents`): Zarina AI and the screening caller. |
| `/about` | `app/about/page.tsx` | Mission, founder (`#founder`), team, principles. Content is in `config/about.ts`. |
| `/work`, `/work/[slug]` | `app/work/...`, `content/work/*.mdx` | Four groups: Shipped, In development (`components/work/ScreeningCaller.tsx`, the AI screening caller, not in use by any company yet), Labs ("Measured, not mocked up.") and Studio (concepts, clearly labelled). Zarina's copy must say AI and mock interview; no "real-like", no "Talk to Zarina" (founder's wording). |
| `/contact` | `app/contact/page.tsx` | Brief form (asks for scope, not budget). Calendly loads on click (`components/contact/CalendarEmbed.tsx`). |
| `/blog`, `/blog/[slug]` | `app/blog/...`, `content/blog/*.mdx` | "Insights": enterprise articles only, with the founder byline and author card |
| `/labs` | `app/labs/page.tsx` | Field guides (the older India and SMB posts, `collection: "labs"`), tools and news |
| `/use-cases` | `app/use-cases/page.tsx`, `config/use-cases.ts` | |
| `/news`, `/tools`, `/admin`, `/legal/*` | existing | Not restyled in this workstream (see section 10) |
| `/llms.txt`, `/sitemap.xml`, `/robots.txt`, `/blog/rss.xml` | `app/...` | Kept up to date with the new positioning |

### Homepage section order

Everything home-only lives in `components/home/`. Shared bands stay in `components/sections/landing/`.

1. `Hero`: the thesis beside the 3D logo
2. `Story`: "From raw data to working AI", five pinned steps, one 3D shape each
3. `Console`: "Built to run, not to demo." with the `SystemConsole` illustration tilting upright
4. `Outcome`: "You don't need another AI tool." with the comparison rows and three "done for you" examples
5. `Work`: four live projects (Zohraé, Xplaind, Zarina AI, CV Tweak) and the Labs demo, on covers that turn as they pass
6. `Deck`: the six capabilities as stacking cards, each with its illustrative panel
7. `FounderBand`: founder card, four figures and the credential slots
8. `Partner`, `Trust`, `CompanyFaq`
9. `Closing`: the blocks form the logo again beside "Book a strategy call"

`Dock` keeps "Book a strategy call" in reach between the hero and the closing section.

### Content and configuration

| File | What it holds |
| --- | --- |
| `config/site.ts` | Name, tagline, thesis, positioning, description, email, location ("Global · Remote-first") |
| `config/services.ts` | `pillars`, the six `services` (slug, outcome, summary, capabilities) and `legacyServiceSlugs` (redirects from old URLs) |
| `config/service-details.ts` | Per-capability challenge, deliverables, steps, industries and FAQs |
| `config/engagements.ts`, `config/process.ts` | Embedded / Managed / Partner engagement models and the five-step process |
| `config/about.ts` | Mission, founder object, team, principles, stack |
| `config/faq.ts`, `config/use-cases.ts` | Company FAQ and use cases |
| `config/navigation.ts` | `mainNav` and `isLightRoute()`, which switches the nav to the light theme on light pages. Add new light pages here. |
| `lib/blog.ts` | Posts with `collection: "insights" \| "labs"`. `getPosts(collection)`; related posts stay within a collection. |
| `lib/work.ts` | Project labels (`Client`, `Concept`, `Labs Demo`) and the helpers `isClientWork`, `isConcept`, `isLabsDemo` |
| `lib/labs.ts` | Terminal lines for the Labs demo, built from its `results.json` |

### Capabilities (slugs)

| Pillar | Capabilities |
| --- | --- |
| Intelligence you own | `private-models`, `enterprise-knowledge-ai` |
| Operations that run themselves | `voice-conversational-agents`, `autonomous-workflows` |
| Experiences customers choose | `ai-native-platforms`, `brand-growth` |

### Adding an Insights article

1. Add `content/blog/<slug>.mdx`. Copy the frontmatter from an existing Insights post: `collection: "insights"`, title,
   description, date, one of the four categories, tags, the capability slug in `service`, and three or four FAQs (they
   appear in Google results).
2. In the body, use `<KeyTakeaways>`, `<Callout type="note|tip|warning">` and end with `<ServiceCta service="..." />`.
   Tables and checklists are plain Markdown.
3. Render the cover: `CHROMIUM_PATH=/opt/pw-browsers/chromium node scripts/blog-covers/render.mjs <slug>`.
4. Keep to the house style: no em dashes, no prices, no client or employer names, no invented statistics.
5. Posts dated in the future stay hidden, but the site is built ahead of time, so they only appear after the next deploy on
   or after that date. To release posts weekly, push (or redeploy) each week.

The Insights page features the post marked `featured: true` (currently "Private model or API?"), or the newest otherwise.
Insights now has ten articles (the tenth, `what-is-an-ai-native-agency`, was added on 7 December 2026 to support the AI-native agency positioning); Labs keeps the ten older India and SMB guides.

---

## 5. Design system

- **Theme tokens** live in `app/globals.css` (`@theme inline`). The `.theme-light` and `.theme-dark` classes redefine
  `--bg`, `--bg-2`, `--text`, `--muted`, `--line`, `--line-strong`, `--surface-2` and `--accent`.
- **Accent colour:** lime `#c8ff2e` on dark backgrounds, olive `#4f6b00` on light ones (the olive is there for contrast).
- **Editorial headings:** `font-editorial` (Newsreader). The tail of a heading is set in muted colour; markup marks it
  `italic`, but it deliberately renders roman (`.font-editorial .italic { font-style: normal }`).
- **Labels:** `label-mono`, uppercase Geist Mono, used for section labels such as "( Trust )".
- **Shared parts:**
  - `components/ui/EditorialHead.tsx`, `Button`, `TransitionLink`.
  - `components/sections/landing/panels.tsx`: the dark "system" panels (Voice, Knowledge, Workflow, Platform, Brand). They
    are shared by the homepage and the capability pages.
- **Honesty rules built into the copy:**
  - Panels and the hero console are labelled "Illustrative interface".
  - They show how a system works, never invented client results.
  - Concept work is labelled as concept.
  - Labs figures are measured and reproducible.

---

## 6. Motion system

Every animation respects `prefers-reduced-motion`: with it on, everything is shown complete and still. None of them
hides content that crawlers or screen readers need.

### Existing motion (kept)

- Preloader and page-transition wipe (`TransitionProvider`)
- Lenis smooth scroll
- Custom cursor and grain overlay
- `RevealText` (GSAP SplitText)
- The `.rise` load animation in the hero
- The console's `stage-on` pulse, the `draw` chart line and the voice `eq` bars

### PixelField (Applied Compute-style)

`components/effects/PixelField.tsx` draws the Zaiphr mark as a grid of 11px squares. Squares near the pointer glow lime and
fade. It appears in the closing CTA of the inner pages. The home page uses the 3D logo instead.

- It is guarded against zero-size canvases; that once crashed the page on mobile.
- Do not remove the `cols < 2 || rows < 2` guard.

### The home page's 3D scene

- `components/home/scene/formations.ts` places about 2,600 blocks (1,150 on phones) for each shape: logo, data, layers,
  model, cloud, running system. `scene.ts` holds the camera poses (`WIDE` and `TALL`) and `shaders.ts` the look.
- It uses [ogl](https://www.npmjs.com/package/ogl). The code loads when the browser is idle, about 20 kB compressed,
  and prepares behind the preloader.
- `components/home/track.ts` turns the scroll position into a place in the sequence. To retime the story, change the height
  of `.story` in `app/globals.css`.
- It draws only while a `[data-scene-window]` section is on screen, and lowers its resolution when frames run long.
- Never decide what a layout component renders from `usePathname()`. When the host refreshes the cached home page the
  server can see `/index` instead of `/`, React rebuilds the page, and the story comes unpinned. Use
  `useSelectedLayoutSegments()`. To check: open the preview's home page more than ten minutes after it was built,
  twice, and look for React error 418 in the console. `html` must still have the `js-motion` class.
- On phones the shapes are placed from the visible screen (100svh) and the line marked `data-scene-words`, because the
  canvas is as tall as the screen without browser bars (100lvh).
- Floating buttons use `lib/use-floating.ts`. On phones, mark a section `data-quiet` to keep them off it.
- Without WebGL2, with reduced motion or in data-saver mode `html.no-scene` is set: the story becomes a plain list and
  `MarkPoster` (an SVG) stands in for the logo.
- `ScrollFx` drives everything marked `data-fx` (tilt, cover, deck, words, flip).
- Add `?perf` to a preview address for a live readout of frame rate and load figures (`PerfHud`, previews only).
- A home section says which nav colours it needs with `data-nav-theme="dark"` or `"light"`.

### Reducto-inspired additions

| # | Effect | Component | Where |
| --- | --- | --- | --- |
| 1 | Soft rise on scroll (10px fade-up; groups stagger) | `components/effects/ScrollRise.tsx` (mounted in `app/layout.tsx`) | All pages. Targets the direct children of `.container-x` in every section except the first, plus children of `[data-rise-group]`. Never hides anything already on screen at load. |
| 2 | Stacking capability cards (replaced the auto-advancing tabs; same panels) | `components/home/Deck.tsx` | Homepage |
| 3 | Rolling counters (server-rendered final value) | `components/ui/CountUp.tsx` | Founder figures, case-study metrics |
| 4 | Twinkling pixel grid | `components/effects/PixelTwinkle.tsx` | Founder band (desktop only), Trust, closing CTA |
| 5 | Shimmering status chip | `components/ui/StatusChip.tsx` | Hero console ("Ingesting… → Deploying…") |
| 6 | Document scan with highlighted citations | `DocScan` in `panels.tsx` | Knowledge AI panel |
| 7 | Typing terminal with copy button | `components/ui/Terminal.tsx` | Private Models page; end of the Labs demo case study (`<DemoTerminal />` in MDX) |
| 8 | Rotating credential slots | `components/ui/CredentialSlots.tsx` | Founder band; data in `FounderBand.tsx` (`CREDENTIALS`) |

The keyframes are in `app/globals.css` under "Reducto-style minimal motion": `shimmer`, `swap-in`, `scan`, `cite`, `caret`
and `tab-progress`.

To stagger a new list, add `data-rise-group` to its parent.

---

## 7. Zaiphr Labs demo: private model

A real, reproducible experiment that backs up the "intelligence you own" claim.

- **Task:** route bank customer-support queries to 77 intents (Banking77, PolyAI, CC BY 4.0, official split: 10,003
  training and 3,080 held-out queries).
- **Model:** `all-MiniLM-L6-v2` (22.7M parameters), trained on 4 CPU cores. No GPU or external API.
- **Measured results** (held-out set):

  | Run | Accuracy | Macro-F1 | Training |
  | --- | --- | --- | --- |
  | A. Off-the-shelf | 62.2% | 0.61 | — |
  | C. 10 examples per intent (770) | 78.3% | 0.78 | 3.0 min |
  | B. Full training set | **89.5%** | **0.89** | 10.4 min |

  - Routing errors fell from 37.8% to 10.5%, a 72% reduction.
  - The model is 91 MB, with p50 latency of 5.1 ms and p95 of 9.5 ms on CPU.
- **Files:**
  - `scripts/labs/private-model-demo/`: `run.py`, `README.md` and `results.json`. These are the source of truth: the case
    study images and the terminal read the figures from this file.
  - `content/work/private-model-demo.mdx` (labelled "Labs Demo", never presented as client work).
  - `scripts/work/projects/private-model-demo.mjs` renders `public/work/private-model-demo/{hero,examples}.jpg`.
- **To reproduce:** follow `scripts/labs/private-model-demo/README.md`, then run
  `node scripts/work/render.mjs private-model-demo`.

---

## 8. Asset pipelines

Run these from the repo root. They need Chromium; on the build machine it was `/opt/pw-browsers/chromium`.

| What | Command | Output |
| --- | --- | --- |
| Case-study images | `node scripts/work/render.mjs <slug> [--fresh]` (definitions in `scripts/work/projects/`) | `public/work/<slug>/` |
| Open Graph images | Start the site on port 3100, then `CHROMIUM_PATH=... node scripts/og/render.mjs http://localhost:3100 <keys>` | `public/og/` |
| Blog covers | `CHROMIUM_PATH=... node scripts/blog-covers/render.mjs [slug ...]`. Covers carry the category motif and print "zaiphrlabs.com/blog". | `public/blog/<slug>/cover.jpg` |
| Instagram reels (separate workstream, already on `main`) | See `marketing/reels/README.md` | `marketing/reels/` |

---

## 9. Decisions to keep (and why)

- **Former employers and clients are never named on the site.** Use "a FAANG company", "a world-leading premium
  automaker" and "a Fortune 500 multinational". The founder chose this (December 2026). Don't upgrade these: the
  multinational is on the Fortune 500 but not the Fortune 100, and "the world's number one automaker" is disputable.
- **Positioning: "an AI-native agency" (7 December 2026).** We sell finished work, not software: the client names the
  outcome, we build and run the AI systems that deliver it, and they own what we build. The hero keeps the original lead "Your data is your edge." (the founder preferred it to "We do the work.") with the follow line "We turn it into intelligence you own, and run it for you." and the eyebrow "AI-native agency";
  the home page has an `Outcome` band (tool vs Zaiphr comparison, three "done for you" examples); Managed
  is listed first among engagements. Rules: keep "you own what we build" next to "we do the work"; never imply
  pay-per-outcome pricing (no prices, work is scoped to an outcome); no Y Combinator, Sequoia or other third-party names
  or market figures on the site. Background: YC's Spring 2026 RFS "AI-Native Agencies" (Aaron Epstein) and Sequoia's
  "Services: The New Software" (Julien Bek, March 2026).
- **No prices or currency anywhere on the site.** The audience is global and enterprise.
- **Never say the studio built brands "from scratch".**
- **Show no invented results.**
  - Illustrations are labelled.
  - Concept projects say they are concepts and that their figures are design targets.
  - Labs numbers come from `results.json`.
- **Don't remove animations without asking.** The founder explicitly wants the motion. New motion should be additive and
  minimal (the Applied Compute and Reducto references).
- **Fonts are Newsreader and Inter**, chosen by the founder over the earlier display faces.
- **Light editorial pages with dark system panels.** A new light page must be added to `isLightRoute()`, or the nav renders
  dark.
- **Insights vs Labs.** Insights holds enterprise articles under the founder's byline. The older India and SMB guides stay in
  Labs (`collection: "labs"`).
- **Experience is described as "12 years building and scaling products"** (hero slot: "12 years · Building products &
  scaling"). The same wording is used on the homepage, `/about`, the FAQ, the Brand & Growth page, blog author cards and
  `llms.txt`. Don't reintroduce "brand and growth leadership".
- **Name and markets: keep "Zaiphr", and don't target Canada.** A small AI consultancy in New Brunswick, Canada, trades as
  "Zaiphr AI" and holds zaiphr.ai; zaiphr.com is also taken. The founder decided (December 2026) to keep the name, file the
  trademark in India and extend it abroad, and stay out of the Canadian market. In practice:
  - Never name Canada, Canadian cities or Canada-specific offers in copy, case studies, ads or sales outreach.
  - Don't run paid campaigns targeted at Canada.
  - Keep JSON-LD `areaServed` as "Worldwide" (no country list).
  - Use "Zaiphr Labs" consistently, so searches find this company rather than the Canadian one.
- **Credential row and leadership figures don't repeat each other.**
  - Credential slots (`FounderBand.tsx`, four boxes, each rotating): 12 years / 350+ brands; a FAANG company / 16
    markets in Europe; world-leading premium automaker / Fortune 500 multinational; senior-led / Labs 62% → 89.5% / your
    cloud. Keep values short: every slot must fit an iPhone SE-width box.
  - Leadership figures: 6 capabilities, Day 1, 0 hand-offs, 100% yours.

---

## 10. Open items

These need the founder:

- **Client proof:** permissioned client case studies, logos for the credential slots and written testimonials. This is the
  biggest gap against the top 1%.
- **Search Console:** in the old zaiphr.in property, run Settings → Change of address to zaiphrlabs.com (if not done
  yet), and request indexing for the five new Insights articles.
- **Reels are re-rendered and hosted.** Every reel, cover and carousel slide was rebuilt with zaiphrlabs.com on
  2–3 December 2026 (all 22 Season 1 reels and 4 carousels, all 30 Season 2 reels). Lengths, caption timing and loudness
  (-14 LUFS) match the originals. On 4 December every end card, the Day 2, 10 and 16 and Season 2 reel 15 follow
  headlines and the carousel handle pill were changed to @zaiphr_labs (only the last seconds re-rendered). Only Day 22's caption timing changed, because its voice-over now says "our website".
  Post from the two kit pages, which hold each video, cover and caption with a copy button and a Posted tick-box:
  Season 1 (7 Dec – 5 Jan) https://claude.ai/artifact/QyDVLmdrpaoD4Z7ptfJ6Zu and Season 2 (6 Jan – 4 Feb)
  https://claude.ai/artifact/EDqYipjjAdg5cWRNyV2q2P. They are private to the account owner. Their data is
  `marketing/reels/delivery/posts.json` and `marketing/reels/s2/delivery/posts.json`. To rebuild:
  `marketing/reels/README.md`; Season 2 reels take 5–7 minutes each to render, so run long batches as several background
  jobs (each is capped at 2 hours). Asset uploads are capped at 20 MiB per file, so re-encode any larger reel first.
- **Email:** still shyam@zaiphr.in. Moving to an @zaiphrlabs.com address is optional; it needs mailbox setup and DNS (MX,
  SPF, DKIM) records in GoDaddy.
- **Trademark:** "Zaiphr" showed as available on India's register (Vakilsearch check, December 2026). File in India for
  the word mark and the name + logo, in Class 42 (AI and software services), Class 35 (branding, marketing and consulting)
  and Class 9 if shipping software. Then extend through the Madrid Protocol within six months to keep the India filing date,
  excluding Canada. Ask the attorney whether the Canadian firm's prior use affects anything outside Canada.
- **Older pages not yet restyled** to the editorial system: `/news`, `/tools`, `/labs` sub-pages, `/admin` and `/legal`.
- **Certifications:** add SOC 2, ISO or similar to Trust only once actually held.

---

## 11. Deliverables in the repo

| File | Description |
| --- | --- |
| `deliverables/kalni/Zaiphr-Labs_Kalni_Brand-Identity-and-Naming_Proposal.{docx,pdf}` | Kalni cost proposal (A4 portrait) |
| `deliverables/kalni/Zaiphr-Labs_Company-Profile_With-Brand-Visuals.{pptx,pdf}` | Company profile, 16:9 |
| `deliverables/kalni/Zaiphr-Labs_Company-Profile_Logos-Only.{pptx,pdf}` | Company profile, logos-only version |
| `deliverables/reel/Zaiphr-Reel-v2_9x16_32s.mp4` (+ `_no-music`, cover, `source/`) | Marketing reel |
| `deliverables/logo/Zaiphr-Logo_1x1_dark.png` | 1:1 logo on black, "AI" in lime |
| `public/brand/*` | Site logo files ("AI" in lime) |
| `public/team/shyam-prabahar.jpg` | Founder photo |
