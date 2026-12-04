"""Builds sitemap.json and SITEMAP.md from one definition. Run: python3 build.py"""
import json, re, collections, pathlib

HERE = pathlib.Path(__file__).parent
CONTENT = HERE.parent / "content"

# topic files (relative to content/topics)
P, RAMA, CBHI, MAT, OH, EJS = ("schemes/pension.md", "schemes/medical-rama.md", "schemes/cbhi-mutuelle.md",
                               "schemes/maternity-leave.md", "schemes/occupational-hazards.md", "schemes/ejoheza.md")
IND, EMP, HF = "services/individuals.md", "services/employers.md", "services/health-facilities.md"
IMI, ISH, KWI, EJD, APPS, USSD = ("digital/imisanzu.md", "digital/ishema.md", "digital/kwivuza.md",
                                  "digital/ejoheza.md", "digital/mobile-apps.md", "digital/ussd.md")
INV, IMP, LAW, NEWS, STO, SOC = ("investment.md", "impact.md", "laws-and-publications.md", "news-timeline.md",
                                 "stories.md", "social-media.md")
PART, CSR, CAR, TEN, CON, FAQ, ABT, FS = ("partnerships.md", "csr.md", "careers.md", "tenders.md", "contact.md",
                                         "faq.md", "about.md", "fact-sheet.md")

R, C, M = "ready", "needs check", "missing"


def I(topic, heading, label, status=R, ref=None):
    d = {"topic": topic, "heading": heading, "label": label, "status": status}
    if ref:
        d["ref"] = ref
    return d


PAGES = []


def page(path, title, template, priority, group, sections, links, gaps=(), collection=None, note=None):
    p = {"path": path, "title": title, "template": template, "priority": priority, "group": group,
         "sections": [{"name": n, "items": items} for n, items in sections], "links": list(links), "gaps": list(gaps)}
    if collection:
        p["collection"] = collection
    if note:
        p["note"] = note
    PAGES.append(p)


# ---------------------------------------------------------------- templates
TEMPLATES = [
    {"id": "T1", "name": "Homepage", "model": "Framer home, Harvey home", "anatomy": [
        ("Hero", "H1 4–10 words; 1-line sub; task search; 5 popular-task chips", "Pictogram composition"),
        ("Proof strip", "4 dated headline figures", "Numbers only"),
        ("Audience switch", "Individuals / Employers / Health facilities; 6 top tasks each, 4–6 words per task", "Pictogram per audience"),
        ("Schemes", "6 cards: name + 8–12 words", "Pictogram per scheme"),
        ("Platforms", "4 feature rows: H3 + 20–30 words", "Product screenshot per platform"),
        ("Life moments", "6 cards: moment + 6–8 words", "Pictogram per moment"),
        ("Impact and investment", "Headline + 3 dated figures + 30 words", "One landmark photo"),
        ("Story", "Quote (≤25 words) + name/role + one metric", "Portrait photo (with consent) or video"),
        ("Latest updates", "3 dated cards: headline + date", "Thumbnail"),
        ("Help", "4044, 5006, branches, help centre; one line each", "None"),
    ]},
    {"id": "T2", "name": "Scheme page", "model": "Framer feature page, Harvey product page", "anatomy": [
        ("Hero", "Benefit headline ≤10 words; 1-line sub; 2 CTAs (main task, check eligibility); 'New:' link", "Scheme pictogram (3D)"),
        ("By the numbers", "3–4 figures, each with its date", "Numbers"),
        ("Who it's for", "3–5 bullets, ≤12 words each", "None"),
        ("What you get", "3–6 feature rows: H3 + 20–30 words", "Pictogram or simple diagram per row"),
        ("Contributions", "Rate table + 1 line on who pays", "Table"),
        ("How to", "3–6 task cards → service pages", "Channel icons"),
        ("Proof", "Quote + metric, or a video", "Video or portrait"),
        ("Legal basis and documents", "2–5 links to the library", "Document rows"),
        ("FAQ", "5–8 questions; answers ≤60 words", "None"),
        ("Keep exploring", "Other schemes grid + related life moments", "Pictograms"),
    ]},
    {"id": "T3", "name": "Service (one task) page", "model": "Rox capability page, Harvey use-case tabs, GOV.UK task pages", "anatomy": [
        ("Hero", "Verb-first H1 ('Apply for a pension'); who and when in 1 line; primary CTA to the portal; channel chips", "None or small pictogram"),
        ("Before you start", "What you need: 2–6 bullets", "Document icons"),
        ("Steps", "3–7 numbered steps, ≤20 words each", "Portal screenshot per step"),
        ("Other ways", "USSD / phone / branch, one line each", "Channel icons"),
        ("Timing and cost", "1–3 lines", "None"),
        ("FAQ", "3–5 questions", "None"),
        ("Related", "Scheme page, 3 related tasks, help", "None"),
    ]},
    {"id": "T4", "name": "Audience hub", "model": "Harvey Solutions page, Framer Solutions, Legora Teams", "anatomy": [
        ("Hero", "H1 addressed to the audience; 1-line sub; CTA to their portal", "Audience pictogram"),
        ("Highlights", "3 value points: H3 + 15–25 words", "Icons"),
        ("Top tasks", "6–12 task cards, 4–6 words each → service pages", "Icons"),
        ("Schemes that cover you", "Cards → scheme pages", "Pictograms"),
        ("Your platform", "Feature row: H3 + 20–30 words", "Product screenshot"),
        ("Proof", "Quote + metric", "Portrait or video"),
        ("Updates for you", "3 dated cards", "Thumbnails"),
        ("FAQ", "4–6 questions", "None"),
        ("Other audiences", "Cross-link grid", "Pictograms"),
    ]},
    {"id": "T5", "name": "Platform (product) page", "model": "Framer feature page, Harvey Vault page, Wabi download", "anatomy": [
        ("Hero", "Promise headline ≤8 words; 1-line sub; 'Open <portal>' + 'Watch video'", "Large product screenshot"),
        ("By the numbers", "3–4 dated figures", "Numbers"),
        ("Before and after", "The problem it solved: 2 columns, 3 bullets each", "Simple diagram"),
        ("Features", "4–8 rows: H3 + 20–30 words", "Screenshot per row"),
        ("How people use it", "Use-case tabs = tasks, 1 paragraph each → service pages", "Screenshot per tab"),
        ("Channels and integrations", "Logos or list, 1 line each", "Partner logos"),
        ("Timeline", "Launch → now, 4–8 dated steps", "Timeline"),
        ("Proof", "Quote + metric; tutorial video", "Video"),
        ("Help and tutorials", "Guides, videos, support contact", "Video thumbnails"),
        ("FAQ and other platforms", "4–6 questions; cross-links", "Product icons"),
    ]},
    {"id": "T6", "name": "Life-moment page", "model": "Wabi life cards", "anatomy": [
        ("Hero", "The moment as H1 ('Having a baby'); 1 line", "Moment pictogram"),
        ("What RSSB covers", "Scheme cards, 1 line each", "Pictograms"),
        ("What to do, in order", "Checklist of 3–7 tasks → service pages", "Numbers"),
        ("A story", "Quote + metric", "Portrait or video"),
        ("Help", "Who to call", "None"),
        ("Next moments", "Cross-links", "Pictograms"),
    ]},
    {"id": "T7", "name": "Story page (+ stories hub)", "model": "Harvey customer story, Framer stories, Legora customers", "anatomy": [
        ("Hero", "Outcome headline; scheme tag", "Portrait (with consent) or video"),
        ("Quote", "≤30 words + first name, role, place", "None"),
        ("Key highlights", "3 metrics", "Numbers"),
        ("Story", "About → challenge → what changed; 30–70 words per paragraph", "Photos"),
        ("Related", "Scheme or platform; more stories", "Cards"),
    ]},
    {"id": "T8", "name": "Project / initiative page", "model": "Framer Updates + story, Legora reports", "anatomy": [
        ("Hero", "What changed + date", "Pictogram or photo"),
        ("Why", "2–3 sentences", "None"),
        ("What changes for you", "By audience, 2–4 bullets each", "Icons"),
        ("Timeline", "Dated steps", "Timeline"),
        ("Figures", "2–4 dated figures", "Chart"),
        ("Legal basis and documents", "Links", "Document rows"),
        ("In the news", "3 dated cards", "Thumbnails"),
        ("FAQ", "3–6 questions", "None"),
    ]},
    {"id": "T9", "name": "Investment hub and company page", "model": "Legora customers, Mistral industries, Harvey 'by the numbers'", "anatomy": [
        ("Hero", "Headline + AUM with date", "Landmark photo"),
        ("By the numbers", "AUM, return, companies, sectors — dated", "Numbers"),
        ("Growth story", "40–60 words + chart", "Line chart (AUM by year)"),
        ("Where the money is", "Allocation by asset class and sector", "Donut/bar chart"),
        ("Portfolio", "Company cards by sector → company pages", "Logos"),
        ("Landmark projects", "Photo rows: H3 + 20–30 words", "Photos"),
        ("How we invest", "4–6 principles", "Icons"),
        ("Governance and trust", "How deals are approved; audit", "None"),
        ("Latest investment news", "3 dated cards", "Thumbnails"),
        ("Company page", "Name, sector, RSSB position, since; what they do; figures; news; other companies", "Logo + photo"),
    ]},
    {"id": "T10", "name": "Updates / news feed + article", "model": "Framer Updates, Harvey Newsroom", "anatomy": [
        ("Feed", "Filters (announcements, press releases, stories, events); dated cards with 'NEW' tags", "Thumbnails"),
        ("Article", "Headline, date, 300–800 words, related links", "Photo"),
    ]},
    {"id": "T11", "name": "Publications and laws library", "model": "Mistral use-case library, Framer marketplace", "anatomy": [
        ("Featured", "Latest financial statements and annual report", "Cover thumbnails"),
        ("Library", "Filters (type, year, scheme, language); rows: title, date, language, size, download", "Document icons"),
        ("Laws view", "Law → what it governs → scheme page", "None"),
    ]},
    {"id": "T12", "name": "Help centre and contact", "model": "Framer Help, Harvey Help Center", "anatomy": [
        ("Search", "One field; popular searches", "None"),
        ("Topics", "By scheme and audience → FAQ articles", "Pictograms"),
        ("Top questions", "8–10", "None"),
        ("Contact", "4044, 5006, email, branches, chat, complaints; hours", "Map"),
    ]},
    {"id": "T13", "name": "About", "model": "Framer About, Mistral About timeline", "anatomy": [
        ("Hero", "Who we are in one line", "Photo of HQ or people"),
        ("Mission, vision, values", "≤25 words each; ICARE values", "Icons"),
        ("What we do (in law)", "4–6 bullets", "None"),
        ("By the numbers", "4 dated figures", "Numbers"),
        ("Timeline", "1962 → today, key dates", "Timeline"),
        ("Leadership and board", "Name, role, short bio", "Portraits"),
        ("Strategy", "Goals and results", "None"),
    ]},
    {"id": "T14", "name": "Listing (careers, tenders)", "model": "Framer careers/stories hub", "anatomy": [
        ("Hero", "1 line", "Culture photo/video"),
        ("Open items", "Rows with deadline; closes automatically", "None"),
        ("How it works", "Process in 3–5 steps", "Numbers"),
        ("FAQ", "4–6 questions", "None"),
    ]},
    {"id": "T15", "name": "Trust / legal", "model": "Harvey Security (top nav), Legora Security", "anatomy": [
        ("Hero", "Trust promise in one line", "None"),
        ("Proof", "Audit opinion, certifications, dates", "Badges"),
        ("Topics", "Governance, data protection, complaints, whistleblowing, accessibility", "Icons"),
        ("Documents", "Policies to download", "Document rows"),
    ]},
    {"id": "T16", "name": "Section overview", "model": "Harvey /platform, Framer Platform menu as a page", "anatomy": [
        ("Hero", "What this section covers, 1 line", "Pictogram set"),
        ("Everything here", "Grid of every page in the section: title + 8–12 words", "Pictograms"),
        ("Featured", "1–2 highlights", "Screenshot/photo"),
        ("Keep exploring", "Other sections", "None"),
    ]},
    {"id": "T17", "name": "Figures page", "model": "Harvey 'by the numbers', Mistral About", "anatomy": [
        ("Headline figures", "Each with year, source and confidence", "Numbers"),
        ("Over time", "Money by year, return by year, coverage over time", "Charts"),
        ("Download", "Data as CSV; method notes", "None"),
    ]},
]

