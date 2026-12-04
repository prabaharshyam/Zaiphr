"""
Zaiphr Labs: 30-day Instagram plan (7 Dec 2026 to 5 Jan 2027).
Source of truth for the calendar and every script. `build.py` scores the hooks, times the
scripts and writes calendar.md. Edit here, then rebuild.

Each beat: (voiceover line, on-screen text (6 words max), visual direction).
Facts that need a source carry it in `sources`. No invented clients, metrics or results.
"""

START = "2026-12-07"  # Monday

PILLARS = {
    "AI": "AI leverage: how businesses actually make money and time with AI",
    "GROWTH": "Growth systems: compounding growth for startups and scaling companies",
    "FOUNDER": "Founder operating system: decisions, cash, rhythm",
    "LABS": "From the labs: real systems we built and run, shown honestly",
}

# Visual formats, built in Remotion with the installed skills.
FORMATS = {
    "framework": "Kinetic type + animated diagram that builds step by step (save-able)",
    "breakdown": "System flow animation: data moving between tools, step by step",
    "list": "Numbered countdown with kinetic type, one item per beat",
    "opinion": "Bold kinetic typography, hard cuts, one claim per card",
    "stat": "Animated number or chart, sourced on screen",
}

REELS = [
    # ── WEEK 1: Where AI actually pays ──────────────────────────────────────────
    dict(day=1, pillar="AI", type="Teach", format="framework",
         title="The AI opportunity filter",
         hooks=[
             (3, "Nobody tells you most AI projects fail before anyone writes code.", "MOST AI FAILS BEFORE CODE"),
             (2, "Stop asking what AI can do. Ask these three questions instead.", "3 QUESTIONS FIRST"),
             (11, "Three questions that kill bad AI projects. Number three saves the most money.", "3 QUESTIONS. #3 SAVES ₹"),
         ],
         beats=[
             ("Most teams pick a tool, then go looking for a problem.", "TOOL FIRST = WASTE", "Tool logos pile up, then shatter"),
             ("Run every idea through three questions first.", "THE FILTER", "A funnel draws itself"),
             ("One: does this task happen fifty times a week or more?", "1. VOLUME", "Counter ticks to 50+"),
             ("Rare tasks never pay back the build.", "", "Small task fades out of funnel"),
             ("Two: is the data it needs already in one place?", "2. DATA READY", "Scattered files snap into one folder"),
             ("Three: what does a mistake cost?", "3. COST OF ERROR", "Scale tips: low vs high"),
             ("Low cost of error? Automate it fully.", "LOW RISK = AUTOMATE", "Green path lights up"),
             ("High? Keep a human approving every step.", "HIGH RISK = HUMAN CHECKS", "Human icon slots into flow"),
             ("Save this. Use it before your next AI meeting.", "SAVE THE FILTER", "Full funnel, Zaiphr mark"),
         ],
         cta="save", sources=[]),

    dict(day=2, pillar="AI", type="Opinion", format="opinion",
         title="Stop buying AI tools",
         hooks=[
             (2, "Stop buying AI tools. Map one workflow first.", "STOP BUYING AI TOOLS"),
             (22, "More AI tools won't make you faster. Fewer handoffs will.", "MORE TOOLS ≠ FASTER"),
             (12, "\"We should be using more AI.\" Fine. Here's the version that actually works.", "\"USE MORE AI\""),
         ],
         beats=[
             ("Most teams have five AI subscriptions and the same backlog.", "5 TOOLS. SAME BACKLOG.", "Subscription cards stack, backlog bar unchanged"),
             ("The problem isn't the tool. It's the handoffs.", "THE PROBLEM: HANDOFFS", "Arrows bounce between people"),
             ("Pick one workflow. Write every step on paper.", "1 WORKFLOW. ON PAPER.", "Hand-drawn steps appear"),
             ("Circle every step where someone copies, waits or chases.", "COPY. WAIT. CHASE.", "Red circles land on steps"),
             ("That's where AI goes. Not everywhere. There.", "AI GOES HERE", "AI chip drops into circled step"),
             ("One workflow done properly beats ten tools half used.", "1 DONE > 10 HALF-USED", "Ten icons collapse into one"),
             ("Follow for the method we use with clients.", "FOLLOW @ZAIPHR_LABS", "End card"),
         ],
         cta="follow", sources=[]),

    dict(day=3, pillar="AI", type="Teach", format="stat",
         title="Speed to lead",
         hooks=[
             (23, "Reply within an hour and you're about seven times likelier to qualify the lead.", "7x MORE LIKELY"),
             (10, "If your leads wait more than an hour for a reply, watch this.", "LEADS WAITING 1HR+?"),
             (1, "Reply in 1 hour, not 24. One study found it makes you 7x likelier to qualify the lead.", "1 HOUR, NOT 24"),
         ],
         beats=[
             ("It's from a study published in Harvard Business Review.", "HARVARD BUSINESS REVIEW", "Paper headline slides in, source tag"),
             ("Companies that replied within an hour were nearly seven times likelier to qualify the lead.", "WITHIN 1 HOUR = ~7x", "Bar grows to 7x"),
             ("Most businesses reply the next day.", "MOST REPLY NEXT DAY", "Clock spins to tomorrow"),
             ("Here's the fix. Form comes in.", "FORM IN", "Lead card drops in"),
             ("AI reads it, asks two qualifying questions on WhatsApp,", "AI QUALIFIES ON WHATSAPP", "Chat bubbles pop"),
             ("scores it, and books a call on your calendar.", "SCORED. BOOKED.", "Calendar slot fills"),
             ("Under a minute. Day or night.", "UNDER 1 MINUTE", "Timer stops at 0:58"),
             ("Send this to whoever handles your leads.", "SEND TO YOUR SALES LEAD", "Share icon pulses"),
         ],
         cta="share",
         sources=["Oldroyd, McElheran & Elkington, \"The Short Life of Online Sales Leads\", Harvard Business Review, March 2011: firms that tried to contact leads within an hour were nearly 7x as likely to qualify them as those that waited longer."]),

    dict(day=4, pillar="AI", type="Teach", format="list",
         title="5 jobs to hand AI this week",
         hooks=[
             (11, "Five jobs to hand to AI this week. Number five is the one nobody uses.", "5 JOBS FOR AI. #5?"),
             (20, "You don't need an AI team to start. You need these five habits.", "NO AI TEAM NEEDED"),
             (9, "Steal this list. Five jobs your team should never do by hand again.", "STEAL THIS LIST"),
         ],
         beats=[
             ("One. Meeting notes into action items, with owners and dates.", "1. NOTES → ACTIONS", "Transcript collapses into checklist"),
             ("Two. First drafts of proposals from your past winning ones.", "2. PROPOSAL DRAFTS", "Old proposals merge into new doc"),
             ("Three. Invoice and receipt data straight into your books.", "3. INVOICES → BOOKS", "Receipt flies into ledger"),
             ("Four. Replies to the twenty questions customers always ask.", "4. FAQ REPLIES", "Chat answers itself"),
             ("Five. A critic for your big decisions.", "5. THE CRITIC", "Spotlight on #5"),
             ("Ask it to argue against your plan before you commit.", "ARGUE AGAINST ME", "Plan card gets red-penned"),
             ("Cheapest second opinion you'll ever get. Save this.", "SAVE THIS", "End card"),
         ],
         cta="save", sources=[]),

    dict(day=5, pillar="AI", type="Opinion", format="framework",
         title="An AI scoreboard, not a strategy",
         hooks=[
             (20, "You don't need an AI strategy deck. You need an AI scoreboard.", "NOT A DECK. A SCOREBOARD."),
             (22, "AI strategy isn't a document. It's three numbers.", "AI STRATEGY = 3 NUMBERS"),
             (3, "Nobody tells you how to know if your AI is actually working.", "IS YOUR AI WORKING?"),
         ],
         beats=[
             ("If you can't measure it, it's a hobby.", "UNMEASURED = HOBBY", "Strike-through on 'strategy'"),
             ("Track three numbers for every AI system.", "3 NUMBERS", "Scoreboard frame appears"),
             ("Hours returned. Time your team got back each week.", "HOURS RETURNED", "Hours counter rises"),
             ("Cycle time. How long a task takes, start to finish.", "CYCLE TIME", "Timeline shortens"),
             ("Error rate. How often a person has to fix it.", "ERROR RATE", "Error bar drops"),
             ("Measure them before you build, then every month.", "BEFORE. THEN MONTHLY.", "Before/after columns"),
             ("Numbers up? Scale it. Flat? Kill it.", "SCALE OR KILL", "Two buttons, one lights"),
             ("Save the scoreboard.", "SAVE IT", "End card"),
         ],
         cta="save", sources=[]),

    # ── WEEK 2: Growth that compounds ──────────────────────────────────────────
    dict(day=8, pillar="GROWTH", type="Teach", format="framework",
         title="Growth is four loops",
         hooks=[
             (22, "Your growth problem isn't 1 missing channel. It's 4 loops, and 1 is leaking.", "4 LOOPS. 1 LEAKS."),
             (3, "Nobody tells you your growth problem is probably a leak, not a lack of leads.", "IT'S A LEAK"),
             (14, "Founders spending more on ads every month, this is the one you've been ignoring.", "SPENDING MORE ON ADS?"),
         ],
         beats=[
             ("Every business grows through four loops.", "4 LOOPS", "Four circles draw in"),
             ("Acquire. People find you.", "ACQUIRE", "Circle 1 lights"),
             ("Activate. They get value fast.", "ACTIVATE", "Circle 2 lights"),
             ("Retain. They come back.", "RETAIN", "Circle 3 lights"),
             ("Refer. They bring others.", "REFER", "Circle 4 lights, arrow back to 1"),
             ("Most founders pour money into the first loop while the third one leaks.", "LOOP 1 IN. LOOP 3 LEAKS.", "Water pours in, drips out of loop 3"),
             ("Find your leakiest loop. Fix only that this quarter.", "FIX 1 LOOP / QUARTER", "Wrench on the leak"),
             ("Save this before your next growth meeting.", "SAVE THIS", "End card"),
         ],
         cta="save", sources=[]),

    dict(day=9, pillar="GROWTH", type="Teach", format="framework",
         title="Follow-up is your best salesperson",
         hooks=[
             (7, "You're following up wrong, and it's not your fault.", "FOLLOWING UP WRONG"),
             (3, "Nobody tells you most deals are lost to silence, not to competitors.", "LOST TO SILENCE"),
             (2, "\"Just checking in\" kills your deals. Here are 3 follow-ups that get replies.", "STOP \"JUST CHECKING IN\""),
         ],
         beats=[
             ("Most follow-ups say the same thing: just checking in.", "\"JUST CHECKING IN\"", "Text gets crossed out"),
             ("That gives the buyer nothing new to reply to.", "NOTHING TO REPLY TO", "Empty reply box"),
             ("Touch one, day two: answer a question they didn't ask.", "DAY 2: NEW ANSWER", "Message card 1"),
             ("Touch two, day five: send one proof, a case or a number.", "DAY 5: ONE PROOF", "Message card 2"),
             ("Touch three, day ten: give them an easy no.", "DAY 10: EASY NO", "Message card 3"),
             ("Should I close this out? People reply to that.", "\"SHOULD I CLOSE THIS?\"", "Reply notification pops"),
             ("AI can draft all three. You add one real detail.", "AI DRAFTS. YOU PERSONALISE.", "Draft + highlighted edit"),
             ("Send this to your sales team.", "SEND TO SALES", "End card"),
         ],
         cta="share", sources=[]),

    dict(day=10, pillar="GROWTH", type="Teach", format="framework",
         title="Build distribution before you need it",
         hooks=[
             (19, "Give your content 52 posts before you judge it. Start this week.", "52 POSTS. THEN JUDGE."),
             (3, "Nobody tells you distribution takes longer to build than the product.", "DISTRIBUTION TAKES LONGER"),
             (22, "Build it and they will come. They won't.", "THEY WON'T COME"),
         ],
         beats=[
             ("A great product with no audience launches to silence.", "LAUNCH TO SILENCE", "Launch button, empty room"),
             ("Distribution compounds slowly, so start before you need it.", "START EARLY", "Line curves upward slowly"),
             ("One rule: publish one useful insight every week.", "1 INSIGHT / WEEK", "Calendar ticks weekly"),
             ("Something you learned from a customer, a number, a mistake.", "CUSTOMER. NUMBER. MISTAKE.", "Three source icons"),
             ("Post it where your buyers already read.", "WHERE BUYERS READ", "LinkedIn, Instagram, newsletter tiles"),
             ("Fifty-two posts later, you have an audience that trusts you.", "52 WEEKS = TRUST", "Counter to 52, audience grows"),
             ("Start this week. Follow for the weekly playbook.", "FOLLOW FOR MORE", "End card"),
         ],
         cta="follow", sources=[]),

    dict(day=11, pillar="GROWTH", type="Teach", format="list",
         title="Pricing is the lever nobody touches",
         hooks=[
             (3, "Nobody tells you pricing is the fastest growth lever you have.", "PRICING = FASTEST LEVER"),
             (11, "Three pricing moves that grow revenue without one new customer. Number two is underrated.", "3 PRICING MOVES"),
             (20, "You don't need more customers. You might need better pricing.", "NOT MORE CUSTOMERS"),
         ],
         beats=[
             ("A new customer takes weeks. A pricing change takes a day.", "WEEKS vs A DAY", "Two timelines compare"),
             ("Move one: charge for the value, not the hours.", "1. PRICE THE VALUE", "Hour icons swap for outcome icon"),
             ("Move two: offer three tiers.", "2. THREE TIERS", "Three cards slide up"),
             ("Most buyers pick the middle, so design the middle for them.", "DESIGN THE MIDDLE", "Middle card glows"),
             ("Move three: an anchor. A premium tier that makes the middle look sensible.", "3. THE ANCHOR", "Top card rises higher"),
             ("Test one change on new customers only.", "TEST ON NEW ONLY", "Split arrow"),
             ("Save this for your next pricing review.", "SAVE THIS", "End card"),
         ],
         cta="save", sources=[]),

    dict(day=12, pillar="GROWTH", type="Teach", format="breakdown",
         title="The second-purchase play",
         hooks=[
             (10, "You won the first sale. These 3 messages win the second, the one that actually matters.", "WIN THE 2ND SALE"),
             (3, "Nobody tells you the second purchase matters more than the first.", "THE 2ND PURCHASE"),
             (9, "Steal this three-message sequence for repeat customers.", "STEAL THIS SEQUENCE"),
         ],
         beats=[
             ("The first sale proves they're curious. The second proves they're yours.", "2ND SALE = LOYALTY", "Two receipts, second glows"),
             ("Send three messages after every first order.", "3 MESSAGES", "Phone with three slots"),
             ("Day one: how to get the most out of what they bought.", "DAY 1: HOW TO USE", "WhatsApp message 1"),
             ("Day seven: a quick check-in. Any problems?", "DAY 7: CHECK IN", "Message 2"),
             ("Day twenty-one: the natural next product, not a discount.", "DAY 21: NEXT PRODUCT", "Message 3 with product card"),
             ("Automate it once, it runs for every customer.", "SET ONCE. RUNS FOREVER.", "Loop arrow spins"),
             ("Save this, then set it up this week.", "SAVE IT", "End card"),
         ],
         cta="save", sources=[]),

    # ── WEEK 3: Founder operating system ──────────────────────────────────────
    dict(day=15, pillar="FOUNDER", type="Teach", format="framework",
         title="Steal this operating rhythm",
         hooks=[
             (9, "Steal this operating rhythm. It replaces half your meetings.", "STEAL THIS RHYTHM"),
             (3, "Nobody tells you companies stall from missing rhythm, not missing ideas.", "MISSING RHYTHM"),
             (2, "Stop holding status meetings. Run this rhythm instead.", "STOP STATUS MEETINGS"),
         ],
         beats=[
             ("Weekly: thirty minutes, five numbers, one decision.", "WEEKLY: 5 NUMBERS", "Week block fills"),
             ("Only talk about what's off track.", "ONLY WHAT'S OFF TRACK", "Green rows fade, red stays"),
             ("Monthly: one hour on what you learned and what you'll stop.", "MONTHLY: LEARN + STOP", "Month block"),
             ("Quarterly: three priorities. Not seven. Three.", "QUARTERLY: 3 PRIORITIES", "Seven cards drop to three"),
             ("Let AI prepare the weekly numbers before you walk in.", "AI PREPS THE NUMBERS", "Dashboard auto-fills"),
             ("Meetings become decisions, not updates.", "DECISIONS > UPDATES", "Gavel tap"),
             ("Save the rhythm. Share it with your co-founder.", "SAVE + SHARE", "End card"),
         ],
         cta="save", sources=[]),

    dict(day=16, pillar="FOUNDER", type="Opinion", format="opinion",
         title="Fix the process before you hire",
         hooks=[
             (2, "Stop hiring to fix chaos. Fix the process first.", "DON'T HIRE INTO CHAOS"),
             (22, "Hiring doesn't scale a messy process. It multiplies it.", "HIRING MULTIPLIES MESS"),
             (12, "\"We just need one more person.\" Maybe. Do this first.", "\"ONE MORE PERSON\""),
         ],
         beats=[
             ("Add a person to a broken process and you get two people stuck.", "2 PEOPLE STUCK", "Two figures in a tangle"),
             ("Before every hire, write down the work they'd do.", "WRITE THE WORK DOWN", "Job list appears"),
             ("Cross out what software or AI can already do.", "CROSS OUT THE AUTOMATABLE", "Lines struck through"),
             ("What's left is the real job.", "WHAT'S LEFT = THE JOB", "Remaining lines glow"),
             ("Often it's half the size. Sometimes it's a better hire.", "SMALLER. OR BETTER.", "Role card shrinks or upgrades"),
             ("Either way, you hire for judgement, not for copying data.", "HIRE FOR JUDGEMENT", "Brain icon"),
             ("Follow for more founder playbooks.", "FOLLOW", "End card"),
         ],
         cta="follow", sources=[]),

    dict(day=17, pillar="FOUNDER", type="Teach", format="framework",
         title="Decide in writing",
         hooks=[
             (3, "Nobody tells you meetings are where good decisions go to die.", "MEETINGS KILL DECISIONS"),
             (8, "Amazon replaced slides with written memos. Steal the 1-page version.", "MEMOS, NOT SLIDES"),
             (9, "Steal this one-page decision memo.", "STEAL THIS MEMO"),
         ],
         beats=[
             ("Jeff Bezos ended slide decks in senior meetings back in 2004.", "NO SLIDES SINCE 2004", "Slide deck burns to page"),
             ("Writing forces clear thinking. Slides let you hide gaps.", "WRITING EXPOSES GAPS", "Gaps highlight in red"),
             ("Use one page. Four parts.", "1 PAGE. 4 PARTS.", "Page with four sections"),
             ("The decision. The options. What you recommend. What would change your mind.", "DECISION. OPTIONS. PICK. RISK.", "Each section fills"),
             ("Everyone reads it silently for five minutes, then discusses.", "READ, THEN TALK", "Timer 5:00"),
             ("Ask AI to attack your memo before the meeting.", "LET AI ATTACK IT", "Red comments appear"),
             ("Save the template.", "SAVE IT", "End card"),
         ],
         cta="save",
         sources=["Amazon's narrative-memo practice: Jeff Bezos's 2004 email ending PowerPoint in senior meetings, and his 2017 letter to shareholders on six-page memos."]),

    dict(day=18, pillar="FOUNDER", type="Teach", format="list",
         title="Three cash numbers to check weekly",
         hooks=[
             (11, "Three cash numbers every founder should check weekly. Number three gets ignored.", "3 CASH NUMBERS"),
             (3, "Nobody tells you profitable companies still run out of cash.", "PROFITABLE. STILL BROKE."),
             (22, "Check 3 cash numbers every Monday, or a profitable year can still sink you.", "3 NUMBERS. EVERY MONDAY."),
         ],
         beats=[
             ("Profit is an opinion. Cash is a fact.", "CASH IS A FACT", "Opinion text dissolves, cash stays"),
             ("One: runway. Months left at today's spend.", "1. RUNWAY", "Fuel gauge"),
             ("Two: burn. What actually left the bank last month.", "2. BURN", "Bank balance ticks down"),
             ("Three: receivable days. How long customers take to pay you.", "3. RECEIVABLE DAYS", "Invoice timer"),
             ("Growing sales with slow payments can still sink you.", "SLOW PAYERS SINK YOU", "Boat tilts"),
             ("Automate the reminders. Shorten the days.", "AUTOMATE REMINDERS", "Reminder pings"),
             ("Save this and check it every Monday.", "EVERY MONDAY", "End card"),
         ],
         cta="save", sources=[]),

    dict(day=19, pillar="FOUNDER", type="Teach", format="framework",
         title="Run a pre-mortem",
         hooks=[
             (3, "Nobody tells you the best time to find a project's fatal flaw is before it starts.", "FIND THE FLAW FIRST"),
             (10, "If you're about to launch something big, do this ten-minute exercise first.", "BEFORE YOU LAUNCH"),
             (22, "Don't ask what could go wrong. Assume it already did.", "ASSUME IT FAILED"),
         ],
         beats=[
             ("It's called a pre-mortem.", "THE PRE-MORTEM", "Title card"),
             ("Imagine it's a year from now and the project failed.", "IT FAILED. WHY?", "Calendar flips a year"),
             ("Everyone writes down why, alone, in five minutes.", "5 MIN. ALONE.", "Sticky notes appear"),
             ("You'll surface risks nobody would say out loud.", "THE UNSAID RISKS", "Notes cluster"),
             ("Fix the top three before you start.", "FIX THE TOP 3", "Three notes highlighted"),
             ("Ask AI to write ten failure stories too. It's blunt.", "AI WRITES 10 FAILURES", "List generates"),
             ("Save this for your next launch.", "SAVE THIS", "End card"),
         ],
         cta="save",
         sources=["Gary Klein, \"Performing a Project Premortem\", Harvard Business Review, September 2007."]),

    # ── WEEK 4: From the labs ────────────────────────────────────────────────
    dict(day=22, pillar="LABS", type="Proof", format="breakdown",
         title="The AI assistant on our own website",
         hooks=[
             (18, "Ask our website's AI something we never published. Watch it refuse to guess.", "WATCH IT REFUSE TO GUESS"),
             (3, "Nobody tells you the most important thing a chatbot can say is: I don't know.", "\"I DON'T KNOW\""),
             (24, "This is how a business chatbot should behave.", "HOW A CHATBOT SHOULD ACT"),
         ],
         beats=[
             ("We built the assistant on our website with three rules.", "3 RULES", "Screen recording of the chat"),
             ("Rule one: it only answers from our own content.", "ONLY OUR CONTENT", "Knowledge base highlights"),
             ("Ask it something we never published, and it says so.", "IT SAYS I DON'T KNOW", "Chat bubble: honest answer"),
             ("Rule two: it never invents a price, a client or a promise.", "NO INVENTED FACTS", "Crossed-out fake number"),
             ("Rule three: serious enquiries go to a human, with the context.", "HANDS OFF TO HUMANS", "Handoff card to inbox"),
             ("A chatbot that guesses costs you trust. One that knows its limits earns it.", "LIMITS EARN TRUST", "Shield icon"),
             ("Try it on our site. Link in bio.", "TRY IT. LINK IN BIO.", "End card"),
         ],
         cta="link", sources=["Zaiphr Labs' own assistant on zaiphrlabs.com (real system)."]),

    dict(day=23, pillar="LABS", type="Teach", format="breakdown",
         title="Why your chatbot makes things up",
         hooks=[
             (7, "Your chatbot isn't lying. It just can't see your documents. 1 fix.", "IT CAN'T SEE YOUR DOCS"),
             (3, "Nobody tells you why AI chatbots confidently say wrong things.", "CONFIDENTLY WRONG"),
             (10, "If your AI assistant ever gave a customer a wrong answer, watch this.", "WRONG ANSWERS?"),
         ],
         beats=[
             ("A general model doesn't know your prices, policies or products.", "IT DOESN'T KNOW YOU", "Model icon, blank file"),
             ("So it fills the gaps with something that sounds right.", "IT FILLS GAPS", "Gap fills with fake text"),
             ("The fix has a name: retrieval.", "THE FIX: RETRIEVAL", "Title card"),
             ("Before answering, it searches your documents.", "SEARCH YOUR DOCS FIRST", "Docs light up"),
             ("Then answers only from what it found, and cites it.", "ANSWER + SOURCE", "Answer with citation chip"),
             ("Nothing found? It says so and hands over.", "NOTHING FOUND = HANDOFF", "Handoff arrow"),
             ("Send this to whoever runs your support.", "SEND TO SUPPORT", "End card"),
         ],
         cta="share", sources=[]),

    dict(day=24, pillar="LABS", type="Proof", format="breakdown",
         title="Our 3-minute AI news brief",
         hooks=[
             (5, "Keeping up with AI can eat an hour a day. Ours takes three minutes.", "1 HOUR → 3 MIN"),
             (18, "Every morning at six, this system reads the AI news so we don't have to.", "IT READS THE NEWS"),
             (9, "Steal the idea behind our daily AI news brief.", "STEAL THIS SYSTEM"),
         ],
         beats=[
             ("Our lab built it, and it runs without anyone touching it.", "6 AM. AUTOMATIC.", "Clock, server wakes"),
             ("It collects stories from more than a dozen trusted sources.", "12+ SOURCES", "Source logos stream in"),
             ("Removes duplicates. Ranks what matters for business.", "DE-DUPE. RANK.", "Cards merge and sort"),
             ("Writes a short summary and why it matters.", "SUMMARY + WHY", "Card text writes itself"),
             ("Publishes the brief and emails subscribers.", "PUBLISHED. EMAILED.", "Site page + inbox"),
             ("You can build the same for your industry's news.", "BUILD YOURS", "Industry icons"),
             ("Read ours free. Link in bio.", "FREE. LINK IN BIO.", "End card"),
         ],
         cta="link", sources=["Zaiphr Labs' AI News pipeline on zaiphrlabs.com/news (real system; source count from config/news-sources.ts)."]),

    dict(day=25, pillar="LABS", type="Teach", format="framework",
         title="AI agent or automation?",
         hooks=[
             (17, "AI agent versus automation. Most businesses pick the wrong one.", "AGENT vs AUTOMATION"),
             (3, "Nobody tells you most problems don't need an AI agent.", "YOU MAY NOT NEED AN AGENT"),
             (20, "You probably don't need an AI agent. Here's the 10-second test.", "THE 10-SECOND TEST"),
         ],
         beats=[
             ("Automation follows rules. Same input, same steps, every time.", "AUTOMATION = RULES", "Straight conveyor"),
             ("An agent reads messy input and decides the next step.", "AGENT = JUDGEMENT", "Branching paths"),
             ("Invoices in one format? Automation. Cheaper and safer.", "FIXED FORMAT → AUTOMATE", "Invoice on conveyor"),
             ("Emails in any language, asking anything? That's an agent.", "MESSY INPUT → AGENT", "Mixed emails, branching"),
             ("Most good systems use both, with rules around the agent.", "BEST: BOTH", "Agent inside rule box"),
             ("Start with automation. Add judgement only where you need it.", "RULES FIRST", "Step-by-step build"),
             ("Save this cheat sheet.", "SAVE IT", "End card"),
         ],
         cta="save", sources=[]),

    dict(day=26, pillar="LABS", type="Offer", format="framework",
         title="The six-week AI pilot",
         hooks=[
             (9, "Steal the six-week plan we use to test an AI idea before anyone spends real money.", "THE 6-WEEK PILOT"),
             (3, "Nobody tells you how to test an AI idea without burning a year.", "DON'T BURN A YEAR"),
             (2, "Stop running AI pilots that never end. Use six weeks and a verdict.", "6 WEEKS. A VERDICT."),
         ],
         beats=[
             ("Week one: pick one use case and agree what success looks like.", "WEEK 1: DEFINE SUCCESS", "Target appears"),
             ("Weeks two and three: build it on your real data.", "WEEKS 2-3: BUILD", "Prototype assembles"),
             ("Week four: test it on real cases with your experts.", "WEEK 4: TEST", "Checkmarks and crosses"),
             ("Weeks five and six: decide. Go, or no-go.", "WEEKS 5-6: DECIDE", "Two doors"),
             ("A no-go in six weeks isn't failure. It's money saved.", "NO-GO = MONEY SAVED", "Coins stay in wallet"),
             ("This is how our Labs Prototype works.", "OUR LABS PROTOTYPE", "Zaiphr Labs card"),
             ("Save this before your next AI pitch lands.", "SAVE THE PLAN", "End card"),
         ],
         cta="save", sources=[]),

    # ── WEEK 5: Into 2027 ────────────────────────────────────────────────────
    dict(day=29, pillar="AI", type="Opinion", format="list",
         title="3 AI mistakes to avoid in 2027",
         hooks=[
             (11, "Three AI mistakes businesses will make in 2027. The third is the expensive one.", "3 AI MISTAKES IN 2027"),
             (19, "Before 2027 gets busy, fix these three AI mistakes.", "BEFORE 2027"),
             (2, "Stop making these three AI mistakes this year.", "STOP THESE 3"),
         ],
         beats=[
             ("One: buying tools before fixing the data they need.", "1. TOOLS BEFORE DATA", "Tool on empty shelf"),
             ("Two: nobody owns the AI system after launch.", "2. NO OWNER", "Empty chair at dashboard"),
             ("So it quietly gets worse, and nobody notices.", "IT QUIETLY DECAYS", "Graph drifts down"),
             ("Three: never measuring what it actually saved.", "3. NO MEASUREMENT", "Blank scoreboard"),
             ("That's the expensive one. You can't defend the budget.", "CAN'T DEFEND BUDGET", "Budget slashed"),
             ("Fix these three and you're ahead of most companies.", "FIX 3 = AHEAD", "Arrow pulls ahead"),
             ("Follow for the 2027 playbook tomorrow.", "PLAYBOOK TOMORROW", "End card"),
         ],
         cta="follow", sources=[]),

    dict(day=30, pillar="AI", type="Teach", format="framework",
         title="The 2027 AI playbook in 30 seconds",
         hooks=[
             (26, "The fastest way to get real value from AI in 2027 fits in thirty seconds.", "2027 PLAYBOOK, 30 SEC"),
             (9, "Steal our 2027 AI playbook. Five steps.", "STEAL THE PLAYBOOK"),
             (24, "5 steps. 30 seconds. Your whole 2027 AI plan. Don't lose it.", "YOUR 2027 AI PLAN"),
         ],
         beats=[
             ("Step one: filter. Volume, data, cost of error.", "1. FILTER", "Funnel from day 1"),
             ("Step two: pick one workflow and map it.", "2. ONE WORKFLOW", "Mapped steps"),
             ("Step three: set the scoreboard before you build.", "3. SCOREBOARD", "Three numbers"),
             ("Step four: a six-week pilot with a verdict.", "4. 6-WEEK PILOT", "Go or no-go"),
             ("Step five: scale what works. Kill what doesn't.", "5. SCALE OR KILL", "One path grows"),
             ("That's the whole playbook. Save it for January.", "SAVE FOR JANUARY", "All five stacked"),
         ],
         cta="save", sources=[]),
]

