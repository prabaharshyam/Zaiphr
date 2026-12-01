"""
Post copy for all 30 days: the caption (with hashtags) for every reel and carousel, the search
terms each caption must carry, and the final slide copy for the four carousels.

Captions follow .claude/skills/ig-caption: reels are Job A (the video carries the hook, so line
one is the ask plus context), carousels are Job B (line one is the hook). One ask per post, no
links, up to five specific hashtags, search phrases written into the body as normal sentences.

    python3 marketing/reels/post.py      # lints every caption with caption.py
"""

TAGS = {
    "AI": "#AIConsulting #AIForBusiness #BusinessAutomation #AIStrategy #ZaiphrLabs",
    "GROWTH": "#StartupGrowth #GrowthStrategy #FoundersOfIndia #B2BSales #ZaiphrLabs",
    "FOUNDER": "#FounderLife #StartupIndia #Leadership #OperatingRhythm #ZaiphrLabs",
    "LABS": "#AIAgents #GenerativeAI #AIAutomation #BuildWithAI #ZaiphrLabs",
}

# day -> (caption body without hashtags, search terms, pillar for hashtags, optional tag override)
CAPTIONS = {
    1: (
        """Save this before your next AI meeting. It will save you a pilot or two.

Most AI projects fail before anyone writes code, because the team picked a tool first and went looking for a problem second.

Run every AI use case through three questions:
1. Does the task happen 50+ times a week?
2. Is the data it needs already in one place?
3. What does a mistake cost?

Cheap mistakes: automate fully. Expensive mistakes: keep a human approving each step.

This is the same filter we use in AI consulting work before we build anything.""",
        "AI use case,AI consulting",
        "AI",
    ),
    2: (
        """Follow for the method we use with clients, one workflow at a time.

Five AI subscriptions and the same backlog is the most common thing we see in business automation work. The tools aren't the problem. The handoffs are.

Pick one workflow. Write every step on paper. Circle every step where someone copies, waits or chases.

That's where AI goes. One workflow done properly beats ten AI tools half used.""",
        "business automation,AI tools",
        "AI",
    ),
    3: (
        """Share this with whoever handles your leads.

Harvard Business Review published a study of lead response time in 2011: firms that tried to contact a lead within an hour were nearly 7x as likely to qualify it as firms that waited longer.

Most businesses still reply the next day.

The fix we build: a form comes in, AI asks two qualifying questions on WhatsApp, scores the lead and books a call on your calendar. Under a minute, day or night.

Source: Oldroyd, McElheran and Elkington, "The Short Life of Online Sales Leads", HBR, March 2011.""",
        "lead response time,WhatsApp",
        "GROWTH",
        "#LeadGeneration #SalesAutomation #WhatsAppBusiness #AIForBusiness #ZaiphrLabs",
    ),
    4: (
        """Save this list and hand one job to AI this week.

1. Meeting notes into action items, with owners and dates
2. First drafts of proposals, built from your past winning ones
3. Invoice and receipt data straight into your books
4. Replies to the 20 questions customers always ask
5. A critic for big decisions: ask it to argue against your plan before you commit

None of these need a big AI budget. This is AI for small business: cheap AI tools, set up properly by one person.""",
        "AI for small business,AI tools",
        "AI",
    ),
    5: (
        """Save this scoreboard and bring it to your next AI review.

An AI strategy deck doesn't tell you if anything worked. A scoreboard does.

Track three numbers for every AI system:
Hours returned: time your team got back each week
Cycle time: how long a task takes, start to finish
Error rate: how often a person has to fix the output

Measure before you build, then every month. Numbers up, scale it. Flat, kill it. That's how you measure AI ROI without a consultant's slide.""",
        "AI ROI,AI strategy",
        "AI",
    ),
    8: (
        """Save this before your next growth meeting.

Every business grows through four loops. Acquire: people find you. Activate: they get value fast. Retain: they come back. Refer: they bring others.

Most founders pour money into acquisition while customer retention leaks. More ad spend into a leaky loop just leaks faster.

Find your leakiest loop. Fix only that this quarter. That's a startup growth strategy you can actually run.""",
        "growth strategy,customer retention",
        "GROWTH",
    ),
    9: (
        """Share this with your sales team.

"Just checking in" gives the buyer nothing new to reply to. Here's the sales follow-up sequence that does:

Day 2: answer a question they didn't ask
Day 5: send one proof, a case or a number
Day 10: give them an easy no. "Should I close this out?"

AI can draft all three follow-up emails. You add one real detail each time, and that detail is what gets the reply.""",
        "sales follow-up,follow-up emails",
        "GROWTH",
    ),
    10: (
        """Follow for the weekly playbook. The first one lands next week.

A great product with no audience launches to silence. Distribution compounds slowly, so start before you need it. That's the whole content strategy.

One rule for founder-led content: publish one useful insight every week. Something you learned from a customer, a real number, a mistake you made. Post it where your buyers already read.

52 posts later you have an audience that trusts you, and a channel nobody can take away.""",
        "founder-led content,content strategy",
        "GROWTH",
    ),
    11: (
        """Save this for your next pricing review.

A new customer takes weeks. A pricing change takes a day. Three pricing strategy moves most founders never touch:

1. Charge for the value, not the hours
2. Offer three tiers, and design the middle one, because most buyers pick it
3. Add an anchor: a premium tier that makes the middle look sensible

Test one change on new customers only. Your existing customers never notice, and you learn fast.""",
        "pricing strategy,charge for the value",
        "GROWTH",
    ),
    12: (
        """Save this, then set it up this week.

The first sale proves they're curious. The second proves they're yours. Repeat customers are where the margin is.

Three messages after every first order:
Day 1: how to get the most out of what they bought
Day 7: a quick check-in. Any problems?
Day 21: the natural next product. Not a discount.

Set up this customer retention flow once with simple automation and it runs for every customer, forever.""",
        "repeat customers,customer retention",
        "GROWTH",
        "#CustomerRetention #D2CIndia #EcommerceGrowth #StartupGrowth #ZaiphrLabs",
    ),
    15: (
        """Save this rhythm for your next planning day.

Status meetings are where decisions go to wait. Replace them with an operating rhythm:

Weekly: 30 minutes, 5 numbers, 1 decision. Only talk about what's off track.
Monthly: one hour on what you learned and what you'll stop.
Quarterly: 3 priorities. Not 7. Three.

Let AI prepare the weekly numbers before you walk in. Meetings become decisions, not updates.""",
        "operating rhythm,status meetings",
        "FOUNDER",
    ),
    16: (
        """Follow for more founder playbooks like this one.

Add a person to a broken process and you get two people stuck.

Before every hire, write down the work they'd do. Cross out what software or AI can already do. What's left is the real job. Often it's half the size. Sometimes it turns into a better hire.

Either way you hire for judgement, not for copying data between systems. That's how to scale a startup team without scaling the chaos.""",
        "hire,scale a startup team",
        "FOUNDER",
    ),
    17: (
        """Save this template for your next big decision.

Jeff Bezos ended slide decks in Amazon's senior meetings in 2004 and replaced them with written memos. Writing forces clear thinking. Slides let you hide the gaps.

The 1-page decision memo:
1. The decision
2. The options
3. What you recommend
4. What would change your mind

Everyone reads it silently for five minutes, then you discuss. Bonus: ask AI to attack your memo before the meeting.

Source: Bezos's 2004 email on PowerPoint, and his 2017 letter to shareholders on narrative memos.""",
        "decision memo,written memos",
        "FOUNDER",
    ),
    18: (
        """Save this and check it every Monday.

Profit is an opinion. Cash is a fact. Three cash flow numbers every founder should see weekly:

Runway: months left at today's spend
Burn: what actually left the bank last month
Receivable days: how long customers take to pay you

Growing sales with slow payments can still sink a profitable business. Automate the payment reminders and shorten the days.

The numbers in the video are examples, not a real company.""",
        "cash flow,founder",
        "FOUNDER",
        "#CashFlow #StartupFinance #FounderLife #StartupIndia #ZaiphrLabs",
    ),
    19: (
        """Save this for your next launch.

Don't ask what could go wrong. Assume it already did. That's a pre-mortem, a technique from psychologist Gary Klein.

Imagine it's a year from now and the project failed. Everyone writes down why, alone, in five minutes. You'll surface risks nobody would say out loud in a meeting.

Fix the top three before you start. Then ask AI to write ten failure stories too. It's blunt in a way your team won't be.

Source: Gary Klein, "Performing a Project Premortem", Harvard Business Review, September 2007.""",
        "pre-mortem,project failed",
        "FOUNDER",
    ),
    22: (
        """Try it yourself: the assistant is on our website, link in bio.

We built the AI chatbot on our own site with three rules:
1. It only answers from our own content
2. It never invents a price, a client or a promise
3. Serious enquiries go to a human, with the context attached

Ask it something we never published and it tells you so. A chatbot that guesses costs you trust. One that knows its limits earns it.""",
        "AI chatbot,our own site",
        "LABS",
    ),
    23: (
        """Share this with whoever runs your support.

Your AI chatbot isn't lying. It just can't see your documents, so a general model fills the gaps with something that sounds right.

The fix is called retrieval (RAG): before answering, the bot searches your documents, then answers only from what it found and cites it. Nothing found? It says so and hands over to a person.

That one change is the difference between a support bot people trust and one they screenshot.""",
        "AI chatbot,RAG",
        "LABS",
    ),
    24: (
        """Read our daily AI brief free, link in bio.

Every morning at 6, a system our lab built reads the AI news so we don't have to. Nobody touches it.

It collects stories from more than a dozen trusted sources, removes duplicates, ranks what matters for business, writes a short summary with why it matters, then publishes the brief and emails subscribers.

You can build the same AI news automation for your own industry.""",
        "AI news,AI brief",
        "LABS",
    ),
    25: (
        """Save this cheat sheet for the next time someone pitches you an AI agent.

Automation follows rules: same input, same steps, every time. An AI agent reads messy input and decides the next step.

Invoices in one fixed format? Automation. Cheaper and safer.
Emails in any language, asking anything? That's an agent.

The best systems use both, with rules around the agent. Start with automation and add judgement only where you need it.""",
        "AI agent,automation",
        "LABS",
    ),
    26: (
        """Save this before your next AI pitch lands.

An AI pilot without an end date is a cost centre. Ours run six weeks and end in a verdict:

Week 1: one use case, and an agreed definition of success
Weeks 2 and 3: build it on your real data
Week 4: test it on real cases with your experts
Weeks 5 and 6: go or no-go

A no-go in six weeks isn't failure. It's money saved. This is how our Labs Prototype engagement works.""",
        "AI pilot,Labs Prototype",
        "LABS",
    ),
    29: (
        """Follow for the full 2027 AI playbook. It lands tomorrow.

Three AI mistakes we keep seeing:
1. Buying tools before fixing the data they need
2. Nobody owns the AI system after launch, so it quietly gets worse
3. Never measuring what it saved, so you can't defend the budget

Fix these three and your AI adoption is already ahead of most companies.""",
        "AI mistakes,AI adoption",
        "AI",
    ),
    30: (
        """Save this for January. It's the whole plan.

The 2027 AI playbook in five steps:
1. Filter: volume, data, cost of error
2. Pick one workflow and map it
3. Set the scoreboard before you build
4. Run a six-week pilot that ends in a verdict
5. Scale what works. Kill what doesn't.

Every step has its own reel on this page if you want the detail. This is the AI roadmap we'd hand any business starting this year.""",
        "AI roadmap,2027 AI playbook",
        "AI",
    ),
    # Carousels: Job B, line one is the hook.
    6: (
        """Most AI projects fail before anyone writes code. Here are the 3 questions that catch it.

The team picks a tool, then goes looking for a problem. This filter flips that around: test every AI use case on volume, data and cost of error.

It's the first thing we run in any AI consulting engagement. Save it for your next AI meeting.""",
        "AI use case,AI consulting",
        "AI",
    ),
    13: (
        """Marketing doesn't grow companies. Loops do. Here are all 4, and the 1 that leaks.

Acquire, activate, retain, refer. Every business runs on these four loops, and most founders only fund the first one.

Find your leakiest loop and fix only that this quarter. Save this for your next growth strategy meeting.""",
        "growth strategy,four loops",
        "GROWTH",
    ),
    20: (
        """Half your meetings can go. Here's the 3-layer rhythm that replaces them.

Weekly numbers, a monthly lesson, three priorities a quarter. Status meetings disappear: updates move to numbers AI prepares before you walk in, and meetings become decisions.

Save this operating rhythm for your next planning day.""",
        "operating rhythm,status meetings",
        "FOUNDER",
    ),
    27: (
        """AI agent or plain automation? The 10-second test is in these 7 slides.

Fixed format goes to automation. Messy input goes to an agent. The best systems use both, with rules around the agent.

Save this workflow automation cheat sheet for the next time someone pitches you an agent.""",
        "AI agent,automation",
        "LABS",
    ),
}