# ---------------------------------------------------------------- shared items
SCHEMES = ["/en/schemes/pension", "/en/schemes/medical", "/en/schemes/mutuelle", "/en/schemes/maternity-leave",
           "/en/schemes/occupational-hazards", "/en/schemes/ejoheza"]
PLATFORMS = ["/en/platforms/imisanzu", "/en/platforms/ishema", "/en/platforms/kwivuza", "/en/platforms/ejoheza",
             "/en/platforms/phone-and-ussd"]
AUDIENCES = ["/en/individuals", "/en/employers", "/en/health-facilities", "/en/pensioners", "/en/self-employed",
             "/en/diaspora"]
MOMENTS = ["/en/life/starting-work", "/en/life/having-a-baby", "/en/life/hurt-at-work", "/en/life/saving-on-your-own",
           "/en/life/retiring", "/en/life/losing-a-loved-one"]

# ================================================================ HOME
page("/en", "Home", "T1", "P1", "Home", [
    ("Hero", [I(ABT, "Who we are", "Tagline 'Transforming lives with Social Protection'"),
              I(IND, "What people come to the site for", "Popular tasks from the RSSB survey")]),
    ("Proof strip", [I(FS, "Headline figures (latest)", "AUM, members, schemes, years", C, "Q-01")]),
    ("Audience switch", [I(IND, "Tasks", "Top individual tasks"), I(EMP, "Tasks", "Top employer tasks"),
                         I(HF, "Tasks", "Top facility tasks")]),
    ("Schemes", [I(t, "Summary", n) for t, n in [(P, "Pension"), (RAMA, "Medical (RAMA)"), (CBHI, "Mutuelle"),
                                                  (MAT, "Maternity leave"), (OH, "Occupational hazards"), (EJS, "EjoHeza")]]),
    ("Platforms", [I(IMI, "What it is", "Imisanzu"), I(ISH, "What it is", "Ishema"), I(KWI, "What it is", "Kwivuza"),
                   I(EJD, "Summary", "EjoHeza platform"), I(IMI, "Open questions", "Product screenshots", M, "assets")]),
    ("Life moments", [I(IND, "Life moments", "Six moments")]),
    ("Impact and investment", [I(INV, "Headline figures (always print the date)", "AUM, return"),
                               I(INV, "Growth story (copy-ready)", "Growth story"),
                               I(INV, "Open questions", "Landmark photos", M, "assets")]),
    ("Story", [I(STO, "Summary", "S-10/S-11 pensioner videos (RSSB-published)"),
               I(STO, "Summary", "Press stories S-01–S-09", C, "Q-03")]),
    ("Latest updates", [I(NEWS, "Summary", "Dated milestones and news")]),
    ("Help", [I(CON, "Facts", "4044, 5006, email, HQ"), I(CON, "Gaps", "Branches and hours", M, "Q-02")]),
], ["/en/schemes", "/en/services", "/en/platforms", "/en/impact", "/en/help"] + AUDIENCES[:3] + MOMENTS,
    ["Dated member figure (Q-01)", "Branch list (Q-02)", "Product screenshots", "Pictograms", "Story consent (Q-03)"])

# ================================================================ SCHEMES
page("/en/schemes", "Schemes", "T16", "P1", "Schemes", [
    ("Everything here", [I(t, "Summary", n) for t, n in [(P, "Pension"), (RAMA, "Medical"), (CBHI, "Mutuelle"),
                                                          (MAT, "Maternity leave"), (OH, "Occupational hazards"), (EJS, "EjoHeza")]]),
    ("Featured", [I(FS, "Rates in force (December 2026)", "All rates in one table")]),
], SCHEMES + MOMENTS[:3])


def scheme(path, title, topic, numbers, who, get, contrib, howto, proof, law, faq_heading, links, gaps):
    page(path, title, "T2", "P1", "Schemes", [
        ("Hero", [I(topic, "Summary", "Benefit headline and sub")]),
        ("By the numbers", numbers),
        ("Who it's for", who),
        ("What you get", get),
        ("Contributions", contrib),
        ("How to", howto),
        ("Proof", proof),
        ("Legal basis and documents", law),
        ("FAQ", [I(FAQ, faq_heading, "Live FAQs, answers to rewrite", C)]),
        ("Keep exploring", [I(topic, "Related", "Related topics")]),
    ], links, gaps)


scheme("/en/schemes/pension", "Pension", P,
       [I(P, "Figures", "Contributions and benefits FY2025/26"), I(P, "Figures", "Pensioners and monthly payout", C, "Q-35"),
        I(P, "Figures", "Pension reserves (audited, OCR)", C)],
       [I(P, "Who it's for", "Who must join")],
       [I(P, "What you get", "Old-age pension and formula"), I(P, "What you get", "Minimum pension"),
        I(P, "What you get", "Invalidity pension"), I(P, "What you get", "Survivors' pension"),
        I(P, "Rules members often ask about", "Keep RAMA after retiring; returning to work"),
        I(P, "Rules members often ask about", "Early retirement", C, "Q-30"),
        I(P, "Rules members often ask about", "Lump-sum withdrawal cases", C, "Q-32"),
        I(P, "Voluntary pension", "Voluntary pension")],
       [I(P, "Contribution rates (in force)", "12% → 20% by 2030 (Order 086/01)"),
        I(P, "Contribution rates (in force)", "Why the reform (EN, RW, FR)")],
       [I(P, "How to apply", "How to apply"), I(P, "Documents", "Documents by pension type"),
        I(IND, "Tasks", "Life certificate, check contributions")],
       [I(SOC, "Videos the site can embed", "Meet Kankindi, Meet Pierre Celestin"),
        I(STO, "Summary", "S-08, S-09", C, "Q-03")],
       [I(LAW, "Legal library", "Law 05/2015 (text not read)", C, "Q-30"), I(LAW, "Legal library", "Order 086/01")],
       "Pension → [pension.md](schemes/pension.md)",
       ["/en/services/individuals/apply-old-age-pension", "/en/services/individuals/check-contributions",
        "/en/services/individuals/estimate-pension", "/en/services/individuals/join-voluntary-pension",
        "/en/impact/projects/pension-reform", "/en/platforms/imisanzu", "/en/life/retiring", "/en/pensioners"] + SCHEMES,
       ["Early-retirement age (Q-30)", "International-organisation staff rule (Q-31)", "Lump-sum cases (Q-32)",
        "Dated pensioner figures (Q-35, Q-07)", "Wrong rate in two official FAQs must not be copied"])

scheme("/en/schemes/medical", "Medical scheme (RAMA)", RAMA,
       [I(RAMA, "Figures", "Growth FY2024/25"), I(RAMA, "Figures", "Partner facilities", C, "Q-40"),
        I(RAMA, "Figures", "Records and practitioners", C, "Q-07")],
       [I(RAMA, "Who it's for", "Who is covered")],
       [I(RAMA, "What's covered", "Covered services"), I(RAMA, "Where", "Where you can be treated"),
        I(RAMA, "Digital services", "ePrescription"), I(RAMA, "Digital services", "Medicines at home (KASHA)")],
       [I(RAMA, "Contribution and co-payment", "15% contribution; 85/15 co-payment")],
       [I(EMP, "Tasks", "Join the medical scheme", C, "Q-41"), I(IND, "Tasks", "Use cover at a facility")],
       [I(SOC, "Videos the site can embed", "RSSB Connect EP1: RAMA explained")],
       [I(LAW, "Legal library", "Law 24/2001", R), I(LAW, "Guides, FAQs and forms", "Reimbursable medicines list", C, "Q-43")],
       "Medical (RAMA) → [medical-rama.md](schemes/medical-rama.md)",
       ["/en/services/employers/join-medical-scheme", "/en/services/individuals/use-cover-at-a-facility",
        "/en/services/individuals/medicines-at-home", "/en/impact/projects/eprescription-and-home-delivery",
        "/en/platforms/kwivuza", "/en/health-facilities"] + SCHEMES,
       ["Partner-facility and member counts (Q-40)", "7-employee rule (Q-41)", "Medicines list (Q-43)", "No RAMA member story"])

scheme("/en/schemes/mutuelle", "Mutuelle de Santé (CBHI)", CBHI,
       [I(CBHI, "Figures", "Coverage history"), I(CBHI, "Figures", "Beneficiaries", C, "Q-46"),
        I(CBHI, "Figures", "Facility counts", C, "Q-47")],
       [I(CBHI, "Who it's for", "Who can join; household rule"), I(CBHI, "Who it's for", "Foreigners", C, "Q-49")],
       [I(CBHI, "What you get", "Co-payment Rwf 200 / 10%"), I(CBHI, "What you get", "Services added in 2026")],
       [I(CBHI, "Contributions (year starting July 2026)", "2026 premium categories", C, "Q-45"),
        I(CBHI, "Contributions (year starting July 2026)", "Instalments"),
        I(CBHI, "Contributions (year starting July 2026)", "Employee 0.5% subsidy", C, "Q-48")],
       [I(CBHI, "How to join and pay", "How to join; channels and codes")],
       [I(STO, "Summary", "S-01–S-06 Mutuelle at 25", C, "Q-03"), I(CBHI, "Recognition", "ISSA 2019 award")],
       [I(LAW, "Legal library", "Law 03/2015"), I(LAW, "Legal library", "PM Order on premiums (Feb 2026)", M, "Q-45")],
       "Mutuelle (CBHI) → [cbhi-mutuelle.md](schemes/cbhi-mutuelle.md)",
       ["/en/services/individuals/join-and-pay-mutuelle", "/en/impact/projects/mutuelle-reform-2026",
        "/en/platforms/phone-and-ussd", "/en/life/having-a-baby", "/en/self-employed"] + SCHEMES,
       ["Premium order text and tiers (Q-45)", "Beneficiaries (Q-46)", "Story consent (Q-03)", "Is *876# RSSB's (Q-50)"])

