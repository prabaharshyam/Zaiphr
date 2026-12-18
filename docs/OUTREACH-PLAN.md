# Outbound plan: new startups (8 December 2026)

**Decided (8 December):**
- Regions: India, UAE (including Dubai) and Kuwait only. No US (no US postal address), no Oman, no Canada.
- Lead services: websites, apps, AI automation, call agents and chatbots, and social media.
- Sender: shyam@zaiphr.in (GoDaddy/Titan mailbox). No extra domains for now.
- No prices in emails: lead with value and the problem we solve.
- The ask: a 15-minute meeting, booked by reply.

Goal: reach newly launched and newly registered startups, offer the services they need in their first year, and turn
replies into paying clients, with as much of the work automated as is safe.

## 1. Who we target

**Primary:** companies registered or launched in the last 0–9 months, 1–20 people, founder reachable.

Signals that a startup needs us now (one is enough to qualify, two or more raises priority):

| Signal | Where we find it | What it suggests |
|---|---|---|
| Just launched on Product Hunt | Product Hunt daily leaderboard (connector already available here) | Needs growth: social, video, landing page fixes |
| Newly incorporated | India: MCA's monthly list of new companies; Startup India (DPIIT) recognitions | Needs everything: brand, website, app |
| No website, a parked domain or a template site | Our own website check (automated) | Website |
| Website but no app, or an app with poor reviews | Website and store check | Web or mobile app |
| Instagram or LinkedIn inactive or missing | Our own social check | Social media management, video |
| Just raised a round | Apollo, Indian startup news sites | Budget to spend now |
| Hiring a developer, designer, social media manager or video editor | Apollo job postings, careers pages | We can do the job sooner, as a team |

**Exclude:** every country except India, UAE and Kuwait; personal email addresses; anyone who has opted out; and
competitors (agencies and studios).

## 1b. Regions: sources, timing and rules

| Region | Best lead sources | Send window (local time) | Notes |
|---|---|---|---|
| India | MCA monthly list of new companies, Startup India (DPIIT) recognitions, Inc42 and Entrackr funding news, Apollo | Tue–Thu, 10:00–12:00 IST | DPIIT and MCA data are public; keep only business contact data, opt-out honoured |
| UAE (Dubai, Abu Dhabi) | Apollo (location + founded 2025–26), Wamda and MAGNiTT funding news, Dubai and Abu Dhabi startup programmes, free-zone directories | Mon–Thu, 09:30–11:30 GST | UAE PDPL applies; DIFC and ADGM have their own data laws |
| Kuwait | Apollo, Kuwait startup and funding news | Sun–Wed, 09:30–11:30 AST | Weekend is Fri–Sat; check the 2024 CITRA privacy regulation before scale |

**Product Hunt test (7 December leaderboard):** the 25 top launches were mostly developer tools and AI products, with
no country listed. Makers like these build their own sites, so Product Hunt is a minor source (social media and AI-agent offers, and only
when the maker is in India, UAE or Kuwait). Websites and apps lead better with new registrations and non-tech startups (D2C,
clinics, real estate, education, food, logistics).

**Service picked by signal**

| Signal | Lead with |
|---|---|
| No website, parked domain, slow or template site | Website |
| Website but no app, or a booking or ordering flow done by WhatsApp or phone | App |
| Contact page lists a phone number or WhatsApp only, or "we reply within 24 hours" | Call agent or chatbot |
| Hiring operations, support or admin staff; manual forms, spreadsheets | AI automation |
| Instagram or LinkedIn missing, quiet for 30+ days, or a launch with no video | Social media |

## 2. The offer

Lead with one thing per email, picked from the signal, not a menu of five services.

| Package (working names) | For | What's included |
|---|---|---|
| Launch Website | No site or weak site | Site, copy, SEO and AI search basics, analytics, built in two to three weeks |
| MVP Build | Idea or early product | Web app or mobile app, AI features where useful |
| Social Media | Launched, quiet socials | Weekly reels, carousels and captions made with our reels pipeline, posting calendar, monthly report |
| Call Agents & Chatbots | Enquiries by phone or WhatsApp, slow replies | AI call agent and website or WhatsApp chatbot (English, Hindi, Arabic), booking into the calendar, run by us |
| AI Automation | Manual ops, hiring admin or support staff | Workflows that read, check and file the repeat work, with a person approving exceptions |

**Way in:** a free 15-minute call where we walk them through something made for them: three fixes for their site, a
sketch of their app, a map of what can be automated, a short agent demo, or three post ideas. We prepare it before the
call (automatically, checked by a person), so the call is useful even if they never hire us.

**Files:** `marketing/outreach/client-profile.yaml` (the profile every skill reads) and `marketing/outreach/emails.md`
(first-touch drafts per service).

**Proof:** zaiphrlabs.com itself, the 52-reel Instagram pipeline, and concept projects labelled as concepts. No invented
results. No prices on the website or in emails.

## 3. The system

