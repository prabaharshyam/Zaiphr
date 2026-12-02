# Zaiphr Labs: handover

Everything built for Zaiphr Labs in this workstream: the website rebuild, the content, the motion system, the Labs demo and
the brand and sales deliverables. Read this before changing the site. Section 9 lists the decisions that are easy to undo by
accident.

Last updated: 1 December 2026.

---

## 1. At a glance

| | |
| --- | --- |
| **Company** | Zaiphr Labs, an applied AI company. Founder & CEO: Shyam Prabahar ([LinkedIn](https://www.linkedin.com/in/shyam-prabahar/)) |
| **Positioning** | "Applied AI for the Enterprise." Thesis: *Your data is your edge. We turn it into intelligence you own.* |
| **Audience** | Enterprises and ambitious mid-market companies, worldwide. No prices on the site. |
| **Benchmark** | appliedcompute.com for tone and design, reducto.ai for motion |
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
| `/services/[slug]` | `app/services/[slug]/page.tsx` | Six capability pages. Copy is in `config/service-details.ts`. The Private Models page also has the Labs terminal section. |
| `/about` | `app/about/page.tsx` | Mission, founder (`#founder`), team, principles. Content is in `config/about.ts`. |
| `/work`, `/work/[slug]` | `app/work/...`, `content/work/*.mdx` | Three groups: Shipped, Labs ("Measured, not mocked up.") and Studio (concepts, clearly labelled) |
| `/contact` | `app/contact/page.tsx` | Brief form (asks for scope, not budget). Calendly loads on click (`components/contact/CalendarEmbed.tsx`). |
| `/blog`, `/blog/[slug]` | `app/blog/...`, `content/blog/*.mdx` | "Insights": enterprise articles only, with the founder byline and author card |
| `/labs` | `app/labs/page.tsx` | Field guides (the older India and SMB posts, `collection: "labs"`), tools and news |
| `/use-cases` | `app/use-cases/page.tsx`, `config/use-cases.ts` | |
| `/news`, `/tools`, `/admin`, `/legal/*` | existing | Not restyled in this workstream (see section 10) |
| `/llms.txt`, `/sitemap.xml`, `/robots.txt`, `/blog/rss.xml` | `app/...` | Kept up to date with the new positioning |

### Homepage section order

1. `LandingHero`: thesis, positioning, the `SystemConsole` illustration and the `CredentialSlots` row
2. `FounderBand`: "Led by an operator, not an agency." with the founder card and four figures
3. `Pillars`: three pillars × two capabilities, each leading with its outcome
4. `Systems`: "Built to run, not to demo." with the auto-advancing `SystemsTabs`
5. `SelectedWork`: client work plus the Labs demo
6. `Partner`: three engagement models and the five-step path
7. `Trust`: "Your data. Your model. Your control."
8. `CompanyFaq`
9. `ClosingCta`: pixel logo, twinkle grid and "Book a strategy call"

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
fade. It appears in the hero (light) and in the closing CTA (dark).

- It is guarded against zero-size canvases; that once crashed the page on mobile.
- Do not remove the `cols < 2 || rows < 2` guard.

### Reducto-inspired additions

| # | Effect | Component | Where |
| --- | --- | --- | --- |
| 1 | Soft rise on scroll (10px fade-up; groups stagger) | `components/effects/ScrollRise.tsx` (mounted in `app/layout.tsx`) | All pages. Targets the direct children of `.container-x` in every section except the first, plus children of `[data-rise-group]`. Never hides anything already on screen at load. |
| 2 | Auto-advancing tabs with a progress line (7s each; pauses on hover or off screen; arrow keys work) | `components/sections/landing/SystemsTabs.tsx` | Homepage "Built to run" |
| 3 | Rolling counters (server-rendered final value) | `components/ui/CountUp.tsx` | Founder figures, case-study metrics |
| 4 | Twinkling pixel grid | `components/effects/PixelTwinkle.tsx` | Founder band (desktop only), Trust, closing CTA |
| 5 | Shimmering status chip | `components/ui/StatusChip.tsx` | Hero console ("Ingesting… → Deploying…") |
| 6 | Document scan with highlighted citations | `DocScan` in `panels.tsx` | Knowledge AI panel |
| 7 | Typing terminal with copy button | `components/ui/Terminal.tsx` | Private Models page; end of the Labs demo case study (`<DemoTerminal />` in MDX) |
| 8 | Rotating credential slots | `components/ui/CredentialSlots.tsx` | Under the hero console; data in `LandingHero.tsx` (`CREDENTIALS`) |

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
| Blog covers | `node scripts/blog-covers/render.mjs` | `public/blog/` |
| Instagram reels (separate workstream, already on `main`) | See `marketing/reels/README.md` | `marketing/reels/` |

---

## 9. Decisions to keep (and why)

- **Former employers and clients are never named on the site.** Use "a FAANG company", "a world-leading premium
  automaker" and "a Fortune 500 multinational". The founder chose this (December 2026). Don't upgrade these: the
  multinational is on the Fortune 500 but not the Fortune 100, and "the world's number one automaker" is disputable.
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
  - Credential slots: 12 years (building products & scaling), 350+ brands, FAANG company, 16 European markets,
    world-leading premium automaker, Fortune 500 multinational, senior-led, Labs 62% → 89.5%, your cloud.
  - Leadership figures: 6 capabilities, Day 1, 0 hand-offs, 100% yours.

---

## 10. Open items

These need the founder:

- **Client proof:** permissioned client case studies, logos for the credential slots and written testimonials. This is the
  biggest gap against the top 1%.
- **Domain (live since December 2026):** www.zaiphrlabs.com is the main address. zaiphrlabs.com, zaiphr.in and
  www.zaiphr.in redirect to it permanently (308), keeping the page path and query. Keep renewing zaiphr.in so old links
  never break. Email stays on shyam@zaiphr.in for now. How it is wired:
  - DNS for zaiphrlabs.com stays at GoDaddy (GoDaddy nameservers): `A @ → 216.150.1.1` and
    `CNAME www → a6bc740e97a68362.vercel-dns-017.com`. Vercel's own DNS hosting was tried first and never activated, so
    don't switch the nameservers to Vercel again. Don't add GoDaddy forwarding: it overrides these records.
  - In the Vercel project, `www.zaiphrlabs.com` is the primary domain and `zaiphrlabs.com` is a 308 domain redirect to it.
    The TLS certificate covers both and renews automatically.
  - zaiphr.in → www.zaiphrlabs.com is a host-based redirect in `next.config.ts`, because the Vercel domain settings for
    zaiphr.in couldn't be changed from the tools used. Optionally, set `zaiphr.in` and `www.zaiphr.in` to redirect to
    www.zaiphrlabs.com in Vercel → Project → Settings → Domains; it saves one hop for `zaiphr.in`, which goes via
    www.zaiphr.in today.
  - The site URL (canonical, sitemap, Open Graph) comes from `NEXT_PUBLIC_SITE_URL` in Vercel, set to
    `https://www.zaiphrlabs.com`, with the same fallback in `config/site.ts`.
  - Still to do: add www.zaiphrlabs.com as a property in Google Search Console and submit `/sitemap.xml`. The 308s carry
    the old domain's ranking across.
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