# Saturday carousels repurpose the week's strongest reel.
CAROUSELS = [
    dict(day=6, title="The AI opportunity filter", from_day=1,
         slides=["Most AI projects fail before code. Here's the filter.", "1. Does it happen 50+ times a week?", "2. Is the data in one place?", "3. What does a mistake cost?", "Low risk: automate fully", "High risk: human approves", "Save this for your next AI meeting"]),
    dict(day=13, title="Growth is four loops", from_day=8,
         slides=["Marketing doesn't grow companies. Loops do.", "Acquire", "Activate", "Retain", "Refer", "Find your leakiest loop", "Fix one loop per quarter"]),
    dict(day=20, title="Steal this operating rhythm", from_day=15,
         slides=["Replace half your meetings with a rhythm", "Weekly: 30 min, 5 numbers, 1 decision", "Monthly: what we learned, what we stop", "Quarterly: 3 priorities, not 7", "Let AI prep the numbers", "Meetings become decisions"]),
    dict(day=27, title="AI agent or automation? Cheat sheet", from_day=25,
         slides=["Agent or automation?", "Automation: same input, same steps", "Agent: messy input, decides next step", "Fixed format → automate", "Messy input → agent", "Best systems use both", "Rules first, judgement where needed"]),
]

CTA_TEXT = {
    "save": "Save this",
    "share": "Send to a colleague",
    "follow": "Follow @zaiphr_labs",
    "link": "Link in bio",
    "comment": "Comment keyword (reply to every comment)",
}