scheme("/en/schemes/maternity-leave", "Maternity leave", MAT,
       [I(MAT, "Figures", "Members covered"), I(MAT, "Figures", "Monthly counters", C, "Q-53"),
        I(MAT, "Before and after going digital", "Before and after digital", C)],
       [I(MAT, "Who it's for", "Who it's for")],
       [I(MAT, "What you get", "14 weeks, 8 reimbursed; amount formula"),
        I(MAT, "What you get", "Complications, premature birth, stillbirth, mother's death"),
        I(MAT, "What you get", "Paid within 30 days")],
       [I(MAT, "Contribution", "0.6% (0.3 + 0.3)", C, "Q-52")],
       [I(MAT, "How employers claim (Ishema, since 10 Jan 2025)", "How employers claim; documents")],
       [I(STO, "Gaps: stories we don't have", "Maternity story", M, "Q-03")],
       [I(LAW, "Legal library", "Law 049/2024")],
       "Maternity leave → [maternity-leave.md](schemes/maternity-leave.md)",
       ["/en/services/employers/claim-maternity-leave", "/en/life/having-a-baby", "/en/platforms/ishema",
        "/en/employers"] + SCHEMES,
       ["Contribution rate (Q-52)", "Counter meaning (Q-53)", "A maternity story (Q-03)"])

scheme("/en/schemes/occupational-hazards", "Occupational hazards", OH,
       [I(OH, "Figures", "Reserves (audited, OCR)", C), I(OH, "Figures", "Monthly counters", C, "Q-07")],
       [I(OH, "Who it's for", "Who it's for"), I(OH, "What's covered", "Accidents, commuting, illness")],
       [I(OH, "What you get", "Temporary, partial, permanent benefits"), I(OH, "What you get", "Survivors' shares"),
        I(OH, "What you get", "Medical care")],
       [I(OH, "Contribution", "2% employer", C, "Q-36")],
       [I(OH, "How to claim", "How to claim"), I(OH, "How to claim", "Online status", C, "Q-55")],
       [I(STO, "Gaps: stories we don't have", "Work-injury story", M, "Q-03")],
       [I(LAW, "Legal library", "Legal base for OH", C, "Q-56")],
       "Occupational hazards → [occupational-hazards.md](schemes/occupational-hazards.md)",
       ["/en/services/individuals/declare-a-work-accident", "/en/services/employers/declare-a-work-accident",
        "/en/life/hurt-at-work", "/en/employers"] + SCHEMES,
       ["Salary base (Q-36)", "Fully online? (Q-55)", "Current law (Q-56)", "A work-injury story (Q-03)"])

scheme("/en/schemes/ejoheza", "EjoHeza long-term savings", EJS,
       [I(EJS, "Figures", "Members and savers (Dec 2025)"), I(EJS, "Figures", "Savings series (audited, OCR)", C),
        I(EJS, "Figures", "Site figures 4.8M / Rwf 69.8bn", C, "Q-61")],
       [I(EJS, "Who it's for", "Who can join (EN, RW, FR)")],
       [I(EJS, "What you get (current rules)", "Pension at 55; housing and education withdrawals"),
        I(EJS, "What you get (current rules)", "Life insurance and funeral; heirs, disability, emigration"),
        I(EJS, "What you get (current rules)", "Government incentives", C, "Q-64"),
        I(EJS, "Reform in progress (do not publish as current until enacted)", "2026 reform rules", C, "Q-62")],
       [I(EJS, "How it works", "Any amount, any time; ways to save")],
       [I(EJS, "How it works", "How to save (*506#, standing order, groups)")],
       [I(SOC, "Videos the site can embed", "Iteganyirize na EjoHeza EP1"), I(EJS, "History", "ISSA 2023 merit certificate"),
        I(LAW, "External publications about RSSB", "World Bank 'The Promise of Ejo Heza'")],
       [I(LAW, "Legal library", "Law 29/2017 and orders", C, "Q-63")],
       "EjoHeza → [ejoheza.md](schemes/ejoheza.md)",
       ["/en/services/individuals/save-with-ejoheza", "/en/services/individuals/claim-ejoheza-benefits",
        "/en/platforms/ejoheza", "/en/life/saving-on-your-own", "/en/self-employed", "/en/diaspora"] + SCHEMES,
       ["Dated members and savings (Q-61)", "Reform status (Q-62)", "Incentives (Q-64)", "Launch year (Q-60)", "A saver story (Q-03)"])

# ================================================================ SERVICES
page("/en/services", "All services", "T16", "P1", "Services", [
    ("Everything here", [I(IND, "Tasks", "Individual tasks"), I(EMP, "Tasks", "Employer tasks"), I(HF, "Tasks", "Facility tasks")]),
], AUDIENCES[:3] + ["/en/help"])


def svc(aud, slug, title, prio, topic, task_label, steps, before=None, scheme_path=None, platform=None, faq=None,
        gaps=(), related=()):
    path = f"/en/services/{aud}/{slug}"
    secs = [("Hero", [I(topic, "Tasks", task_label)])]
    if before:
        secs.append(("Before you start", before))
    secs.append(("Steps", steps))
    secs.append(("Other ways", [I(USSD, "Codes and lines", "USSD and phone lines"), I(CON, "Gaps", "Branches", M, "Q-02")]))
    if faq:
        secs.append(("FAQ", [I(FAQ, faq, "Related FAQs", C)]))
    links = [x for x in [scheme_path, platform, f"/en/{aud}", "/en/help"] if x] + list(related)
    page(path, title, "T3", prio, "Services", secs, links, list(gaps))


SHOT = lambda portal: I(f"digital/{portal}.md", "Open questions", f"{portal.capitalize()} screenshots for steps", M, "assets")
FQP = "Pension → [pension.md](schemes/pension.md)"
FQE = "Employers (Ishema) → [employers.md](services/employers.md)"

# individuals
svc("individuals", "get-rssb-number", "Get an RSSB number", "P1", IND, "Get an RSSB number",
    [I(IND, "Tasks", "Employer creates it in Ishema; voluntary members at a branch")], scheme_path="/en/schemes/pension",
    platform="/en/platforms/ishema", gaps=["Branch list (Q-02)"], related=["/en/life/starting-work"])
svc("individuals", "check-contributions", "Check my contributions", "P1", IND, "Check my contributions",
    [I(IMI, "Features", "By employer and year; alerts"), SHOT("imisanzu")], scheme_path="/en/schemes/pension",
    platform="/en/platforms/imisanzu", faq=FQP, gaps=["Imisanzu screenshots"],
    related=["/en/services/individuals/report-missing-contributions"])
svc("individuals", "report-missing-contributions", "Report missing contributions", "P2", IND,
    "Report missing contributions / merge RSSB numbers", [I(IND, "Tasks", "Imisanzu claim; ask past employer first", C)],
    scheme_path="/en/schemes/pension", platform="/en/platforms/imisanzu", gaps=["Full step list from Digital Factory"])
svc("individuals", "download-contribution-record", "Download a contribution record or certificate", "P1", IND,
    "Download a contribution record or pension certificate", [I(IMI, "Features", "Official, shareable report"), SHOT("imisanzu")],
    scheme_path="/en/schemes/pension", platform="/en/platforms/imisanzu", gaps=["Imisanzu screenshots"])
svc("individuals", "estimate-pension", "Estimate my pension", "P2", IND, "Estimate my pension",
    [I(IMI, "Features", "Public pension calculator")], scheme_path="/en/schemes/pension", platform="/en/platforms/imisanzu",
    related=["/en/life/retiring"])
svc("individuals", "apply-old-age-pension", "Apply for an old-age pension", "P1", IND, "Apply for an old-age pension",
    [I(P, "How to apply", "How to apply"), SHOT("imisanzu")], before=[I(P, "Documents", "Documents for old-age pension")],
    scheme_path="/en/schemes/pension", platform="/en/platforms/imisanzu", faq=FQP,
    gaps=["Early-retirement age (Q-30)", "Imisanzu screenshots"], related=["/en/life/retiring", "/en/pensioners"])
svc("individuals", "apply-survivors-pension", "Apply for a survivors' pension", "P1", IND, "Apply for a survivors' pension",
    [I(P, "How to apply", "Can start without signing in")], before=[I(P, "Documents", "Documents for survivors' pension")],
    scheme_path="/en/schemes/pension", platform="/en/platforms/imisanzu", faq=FQP, related=["/en/life/losing-a-loved-one"])
svc("individuals", "apply-invalidity-pension", "Apply for an invalidity pension", "P2", IND, "Apply for an invalidity pension",
    [I(P, "How to apply", "How to apply")], before=[I(P, "Documents", "Medical commission certificate")],
    scheme_path="/en/schemes/pension", platform="/en/platforms/imisanzu", faq=FQP)
svc("individuals", "keep-medical-cover-after-retiring", "Keep RAMA after retiring", "P2", IND, "Keep RAMA after retiring",
    [I(P, "Rules members often ask about", "7.5% of monthly pension")], scheme_path="/en/schemes/medical",
    platform="/en/platforms/imisanzu", related=["/en/life/retiring"])
svc("individuals", "life-certificate", "Submit your yearly life certificate", "P1", IND, "Submit the yearly life certificate",
    [I(P, "How to apply", "Irembo → Imisanzu checks automatically; each January")], scheme_path="/en/schemes/pension",
    platform="/en/platforms/imisanzu", related=["/en/pensioners"])
svc("individuals", "join-voluntary-pension", "Join the voluntary pension", "P2", IND, "Join the voluntary pension",
    [I(P, "Voluntary pension", "12% of a chosen salary")], scheme_path="/en/schemes/pension",
    platform="/en/platforms/imisanzu", related=["/en/self-employed", "/en/life/saving-on-your-own"])
svc("individuals", "declare-a-work-accident", "Declare a work accident or illness", "P2", IND,
    "Declare a work accident or illness", [I(OH, "How to claim", "How to claim")], scheme_path="/en/schemes/occupational-hazards",
    platform="/en/platforms/imisanzu", gaps=["Fully online? (Q-55)"], related=["/en/life/hurt-at-work"])
svc("individuals", "update-details", "Update my details", "P2", IND, "Update my details (phone, bank, profile)",
    [I(IND, "Tasks", "Imisanzu or branch; wrong numbers → *125#")], platform="/en/platforms/imisanzu")