# Final carousel slide copy. Each slide is (kicker, big text, small text); any part may be "".
CAROUSELS = {
    6: [
        ("The AI opportunity filter", "Most AI projects fail before code", "Here's the 3-question filter. Swipe."),
        ("Question 1", "Does it happen 50+ times a week?", "Rare tasks never pay back the build."),
        ("Question 2", "Is the data in one place?", "Scattered data turns a 6-week build into 6 months."),
        ("Question 3", "What does a mistake cost?", "This one decides how the system is designed."),
        ("Low cost of error", "Automate it fully", "Input, AI, done."),
        ("High cost of error", "A human approves", "Input, AI, human check, done."),
        ("", "Save this for your next AI meeting", ""),
    ],
    13: [
        ("Growth is four loops", "Marketing doesn't grow companies. Loops do.", "Swipe through all four."),
        ("Loop 1", "Acquire", "People find you."),
        ("Loop 2", "Activate", "They get value, fast."),
        ("Loop 3", "Retain", "They come back. The loop that leaks most."),
        ("Loop 4", "Refer", "They bring others."),
        ("The move", "Find your leakiest loop", "More spend into a leaky loop just leaks faster."),
        ("", "Fix one loop per quarter. Save this.", ""),
    ],
    20: [
        ("Steal this operating rhythm", "Replace half your meetings with a rhythm", "Swipe."),
        ("Weekly", "30 min. 5 numbers. 1 decision.", "Only talk about what's off track."),
        ("Monthly", "What we learned. What we stop.", "One hour."),
        ("Quarterly", "3 priorities. Not 7.", "Three."),
        ("The shortcut", "Let AI prep the numbers", "Before anyone walks in."),
        ("The result", "Meetings become decisions", "Not updates."),
        ("", "Save this. Share it with your co-founder.", ""),
    ],
    27: [
        ("Cheat sheet", "Agent or automation?", "The 10-second test. Swipe."),
        ("Automation", "Same input, same steps", "Every time. Cheaper and safer."),
        ("Agent", "Messy input, decides the next step", "Reads, judges, acts."),
        ("Fixed format", "Automate it", "Invoices in one template, form fields, reports."),
        ("Messy input", "Use an agent", "Emails in any language, asking anything."),
        ("The real answer", "Best systems use both", "Rules around the agent."),
        ("", "Rules first. Judgement where needed. Save this.", ""),
    ],
}


def full(day):
    entry = CAPTIONS[day]
    body, _, pillar = entry[:3]
    tags = entry[3] if len(entry) > 3 else TAGS[pillar]
    return f"{body}\n\n{tags}"


if __name__ == "__main__":
    import pathlib
    import subprocess
    import tempfile

    lint = pathlib.Path(__file__).resolve().parents[2] / ".claude/skills/ig-caption/caption.py"
    for day in sorted(CAPTIONS):
        text = full(day)
        assert "—" not in text and "–" not in text, f"dash in day {day}"
        with tempfile.NamedTemporaryFile("w", suffix=".txt", delete=False) as f:
            f.write(text)
        r = subprocess.run(["python3", str(lint), f.name, "--keywords", CAPTIONS[day][1]], capture_output=True, text=True)
        verdict = [line for line in r.stdout.splitlines() if "FAIL" in line or "WARN" in line or "READY" in line or "verdict" in line.lower()]
        print(f"day {day:>2}: {len(text):4d} chars | " + " | ".join(v.strip() for v in verdict[-6:]))