```
Daily, scheduled
  1. Collect     Product Hunt launches, new registrations, Apollo searches (founded 2025–26, 1–20 staff, signals)
  2. Check       Website, app and social check for each company -> fit score and the "reason to write"
  3. Find        Founder or decision-maker via Apollo, email verified; unverifiable leads dropped
  4. Write       Personal first line from the check; 3-email sequence; spam-word and human-tone checks
  5. Review      The founder approves the batch (first 2–4 weeks every lead, later a sample)
  6. Send        From shyam@zaiphr.in (via Apollo with the mailbox connected); plain text, no open or click tracking
  7. Replies     Classified (interested / later / not now / unsubscribe); interested replies get a drafted answer
                 and suggested meeting times; opt-outs suppressed everywhere
Weekly
  8. Report      Sent, bounced, replies, positive replies, calls booked, deals; what to change next week
```

**Tools**

- **Apollo:** search, enrichment, email verification, sequences, CRM. We connect it by API key (stored as a
  network secret in this environment, never in chat or in the repo). API access depends on the Apollo plan.
- **Mailbox:** shyam@zaiphr.in (MX at GoDaddy, secureserver.net). DNS on 8 December: SPF `include:secureserver.net -all`
  and DMARC `p=quarantine` are set; no DKIM record found under common selectors, to confirm from a test email
  ("Show original" in Gmail should say DKIM: PASS). Because DMARC is `quarantine`, mail must leave through GoDaddy's own
  servers (SMTP), never through a third-party sender, or it lands in spam. Since this is the founder's real inbox, keep
  volume low and stop at the first sign of trouble (see Volume).
- **This repo:** the installed skills (`cold-email`, `prospecting`, `campaign-strategy`, `campaign-copywriting`,
  `spam-word-checker`, `personalization-subagent-pattern`, `list-quality-scorecard`, `offers`, `sales-enablement` and
  others; see `.claude/skills/_third_party/OUTREACH-SKILLS.md`) plus our `ig-human` for tone.
- **Scheduled tasks:** a daily run for steps 1–4 and a weekly report.
- **Not used for cold email:** Resend (its terms forbid it) and LinkedIn scraping.

**Volume (one real inbox):** start at 10 new emails a day for two weeks, then up to 20–25 a day including follow-ups.
Only verified emails, no tracking. Pause and review if bounces go above 3%, any spam complaint arrives, or replies
mention spam. If more volume is needed later, add a second domain at that point.

## 4. Compliance basics

- Every email: who we are, the website, and a plain "reply 'no' and I won't email again" line. Opt-outs are honoured
  within a day and suppressed across all tools.
- Business addresses only, relevant to the person's role, minimal data kept (India's DPDP Act; UAE PDPL, with DIFC and
  ADGM rules for companies there; Kuwait's 2024 CITRA privacy regulation).
- No scraped LinkedIn data, no purchased lists of unknown origin.

## 5. Timeline

| Week | Work |
|---|---|
| 0 | Test email to check DKIM; Apollo key; connect shyam@zaiphr.in to Apollo by SMTP/IMAP |
| 1–2 | Build the daily collector, the website/social check and the audit; write the copy; a `/startups` landing page; first 20–30 hand-sent emails from the founder's own inbox to test the message |
| 3–4 | 10 a day, every batch approved |
| 5+ | Up to 20–25 a day, weekly report, test new angles, move to sample approval |

## 6. Still to do before the first send

1. Send a test email from shyam@zaiphr.in to a Gmail address and check "Show original": SPF, DKIM and DMARC should
   all say PASS. If DKIM is missing, switch it on in GoDaddy's email settings.
2. Apollo account and API key (entered through the secure form, not in chat).
3. Confirm the call agents can be offered in English, Hindi and Arabic.

## 7. Running it (from 10 December 2026)

- **Outreach desk (private page):** https://claude.ai/artifact/BTDoGhw958iymYBP4z6Di3. Source: `marketing/outreach/desk.html`.
  Leads live in the page's database (`leads`, written only by the owner or Claude); the founder's ticks, notes and
  edited emails live in `status`.
- **Batches:** `marketing/outreach/batches/<date>.json` (what was loaded) and `<date>-research.json` (the research with
  evidence). `marketing/outreach/tools/compose.py` turns research into emails.
- **Rules for each batch:** every finding checked in a real browser before it is quoted; published business emails
  only; no capability claims beyond what we can deliver (languages for agents still to be confirmed).
- First batch: 10 leads (6 India, 3 UAE, 1 Kuwait), loaded 10 December 2026.
- **Daily scheduled task** "Outreach: prepare daily leads" (created 18 December 2026): weekdays at 7:41 IST, a fresh
  session tops the desk up to at most 20 unsent leads (up to 10 new a day), verifies every finding in a browser, writes
  the emails, and sends a push notification with the summary (sent, replies, meetings, follow-ups due). Manage it at
  https://claude.ai/code/routines/trig_01GuejZrSGNonsetiTasp7Nm. It reads the outreach files from this branch until
  they are merged to main.