svc("individuals", "share-data-with-bank", "Share my contribution data with a bank", "P3", IND,
    "Share my contribution data with a bank", [I(IMI, "Features", "Consent-based, valid 1 month")],
    platform="/en/platforms/imisanzu")
svc("individuals", "join-and-pay-mutuelle", "Join and pay for Mutuelle", "P1", IND, "Join Mutuelle and pay",
    [I(CBHI, "How to join and pay", "Channels and codes; instalments")],
    before=[I(CBHI, "Contributions (year starting July 2026)", "Your category and amount", C, "Q-45")],
    scheme_path="/en/schemes/mutuelle", platform="/en/platforms/phone-and-ussd",
    faq="Mutuelle (CBHI) → [cbhi-mutuelle.md](schemes/cbhi-mutuelle.md)", gaps=["Premium tiers (Q-45)", "*876# (Q-50)"])
svc("individuals", "use-cover-at-a-facility", "Use RAMA or Mutuelle at a facility", "P2", IND,
    "Use RAMA or Mutuelle at a facility", [I(KWI, "Who uses it, and for what", "Checked by national ID or RSSB number")],
    scheme_path="/en/schemes/medical", platform="/en/platforms/kwivuza")
svc("individuals", "medicines-at-home", "Get medicines delivered at home", "P3", IND, "Get medicines delivered at home (RAMA)",
    [I(RAMA, "Digital services", "KASHA app, WhatsApp, *911#, 9111")], scheme_path="/en/schemes/medical",
    related=["/en/impact/projects/eprescription-and-home-delivery"])
svc("individuals", "save-with-ejoheza", "Open an EjoHeza account and save", "P1", IND,
    "Open an EjoHeza account and save (self, child, diaspora)", [I(EJS, "How it works", "ejoheza.rssb.rw, *506#")],
    scheme_path="/en/schemes/ejoheza", platform="/en/platforms/ejoheza",
    faq="EjoHeza → [ejoheza.md](schemes/ejoheza.md)", gaps=["EjoHeza screenshots"],
    related=["/en/life/saving-on-your-own", "/en/diaspora"])
svc("individuals", "claim-ejoheza-benefits", "Claim EjoHeza benefits", "P2", IND,
    "Claim EjoHeza benefits, or life insurance for a deceased member", [I(EJD, "Summary", "Public claim flow for heirs", C)],
    scheme_path="/en/schemes/ejoheza", platform="/en/platforms/ejoheza", gaps=["Benefit detail pages unreachable; reform (Q-62)"],
    related=["/en/life/losing-a-loved-one"])

# employers
svc("employers", "register-your-business", "Register your business", "P1", EMP, "Register the business with RSSB",
    [I(ISH, "Features", "Sign up with the company matricule number"), SHOT("ishema")], platform="/en/platforms/ishema",
    faq=FQE, gaps=["Ishema screenshots"])
svc("employers", "create-rssb-numbers", "Create RSSB numbers for new employees", "P1", EMP,
    "Create RSSB numbers for new employees", [I(ISH, "Features", "National ID mapped to RSSB number")],
    platform="/en/platforms/ishema", related=["/en/life/starting-work"])
svc("employers", "declare-contributions", "Declare contributions", "P1", EMP, "Declare contributions and PAYE monthly",
    [I(ISH, "Features", "Upload payroll once; one declaration for all schemes"), SHOT("ishema"),
     I(SOC, "Videos the site can embed", "Declaration tutorial (RW)")], platform="/en/platforms/ishema", faq=FQE,
    gaps=["Monthly deadline (Q-77)", "Ishema screenshots"])
svc("employers", "pay-contributions", "Pay contributions", "P1", EMP, "Pay contributions",
    [I(EMP, "Payment channels", "Banks, internet banking, mobile money"),
     I(EMP, "Tasks", "Pension and OH paid separately from Nov 2026")], platform="/en/platforms/ishema", faq=FQE)
svc("employers", "contribution-rates", "Employer contribution rates", "P1", EMP, "Know the rates",
    [I(FS, "Rates in force (December 2026)", "All employer rates", C, "Q-36, Q-48, Q-52")],
    related=SCHEMES[:5], gaps=["OH base (Q-36)", "CBHI 0.5% (Q-48)", "Maternity 0.6% (Q-52)"])
svc("employers", "compliance-status", "Check your contribution history and compliance", "P2", EMP,
    "See contribution history and compliance status", [I(ISH, "Features", "Compliant / non-filer / non-payer")],
    platform="/en/platforms/ishema")
svc("employers", "clearance-certificate", "Get a clearance certificate", "P1", EMP, "Get a clearance certificate",
    [I(ISH, "Features", "Request, view, print")], platform="/en/platforms/ishema")
svc("employers", "claim-maternity-leave", "Claim maternity leave reimbursement", "P1", EMP,
    "Claim maternity leave reimbursement", [I(MAT, "How employers claim (Ishema, since 10 Jan 2025)", "Steps; paid within 30 days")],
    before=[I(MAT, "How employers claim (Ishema, since 10 Jan 2025)", "Documents")], scheme_path="/en/schemes/maternity-leave",
    platform="/en/platforms/ishema", faq="Maternity leave → [maternity-leave.md](schemes/maternity-leave.md)",
    related=["/en/life/having-a-baby"])
svc("employers", "declare-a-work-accident", "Declare a work accident (employers)", "P2", EMP,
    "Declare a work accident; claim OH reimbursement", [I(OH, "How to claim", "How to claim")],
    scheme_path="/en/schemes/occupational-hazards", platform="/en/platforms/ishema")
svc("employers", "join-medical-scheme", "Join the medical scheme (RAMA)", "P2", EMP, "Join the medical scheme (RAMA)",
    [I(RAMA, "Who it's for", "Private employer joining", C, "Q-41")], scheme_path="/en/schemes/medical", gaps=["7-employee rule (Q-41)"])
svc("employers", "manage-users", "Add colleagues to Ishema", "P3", EMP, "Add colleagues as system users",
    [I(SOC, "Videos the site can embed", "Add a colleague tutorial (RW)")], platform="/en/platforms/ishema")
svc("employers", "public-employers", "Public employers", "P3", EMP, "Public employers",
    [I(ISH, "Integrations", "IPPIS, IFMIS, BNR")], platform="/en/platforms/ishema")
svc("employers", "audits", "Prepare for an RSSB audit", "P3", EMP, "Prepare for an RSSB audit",
    [I(EMP, "Tasks", "How employers are selected", C)], gaps=["Public wording to confirm"])
svc("employers", "arrears-and-penalties", "Arrears and penalties", "P2", EMP, "Arrears and penalties",
    [I(P, "Figures", "Employer enforcement")], related=["/en/services/employers/pay-contributions"])

# health facilities
svc("health-facilities", "become-a-partner", "Become an RSSB partner facility", "P1", HF, "Become an RSSB partner (RAMA and/or CBHI)",
    [I(HF, "Partner application steps", "Partner application steps")], platform="/en/platforms/kwivuza",
    gaps=["Kwivuza screenshots"])
svc("health-facilities", "check-eligibility", "Check patient eligibility", "P1", HF, "Check patient eligibility",
    [I(KWI, "Who uses it, and for what", "National ID or RSSB member ID"), SHOT("kwivuza")], platform="/en/platforms/kwivuza")
svc("health-facilities", "visits-and-vouchers", "Record visits and vouchers", "P2", HF, "Record visits and vouchers; discharge",
    [I(KWI, "Who uses it, and for what", "Cashier role")], platform="/en/platforms/kwivuza")
svc("health-facilities", "eprescription", "Write ePrescriptions", "P2", HF, "Write ePrescriptions",
    [I(KWI, "Who uses it, and for what", "Doctor role; since Oct 2025")], platform="/en/platforms/kwivuza",
    related=["/en/impact/projects/eprescription-and-home-delivery"])
svc("health-facilities", "dispense-medicines", "Dispense medicines", "P3", HF, "Dispense medicines",
    [I(KWI, "Who uses it, and for what", "Pharmacist role")], platform="/en/platforms/kwivuza")
svc("health-facilities", "invoice-rssb", "Invoice RSSB", "P2", HF, "Invoice RSSB at month end",
    [I(KWI, "Who uses it, and for what", "Accountant role"), I(HF, "Figures", "Reimbursement time (23 days)")],
    platform="/en/platforms/kwivuza")
svc("health-facilities", "add-practitioners", "Add practitioners", "P3", HF, "Add practitioners",
    [I(KWI, "Who uses it, and for what", "Admin role")], platform="/en/platforms/kwivuza")
svc("health-facilities", "get-support", "Get support", "P2", HF, "Get support",
    [I(HF, "Tasks", "Freshdesk help centre and guides", C, "Q-75")], platform="/en/platforms/kwivuza",
    gaps=["Public help URL (Q-75)"])

# ================================================================ AUDIENCES


def audience(path, title, prio, hero_topic, tasks, schemes, platform_items, proof, links, gaps, extra=()):
    secs = [("Hero", [I(hero_topic, "Summary", "Audience headline and sub")]), ("Top tasks", tasks),
            ("Schemes that cover you", schemes)]
    if platform_items:
        secs.append(("Your platform", platform_items))
    secs.append(("Proof", proof))
    secs.append(("Updates for you", [I(NEWS, "Summary", "Filtered news")]))
    secs += list(extra)
    page(path, title, "T4", prio, "Audiences", secs, links + [a for a in AUDIENCES[:3] if a != path], gaps)


audience("/en/individuals", "For individuals and members", "P1", IND, [I(IND, "Tasks", "21 tasks")],
         [I(t, "Summary", n) for t, n in [(P, "Pension"), (RAMA, "RAMA"), (CBHI, "Mutuelle"), (EJS, "EjoHeza")]],
         [I(IMI, "What it is", "Imisanzu"), SHOT("imisanzu")],
         [I(STO, "Summary", "S-08 retired professor on Imisanzu", C, "Q-03")],
         ["/en/platforms/imisanzu"] + MOMENTS, ["Story consent (Q-03)", "Imisanzu screenshots"])
audience("/en/employers", "For employers", "P1", EMP, [I(EMP, "Tasks", "Employer tasks")],
         [I(t, "Summary", n) for t, n in [(P, "Pension"), (RAMA, "RAMA"), (MAT, "Maternity"), (OH, "OH")]],
         [I(ISH, "What it is", "Ishema"), I(ISH, "Before Ishema (the problem)", "23 steps → 2"), SHOT("ishema")],
         [I(STO, "Summary", "S-07 first employer on Ishema", C, "Q-03"), I(SOC, "Videos the site can embed", "Introducing Ishema")],
         ["/en/platforms/ishema", "/en/services/employers/contribution-rates"],
         ["Deadline (Q-77)", "Rates (Q-36, Q-48, Q-52)", "Ishema screenshots"],
         [("FAQ", [I(EMP, "Ishema and RRA", "Ishema vs RRA eTax")])])
