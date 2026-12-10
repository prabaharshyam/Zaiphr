import json,re,sys
SIG="\n\nShyam Prabahar\nFounder, Zaiphr Labs, an AI-native agency\nzaiphrlabs.com\n\nNot relevant? Reply \"no\" and I won't email again."
L={l['id']:l for l in json.load(open(sys.argv[1]))}
D=[
(1,"info@curemeabroad.com","Aditya","Patient questions after hours",
"""Congratulations on the pre-seed round. Your contact page tells patients you'll reply within 24 hours. For someone comparing treatment abroad, a day is a long wait, and they may ask another provider meanwhile.

We build AI agents that answer on WhatsApp, web chat and phone in seconds, in the patient's time zone, collect their reports and pass warm cases to your team. We set them up and run them.

Could I take 15 minutes next week to show you a short demo built around CureMeAbroad?""",
"Adding one thing: patients can already reach you on WhatsApp. An agent could answer there first, day and night, and hand over to your team with the case summarised.",
"Patients are told to expect an email reply within 24 hours; a WhatsApp link exists but is answered by people."),
(2,"listening@xtovia.com","Navneet","xtovia.com and Google",
"""I was looking at xtovia.com. 59 of the 69 images on your homepage have no alt text, so Google Images and screen readers can't tell what your bond-repair products are. For a new haircare brand, that's free search traffic left unused.

We build and improve websites for new brands: speed, search, AI search and conversion.

Could we take 15 minutes next week? I'll walk you through the three fixes I'd make first.""",
"Adding one thing: the homepage HTML alone is about 458 KB before images load, which slows the first view on mobile data. Happy to show where it comes from.",
"59 of 69 homepage images have no alt text."),
(3,"hello@mynori.com","Rashika and Meenakshi","how Google sees NORI",
"""Your homepage title is just "NORI", and that's the headline Google shows for your result. The title is one of the strongest signals for search engines and AI assistants, and right now it doesn't say you make luggage and travel bags for women.

We build and improve websites for new brands: search, AI search, speed and conversion.

Could we take 15 minutes next week? I'll walk you through the three fixes I'd make first for mynori.com.""",
"Adding one thing: the homepage loads 278 images, which makes a first visit heavy on mobile data. A few changes would make it noticeably faster.",
"Homepage title is only 'NORI'."),
(4,"hello@filliandme.com","Shikha","Tamil Naidu on filliandme.com",
"""Congratulations on the pre-seed round. A small thing on filliandme.com: two of the homepage reviews say "Tamil Naidu" and one says "Maharastra". Parents notice details like that on a brand they trust with their kids.

We build and polish websites for new D2C brands: design, copy, search and speed.

Could we take 15 minutes next week? I'll bring the three fixes I'd make first.""",
"Adding one thing: 49 of the 95 images on your homepage have no alt text, so Google Images can't read your bags. It's a quick win.",
"Homepage reviews misspell 'Tamil Nadu' (twice) and 'Maharashtra'."),
(5,"jennifer@hushday.com","Jennifer","the Hushday app",
"""Your FAQ says the Hushday app is on its way, and the answer still carries the template note "(If you already have an app, update this with direct links to the App Store & Google Play.)"

Flash sales live on timing and push notifications, so an app could matter a lot for Hushday. We design and build mobile apps for new companies.

Could we take 15 minutes next week? I'll bring a sketch of what a first version could look like.""",
"Adding one thing: if the app is already being built by another team, I'd still be glad to help with the launch: store listing, onboarding screens and the first push campaigns.",
"FAQ says the app is coming and still shows the template's placeholder note (inside the FAQ accordion)."),
(6,"info@sohlskin.com","Samuel","SOHL SKIN on Instagram",
"""Congratulations on launching SOHL SKIN in August. Twist-stick masks are made for short video, yet there's no video on your homepage, and the site links only to Instagram and Facebook.

We run social media for new brands: weekly reels, carousels and captions, planned around what's working in skincare, with a monthly report. We built our own pipeline that made 52 reels for our page.

Could we take 15 minutes next week? I'll bring three post ideas made for SOHL SKIN.""",
"One more thought: a 15-second \"how to use the twist stick\" reel could also sit on your homepage and product pages. Happy to share examples.",
"Launched Aug 2026; no homepage video; social links only Instagram and Facebook."),
(7,"support@qiroko.in","Shivam","Qiroko questions on Sundays",
"""Your FAQ says the team answers from 10 am to 6 pm, Monday to Saturday. Many shoppers browse in the evening and on Sundays, and a sizing or delivery question that waits until Monday can lose the sale.

We build AI chat and WhatsApp agents that answer in seconds, day and night, track orders and pass tricky cases to your team. We set them up and run them.

Could I take 15 minutes next week to show you a short demo built around Qiroko?""",
"Adding one thing: the agent also logs every question, so you can see what customers ask most and fix it on the product pages.",
"Support hours 10am–6pm, Mon–Sat only (FAQ)."),
(8,"care@drinkchinikum.com","Priyank","a broken link on drinkchinikum.com",
"""Quick heads-up: on your homepage, the "Prebiotic, Zero Sugar Cold Drinks" card links to a product page that shows "404 Not Found" (I checked today). Anyone who clicks your drinks from the homepage can't buy them there.

We build and look after websites for new D2C brands: design, speed, search and fixes like this one.

Could we take 15 minutes next week? I'll walk you through two more fixes I'd make first.""",
"Adding one thing: Date Powder and the Peanut Chikki show \"Coming Soon\" with no way to register interest. A notify-me button would collect buyers until launch.",
"Homepage drinks card links to a product page returning 404 (checked 10 Dec 2026)."),
(9,"support@dallal.com.kw","Ali","listing checks at Dallal",
"""Congratulations on the Dallal launch. You've said every listing goes through careful checks for accurate details and real photos. That's what builds trust, and it gets heavy as listings grow.

We build AI workflows that do the first pass: reading each listing, checking the photos and details against your rules, and flagging only the doubtful ones for your team. We run them for you.

Could we take 15 minutes next week? I'll bring a map of which checks could be automated.""",
"Adding one thing: the same setup can answer common buyer and renter questions on WhatsApp before your team steps in.",
"Every listing is manually authenticated (Kuwait Times, Sep 2026); 500+ listings at launch."),
(10,"hello@clubswell.com","Aisling","Swell's opening hours",
"""Your contact page shows two sets of hours: weekdays from 7:00 AM near the top, and Monday to Sunday from 8:00am in the footer. An early-morning member could easily turn up at the wrong time.

We build and look after websites for new studios and clubs: design, search, booking and small fixes like this.

Could we take 15 minutes next week? I'll walk you through the three fixes I'd make first.""",
"Adding one thing: your homepage has an empty meta description, so Google writes its own snippet for Swell. It's an easy fix.",
"Contact page shows two different sets of opening hours."),
]
out=[];bad=False
for i,(id_,email,first,subj,body,fu1,obs) in enumerate(D):
    l=L[id_]; words=len(body.split())
    if '—' in body+fu1 or words>85: print('CHECK',id_,words); bad=True
    out.append({"id":f"l{id_:02d}","batch":"2026-12-10","order":i+1,"company":l['company'],"country":l['country'],"city":l.get('city',''),
     "website":l['website'],"what":l['what_they_do'],"launched":l.get('founded_or_launched',''),"contact_name":l.get('contact_name',''),"contact_role":l.get('contact_role',''),
     "email":email,"email_source_url":l.get('email_source_url',''),"service":l['service'],"observation":obs,
     "evidence":[e for e in l.get('evidence',[]) if e.startswith('https://')][:3] or [l.get('founded_evidence_url','')],
     "subject":subj,"body":f"Hi {first},\n\n{body}{SIG}","fu1":f"Hi {first.split(' and ')[0]},\n\n{fu1}{SIG}",
     "fu2":f"Hi {first.split(' and ')[0]},\n\nLast note from me. If this becomes a priority later, reply anytime and I'll pick it up. If not, no problem at all.{SIG}"})
    print(id_,l['company'],words,'words')
json.dump(out,open(sys.argv[2],'w'),ensure_ascii=False,indent=1)
