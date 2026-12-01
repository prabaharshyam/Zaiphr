"""
Season 2 captions: one per reel, Job A (the reel carries the hook), one ask, up to five hashtags,
search phrases written into the body. Each caption repeats the reel's list in text so the save
is useful later.

    python3 marketing/reels/s2/post.py      # lints every caption with ig-caption/caption.py
"""
TAGS = {
    "AI": "#AIForBusiness #BusinessAutomation #AIConsulting #AIStrategy #ZaiphrLabs",
    "GROWTH": "#StartupGrowth #GrowthStrategy #B2BMarketing #FoundersOfIndia #ZaiphrLabs",
    "FOUNDER": "#FounderLife #StartupIndia #Leadership #StartupTips #ZaiphrLabs",
    "LABS": "#AIAgents #AIAutomation #GenerativeAI #BuildWithAI #ZaiphrLabs",
}

CAPTIONS = {
    1: ("""Save this list and pick your first automation today.

The 7 automations every service business should be running:
1. Lead capture: every form, call and DM in one CRM
2. Instant reply within 5 minutes
3. Three follow-ups over 10 days
4. Onboarding the moment they pay
5. Invoice reminders with a payment link
6. Review requests after a win
7. A Monday report: leads, revenue, cash, delays

Number 7 pays for the rest, because it shows you where money leaks. Most of this business automation runs on tools you already pay for.""",
        "business automation,service business", "AI"),
    2: ("""Save this so the prompts are here when you need them.

5 ChatGPT prompts for founders, word for word:
1. The critic: "Act as a skeptical investor. List the 5 weakest assumptions in this plan, and what would prove each one wrong."
2. The synthesiser: "Group these customer notes by pain, most common first. Quote their exact words."
3. The rewrite: "Rewrite this for a busy buyer with 20 seconds. One promise, one proof, one next step."
4. The SOP writer: "Turn this transcript into numbered steps, with the owner, the tool, and how to check each step is done."
5. The pre-mortem: "It's a year later and this launch failed. List the 7 most likely reasons, with an early warning sign for each."

The pattern: a role, your real context, and the exact format you want back.""",
        "prompts for founders,ChatGPT prompts", "AI", "#ChatGPTPrompts #AIForBusiness #FoundersOfIndia #StartupTips #ZaiphrLabs"),
    3: ("""Save this stack for your next planning meeting.

The AI stack we'd set up for a 10-person company, bottom up:
1. Data: one shared drive, one CRM
2. A team assistant connected to your documents
3. Automations for the boring handoffs (this is where the hours come back)
4. A few agents for messy work, with a human approving
5. One dashboard: hours saved, cycle time, errors

Build it bottom up. Companies that start with a shiny agent on top usually find it breaks, because layers 1 and 3 aren't there. This is the AI stack for small business we'd defend in any boardroom.""",
        "AI stack,small business", "LABS"),
    4: ("""Save this and write your first SOP this week.

How to write an SOP in 10 minutes with AI:
1. Record your screen doing the task once, talking out loud
2. Export the transcript
3. Prompt: "Turn this into numbered steps, with the tool, the owner, and how to check each step. Add common mistakes at the end."
4. Test it with the newest person on the team. Every question is a missing step.
5. Link it from the task, not a folder

Keep each SOP to one page. Ten of these and you stop being the bottleneck in your own business.""",
        "SOP,write an SOP", "FOUNDER"),
    5: ("""Save this 2x2 before your next AI brainstorm.

How to pick your first AI project: plot every idea on impact (hours saved or revenue touched) and effort (data, integrations, risk).
Top left, quick wins: start here
Top right, big bets: plan after your first win
Bottom left, nice to haves: let a curious teammate explore
Bottom right, distractions: kill them, politely

Most teams start top right because it's exciting, and that's where AI pilots stall. One quick win buys the trust and budget for everything else.""",
        "AI project,AI pilots", "AI"),
    6: ("""Share this with whoever writes your outreach.

The 4-line cold email:
1. Something specific about them
2. The problem you see in companies like theirs
3. One proof you can back up
4. An easy yes: "Worth a 2-minute look?"

Under 90 words, no attachments, no links in the first email. Delete every line that's about you. Follow up twice with something new, then stop. AI can research line one for each prospect, but a person checks every email. Twenty good cold emails beat two thousand bad ones.""",
        "cold email,cold emails", "GROWTH", "#ColdEmail #B2BSales #SalesTips #StartupGrowth #ZaiphrLabs"),
    7: ("""Save this before you build your own AI support agent.

How we build an AI customer support agent that doesn't make things up:
1. Collect real answers: FAQs, policies, past tickets
2. Split them into small chunks, one question each
3. Search the chunks first, pass only the best matches to the model
4. Guardrails: answer only from sources, show the source, never guess prices
5. Hand over to a human with the full conversation

Then read 50 real conversations a week and fix the gaps. That's the difference between a demo and a support bot people trust.""",
        "AI customer support,support agent", "LABS"),
    8: ("""Save this and build your 6-number dashboard this week.

The 6 startup metrics to track every week (not vanity metrics):
1. New qualified leads
2. Lead to customer conversion
3. Cash collected, not invoiced
4. Runway in months
5. Repeat or churn rate
6. Time to deliver, the early warning that moves before revenue does

Put all six on one screen, show four weeks side by side, and let AI pull the numbers every Monday. When a number moves, ask why before you ask how. The figures in the video are examples.""",
        "startup metrics,dashboard", "FOUNDER"),
    9: ("""Save this plan for your AI rollout.

The 30-day AI rollout for teams:
Week 1: pick 3 workflows people hate, and time them
Week 2: set up the tool and write prompts for those 3 only
Week 3: train small groups on their real work, one champion per team
Week 4: measure again and share the hours saved company-wide

Add a shared prompt library and a one-page AI policy. AI adoption fails when people get a login and no workflow, so give them the workflow. The before and after hours shown are an example.""",
        "AI rollout,AI adoption", "AI"),
    10: ("""Save this audit and run it on Friday.

The founder time audit:
List last week in 30-minute blocks, then sort each block into four buckets.
Delete: meetings and reports nobody would miss
Automate: data entry, reminders, scheduling
Delegate: work someone else can do 80% as well
Keep: big client calls, hiring, strategy

Put hours next to each bucket. That's your hidden capacity. Delete before you automate, because automating a useless task just makes it fast and useless. Repeat every quarter. Founder productivity is mostly subtraction.""",
        "founder productivity,time audit", "FOUNDER"),
    11: ("""Save this before your next proposal.

How to price your services:
1. Hourly: easy to sell, but you're punished for getting faster
2. Fixed project: the client knows the cost; write the scope tightly
3. Value-based or retainer: priced on outcomes or ongoing access, and it grows with you

To move up, package hourly work into a fixed offer with one clear deliverable, then add a monthly retainer for support, improvements and reporting. Move new clients first. Price the outcome, list what's included, say what isn't. That's agency pricing that scales.""",
        "agency pricing,price your services", "GROWTH"),
    12: ("""Save this checklist and score your business today.

Is your business ready for AI? Tick each only if it's true today:
1. The task repeats 50+ times a week
2. The data it needs is digital and in one place (no? stop here)
3. You can describe a good result in one sentence
4. Someone owns the process and the system after launch
5. You know what the task costs today

3 or more: start an AI pilot. Fewer than 3: fix the process first. AI makes a messy process faster, not better.""",
        "AI pilot,ready for AI", "AI"),
    13: ("""Save this flow and set it up for your next client call.

Meeting notes to action items, automatically:
1. Record and transcribe the call, with consent
2. AI writes a 5-line summary: decisions, open questions, risks
3. It pulls every action item with an owner and a date
4. Tasks go straight into your project tool and CRM
5. Attendees get the summary within minutes to correct it

Flag anything about money or deadlines for a person to confirm. Checking takes a minute; writing from scratch takes far longer. This is the meeting automation clients notice.""",
        "meeting notes,meeting automation", "LABS"),
    14: ("""Save this before you rewrite your landing page.

The landing page structure that converts, in order:
1. A headline: what you do and for whom
2. The problem, in their words
3. How it works, in 3 steps
4. Proof (the section most pages skip)
5. The offer
6. Answers to the top 5 objections
7. One call to action, repeated

Check it on a phone, then ask AI to read it as a skeptical buyer and list what's unclear. Fix those first. Good landing page design is mostly order and proof.""",
        "landing page,converts", "GROWTH"),
    15: ("""Follow for the full build, step by step.

How an AI agent actually works, in a loop:
1. Read: the goal and context (an email, a ticket, a request)
2. Plan: pick the next step from tools you've allowed
3. Act: use one tool, like searching the CRM or drafting a reply
4. Check: done, or loop again

Example: a customer asks to move a delivery; the agent reads it, checks the order, updates it and confirms. The safety is yours to set: allowed tools, approvals for money and email, and a step limit. Start with one narrow job and three tools. No limits, no trust.""",
        "AI agent,narrow job", "LABS"),
    16: ("""Save these questions for your next customer call.

5 customer interview questions, from Rob Fitzpatrick's The Mom Test:
1. Tell me about the last time this came up.
2. What did you do about it?
3. What have you tried, and what did it cost?
4. What's the hardest part about it?
5. Who else should I talk to?

If they've tried nothing, it isn't painful enough. Never pitch in the interview; listen for money, time and workarounds. Aim for 10 interviews before you build, record with permission, then ask AI to group the pains by frequency. This is customer discovery that survives contact with reality.""",
        "customer interview,customer discovery", "GROWTH"),
    17: ("""Save this and switch on one automation this week.

WhatsApp automation for Indian businesses:
1. Order and booking confirmations
2. Reminders the day before
3. An instant catalogue or price list
4. Payment reminders with a UPI link (gets you paid faster)
5. Review requests after a good experience

Use the official WhatsApp Business Platform and only message customers who opted in. Keep every template short, personal, and clear about one next step. Nobody blocks a helpful reminder.""",
        "WhatsApp automation,WhatsApp Business", "GROWTH", "#WhatsAppBusiness #SmallBusinessIndia #BusinessAutomation #StartupGrowth #ZaiphrLabs"),
    18: ("""Save the scorecard before your next hire.

The hiring scorecard, from Who by Geoff Smart and Randy Street:
1. Mission: why the role exists, in one sentence
2. Outcomes: 3 to 5 measurable results for the first year
3. Competencies: the behaviours that make those results possible

Share it with candidates, interview against it instead of your gut, score everyone on the same outcomes, and reuse it at the 90-day review. AI can draft the scorecard from your goals; you decide what matters. Hiring for startups gets much easier when "good" is written down. Outcomes and scores in the video are examples.""",
        "hiring scorecard,hiring for startups", "FOUNDER"),
    19: ("""Save this before your next investor meeting.

Unit economics in 60 seconds:
CAC = sales and marketing spend / new customers (₹1,00,000 / 20 = ₹5,000)
LTV = monthly gross profit per customer x months they stay (₹2,000 x 18 = ₹36,000)
Payback = CAC / monthly profit (2.5 months here)

A common rule of thumb is LTV at least 3x CAC. Long payback means you need cash to grow even when the business is healthy. Shorten it by lowering acquisition cost, raising prices, or collecting more upfront. All figures are examples.""",
        "unit economics,payback", "FOUNDER"),
    20: ("""Save this system and record your first video this week.

Content repurposing with AI, 1 video into 10 pieces:
3 short clips, a carousel, a LinkedIn post, a newsletter section, a blog post, an email to your leads (the one most people forget), an FAQ page answer, and a quote card.

How: record a 10-minute answer to one customer question, let AI transcribe it and find moments that teach one thing in under 40 seconds, then draft each format. You review everything. Spread them over two weeks and one recording keeps your content calendar full.""",
        "content repurposing,content calendar", "GROWTH"),
    21: ("""Save this formula as a template your team uses.

The 5-part prompt formula for better AI answers:
1. Role: a CFO, a skeptical buyer, an editor
2. Context: your business, audience, constraints
3. Task: one clear job
4. Format: a table, five bullets, under 100 words
5. Example: one good answer (this changes quality the most)

Bonus: ask it to ask you questions first. "Write a headline" gets generic lines; the 5-part version gets something usable. Keep the prompts that work in a shared prompt library.""",
        "prompt formula,prompt library", "AI", "#PromptEngineering #ChatGPTPrompts #AIForBusiness #AITips #ZaiphrLabs"),
    22: ("""Share this with whoever runs your website.

Why AI chatbots on business websites fail:
1. They answer from the internet, not your documents
2. Nobody updates them when prices or policies change
3. They hide the human
4. They ask for an email before answering
5. Nobody reads the conversations

The fix: your documents only, a monthly content check, a visible "talk to a person" button, and a weekly review of real chats. Do these four things and the same website chatbot starts earning trust instead of losing it.""",
        "AI chatbot,website chatbot", "LABS"),
    23: ("""Save this template and fill it in today.

The positioning statement template, adapted from Geoffrey Moore's Crossing the Chasm:
For [exact customer] who [problem in their words], our [product] is a [category they search for] that [key outcome]. Unlike [what they use today], we [your edge].

Example: For dental clinics with 3 to 10 chairs who lose bookings to missed calls, our booking assistant is a WhatsApp front desk that books patients around the clock. Unlike a receptionist's phone, we reply in seconds.

Read it aloud and test it on five customers. If they nod, it's your homepage headline.""",
        "positioning statement,homepage headline", "GROWTH"),
    24: ("""Share this with a clinic owner you know.

How we'd automate a clinic front desk:
1. WhatsApp, website and phone enquiries in one inbox
2. AI answers timings, fees and location, and offers open slots
3. Booking confirmed, reminder the day before, reschedule link
4. Forms filled before the visit
5. Follow-up with care instructions and the next check-up reminder

Medical advice stays with the doctors; the system handles logistics only. The same front desk automation works for salons, gyms, coaching centres and law firms.""",
        "front desk automation,clinic", "LABS", "#HealthcareIndia #ClinicManagement #AIAutomation #WhatsAppBusiness #ZaiphrLabs"),
    25: ("""Save this for your next quarterly plan.

OKRs, simplified:
1. One objective that excites the team
2. Three key results that prove it: results, not tasks ("40 qualified demos", not "launch a campaign")
3. A 10-minute check every Monday: score each result 0 to 10

If a score drops two weeks running, change the plan, not the goal. Share the scores openly, and let AI collect the numbers and draft the update. One goal everyone remembers beats ten nobody can name. Scores shown are examples.""",
        "OKRs,quarterly plan", "FOUNDER"),
    26: ("""Save this check and run it before your next AI budget.

The data readiness checklist for any AI project:
1. Where does the data live?
2. Who owns it, and are you allowed to use it?
3. Is it digital, or on paper and in people's heads?
4. Is it clean? (This sinks the most projects.)
5. Can systems connect, through an export or API?
6. Is there enough history?

Score each green, amber or red. Fail two or more and spend the first month on data quality. It's the cheapest part to fix early.""",
        "data readiness,data quality", "AI"),
    27: ("""Save this sequence and set it up this week.

The customer onboarding sequence for the first week:
Day 0: welcome and the one first step
Day 1: a quick win in five minutes
Day 3: a check-in from a real person (where quiet drop-offs start)
Day 5: a tip from your best customers
Day 7: progress so far and the next milestone

Automate the sends but write them like a person. Track who went quiet and call them. Measure how many reach a first real result in 7 days; improve that and customer retention usually follows.""",
        "customer onboarding,customer retention", "GROWTH"),
    28: ("""Share this with your team.

An AI policy for your company in 6 rules:
1. No customer personal data or passwords in public AI tools
2. Use approved company accounts only
3. A person checks every output that goes to a customer
4. Label AI-drafted work internally
5. No AI decisions on hiring, credit or health without human review
6. Unsure? Ask before, not after

Teach it with three examples: one allowed, one not, one to ask about. Keep it on one page and review it quarterly. A clear AI usage policy makes people use AI more, not less.""",
        "AI policy,AI usage policy", "FOUNDER"),
    29: ("""Save this rule before your next AI decision.

Build vs buy vs partner for AI:
Buy when the problem is common: meeting notes, writing help, basic support
Build when it touches your secret sauce: your data, process or customer experience
Partner when you need it built fast and done right without the in-house team

The test: if a competitor could buy the same tool tomorrow, it isn't your advantage. Start with buy, learn what's missing, then build the gap. That order saves the most money and time on AI implementation.""",
        "build vs buy,AI implementation", "AI"),
    30: ("""Save this list for your next planning meeting.

10 AI use cases businesses are running right now:
1. Answering questions from your own documents
2. Qualifying leads on WhatsApp
3. Drafting proposals from past wins
4. Meeting notes into tasks
5. Reading invoices into accounts
6. Weekly reports written for you
7. Screening applications, with a person deciding
8. One video into ten posts
9. Checking contracts for missing clauses
10. A critic for big decisions

Most run on tools you may already pay for. Not sure where to start? Pick the task your team complains about most.""",
        "AI use cases,businesses", "AI"),
}


def full(n):
    e = CAPTIONS[n]
    tags = e[3] if len(e) > 3 else TAGS[e[2]]
    return f"{e[0]}\n\n{tags}"


if __name__ == "__main__":
    import pathlib
    import subprocess
    import tempfile

    lint = pathlib.Path(__file__).resolve().parents[3] / ".claude/skills/ig-caption/caption.py"
    for n in sorted(CAPTIONS):
        text = full(n)
        assert "—" not in text and "–" not in text, f"dash in {n}"
        with tempfile.NamedTemporaryFile("w", suffix=".txt", delete=False) as f:
            f.write(text)
        r = subprocess.run(["python3", str(lint), f.name, "--keywords", CAPTIONS[n][1]], capture_output=True, text=True)
        v = [x.strip() for x in r.stdout.splitlines() if ("FAIL" in x or "WARN" in x or "VERDICT" in x)]
        print(f"{n:>2}: {len(text):4d} | " + " | ".join(v[-5:]))