audience("/en/health-facilities", "For health facilities", "P1", HF, [I(HF, "Tasks", "Facility tasks")],
         [I(RAMA, "For health facilities", "RAMA"), I(CBHI, "Summary", "Mutuelle")],
         [I(KWI, "What it is", "Kwivuza"), I(KWI, "Before Kwivuza", "Paper claims, 80 days", C), SHOT("kwivuza")],
         [I(STO, "Gaps: stories we don't have", "Facility story", M, "Q-03")],
         ["/en/platforms/kwivuza", "/en/services/health-facilities/become-a-partner"],
         ["Facility story (Q-03)", "Facilities live and payment time (Q-72)", "Kwivuza screenshots"])
audience("/en/pensioners", "For pensioners", "P2", P,
         [I(IND, "Tasks", "Life certificate, keep RAMA, returning to work, survivors")],
         [I(P, "What you get", "Pension"), I(RAMA, "Summary", "RAMA after retiring")], [],
         [I(SOC, "Videos the site can embed", "Meet Kankindi; Meet Pierre Celestin"), I(CSR, "Facts", "Pensioners' beekeeping")],
         ["/en/life/retiring", "/en/services/individuals/life-certificate"], ["Pensioner figures (Q-35)"])
audience("/en/self-employed", "For the self-employed and informal sector", "P2", EJS,
         [I(IND, "Tasks", "EjoHeza, voluntary pension, Mutuelle")],
         [I(EJS, "Summary", "EjoHeza"), I(P, "Voluntary pension", "Voluntary pension"), I(CBHI, "Summary", "Mutuelle")],
         [I(EJD, "Summary", "EjoHeza platform")], [I(STO, "Gaps: stories we don't have", "Saver story", M, "Q-03")],
         ["/en/life/saving-on-your-own", "/en/platforms/ejoheza"], ["Saver story (Q-03)", "EjoHeza figures (Q-61)"])
audience("/en/diaspora", "For Rwandans abroad", "P3", EJS, [I(IND, "Tasks", "EjoHeza diaspora saving")],
         [I(EJS, "Who it's for", "Diaspora members")], [I(EJD, "Summary", "Save from anywhere")], [],
         ["/en/schemes/ejoheza"], ["Diaspora rules beyond EjoHeza (pension transfer, voluntary pension abroad) not collected",
                                   "Diaspora story"], )

# ================================================================ LIFE MOMENTS


def moment(slug, title, covers, todo, gaps, story=None):
    secs = [("Hero", [I(IND, "Life moments", title)]), ("What RSSB covers", covers), ("What to do, in order", todo)]
    secs.append(("A story", [story] if story else [I(STO, "Gaps: stories we don't have", "Story for this moment", M, "Q-03")]))
    page(f"/en/life/{slug}", title, "T6", "P2", "Life moments", secs, [m for m in MOMENTS if not m.endswith(slug)] + ["/en/help"], gaps)


moment("starting-work", "Starting work", [I(P, "Who it's for", "Pension"), I(RAMA, "Who it's for", "RAMA"),
                                          I(OH, "Who it's for", "OH")],
       [I(IND, "Tasks", "Get an RSSB number; check contributions")], ["A first-job story"])
moment("having-a-baby", "Having a baby", [I(MAT, "What you get", "Maternity leave"), I(CBHI, "Who it's for", "Newborn cover")],
       [I(MAT, "How employers claim (Ishema, since 10 Jan 2025)", "Employer claims; mother's rights")], ["Maternity story (Q-03)"])
moment("hurt-at-work", "Hurt at work", [I(OH, "What's covered", "Occupational hazards")],
       [I(OH, "How to claim", "Declare and claim")], ["Work-injury story (Q-03)", "Fully online? (Q-55)"])
moment("saving-on-your-own", "Saving on your own", [I(EJS, "Summary", "EjoHeza"), I(P, "Voluntary pension", "Voluntary pension")],
       [I(EJS, "How it works", "Open an account; save")], ["Saver story (Q-03)"])
moment("retiring", "Retiring", [I(P, "What you get", "Pension"), I(P, "Rules members often ask about", "Keep RAMA")],
       [I(IND, "Tasks", "Estimate; apply; keep RAMA; life certificate")], ["Retirement ages (Q-30)"],
       story=I(SOC, "Videos the site can embed", "Meet Kankindi (RSSB video)"))
moment("losing-a-loved-one", "Losing a loved one", [I(P, "What you get", "Survivors' pension"),
                                                    I(EJS, "What you get (current rules)", "EjoHeza heirs and life insurance"),
                                                    I(OH, "What you get", "OH survivors")],
       [I(IND, "Tasks", "Survivors' pension; EjoHeza claim")], ["Sensitive tone: no story needed"],
       story=I(STO, "Story ideas", "No story by design", R))

# ================================================================ PLATFORMS
page("/en/platforms", "Online platforms", "T16", "P1", "Platforms", [
    ("Everything here", [I(IMI, "What it is", "Imisanzu"), I(ISH, "What it is", "Ishema"), I(KWI, "What it is", "Kwivuza"),
                         I(EJD, "Summary", "EjoHeza"), I(USSD, "Summary", "Phone and USSD")]),
    ("Featured", [I(NEWS, "Summary", "Ishema launch May 2025: zero paper, zero trip")]),
], PLATFORMS + ["/en/platforms/digital-transformation"])


def platform(slug, title, topic, numbers, before, features, uses, timeline, proof, help_, gaps, links):
    page(f"/en/platforms/{slug}", title, "T5", "P1", "Platforms", [
        ("Hero", [I(topic, "Summary", "Promise and sub"), I(topic, "Open questions", "Hero screenshot", M, "assets")]),
        ("By the numbers", numbers), ("Before and after", before), ("Features", features),
        ("How people use it", uses), ("Timeline", timeline), ("Proof", proof), ("Help and tutorials", help_),
    ], links + [p for p in PLATFORMS if not p.endswith(slug)], gaps)


platform("imisanzu", "Imisanzu — member portal", IMI,
         [I(IMI, "Figures", "Pilot figures"), I(IMI, "Figures", "User count", C, "Q-70")],
         [I(IMI, "The problem it solved", "Before Imisanzu")], [I(IMI, "Features", "Features"), I(IMI, "What it is", "Ready copy, taglines")],
         [I(IND, "Tasks", "Member tasks done in Imisanzu")], [I(IMI, "Timeline", "Launch 31 Jan 2023 → online pensions", C, "Q-33")],
         [I(STO, "Summary", "S-08", C, "Q-03")], [I(USSD, "Gaps", "Imisanzu USSD", M, "Q-76")],
         ["User count (Q-70)", "Online-pension date (Q-33)", "Screenshots", "Demo video"],
         ["/en/individuals", "/en/schemes/pension"])
platform("ishema", "Ishema — employer portal", ISH,
         [I(ISH, "Figures", "Figures"), I(ISH, "Figures", "Current employer count", C, "Q-71")],
         [I(ISH, "Before Ishema (the problem)", "23 manual steps → 2")], [I(ISH, "Features", "Features")],
         [I(EMP, "Tasks", "Employer tasks done in Ishema")], [I(ISH, "Timeline", "Built from July 2021; launch May 2025")],
         [I(STO, "Summary", "S-07", C, "Q-03"), I(SOC, "Videos the site can embed", "Introducing Ishema")],
         [I(SOC, "Videos the site can embed", "Ishema tutorials (RW, ~60k views)")],
         ["Employer count (Q-71)", "Screenshots", "English subtitles for tutorials"],
         ["/en/employers"])
platform("kwivuza", "Kwivuza — health facility portal", KWI,
         [I(KWI, "Figures", "Facilities and claims", C, "Q-72"), I(HF, "Figures", "Reimbursement time (23 days)")],
         [I(KWI, "Before Kwivuza", "Paper claims; 80 days → 15", C)], [I(KWI, "What it is", "IHBS, roles and functions")],
         [I(HF, "Tasks", "Facility tasks done in Kwivuza")], [I(KWI, "Timeline", "1 Apr 2023 → ePrescription Oct 2025")],
         [I(KWI, "Research and recognition", "Capitation paper")], [I(HF, "Tasks", "Support", C, "Q-75")],
         ["Facilities live, claims volume (Q-72)", "Screenshots", "Demo video", "Facility story"],
         ["/en/health-facilities"])
platform("ejoheza", "EjoHeza — savings platform", EJD,
         [I(EJS, "Figures", "Members and savers (Dec 2025)"), I(EJS, "Figures", "Site figures", C, "Q-61")],
         [I(EJS, "Summary", "Saving for the informal sector", C)], [I(EJD, "Summary", "Site, app, calculator")],
         [I(IND, "Tasks", "Save; claim")], [I(EJS, "History", "Launch year", C, "Q-60")],
         [I(SOC, "Videos the site can embed", "EjoHeza series EP1")], [I(EJS, "Contacts", "Toll-free 5006")],
         ["Figures (Q-61)", "Launch year (Q-60)", "Screenshots"], ["/en/schemes/ejoheza", "/en/self-employed"])
page("/en/platforms/phone-and-ussd", "Phone and USSD", "T5", "P2", "Platforms", [
    ("Codes and lines", [I(USSD, "Codes and lines", "*506#, *909#, *876#, 4044, 5006"), I(USSD, "Gaps", "Imisanzu code", M, "Q-76")]),
    ("Mobile apps", [I(APPS, "Facts", "No RSSB app published"), I(APPS, "Open questions", "App plans", C, "Q-73")]),
], PLATFORMS[:4] + ["/en/help"], ["*876# ownership (Q-50)", "Imisanzu USSD (Q-76)", "App plans (Q-73)"])
page("/en/platforms/digital-transformation", "Digital transformation", "T8", "P2", "Platforms", [
    ("Hero", [I(ABT, "Organisation", "Digital Factory")]),
    ("What changes for you", [I(IMP, "Faster, simpler service (digital)", "Speed figures")]),
    ("Timeline", [I(NEWS, "Summary", "Imisanzu 2023, Kwivuza 2023, Ishema 2025, ePrescription 2025, KASHA 2026")]),
    ("Figures", [I(IMP, "Faster, simpler service (digital)", "15 days instead of 80; 23 steps → 2")]),
    ("Beyond Rwanda", [I(ISH, "Beyond Rwanda", "Brochure copy (draft)", C), I(PART, "Peers learning from Rwanda", "Kano State delegation")]),
], PLATFORMS[:4] + ["/en/about"], ["Environmental figures (C-05)", "Approval to talk about 'beyond Rwanda'"])

