# Outbound plan: new startups (draft, 8 December 2026)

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

**Exclude:** Canada (CASL, and the standing rule), EU countries that need prior consent (Germany, Italy), personal
email addresses, anyone who has opted out, and competitors (agencies and studios).

## 2. The offer

Lead with one thing per email, picked from the signal, not a menu of five services.

| Package (working names) | For | What's included |
|---|---|---|
| Launch Website | No site or weak site | Site, copy, SEO and AI search basics, analytics, built in two to three weeks |
| MVP Build | Idea or early product | Web app or mobile app, AI features where useful |
| Social & Video | Launched, quiet socials | Monthly reels, carousels and captions made with our reels pipeline, posting calendar, reporting |
| AI Agents | Has traction, drowning in enquiries or ops | Voice and chat agents, automated workflows |

**Way in (lead magnet):** a free, personalised "launch audit" of their website, app and socials: three specific fixes
with screenshots, produced automatically and checked by a person. It is useful even if they never hire us, and it gives
a natural reason to reply.

**Proof:** zaiphrlabs.com itself, the 52-reel Instagram pipeline, and concept projects labelled as concepts. No invented
results. Prices stay off the website; whether emails mention a "from" price is the founder's call.

## 3. The system

```
Daily, scheduled
  1. Collect     Product Hunt launches, new registrations, Apollo searches (founded 2025–26, 1–20 staff, signals)
  2. Check       Website, app and social check for each company -> fit score and the "reason to write"
  3. Find        Founder or decision-maker via Apollo, email verified; unverifiable leads dropped
  4. Write       Personal first line from the check; 3-email sequence; spam-word and human-tone checks
  5. Review      The founder approves the batch (first 2–4 weeks every lead, later a sample)
  6. Send        Apollo sequences from warmed secondary-domain mailboxes; plain text, no open tracking
  7. Replies     Classified (interested / later / not now / unsubscribe); interested replies get a drafted answer
                 and the audit; opt-outs suppressed everywhere
Weekly
  8. Report      Sent, bounced, replies, positive replies, calls booked, deals; what to change next week
```

**Tools**

- **Apollo:** search, enrichment, email verification, sequences, CRM. We connect it by API key (stored as a
  network secret in this environment, never in chat or in the repo). API access depends on the Apollo plan.
- **Mailboxes:** do not send cold email from zaiphrlabs.com or zaiphr.in. Buy two secondary domains (for example
  `getzaiphr.com`, `zaiphrstudio.com`), redirect them to zaiphrlabs.com, add two to three mailboxes per domain, set
  SPF, DKIM and DMARC, and warm up for three to four weeks. Most startups use Google Workspace, so Google-hosted
  sending mailboxes usually land better than Titan; keep Titan (shyam@zaiphr.in) for real conversations.
- **This repo:** the installed skills (`cold-email`, `prospecting`, `campaign-strategy`, `campaign-copywriting`,
  `spam-word-checker`, `personalization-subagent-pattern`, `list-quality-scorecard`, `offers`, `sales-enablement` and
  others; see `.claude/skills/_third_party/OUTREACH-SKILLS.md`) plus our `ig-human` for tone.
- **Scheduled tasks:** a daily run for steps 1–4 and a weekly report.
- **Not used for cold email:** Resend (its terms forbid it) and LinkedIn scraping.

**Volume:** about 20–30 sends per mailbox per day once warm. Four to six mailboxes give roughly 100–150 sends a day,
follow-ups included. Start lower and let bounce, complaint and reply rates decide.

## 4. Compliance basics

- Every email: who we are, a real postal address, and a plain "reply 'no' and I won't follow up" line. Opt-outs
  are honoured within a day and suppressed across all tools.
- Business addresses only, relevant to the person's role, minimal data kept (GDPR legitimate interest in the UK and
  EU where we send; India's DPDP Act for Indian contacts).
- No scraped LinkedIn data, no purchased lists of unknown origin, no Canada.

## 5. Timeline

| Week | Work |
|---|---|
| 0 | Decisions below; buy domains; create mailboxes; DNS; start warmup; Apollo key; ICP file |
| 1–2 | Build the daily collector, the website/social check and the audit; write the copy; a `/startups` landing page; first 20–30 hand-sent emails from the founder's own inbox to test the message |
| 3–4 | Cold sending starts at 5–10 a day per mailbox, every batch approved |
| 5+ | Full volume, weekly report, test new angles, move to sample approval |

## 6. Decisions needed from the founder

1. Geography: India only, India plus US/UK/Australia, or global (minus Canada and consent-first EU countries)?
2. Which services to lead with first (pick one or two for the first month)?
3. Sending domains: approve buying two secondary domains and Google Workspace mailboxes?
4. Prices in emails: none, "from" prices, or packages with fixed prices?
5. Postal address for the email footer.
6. Booking link for calls (Cal.com or Calendly), or reply-to-book only.