# ================================================================ IMPACT
page("/en/impact", "Impact", "T16", "P1", "Impact", [
    ("Everything here", [I(IMP, "Summary", "Money to members, health, speed, savings, trust, economy")]),
    ("Featured", [I(IMP, "Trust", "First unqualified audit opinion")]),
], ["/en/impact/key-figures", "/en/impact/investment", "/en/impact/stories", "/en/impact/community"])
page("/en/impact/key-figures", "Key figures", "T17", "P1", "Impact", [
    ("Headline figures", [I(FS, "Headline figures (latest)", "Latest values with year and source", C, "Q-01")]),
    ("Over time", [I(FS, "Money by year (Frw bn, financial years ending 30 June)", "Money by year (OCR, check)", C),
                   I(FS, "Return on investment by year", "Return by year"), I(FS, "Coverage over time", "Coverage over time")]),
    ("Not for publication", [I(FS, "Do not publish (unverified or wrong)", "Excluded figures")]),
], ["/en/impact", "/en/publications"], ["Member count definition (Q-01)", "FY2024/25 audited statements (Q-83)", "NPS permission (Q-12)"])
page("/en/impact/investment", "Investment", "T9", "P1", "Investment", [
    ("By the numbers", [I(INV, "Headline figures (always print the date)", "AUM June 2026; return by year"),
                        I(INV, "Headline figures (always print the date)", "Portfolio company count", C, "Q-20")]),
    ("Growth story", [I(INV, "Growth story (copy-ready)", "Growth and turnaround")]),
    ("Where the money is", [I(INV, "Where the money is", "Allocation by asset class", C, "Q-23"),
                            I(INV, "Where the money is", "Equity by sector (current)", M, "Q-23")]),
    ("Portfolio", [I(INV, "Portfolio (public information only)", "Sourced companies and projects")]),
    ("Landmark projects", [I(INV, "Portfolio (public information only)", "KCC, Vision City, Heza Estate, golf course"),
                           I(INV, "Open questions", "Landmark photos", M, "assets")]),
    ("How we invest", [I(INV, "How RSSB invests", "Process"), I(LAW, "Strategy and policy", "Investment Policy Statement 2020")]),
    ("Governance and trust", [I(INV, "Questions the site should expect", "Deal approval", M, "Q-27")]),
    ("Latest investment news", [I(NEWS, "Summary", "2026 acquisitions")]),
], ["/en/impact/investment/portfolio", "/en/impact/investment/how-we-invest", "/en/about/governance-and-trust"],
    ["Company list and stakes (Q-20)", "Allocation (Q-23)", "Deal governance (Q-27)", "300,000 jobs claim (Q-25)", "Photos"])
page("/en/impact/investment/how-we-invest", "How we invest", "T9", "P2", "Investment", [
    ("How we invest", [I(INV, "How RSSB invests", "Process"), I(INV, "Facts", "2026 investment focus")]),
    ("Policy", [I(LAW, "Strategy and policy", "Investment Policy Statement 2020")]),
], ["/en/impact/investment"], ["Deal governance (Q-27)"])
page("/en/impact/investment/portfolio", "Portfolio", "T9", "P1", "Investment", [
    ("Portfolio by sector", [I(INV, "Portfolio (public information only)", "Companies with sector, position, since"),
                             I(INV, "Portfolio (public information only)", "Other named holdings with stakes", M, "Q-20")]),
], ["/en/impact/investment"], ["Stakes in BK Group, MTN Rwanda, Bralirwa… (Q-20)", "Logos"])

COMPANIES = [("inyange", "Inyange Industries", "P2", C, ["Confirm 100% (Q-21)"]), ("ruliba-clays", "Ruliba Clays", "P2", R, []),
             ("bk-general-insurance", "BK General Insurance", "P2", R, []), ("sonarwa", "SONARWA General and Life", "P3", C, ["Stake to verify"]),
             ("ultimate-developers", "Ultimate Developers Ltd", "P3", R, []), ("kigali-golf-course", "Kigali Golf Course", "P3", R, []),
             ("kigali-convention-centre", "Kigali Convention Centre", "P2", R, []), ("vision-city", "Vision City", "P2", R, []),
             ("heza-estate", "Heza Estate", "P2", R, []), ("kigali-green-complex", "Kigali Green Complex", "P3", C, ["Do not feature until confirmed (Q-24)"]),
             ("zipline", "Zipline", "P2", R, ["Stake not public"]), ("katapult-africa", "Katapult Africa Seed Fund", "P3", R, []),
             ("virunga-africa-fund", "Virunga Africa Fund I", "P3", R, []), ("rwanda-sme-growth-fund", "Rwanda SME Growth Fund", "P2", R, ["Same as the Rwf 30bn SME fund? (Q-28)"]),
             ("kigali-electric-buses", "Kigali electric buses", "P3", R, [])]
for slug, name, prio, st, g in COMPANIES:
    page(f"/en/impact/investment/portfolio/{slug}", name, "T9", prio, "Investment", [
        ("Company", [I(INV, "Portfolio (public information only)", name, st)]),
        ("In the news", [I(NEWS, "Summary", f"{name} news")]),
        ("Visuals", [I(INV, "Open questions", "Logo and photo", M, "assets")]),
    ], ["/en/impact/investment/portfolio", "/en/impact/investment"], g + ["Logo/photo"])

for slug, title, items, gaps in [
    ("pension-reform", "Pension reform 2025–2030", [I(P, "Contribution rates (in force)", "12% → 20% path; why"),
                                                    I(LAW, "Legal library", "Order 086/01")], ["Plain-language 'what it means for my payslip' example"]),
    ("mutuelle-reform-2026", "Mutuelle reform 2026", [I(CBHI, "Contributions (year starting July 2026)", "Categories, instalments", C, "Q-45"),
                                                      I(CBHI, "What you get", "Services added in 2026")], ["Premium order (Q-45)"]),
    ("eprescription-and-home-delivery", "ePrescription and medicines at home", [I(RAMA, "Digital services", "ePrescription; KASHA")], []),
    ("maternity-law-2024", "The 2024 maternity law", [I(MAT, "Legal basis", "Law 049/2024"), I(MAT, "What you get", "What changed")], []),
]:
    page(f"/en/impact/projects/{slug}", title, "T8", "P2", "Impact", [
        ("What changed and why", items), ("In the news", [I(NEWS, "Summary", "Related news")]),
    ], ["/en/impact", "/en/news"], gaps)

page("/en/impact/stories", "Stories", "T7", "P2", "Impact", [
    ("Stories", [I(STO, "Summary", "S-10–S-13 RSSB-published: ready"), I(STO, "Summary", "S-01–S-09 press stories", C, "Q-03"),
                 I(STO, "Gaps: stories we don't have", "Maternity, work-injury, saver, facility stories", M, "Q-03")]),
], ["/en/impact", "/en/schemes"], ["Consent (Q-03)", "4 missing story types", "Portraits"],
    collection={"path": "/en/impact/stories/[slug]", "count": 13, "note": "4 ready now, 9 after consent"})
page("/en/impact/community", "Community", "T8", "P3", "Impact", [
    ("Community", [I(CSR, "Facts", "Kwibuka, blood drive 2021, beekeeping, youth basketball, district trophies, member education"),
                   I(CSR, "Gaps", "Recent community giving 2025–26", M)]),
    ("Videos", [I(SOC, "Videos the site can embed", "Kwibuka 30–32")]),
], ["/en/impact", "/en/about"], ["Recent community work"])

# ================================================================ RESOURCES
page("/en/news", "News and updates", "T10", "P1", "Resources", [
    ("Feed", [I(NEWS, "Summary", "54 confirmed milestones; 13 recovered articles"),
              I(LAW, "Announcements and press releases", "Press releases"), I(NEWS, "Summary", "Old news to recover", M, "C-40")]),
], ["/en/publications", "/en/impact"], ["Who publishes news in the CMS", "301 redirects for old URLs (Q-84)"],
    collection={"path": "/en/news/[slug]", "count": 67, "note": "Timeline items + recovered articles"})
page("/en/publications", "Publications", "T11", "P1", "Resources", [
    ("Featured", [I(LAW, "Financial statements and annual reports", "Financial statements FY2019/20–FY2023/24", C, "Q-83"),
                  I(LAW, "Financial statements and annual reports", "FY2024/25 statements", M, "Q-83")]),
    ("Library", [I(LAW, "Financial statements and annual reports", "Annual reports 2012–2019 (archive)", C),
                 I(LAW, "Strategy and policy", "Strategic Plan 2020–25; policies"),
                 I(LAW, "Guides, FAQs and forms", "Guides, booklets, forms", C, "Q-83"),
                 I(LAW, "External publications about RSSB", "World Bank report")]),
], ["/en/publications/laws", "/en/impact/key-figures"], ["Every file hosted by RSSB, not a personal OneDrive (Q-83)",
                                                         "Narrative annual report (Q-08)", "Strategy 2026– (Q-10)"],
    collection={"path": "/en/publications/[slug]", "count": 39, "note": "Current publications list"})
page("/en/publications/laws", "Laws and regulations", "T11", "P1", "Resources", [
    ("Laws view", [I(LAW, "Legal library", "Laws in force, text read"), I(LAW, "Legal library", "Laws and orders to check", C),
                   I(LAW, "Legal library", "Repealed and historic laws"), I(LAW, "Legal library", "Beekeepers' order", C, "Q-80")]),
], SCHEMES + ["/en/publications"], ["Texts of 05/2015, 29/2017, 003/2016 (Q-30, Q-63)", "Feb 2026 premium order (Q-45)", "Legal sign-off (Q-85)"])
page("/en/videos", "Videos", "T10", "P3", "Resources", [
    ("Videos", [I(SOC, "Videos the site can embed", "Tutorials, explainers, stories"),
                I(SOC, "Observations", "English subtitles", M)]),
], ["/en/platforms/ishema", "/en/impact/stories"], ["English subtitles"])
page("/en/help", "Help centre", "T12", "P1", "Resources", [
    ("Topics", [I(FAQ, "Summary", "58 live questions by scheme", C), I(FAQ, "Languages", "70 archived FAQ pages to recover", M, "C-40")]),
    ("Contact", [I(CON, "Facts", "4044, 5006, email, HQ"), I(CON, "Gaps", "Live chat", M, "Q-75")]),
], ["/en/contact"] + SCHEMES, ["FAQ answers rewritten from corrected rules", "Help centre ownership (Q-75)"],
    collection={"path": "/en/help/[topic]", "count": 8, "note": "One topic per scheme/audience"})
page("/en/contact", "Contact us", "T12", "P1", "Resources", [
    ("Channels", [I(CON, "Facts", "Toll-free lines, phones, HQ, Gasabo centre, socials"), I(CON, "Facts", "Office emails", C)]),
    ("Branches", [I(CON, "Gaps", "Branches and hours", M, "Q-02")]),
    ("Complaints", [I(CON, "Gaps", "Complaints and feedback route", M, "Q-02")]),
], ["/en/help", "/en/about/governance-and-trust"], ["Branches and hours (Q-02)", "Complaints route (Q-02)"])
page("/en/search", "Search", "T12", "P1", "Resources", [("Search", [I(IND, "What people come to the site for", "Popular searches")])],
     ["/en/help"])

# ================================================================ ABOUT
page("/en/about", "About RSSB", "T13", "P1", "About", [
    ("Who we are", [I(ABT, "Who we are", "2010 merger, 62+ years"), I(ABT, "Who we are", "Mission", C, "Q-13"),
                    I(ABT, "Who we are", "Vision, values (ICARE)")]),
    ("What we do (in law)", [I(ABT, "What RSSB does (in law)", "Law 009/2021")]),
    ("By the numbers", [I(FS, "Headline figures (latest)", "4 dated figures", C, "Q-01")]),
    ("Strategy", [I(ABT, "Strategy", "Strategy 2020–25 and results"), I(ABT, "Open questions", "Strategy 2026–", M, "Q-10")]),
    ("Videos", [I(SOC, "Videos the site can embed", "CEO member message")]),
], ["/en/about/history", "/en/about/leadership", "/en/about/governance-and-trust", "/en/about/partnerships", "/en/careers"],
    ["Mission wording (Q-13)", "Strategy 2026– (Q-10)", "HQ/people photos"])
page("/en/about/history", "Our history", "T13", "P2", "About", [
    ("Timeline", [I(ABT, "History", "1962 → 1974 → 2001 → 2010 → 2021"), I(NEWS, "Summary", "Milestones")]),
], ["/en/about", "/en/news"], ["Archive photos"])
page("/en/about/leadership", "Leadership and board", "T13", "P1", "About", [
    ("Leadership", [I(ABT, "Leadership (rssb.rw, read 2026-12-02)", "8 bios", C, "Q-04")]),
    ("Board", [I(ABT, "Board (rssb.rw, read 2026-12-02)", "7 members", C, "Q-04")]),
], ["/en/about", "/en/about/governance-and-trust"], ["Name spellings and current board (Q-04)", "Leadership photos"])
page("/en/about/governance-and-trust", "Governance and trust", "T15", "P1", "About", [
    ("Proof", [I(ABT, "Governance and trust", "Audit opinion, governance"), I(IMP, "Trust", "First unqualified opinion")]),
    ("Data protection", [I(ABT, "Governance and trust", "Data protection and DPO")]),
    ("Policies", [I(LAW, "Strategy and policy", "Anti-fraud, whistleblowing", C)]),
    ("Public scrutiny", [I(ABT, "Open questions", "Answers to public scrutiny", M, "Q-09")]),
], ["/en/about", "/en/contact", "/en/privacy"], ["How to handle public scrutiny (Q-09)", "Complaints route (Q-02)", "NPS (Q-12)"])
page("/en/about/partnerships", "Partners", "T16", "P3", "About", [
    ("Partners", [I(PART, "Facts", "Payments, government, health, investment, international"),
                  I(PART, "Peers learning from Rwanda", "Peers"), I(PART, "Proof", "Partner logos", M, "assets")]),
], ["/en/about", "/en/platforms/digital-transformation"], ["Logos", "Never publish 'in discussion' partners"])
page("/en/careers", "Careers", "T14", "P1", "About", [
    ("Why work here", [I(CAR, "Facts", "Values, benefits, process"), I(SOC, "Videos the site can embed", "RSSB Tigers anthem")]),
    ("Open roles", [I(CAR, "Facts", "Vacancy feed", C, "Q-91")]),
    ("FAQ", [I(FAQ, "Careers → [careers.md](careers.md)", "Careers FAQs", C), I(CAR, "Open questions", "Internships", M, "Q-90")]),
], ["/en/about"], ["Auto-close expired roles (Q-91)", "Internships (Q-90)"],
    collection={"path": "/en/careers/[job]", "count": 0, "note": "From the HR vacancy feed"})
page("/en/tenders", "Tenders", "T14", "P2", "About", [
    ("Open tenders", [I(TEN, "Facts", "Open tenders list", M, "Q-95")]),
    ("How to bid", [I(TEN, "Facts", "How to bid", M, "Q-95")]),
], ["/en/about", "/en/publications"], ["Where tenders are published; plan; contact (Q-95)"])
page("/en/privacy", "Privacy and data protection", "T15", "P1", "About", [
    ("Data protection", [I(ABT, "Governance and trust", "Data protection law 058/2021; DPO")]),
], ["/en/about/governance-and-trust"], ["Final privacy notice text (Legal)"])
page("/en/terms", "Terms of use", "T15", "P2", "About", [("Terms", [I(ABT, "Governance and trust", "Terms of use", M)])],
     ["/en/privacy"], ["Terms text (Legal)"])
page("/en/accessibility", "Accessibility", "T15", "P3", "About", [("Statement", [I(ABT, "Governance and trust", "Accessibility statement", M)])],
     ["/en/help"], ["Accessibility statement"])

# ---------------------------------------------------------------- nav and footer
NAV = [
    {"label": "Schemes", "path": "/en/schemes", "groups": [
        {"name": "Retirement and savings", "items": [("Pension", "/en/schemes/pension", "A monthly income from 60, and cover for your family"),
                                                     ("EjoHeza", "/en/schemes/ejoheza", "Long-term savings for anyone, any amount")]},
        {"name": "Health", "items": [("Medical scheme (RAMA)", "/en/schemes/medical", "Health insurance for employees and their families"),
                                     ("Mutuelle de Santé", "/en/schemes/mutuelle", "Affordable health cover for every household")]},
        {"name": "Family and work", "items": [("Maternity leave", "/en/schemes/maternity-leave", "14 weeks of paid leave"),
                                             ("Occupational hazards", "/en/schemes/occupational-hazards", "Care and income if you're hurt at work")]}],
     "featured": "Pension contribution rises to 14% in January 2027"},
    {"label": "Services", "path": "/en/services", "groups": [
        {"name": "For individuals", "items": [("Check my contributions", "/en/services/individuals/check-contributions", ""),
                                              ("Apply for a pension", "/en/services/individuals/apply-old-age-pension", ""),
                                              ("Pay for Mutuelle", "/en/services/individuals/join-and-pay-mutuelle", ""),
                                              ("Save with EjoHeza", "/en/services/individuals/save-with-ejoheza", ""),
                                              ("All services for individuals", "/en/individuals", "")]},
        {"name": "For employers", "items": [("Register your business", "/en/services/employers/register-your-business", ""),
                                            ("Declare contributions", "/en/services/employers/declare-contributions", ""),
                                            ("Claim maternity leave", "/en/services/employers/claim-maternity-leave", ""),
                                            ("Clearance certificate", "/en/services/employers/clearance-certificate", ""),
                                            ("All services for employers", "/en/employers", "")]},
        {"name": "For health facilities", "items": [("Become a partner", "/en/services/health-facilities/become-a-partner", ""),
                                                    ("Check patient eligibility", "/en/services/health-facilities/check-eligibility", ""),
                                                    ("Invoice RSSB", "/en/services/health-facilities/invoice-rssb", ""),
                                                    ("All services for facilities", "/en/health-facilities", "")]},
        {"name": "Life moments", "items": [("Starting work", "/en/life/starting-work", ""), ("Having a baby", "/en/life/having-a-baby", ""),
                                           ("Hurt at work", "/en/life/hurt-at-work", ""), ("Saving on your own", "/en/life/saving-on-your-own", ""),
                                           ("Retiring", "/en/life/retiring", ""), ("Losing a loved one", "/en/life/losing-a-loved-one", "")]}],
     "featured": "Pensioners: submit your life certificate each January"},
    {"label": "Platforms", "path": "/en/platforms", "groups": [
        {"name": "Online", "items": [("Imisanzu", "/en/platforms/imisanzu", "For members: contributions, records, pensions"),
                                     ("Ishema", "/en/platforms/ishema", "For employers: declare, pay, claim"),
                                     ("Kwivuza", "/en/platforms/kwivuza", "For health facilities: eligibility, claims, ePrescription"),
                                     ("EjoHeza", "/en/platforms/ejoheza", "For savers: open an account, save, claim")]},
        {"name": "Other ways", "items": [("Phone and USSD", "/en/platforms/phone-and-ussd", "Codes and toll-free lines"),
                                         ("Digital transformation", "/en/platforms/digital-transformation", "How RSSB went paperless")]}],
     "featured": "Ishema: zero paper, zero trip"},
    {"label": "Impact", "path": "/en/impact", "groups": [
        {"name": "Investment", "items": [("Overview", "/en/impact/investment", "How members' money grows Rwanda"),
                                         ("Portfolio", "/en/impact/investment/portfolio", "Companies and landmark projects"),
                                         ("How we invest", "/en/impact/investment/how-we-invest", "Principles and governance")]},
        {"name": "Results", "items": [("Key figures", "/en/impact/key-figures", "Dated figures with sources"),
                                      ("Stories", "/en/impact/stories", "Members, employers, companies"),
                                      ("Reforms and projects", "/en/impact/projects/pension-reform", "What's changing and why"),
                                      ("Community", "/en/impact/community", "Beyond social security")]}],
     "featured": "RSSB acquires BK General Insurance"},
    {"label": "Resources", "path": "/en/publications", "groups": [
        {"name": "Learn", "items": [("News and updates", "/en/news", ""), ("Publications", "/en/publications", "Reports and financial statements"),
                                    ("Laws and regulations", "/en/publications/laws", ""), ("Videos", "/en/videos", "")]},
        {"name": "Get help", "items": [("Help centre", "/en/help", "Answers by scheme"), ("Contact us", "/en/contact", "4044 · 5006 · branches")]}],
     "featured": "Latest financial statements"},
    {"label": "About", "path": "/en/about", "groups": [
        {"name": "RSSB", "items": [("Who we are", "/en/about", ""), ("Our history", "/en/about/history", ""),
                                   ("Leadership and board", "/en/about/leadership", ""), ("Governance and trust", "/en/about/governance-and-trust", ""),
                                   ("Partners", "/en/about/partnerships", "")]},
        {"name": "Work with us", "items": [("Careers", "/en/careers", ""), ("Tenders", "/en/tenders", "")]}]},
]
NAV_RIGHT = ["Search", "Help 4044", "EN / RW", "Sign in ▾ (Imisanzu · Ishema · Kwivuza · EjoHeza)"]
FOOTER = {
    "Schemes": SCHEMES, "For individuals": ["/en/individuals", "/en/pensioners", "/en/self-employed", "/en/diaspora"] + MOMENTS,
    "For employers": ["/en/employers"] + [p["path"] for p in PAGES if p["path"].startswith("/en/services/employers/")][:8],
    "For health facilities": ["/en/health-facilities"] + [p["path"] for p in PAGES if p["path"].startswith("/en/services/health-facilities/")],
    "Platforms": PLATFORMS + ["/en/platforms/digital-transformation"],
    "Impact": ["/en/impact/investment", "/en/impact/investment/portfolio", "/en/impact/key-figures", "/en/impact/stories", "/en/impact/community"],
    "Resources": ["/en/news", "/en/publications", "/en/publications/laws", "/en/videos", "/en/help", "/en/contact"],
    "About": ["/en/about", "/en/about/history", "/en/about/leadership", "/en/about/governance-and-trust", "/en/about/partnerships",
              "/en/careers", "/en/tenders"],
    "Legal": ["/en/privacy", "/en/terms", "/en/accessibility"],
    "Follow": ["LinkedIn", "X @RSSB_Rwanda", "YouTube", "Facebook", "Instagram"],
}

PRINCIPLES = [
    ("Every capability gets its own page.", "Each scheme, task, platform, company and project has a page of its own, so nothing RSSB does is a paragraph buried in another page.", "Framer feature pages, Harvey products"),
    ("Organise by need, not by department.", "Schemes are grouped as Retirement and savings / Health / Family and work; services by audience; menus carry one-line descriptions.", "Framer menus, Harvey menu descriptions"),
    ("Tell the same offer to each audience.", "Individuals, employers and health facilities each get a hub that lists their tasks, the schemes that cover them and the platform they use.", "Harvey Solutions, Framer Solutions, Legora Teams"),
    ("Start from life, not from law.", "Six life-moment pages turn schemes into what to do when you start work, have a baby, get hurt, save, retire or lose someone.", "Wabi life cards"),
    ("Show the platforms like products.", "Imisanzu, Ishema, Kwivuza and EjoHeza each get a product page: promise, by the numbers, before and after, features, how people use it.", "Framer, Harvey Vault"),
    ("Prove it with dated numbers and real people.", "Every figure carries its year and source; stories follow the outcome → quote → three metrics pattern.", "Harvey 'by the numbers' and customer stories"),
    ("No dead ends; the footer is the sitemap.", "Every page ends with onward links; the footer lists every hub and key page.", "Framer, Harvey footers"),
    ("Trust is a feature.", "Governance, audit, data protection and complaints get a page linked from About and the footer.", "Harvey Security, Legora Security"),
]


# ---------------------------------------------------------------- outputs
def qrefs(s):
    return re.findall(r"Q-\d+", s)


def team_of_q():
    teams, cur = {}, None
    for line in (CONTENT / "OPEN-QUESTIONS.md").read_text().splitlines():
        if line.startswith("## ") and "Top 10" not in line:
            cur = line[3:].strip()
        m = re.match(r"\|\s*(Q-\d+)", line)
        if m and cur:
            teams[m.group(1)] = cur
    return teams


def main():
    paths = {p["path"] for p in PAGES}
    for p in PAGES:
        for l in p["links"]:
            if l.startswith("/en") and l not in paths:
                raise SystemExit(f"dead link {l} on {p['path']}")
        p["links"] = list(dict.fromkeys(l for l in p["links"] if l != p["path"]))
        for s in p["sections"]:
            for it in s["items"]:
                if not (CONTENT / "topics" / it["topic"]).exists():
                    raise SystemExit(f"missing topic {it['topic']}")
    templates = [{"id": t["id"], "name": t["name"], "model": t["model"],
                  "anatomy": [{"section": a, "copy": b, "visual": c} for a, b, c in t["anatomy"]]} for t in TEMPLATES]
    nav = [{"label": n["label"], "path": n["path"], "featured": n.get("featured"),
            "groups": [{"name": g["name"], "items": [{"title": t, "path": pth, "description": d} for t, pth, d in g["items"]]}
                       for g in n["groups"]]} for n in NAV]
    data = {"generated": "2026-12-02", "languages": {"en": "/en", "rw": "/rw (mirror of every /en path)"},
            "principles": [{"title": a, "detail": b, "inspired_by": c} for a, b, c in PRINCIPLES],
            "nav": nav, "nav_right": NAV_RIGHT, "footer": FOOTER, "templates": templates, "pages": PAGES}
    (HERE / "sitemap.json").write_text(json.dumps(data, indent=1, ensure_ascii=False))

    title = {p["path"]: p["title"] for p in PAGES}
    tname = {t["id"]: t["name"] for t in TEMPLATES}
    out = []
    w = out.append
    by_t = collections.Counter(p["template"] for p in PAGES)
    by_p = collections.Counter(p["priority"] for p in PAGES)
    st = collections.Counter(it["status"] for p in PAGES for s in p["sections"] for it in s["items"])
    w("# Proposed sitemap for the new rssb.rw\n")
    w("Draft for discussion, 2 December 2026. Built from the content harvest (`../content/`) and the inspiration study "
      "(`../sitemaps/`, Framer first, then Harvey, Legora, Mistral, Rox and Wabi). Generated by `build.py`; the same "
      "data is in `sitemap.json`. Every content item links to the topic file that holds it.\n")
    w(f"**{len(PAGES)} pages** ({by_p['P1']} P1 launch · {by_p['P2']} P2 · {by_p['P3']} P3), plus CMS collections "
      f"(news articles, stories, publications, help topics, jobs). Every `/en/...` path has a Kinyarwanda mirror at `/rw/...`.\n")
    w(f"Content mapped onto pages: {st[R]} items ready · {st[C]} need a check · {st[M]} missing.\n")
    w("## Principles\n")
    for a, b, c in PRINCIPLES:
        w(f"- **{a}** {b} *(from {c})*")
    w("\n## Top navigation\n")
    w("`Schemes ▾ · Services ▾ · Platforms ▾ · Impact ▾ · Resources ▾ · About ▾` — then " + " · ".join(NAV_RIGHT) + "\n")
    for n in NAV:
        w(f"### {n['label']} ▾  → `{n['path']}`")
        for g in n["groups"]:
            w(f"- **{g['name']}**")
            for t, pth, d in g["items"]:
                w(f"  - [{t}]({pth})" + (f" — {d}" if d else ""))
        if n.get("featured"):
            w(f"- *Featured card:* {n['featured']}")
        w("")
    w("## Footer (the full sitemap)\n")
    for col, items in FOOTER.items():
        w(f"- **{col}:** " + " · ".join(title.get(i, i) for i in items))
    w("\n## Page tree\n")
    w("| Path | Page | Template | Priority |\n|---|---|---|---|")
    for p in sorted(PAGES, key=lambda p: p["path"]):
        depth = p["path"].count("/") - 1
        w(f"| `{p['path']}` | {'— ' * max(0, depth - 1)}{p['title']} | {p['template']} {tname[p['template']]} | {p['priority']} |")
        if p.get("collection"):
            c = p["collection"]
            w(f"| `{c['path']}` | {'— ' * depth}(collection: {c['note']}) | {p['template']} | {p['priority']} |")
    w("\n**Pages by template:** " + " · ".join(f"{t} {tname[t]}: {by_t[t]}" for t in sorted(by_t, key=lambda x: int(x[1:]))))
    w("\n## Templates\n")
    for t in TEMPLATES:
        w(f"### {t['id']} {t['name']}\n*Modelled on {t['model']}.*\n")
        w("| Section | Copy | Visual |\n|---|---|---|")
        for a, b, c in t["anatomy"]:
            w(f"| {a} | {b} | {c} |")
        w("")
    w("## Pages and their content\n")
    w("Status: ✅ ready · 🟡 needs check · ❌ missing. Links go to the topic file; the heading named is where the item sits.\n")
    icon = {R: "✅", C: "🟡", M: "❌"}
    groups = list(dict.fromkeys(p["group"] for p in PAGES))
    for g in groups:
        w(f"### {g}\n")
        for p in [p for p in PAGES if p["group"] == g]:
            w(f"#### {p['title']} — `{p['path']}` · {p['template']} · {p['priority']}")
            if p.get("note"):
                w(p["note"])
            for s in p["sections"]:
                items = "; ".join(f"{icon[i['status']]} {i['label']} ([{i['topic']}](../content/topics/{i['topic']}) › {i['heading'].split(' → ')[0]})"
                                  + (f" `{i['ref']}`" if i.get("ref") else "") for i in s["items"])
                w(f"- **{s['name']}:** {items}")
            w("- **Links onward:** " + " · ".join(f"[{title.get(l, l)}]({l})" for l in p["links"]))
            if p["gaps"]:
                w("- **Gaps:** " + "; ".join(p["gaps"]))
            w("")
    w("## Gaps summary\n")
    teams = team_of_q()
    by_team = collections.defaultdict(lambda: collections.defaultdict(list))
    for p in PAGES:
        refs = set(qrefs(" ".join(p["gaps"])))
        for s in p["sections"]:
            for i in s["items"]:
                if i["status"] != R:
                    refs |= set(qrefs(i.get("ref", "")))
        for q in refs:
            by_team[teams.get(q, "Unassigned")][q].append(p["path"])
    w("### By RSSB team (question numbers from `../content/OPEN-QUESTIONS.md`)\n")
    for team in sorted(by_team):
        w(f"**{team}**")
        for q in sorted(by_team[team], key=lambda x: int(x[2:])):
            pages = by_team[team][q]
            w(f"- {q} — blocks {len(pages)} page(s): " + ", ".join(f"`{x}`" for x in pages[:6]) + (" …" if len(pages) > 6 else ""))
        w("")
    w("### Pages with the most gaps\n")
    def gapcount(p):
        return sum(1 for s in p["sections"] for i in s["items"] if i["status"] == M) + len(p["gaps"])
    for p in sorted(PAGES, key=gapcount, reverse=True)[:10]:
        w(f"- `{p['path']}` ({p['title']}): {gapcount(p)} — " + "; ".join(p["gaps"][:5]))
    w("\n### Assets needed\n")
    w("- **Product screenshots** of Imisanzu, Ishema, Kwivuza and EjoHeza (signed-in screens, with test data): every platform page, "
      "most service pages and the homepage. The single biggest gap for a Framer-style site.")
    w("- **Product demo videos** (one per platform; only 'Introducing Ishema' exists) and **English subtitles** for the Kinyarwanda tutorials.")
    w("- **Pictograms:** 6 schemes, 3 main audiences (+3), 6 life moments, 4 platforms — one set, 3D for heroes and flat for cards.")
    w("- **Photos:** leadership and board portraits; landmark projects (KCC, Vision City, Heza Estate, golf course); HQ and branches; "
      "story portraits after consent.")
    w("- **Logos:** portfolio companies and partners (with permission).")
    w("- **Files RSSB must host:** every publication, the FY2024/25 audited statements, guides and forms (Q-83).")
    w("- **Kinyarwanda copy** for every page by a professional writer (Q-06); French decision (Q-06).")
    (HERE / "SITEMAP.md").write_text("\n".join(out) + "\n")
    print(len(PAGES), dict(by_p), dict(by_t), dict(st))


if __name__ == "__main__":
    main()
