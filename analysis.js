/* GovTec in-depth analysis.
   Each analysis has: key numbers, body sections, charts (bar = one series, group = two series), a timeline,
   an impact assessment, a comparison with similar work around the world, a comparison inside the country,
   what to watch, and numbered sources. "[n]" in any text becomes a link to source n.
   updated: optional date string shown as 'Updated <date>' when an analysis is revised with new sources.
   Sections expected in every analysis:
     policy:{title?, intro?, rows:[[instrument, year, what it does, status]]}
     implementation:{title?, intro?, rows:[[milestone, date or target, 'done'|'on track'|'delayed'|'not started'|'unclear', evidence]]}
     economics:{title?, figures:[{v,l,c}], p:[paragraphs on budget, cost, savings, market size, cost-benefit]}
     voices:[{who, group:'Government'|'Industry'|'Expert'|'Civil society'|'Users'|'Development partner', stance:'support'|'concern'|'mixed', view (attributed paraphrase or short quote), c}]
     infographic (required in every new analysis and Monthly Focus page): {title, sub?, note?, blocks:[...]} drawn as a branded "At a glance" panel. Block types:
       {type:'stats', title?, items:[{icon, v, l, c}]}
       {type:'flow', title?, steps:[{icon?, date?, status?:'done'|'target'|'delayed'|'planned'|'unclear', label, note?, c?:[n]}]}
       {type:'iconArray', title?, pct (0-100), icon, big?, label, c, legend?:[on, off]}
       {type:'compare', title?, items:[{label, v (number for bar length), text, icon?, hl?}], c?:[n], note?}
       {type:'meters', title?, items:[{label, pct, text?}], c?:[n]}
       icons: id phone bank coin qr person people globe shield chip tower leaf health school law data link transfer card server wifi check clock alert map chart.
       Use only figures that appear in the page's own sources, with their [n]; label own arithmetic as a GovTec calculation. Do not repeat a chart that is already on the page.
*/
const ANALYSES = [
{
 "id": "a11",
 "theme": "pol",
 "sector": "Fintech & payments",
 "region": "Africa",
 "country": "nigeria",
 "date": "2 Jan 2027",
 "readMins": 16,
 "kicker": "Digital policy · Nigeria in global context",
 "title": "Keeping payment data at home: what Nigeria’s nine-month reprieve says about data localisation in finance",
 "standfirst": "On 31 December 2026, one day before the deadline, the Central Bank of Nigeria gave banks, fintechs and payment firms until 30 September 2027 to move Nigerian payment data onto servers in Nigeria, after a readiness check found preparedness uneven. The rule itself stands, and no new offshore arrangements are allowed from 1 January. GovTec traces how payment data localisation spread from China, Russia and India to Africa, what the evidence says about its costs and benefits, how Kenya, South Africa, Rwanda, the EU and others handle the same question, and what Nigeria has to get right in the next nine months.",
 "infographic": {
  "title": "Nigeria’s payment data localisation, at a glance",
  "sub": "A June 2026 circular, a firm 1 January deadline, and a last-minute move to 30 September 2027.",
  "blocks": [
   {
    "type": "stats",
    "title": "The scale",
    "items": [
     {
      "icon": "transfer",
      "v": "11.2 bn",
      "l": "NIBSS Instant Payment transactions in 2024, worth N1.07 quadrillion",
      "c": 15
     },
     {
      "icon": "server",
      "v": "~28 MW",
      "l": "live critical IT load in Nigeria’s commercial data centres (2025 estimate)",
      "c": 18
     },
     {
      "icon": "bank",
      "v": "44",
      "l": "financial institutions in the CBN and NITDA readiness survey (Dec 2026)",
      "c": 10
     },
     {
      "icon": "globe",
      "v": "92",
      "l": "data localisation measures in 39 countries by 2021, counted by the OECD",
      "c": 43
     }
    ]
   },
   {
    "type": "flow",
    "title": "The timetable",
    "steps": [
     {
      "icon": "law",
      "date": "15 Jun 2026",
      "status": "done",
      "label": "CBN circular: payment data to be stored and managed in Nigeria",
      "c": [
       7
      ]
     },
     {
      "icon": "check",
      "date": "4 Nov 2026",
      "status": "done",
      "label": "CBN FAQ: no offshore processing, backup or disaster recovery",
      "c": [
       5
      ]
     },
     {
      "icon": "server",
      "date": "22 Dec 2026",
      "status": "done",
      "label": "CBN, NITDA and NIBSS inspect Lagos data centres",
      "c": [
       11
      ]
     },
     {
      "icon": "clock",
      "date": "31 Dec 2026",
      "status": "done",
      "label": "Deadline moved from 1 Jan to 30 Sep 2027",
      "c": [
       1,
       2
      ]
     },
     {
      "icon": "data",
      "date": "31 Mar 2027",
      "status": "target",
      "label": "Contracts with domestic providers due",
      "c": [
       4
      ]
     },
     {
      "icon": "shield",
      "date": "1 Oct 2027",
      "status": "target",
      "label": "CBN verification and sanctions begin",
      "c": [
       1
      ]
     }
    ]
   },
   {
    "type": "meters",
    "title": "How ready were institutions in December?",
    "items": [
     {
      "label": "Said they were ready",
      "pct": 59,
      "text": "59%"
     },
     {
      "label": "Had executive approval and budget",
      "pct": 25,
      "text": "25%"
     },
     {
      "label": "Had contracted local providers",
      "pct": 23,
      "text": "23%"
     },
     {
      "label": "Had started migration",
      "pct": 18,
      "text": "18%"
     }
    ],
    "c": [
     10
    ]
   },
   {
    "type": "iconArray",
    "title": "Finance is a favourite target",
    "pct": 23,
    "icon": "bank",
    "big": "23%",
    "label": "of the data localisation measures mapped by the OECD target finance, banking or payments",
    "c": 43,
    "legend": [
     "finance, banking or payments",
     "other sectors"
    ]
   }
  ]
 },
 "keynums": [
  {
   "v": "30 Sep 2027",
   "l": "new deadline for localising Nigerian payment data, set by the CBN on 31 December 2026 (was 1 January 2027)",
   "c": 1
  },
  {
   "v": "23%",
   "l": "of 44 institutions surveyed by the CBN and NITDA had contracted local hosting providers (reported 9 December 2026)",
   "c": 10
  },
  {
   "v": "11.2 bn",
   "l": "NIBSS Instant Payment transactions in 2024, up from 9.7 billion in 2023",
   "c": 15
  },
  {
   "v": "~28 MW",
   "l": "live critical IT load in Nigeria’s commercial data centres, 2025 estimate, with about 45 MW under construction",
   "c": 18
  },
  {
   "v": "62",
   "l": "countries with data localisation measures in 2021, up from 35 in 2017 (ITIF, July 2021)",
   "c": 45
  },
  {
   "v": "15 Oct 2018",
   "l": "date by which India’s payment firms had to report that all payment data was stored in India",
   "c": 26
  }
 ],
 "body": [
  {
   "h": "What did Nigeria’s central bank change on 31 December?",
   "p": [
    "On 31 December 2026 the Central Bank of Nigeria (CBN) moved the deadline for storing and managing Nigerian payment transaction data inside Nigeria from 1 January 2027 to 30 September 2027, in circular PSS/DIR/PUB/CIR/001/005 [1][2]. The bank said a readiness assessment found “varying levels of preparedness”: some institutions were fully compliant, while others still had to sign contracts with local providers, test systems and migrate live services [1][3]. Its spokesman, Michael Akuka, asked firms to finish the work without disrupting payments [1].",
    "The policy itself is unchanged: payment data “must be stored and managed within Nigeria” [2]. The extension covers only localisation; the market-structure cap and the disclosure of beneficial owners set by the same June circular keep their original timetable [1]. From 1 January 2027 firms may not start new products or arrangements that host or process Nigerian payment data abroad, and reports of the circular set interim steps: board-approved localisation assessments by 31 January, contracts with domestic providers by 31 March, quarterly progress reports from April, and removal of offshore copies by 30 September [4]. Verification, and sanctions for firms that miss the date, start on 1 October 2027 [1]."
   ]
  },
  {
   "h": "What does the Nigerian rule actually require?",
   "p": [
    "The rule comes from Item 2 of CBN circular PSS/DIR/PUB/CIR/001/004 of 15 June 2026, signed by Rakiya Yusuf, Director of the Payments System Supervision Department [2][7]. It applies to commercial and microfinance banks, mobile money operators, switches and processors, payment terminal service providers, payment solution providers, super agents and other licensed operators [6]. Payment transaction data generated in Nigeria must be “stored and managed” in the country, in line with the Nigeria Data Protection Act 2023 [6].",
    "The CBN’s FAQ of 4 November 2026 makes the scope wide: it covers backups, disaster-recovery sites, archives, logs and fraud-monitoring data, and it bars offshore processing as well as offshore backup [5]. Existing multi-year contracts get no exemption, and primary and backup sites should not be in the same city [5]. The FAQ still allows data to go abroad where card schemes, correspondent banks, SWIFT or remittance partners need it, and for chargebacks and fraud cases; foreign group companies may receive outputs, but the processing must happen in Nigeria [5]. Hosting providers must follow the national cloud rules under the National Sovereign Cloud Initiative [5].",
    "Lawyers note that unlicensed fintechs are caught too, through their contracts with licensed partners [13]. PwC’s reading is that “location is not the same as localisation”: moving a server is not enough if control, access and support still sit abroad [6]."
   ]
  },
  {
   "h": "Where did payment data localisation come from?",
   "p": [
    "China was early. A People’s Bank of China notice of January 2011 requires personal financial information collected in China to be stored, processed and analysed in China and not sent abroad unless the law or the central bank allows it [32]; it took effect on 1 May 2011 [32]. Russia followed for security reasons: after Visa and Mastercard stopped processing for US-sanctioned Russian banks in March 2014, parliament required all domestic card transactions to go through a national processing system, with migration due by the end of March 2015, when the two networks carried 95% of Russian card payments [34]. The national processor was set up in June 2014, and because Mastercard agreed in 2015 to route its domestic transactions through it, Russian-issued cards kept working at home when the networks left in 2022 [35]. A separate law, 242-FZ, required Russian citizens’ personal data to be held in databases in Russia from 1 September 2015 [33].",
    "India made payment localisation a template for regulators. On 6 April 2018 the Reserve Bank of India (RBI) told all payment system operators that the entire data on the payment systems they run must be “stored in a system only in India”, citing the need for “unfettered supervisory access”, and gave them until 15 October 2018 to report compliance [26]. FAQs in June 2019 softened the rule: processing abroad is allowed if the data returns to India within one business day or 24 hours and is deleted abroad [27]. Enforcement came three years later, when the RBI barred American Express and Diners Club from adding new domestic customers from 1 May 2021, and Mastercard from 22 July 2021 [28][29]; the bans were lifted after the firms complied, Mastercard’s on 16 June 2022 and American Express’s on 24 August 2022 [30][31].",
    "Others chose narrower paths. Bank Indonesia’s 2017 National Payment Gateway rule requires switching companies to process domestic transactions on infrastructure owned in Indonesia and to be at least 80% Indonesian-owned [37], while the 2019 government regulation GR 71 limited general local-storage duties to public-sector operators [36]. Turkey’s payments law of 2013 and its 2021 central bank regulation include an obligation to keep data in the country [39][40]. Vietnam’s Decree 53, in force from 1 October 2022, lists credit card information among data that domestic firms must store locally, and lets the Ministry of Public Security order foreign firms to do the same [38].",
    "Nigeria had moved in this direction before the CBN. NITDA’s Guidelines for Nigerian Content Development in ICT, in force from 2 August 2019, require ICT companies to host sovereign data in Nigeria [19], and section 41 of the Nigeria Data Protection Act 2023 restricts personal data transfers abroad unless safeguards such as adequacy, binding corporate rules or contract clauses apply [20]."
   ]
  },
  {
   "h": "What does the data show about the spread of localisation?",
   "p": [
    "Localisation rules have multiplied. ITIF counted 35 countries with data localisation measures in 2017 and 62 in 2021, and the number of measures rose from 67 to 144 [45]. The OECD’s 2022 mapping found 92 explicit measures in 39 countries, more than half adopted in the previous five years; two thirds combined a storage duty with a ban on transfers, and about 23% targeted finance, banking or payments [43]. By early 2023 the OECD counted 100 measures in 40 countries [44]. Outside the OECD, 83% of measures pair local storage with a transfer ban, the strictest form [43].",
    "Nigeria’s rule lands on a large and fast-growing payment system. The NIBSS Instant Payment (NIP) system carried 11.2 billion transactions worth N1.07 quadrillion in 2024, against 9.7 billion and N600 trillion in 2023 [15], and the industry now handles more than 14 billion transactions a year [8][12]. NIBSS’s new National Payment Stack had processed more than N13 trillion in over 258 million transactions by 30 November 2026 [16]. Across Africa, instant payment systems carried 71.42 billion transactions worth $1.828 trillion in 2025 [17].",
    "The hosting base is small by comparison. An EU-funded market brief estimates Nigeria’s commercial data centres at about 28 MW of live critical IT load in 2025, in around 15 facilities with about 70% occupancy, with some 45 MW under construction [18]. The same brief notes that only about 30% of generated electricity reaches end users, which makes diesel backup a large part of the cost [18]. Nigeria’s data protection commission told an October industry meeting that Africa hosts less than 1% of the world’s data centres [9]."
   ]
  },
  {
   "h": "How do other countries handle the same question?",
   "p": [
    "Three models stand out. The first is strict storage, as in China’s 2011 notice [32] and Nigeria’s rule [5]. The second is India’s “process abroad, store at home” rule, with a 24-hour return [27]. The third is the European Union’s “access, not location” approach: Regulation 2018/1807 prohibits data localisation requirements unless justified on public security grounds, required member states to repeal non-compliant rules by 30 May 2021, and guarantees that supervisors can obtain data held in another member state [41]. That last guarantee answers the RBI’s stated reason for localising, supervisory access [26], without forcing data onto local servers.",
    "In Africa, rules differ widely. Kenya’s Data Protection (General) Regulations 2021 require data processed for the “strategic interest of the state”, such as civil registration, elections, public finance, basic education and primary health care, to run through a Kenyan data centre or keep at least one serving copy there; payments are not on the list [21]. Rwanda’s 2021 data protection law says personal data must be stored in Rwanda unless the regulator approves storage abroad [22]. South Africa went the other way: its 2021 draft proposed broad localisation, but the National Policy on Data and Cloud approved in March 2024 keeps only government data linked to national security in the country, and “no further data localisation requirements are imposed” [23]. Pakistan’s central bank lets banks place any workload with local cloud providers but approves material offshore workloads case by case [42].",
    "At continental level the direction is towards open flows with exceptions. The African Union’s Data Policy Framework of July 2022 generally cautions against localisation and favours rules for specific categories of data [24]. The AfCFTA Protocol on Digital Trade, in its February 2024 text, says states shall allow cross-border data transfers and shall not require firms from other member states to locate computing facilities locally, subject to exceptions for legitimate public policy and essential security [25]. The protocol is not yet in force [25]."
   ]
  },
  {
   "h": "Is Nigeria ready?",
   "p": [
    "Not yet, on the regulator’s own numbers. A CBN and NITDA survey of 44 institutions, reported on 9 December, found that 59% said they were ready, but only 25% had executive approval and a budget, 23% had contracted local providers and 18% had started migrating [10]. As late as October the CBN insisted the date would not change [9], and after inspecting Lagos facilities run by Digital Realty, Equinix, 21st Century Technologies, MTN and others on 22 December, Rakiya Yusuf said: “It is not about the possibility of changing the date” [11]. Nine days later it changed [1].",
    "The supply side says it is ready. Cloud and data-centre firms, including Nobus Cloud, Open Access Data Centres and Layer3, told the October meeting they could take the load [9], and the CBN judged local capacity sufficient after its inspections [11]. The doubts are about quality rather than floor space: fintech founders questioned the processing capacity of local facilities and the difficulty of disaster recovery when primary and backup sites must both be in Nigeria [8][5]. KPMG lists six gaps for operators to close: power and cooling resilience, security and compliance, capacity, disaster recovery, operations and skills [14]. The CBN’s own IT department warns that hidden dependencies, such as SMS gateways, fraud engines and monitoring tools run by vendors’ vendors, are where firms are most exposed [10]."
   ]
  },
  {
   "h": "What are the costs and benefits?",
   "p": [
    "The case for localisation rests on control. Regulators want to see and seize data without asking a foreign provider or court, as the RBI said in 2018 [26] and the CBN’s Alexander Akinsowon put it in December: “Trust is good, but control is better” [10]. Russia’s experience shows a resilience argument too: domestic processing kept local cards working when international networks withdrew [35]. Some authorities told the Financial Stability Board that localisation improves data security and transparency, and that its cost effect is unclear [47].",
    "The economic evidence mostly points the other way. ECIPE estimated in 2014 that data localisation laws in force or proposed would cut GDP by 1.7% in Vietnam, 1.1% in China, 0.5% in Indonesia, 0.4% in the EU and 0.1% in India [46]. ITIF finds that one point more on its data restrictiveness index goes with 7% lower gross trade output, 2.9% lower productivity and 1.5% higher prices over five years [45]. Industry respondents told the FSB that localisation raises costs, can weaken fraud and money-laundering checks that depend on pooled data, and keeps smaller firms out [47]. The Center for Global Development calls localisation “a tax on the poor” and gives the example of the lender JUMO, which left a Rwanda partnership in 2018 because a Rwanda-only data set-up would have doubled the team needed [48]. ITIF, a US think tank close to the technology industry, calls Nigeria’s data transfer regime “digital mercantilism” [20]. The IMF has warned more broadly that divergent national data rules could fragment the global system and hurt smaller countries with smaller data pools most [50].",
    "For Nigerian firms the immediate bill is migration. Daily Trust reported that moving a mid-sized fintech’s systems could cost tens of millions of naira [12], and Techpoint’s sources warned of downtime ranging from hours to weeks [8]. Those costs fall hardest on start-ups that built on global cloud platforms [8][13]."
   ]
  },
  {
   "h": "What happens next? Three scenarios",
   "p": [
    "Orderly migration (most likely if the interim dates hold): most institutions sign domestic contracts by 31 March [4], the largest banks and switches move first, and by October the CBN verifies compliance with few outages [1]. Local data-centre capacity grows as the 45 MW under construction comes online [18], helped by the government’s plan to become an anchor tenant when public bodies face their own localisation from late 2027 or 2028 [11].",
    "Slippage: quarterly reports from April [4] show that smaller fintechs and foreign-owned processors are behind, and the CBN grants case-by-case relief or a second extension. This would keep the principle but weaken the bank’s credibility after two firm “no extension” messages [9][11].",
    "Hard enforcement: the CBN follows India’s path and, from 1 October 2027 [1], restricts new customers for firms that have not complied, as the RBI did with card networks in 2021 [28][29]. This would bring compliance quickly but could cut services for users of the affected firms."
   ]
  },
  {
   "h": "GovTec’s assessment",
   "p": [
    "The extension was the right call, but it should be the last. A rule that covers backups, logs and fraud data [5] touches almost every system a payment firm runs, and the CBN’s own survey showed that fewer than a quarter of institutions had signed local contracts three weeks before the deadline [10]. Forcing a cut-over on 1 January would have risked outages in a system that carries billions of transactions a year [15]. Keeping the ban on new offshore arrangements [4] means the extra time is not a retreat.",
    "What Nigeria needs now is clarity more than time. Three things would help: publishing the extension circular and interim milestones on the CBN website, so firms and the public can read the rules directly; publishing standards for domestic hosting, especially for disaster recovery in a country where power is unreliable [18]; and pairing localisation with agreements that let supervisors reach data held abroad when cross-border flows are allowed, the EU’s access model [41]. The AfCFTA digital trade protocol [25] and the AU framework [24] point towards open flows with exceptions; Nigeria’s rule fits the exception for essential interests, but if more African central banks copy it without the capacity behind it, the region’s payment systems risk fragmenting just as they start to link up."
   ]
  }
 ],
 "policy": {
  "intro": "Nigeria’s rule sits on a growing stack of national and continental instruments.",
  "rows": [
   [
    "NITDA Guidelines for Nigerian Content Development in ICT",
    "2019 (in force 2 Aug 2019)",
    "Require ICT companies to host sovereign data in Nigeria [19]",
    "In force"
   ],
   [
    "Nigeria Data Protection Act, section 41",
    "2023",
    "Restricts transfers of personal data abroad unless safeguards apply; fines up to N10 million or 2% of revenue [20]",
    "In force"
   ],
   [
    "CBN circular PSS/DIR/PUB/CIR/001/004, Item 2",
    "15 Jun 2026",
    "Payment transaction data generated in Nigeria must be stored and managed in Nigeria [6][7]",
    "In force"
   ],
   [
    "CBN Data Localisation FAQ",
    "4 Nov 2026",
    "Covers backups, DR, logs and fraud data; no offshore processing or backup; listed cross-border exceptions [5]",
    "Guidance"
   ],
   [
    "CBN circular PSS/DIR/PUB/CIR/001/005",
    "31 Dec 2026",
    "Moves the deadline to 30 Sep 2027; no new offshore arrangements from 1 Jan 2027 [1][4]",
    "In force"
   ],
   [
    "Kenya Data Protection (General) Regulations, reg. 26",
    "2021",
    "Local processing or a local serving copy for data of strategic state interest [21]",
    "In force"
   ],
   [
    "South Africa National Policy on Data and Cloud",
    "2024",
    "Only national-security government data must stay in the country [23]",
    "Adopted"
   ],
   [
    "AU Data Policy Framework",
    "2022",
    "Cautions against localisation; favours category-specific rules [24]",
    "Adopted (guidance)"
   ],
   [
    "AfCFTA Protocol on Digital Trade, Arts. 20 and 22",
    "2024 text",
    "Allow cross-border transfers; no local computing requirement, with exceptions [25]",
    "Not yet in force"
   ]
  ]
 },
 "implementation": {
  "intro": "The first milestones have passed; the hard part of the migration is still ahead.",
  "rows": [
   [
    "Readiness survey of 44 institutions",
    "Reported 9 Dec 2026",
    "done",
    "59% said ready, 23% had local contracts [10]"
   ],
   [
    "Joint inspection of Lagos data centres",
    "22 Dec 2026",
    "done",
    "CBN, NITDA and NIBSS judged local capacity sufficient [11]"
   ],
   [
    "Ban on new offshore arrangements",
    "From 1 Jan 2027",
    "on track",
    "In force under the extension circular [4]"
   ],
   [
    "Board-approved localisation assessments",
    "31 Jan 2027",
    "not started",
    "Reported milestone [4]"
   ],
   [
    "Contracts with domestic providers",
    "31 Mar 2027",
    "not started",
    "Reported milestone [4]"
   ],
   [
    "Quarterly progress reports to the CBN",
    "From Apr 2027",
    "not started",
    "Reported milestone [4]"
   ],
   [
    "Offshore copies removed, foreign access ended",
    "30 Sep 2027",
    "not started",
    "New deadline [1][4]"
   ],
   [
    "Localisation for public institutions",
    "Late 2027 or early 2028",
    "unclear",
    "Planned, with government as anchor tenant [11]"
   ]
  ]
 },
 "economics": {
  "figures": [
   {
    "v": "N1.07 quadrillion",
    "l": "value of NIBSS Instant Payments in 2024, up 79.6% on 2023",
    "c": 15
   },
   {
    "v": "$1.828 tn",
    "l": "value of African instant payments in 2025 (71.42 billion transactions)",
    "c": 17
   },
   {
    "v": "~$45 m",
    "l": "annual revenue of Nigeria’s commercial data-centre market (2025 estimate)",
    "c": 18
   },
   {
    "v": "Tens of millions of naira",
    "l": "possible migration cost for a mid-sized fintech",
    "c": 12
   },
   {
    "v": "−7%",
    "l": "gross trade output per point on ITIF’s data restrictiveness index, over five years",
    "c": 45
   }
  ],
  "p": [
   "The sums at stake dwarf the hosting market that must absorb them. Nigeria’s instant payment system moved N1.07 quadrillion in 2024 [15], while the whole commercial data-centre market earns about $45 million a year [18]. That gap is the opportunity localisation is meant to create: guaranteed demand for local facilities, which the government plans to add to as an anchor tenant [11]. It is also the risk: if capacity, power and skills lag, costs rise for every firm at once [14][18].",
   "Cost studies are mostly from bodies that favour open data flows and cover whole economies rather than payments [45][46][48], so they should be read as a warning, not a forecast for Nigeria. The FSB found regulators themselves divided on whether localisation raises costs [47]. The cleanest test will be Nigeria’s own: whether fees, outages or fraud losses rise after October 2027."
  ]
 },
 "charts": [
  {
   "type": "group",
   "title": "Data localisation has spread fast",
   "sub": "Countries with data localisation measures and number of measures, ITIF count",
   "fmt": "int",
   "series": [
    "Countries",
    "Measures"
   ],
   "rows": [
    [
     "2017",
     [
      35,
      67
     ]
    ],
    [
     "2021",
     [
      62,
      144
     ]
    ]
   ],
   "c": [
    45
   ]
  },
  {
   "type": "bar",
   "title": "Nigeria’s instant payments keep growing",
   "sub": "NIBSS Instant Payment transactions, billions",
   "fmt": "dec",
   "rows": [
    [
     "2023",
     9.7,
     ""
    ],
    [
     "2024",
     11.2,
     "hl"
    ]
   ],
   "c": [
    15
   ]
  },
  {
   "type": "bar",
   "title": "Estimated GDP loss from data localisation laws",
   "sub": "Laws in force or proposed in 2014, % of GDP, ECIPE estimate",
   "fmt": "dec",
   "rows": [
    [
     "Vietnam",
     1.7,
     "hl"
    ],
    [
     "China",
     1.1,
     ""
    ],
    [
     "Indonesia",
     0.5,
     ""
    ],
    [
     "EU",
     0.4,
     ""
    ],
    [
     "India",
     0.1,
     ""
    ]
   ],
   "c": [
    46
   ]
  },
  {
   "type": "bar",
   "title": "Nigeria’s data-centre capacity",
   "sub": "Critical IT load, MW, 2025 estimates",
   "fmt": "int",
   "rows": [
    [
     "Live",
     28,
     "hl"
    ],
    [
     "Under construction",
     45,
     ""
    ],
    [
     "Full build of existing sites",
     80,
     ""
    ]
   ],
   "c": [
    18
   ]
  }
 ],
 "timeline": {
  "title": "How payment data localisation spread",
  "items": [
   [
    "Jan 2011",
    "China’s central bank requires personal financial data to be stored and processed in China",
    32
   ],
   [
    "Jun 2013",
    "Turkey’s payments law 6493 comes into force",
    39
   ],
   [
    "Mar 2014",
    "Visa and Mastercard stop processing for sanctioned Russian banks; Russia orders domestic processing",
    34
   ],
   [
    "Sep 2015",
    "Russia’s personal data localisation law 242-FZ applies",
    33
   ],
   [
    "2017",
    "Bank Indonesia’s National Payment Gateway rule requires domestic processing on Indonesian-owned infrastructure",
    37
   ],
   [
    "6 Apr 2018",
    "RBI orders all payment data stored only in India, compliance by 15 Oct 2018",
    26
   ],
   [
    "Nov 2018",
    "EU regulation prohibits most data localisation requirements",
    41
   ],
   [
    "Jun 2019",
    "RBI allows processing abroad if data returns within 24 hours",
    27
   ],
   [
    "Aug 2019",
    "NITDA guidelines require sovereign data to be hosted in Nigeria",
    19
   ],
   [
    "Apr–Jul 2021",
    "RBI bars American Express, Diners Club and Mastercard from adding new customers",
    29
   ],
   [
    "Dec 2021",
    "Kenya’s data protection regulations require local copies of strategic state data",
    21
   ],
   [
    "Jun 2022",
    "RBI lifts Mastercard restrictions after compliance",
    30
   ],
   [
    "Jul 2022",
    "African Union Data Policy Framework cautions against localisation",
    24
   ],
   [
    "Oct 2022",
    "Vietnam’s Decree 53 takes effect",
    38
   ],
   [
    "Mar 2024",
    "South Africa’s final data and cloud policy drops broad localisation",
    23
   ],
   [
    "15 Jun 2026",
    "CBN orders payment data stored and managed in Nigeria from 1 Jan 2027",
    7
   ],
   [
    "31 Dec 2026",
    "CBN moves the deadline to 30 Sep 2027",
    1
   ],
   [
    "1 Oct 2027",
    "CBN verification and sanctions begin",
    1
   ]
  ]
 },
 "impact": [
  {
   "who": "Payment users",
   "dir": "±",
   "size": "Medium",
   "text": "More supervisory control over data [10]; risk of outages during migration if it is rushed [8]."
  },
  {
   "who": "Fintechs and start-ups",
   "dir": "−",
   "size": "High",
   "text": "Migration costs of tens of millions of naira for mid-sized firms [12]; harder disaster recovery [8]."
  },
  {
   "who": "Large banks and switches",
   "dir": "±",
   "size": "Medium",
   "text": "Most able to absorb the cost; extra nine months reduces outage risk [1]."
  },
  {
   "who": "Local data-centre and cloud firms",
   "dir": "+",
   "size": "High",
   "text": "Guaranteed new demand on a market of about 28 MW live load [18]."
  },
  {
   "who": "Foreign cloud providers and processors",
   "dir": "−",
   "size": "Medium",
   "text": "No new offshore arrangements from 1 January [4]; must build or partner locally."
  },
  {
   "who": "Central Bank of Nigeria",
   "dir": "±",
   "size": "Medium",
   "text": "Gains direct access to data [10]; credibility tested after firm ‘no extension’ messages [9][11]."
  },
  {
   "who": "Regional payment integration",
   "dir": "−",
   "size": "Low",
   "text": "Strict local storage sits uneasily with AfCFTA commitments on data flows [25]."
  }
 ],
 "voices": [
  {
   "who": "Michael Akuka, Director, Corporate Communications, Central Bank of Nigeria",
   "group": "Government",
   "stance": "support",
   "view": "Institutions should use the extra time to finish migrating their systems without disrupting payment services.",
   "c": 1
  },
  {
   "who": "Rakiya Yusuf, Director, Payments System Supervision, Central Bank of Nigeria",
   "group": "Government",
   "stance": "support",
   "view": "Before the extension, after inspecting Lagos data centres: “It is not about the possibility of changing the date.”",
   "c": 11
  },
  {
   "who": "Dr Alexander Akinsowon, Deputy Director, IT Department, Central Bank of Nigeria",
   "group": "Government",
   "stance": "support",
   "view": "“Data localisation is not a ban on cloud computing or severing international connections.” “Trust is good, but control is better.”",
   "c": 10
  },
  {
   "who": "Kashifu Inuwa Abdullahi, Director-General, NITDA",
   "group": "Government",
   "stance": "support",
   "view": "Financial information is sovereign data, but not all Nigerian data has to be stored in the country.",
   "c": 11
  },
  {
   "who": "Abidemi Asunmo, Chair, Committee of e-Business Industry Heads",
   "group": "Industry",
   "stance": "mixed",
   "view": "“Your exposure sits with your vendors’ vendors.” Banks remain responsible even where a supplier holds the data.",
   "c": 10
  },
  {
   "who": "Adedapo Sobayo, co-founder and CTO, Rank",
   "group": "Industry",
   "stance": "concern",
   "view": "There are data centres in Nigeria, but the problem is “the processing capacity of these data centres”.",
   "c": 8
  },
  {
   "who": "Musa Ganiyu, CEO, Payvessel",
   "group": "Industry",
   "stance": "concern",
   "view": "“The main problem is going to be disaster recovery.”",
   "c": 8
  },
  {
   "who": "Temitope Osunrinde, Executive Director, Africa Hyperscalers",
   "group": "Industry",
   "stance": "mixed",
   "view": "Called for clear guidelines, classification of workloads and coordinated regulation.",
   "c": 9
  },
  {
   "who": "David Medine, Center for Global Development",
   "group": "Expert",
   "stance": "concern",
   "view": "“Localization is usually the wrong answer to legitimate data policy issues.”",
   "c": 48
  },
  {
   "who": "Rebeca Grynspan, Secretary-General, UNCTAD",
   "group": "Development partner",
   "stance": "mixed",
   "view": "The world urgently needs a renewed focus on global digital and data governance; UNCTAD wants data to flow as freely as necessary and possible.",
   "c": 49
  }
 ],
 "world": {
  "title": "How other countries treat payment and financial data",
  "cols": [
   "Country",
   "Rule",
   "Model",
   "Lesson"
  ],
  "rows": [
   [
    "India",
    "RBI circular of 6 Apr 2018; FAQs of Jun 2019 [26][27]",
    "Store in India; process abroad only with 24-hour return [27]",
    "Enforcement worked, but came three years after the deadline [28][29]"
   ],
   [
    "China",
    "PBoC notice of Jan 2011 [32]",
    "Store, process and analyse in China [32]",
    "The strictest model; ITIF counts 29 Chinese measures [45]"
   ],
   [
    "Russia",
    "National card processing from 2015; law 242-FZ [33][34]",
    "Domestic processing system [34]",
    "Kept domestic cards working when networks left in 2022 [35]"
   ],
   [
    "Indonesia",
    "National Payment Gateway rule 2017; GR 71/2019 [36][37]",
    "Domestic switching on Indonesian-owned infrastructure [37]",
    "Localise the switch, not every system [36]"
   ],
   [
    "European Union",
    "Regulation 2018/1807 [41]",
    "Localisation prohibited; supervisors guaranteed access [41]",
    "Access can replace location"
   ],
   [
    "Kenya",
    "Data Protection (General) Regulations 2021 [21]",
    "Local copy for strategic state data; payments not listed [21]",
    "Narrow, category-based rule"
   ],
   [
    "South Africa",
    "National Policy on Data and Cloud 2024 [23]",
    "Only national-security government data kept local [23]",
    "Pulled back from a broad 2021 draft [23]"
   ],
   [
    "Pakistan",
    "SBP cloud outsourcing framework 2023 [42]",
    "Offshore material workloads need approval [42]",
    "Approval instead of a ban"
   ]
  ]
 },
 "home": {
  "title": "Inside Nigeria: who said what before the extension",
  "cols": [
   "Who",
   "What was reported",
   "Source date",
   "Status"
  ],
  "rows": [
   [
    "CBN",
    "“The compliance date hasn't changed. It's 1st of January, 2027.” [9]",
    "Oct 2026",
    "Superseded on 31 Dec [1]"
   ],
   [
    "CBN and NITDA survey",
    "59% of 44 institutions said they were ready; 18% had started migrating [10]",
    "9 Dec 2026",
    "Basis for the extension [1]"
   ],
   [
    "CBN, NITDA and NIBSS",
    "Inspected Digital Realty, Equinix, 21st Century and MTN facilities in Lagos [11]",
    "23 Dec 2026",
    "Local capacity judged sufficient [11]"
   ],
   [
    "Data-centre and cloud firms",
    "Nobus Cloud, Open Access Data Centres and Layer3 said they were ready [9]",
    "Oct 2026",
    "Contracts due 31 Mar 2027 [4]"
   ],
   [
    "Fintech founders",
    "Concerns over processing capacity, disaster recovery and downtime [8]",
    "18 Jun 2026",
    "Extra time granted [1]"
   ],
   [
    "KPMG Nigeria",
    "Six readiness gaps for data-centre operators [14]",
    "Aug 2026",
    "Open"
   ],
   [
    "Government",
    "Localisation for public institutions from late 2027 or 2028 [11]",
    "23 Dec 2026",
    "Planned"
   ]
  ]
 },
 "watch": [
  "Whether the CBN publishes the 31 December extension circular and its interim milestones on its own website [1][4].",
  "How many institutions file board-approved localisation assessments by 31 January 2027 [4].",
  "Domestic hosting contracts due by 31 March 2027, and whether local data-centre capacity under construction comes online [4][18].",
  "The first quarterly progress reports from April 2027, and any case-by-case relief [4].",
  "Outages or fee increases during migration, especially at smaller fintechs [8][12].",
  "Whether other African central banks copy the rule, and how it fits AfCFTA digital trade commitments [25].",
  "The localisation timetable for Nigerian public institutions, expected from late 2027 or 2028 [11]."
 ],
 "sources": [
  [
   "CBN extends banks, fintechs data localisation deadline by nine months",
   "The Guardian (Nigeria), 1 Jan 2027",
   "https://guardian.ng/news/cbn-extends-banks-fintechs-data-localisation-deadline-by-nine-months/"
  ],
  [
   "CBN grants conditional extension of data localisation deadline to September 30",
   "Tribune Online, 1 Jan 2027",
   "https://tribuneonlineng.com/cbn-grants-conditional-extension-of-data-localisation-deadline-to-september-30/"
  ],
  [
   "CBN extends payment data localisation deadline to Sept 2027",
   "Channels Television, 1 Jan 2027",
   "https://www.channelstv.com/2027/01/01/cbn-extends-payment-data-localisation-deadline-to-sept-2027/"
  ],
  [
   "CBN extends data localisation deadline to September 2027",
   "Techeconomy, Jan 2027",
   "https://techeconomy.ng/cbn-extends-data-localisation-deadline-september-2027"
  ],
  [
   "Frequently asked questions on data localisation (updated 4 Nov 2026)",
   "Central Bank of Nigeria, 4 Nov 2026",
   "https://www.cbn.gov.ng/Out/2026/CCD/FAQ%20Data%20Localisation%20Updated%2004-11-2026.pdf"
  ],
  [
   "CBN data localisation and market structure rules",
   "PwC Nigeria, 2026",
   "https://www.pwc.com/ng/en/assets/pdf/cbn-data-localisation-and-market-structure-rules.pdf"
  ],
  [
   "Localise payment data, CBN tells fintechs",
   "Techpoint Africa, 16 Jun 2026",
   "https://techpoint.africa/news/localise-payment-data-cbn-tells-fintechs/"
  ],
  [
   "CBN data localisation push raises concerns",
   "Techpoint Africa, 18 Jun 2026",
   "https://techpoint.africa/insight/cbn-data-localisation-push-raises-concerns/"
  ],
  [
   "CBN insists on data localisation, says no extension in January 2027 deadline",
   "ThisDay, 8 Oct 2026",
   "https://www.thisdaylive.com/2026/10/08/cbn-insists-on-data-localisation-says-no-extension-in-january-2027-deadline/"
  ],
  [
   "CBN warns banks over offshore vendors, says January 2027 data localisation deadline stands",
   "Nairametrics, 9 Dec 2026",
   "https://nairametrics.com/2026/12/09/cbn-warns-banks-over-offshore-vendors-says-january-2027-data-localisation-deadline-stands/"
  ],
  [
   "Regulators assess local data centres ahead of 2027 payment data deadline",
   "The Guardian (Nigeria), 23 Dec 2026",
   "https://guardian.ng/news/regulators-assess-local-data-centres-ahead-of-2027-payment-data-deadline/"
  ],
  [
   "2027 deadline: Financial institutions face high-stakes cloud migration",
   "Daily Trust, 27 Aug 2026",
   "https://dailytrust.com/?p=1945261"
  ],
  [
   "CBN’s data localisation mandate: what Nigerian fintechs need to know",
   "Mondaq (Tope Adebayo LP), 8 Jul 2026",
   "https://www.mondaq.com/cbns-data-localisation-mandate-what-nigerian-fintechs-need-to-know/1813412"
  ],
  [
   "CBN’s Data Localisation Directive",
   "KPMG Nigeria, Aug 2026",
   "https://assets.kpmg.com/content/dam/kpmgsites/ng/pdf/2026/08/CBN%E2%80%99s%20Data%20Localisation%20Directive.pdf.coredownload.inline.pdf"
  ],
  [
   "E-payment transactions in Nigeria hit all-time high of N1.07 quadrillion in 2024",
   "Nairametrics (NIBSS data), 29 Jan 2025",
   "https://nairametrics.com/2025/01/29/e-payment-transactions-in-nigeria-hit-all-time-high-of-n1-07-quadrillion-in-2024"
  ],
  [
   "NIBSS National Payment Stack processes N13trn in 258m transactions",
   "ThisDay, 4 Dec 2026",
   "https://www.thisdaylive.com/2026/12/04/nibss-national-payment-stack-processes-n13trn-in-258m-transactions/"
  ],
  [
   "Africa’s instant payment transactions surge to $1.8 trillion in 2025 as Nigeria retains continental lead",
   "Innovation Village (AfricaNenda SIIPS 2026), 19 Nov 2026",
   "https://innovation-village.com/africas-instant-payment-transactions-surge-to-1-8-trillion-in-2025-as-nigeria-retains-continental-lead/"
  ],
  [
   "Data Center Market Briefs: Nigeria 2026",
   "Xalam Analytics for the EU D4D Hub Digital Investment Facility, Jan 2026",
   "https://cms.d4dhub.eu/assets/Initiatives/Data-Governance-in-Africa/Digital-Investment-Facility/Data-Center-Market-Briefs-Nigeria-2026.pdf"
  ],
  [
   "Data localisation requirement in NITDA’s Guidelines for Nigerian Content Development in ICT",
   "Digital Policy Alert",
   "https://digitalpolicyalert.org/change/13259-data-localisation-requirement-in-national-information-technology-development-agencys-guidelines-for-nigerian-content-development-in-information-and-communication-technology"
  ],
  [
   "Nigeria’s Cross-Border Data Transfer Regulation",
   "ITIF, 9 Jun 2025 (updated 5 Feb 2026)",
   "https://itif.org/publications/2025/06/09/nigeria-cross-border-data-transfer-regulation/"
  ],
  [
   "The Data Protection (General) Regulations, 2021 (Legal Notice No. 263)",
   "Office of the Data Protection Commissioner, Kenya",
   "https://www.odpc.go.ke/wp-content/uploads/2024/03/THE-DATA-PROTECTION-GENERAL-REGULATIONS-2021-1.pdf"
  ],
  [
   "Law No. 058/2021 relating to the protection of personal data and privacy",
   "Digital Policy Alert",
   "https://digitalpolicyalert.org/event/24866-implemented-law-no-0582021-relating-to-the-protection-of-personal-data-and-privacy-including-business-registration-requirements"
  ],
  [
   "South Africa: the National Policy on Data and Cloud, some highlights",
   "Bowmans, 18 Jul 2024",
   "https://bowmanslaw.com/insights/south-africa-the-national-policy-on-data-and-cloud-some-highlights/"
  ],
  [
   "The African Union’s Data Policy Framework: context, key takeaways and implications",
   "Future of Privacy Forum, 29 Mar 2023",
   "https://fpf.org/blog/the-african-unions-data-policy-framework-context-key-takeaways-and-implications-for-data-protection-on-the-continent/"
  ],
  [
   "Protocol to the Agreement Establishing the AfCFTA on Digital Trade (text as of 18 Feb 2024)",
   "GhaLII",
   "https://ghalii.org/akn/aa-au/act/protocol/2024/free_trade_area_on_digital_trade/eng@2024-02-18"
  ],
  [
   "Storage of Payment System Data (RBI/2017-18/153)",
   "Reserve Bank of India, 6 Apr 2018",
   "https://website.rbi.org.in/web/rbi/-/notifications/storage-of-payment-system-data-11244"
  ],
  [
   "FAQs on Storage of Payment System Data",
   "Reserve Bank of India, 26 Jun 2019",
   "https://www.rbi.org.in/Scripts/FAQView.aspx?Id=130"
  ],
  [
   "RBI takes supervisory action on card networks American Express Banking Corp. and Diners Club International Ltd",
   "Reserve Bank of India, 23 Apr 2021",
   "https://website.rbi.org.in/web/rbi/-/press-releases/rbi-takes-supervisory-action-on-card-networks-american-express-banking-corp.-and-diners-club-international-ltd-51471"
  ],
  [
   "Reserve Bank of India takes supervisory action on Mastercard Asia/Pacific Pte. Ltd.",
   "Reserve Bank of India, 14 Jul 2021",
   "https://website.rbi.org.in/ta/web/rbi/-/press-releases/reserve-bank-of-india-takes-supervisory-action-on-mastercard-asia-pacific-pte.-ltd.-51895"
  ],
  [
   "RBI lifts business restrictions on Mastercard Asia/Pacific Pte. Ltd.",
   "Reserve Bank of India, 16 Jun 2022",
   "https://rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=53877"
  ],
  [
   "RBI lifts business restrictions imposed on American Express Banking Corp",
   "Business Standard, 24 Aug 2022",
   "https://www.business-standard.com/amp/article/finance/rbi-lifts-business-restrictions-imposed-on-american-express-banking-corp-122082401129_1.html"
  ],
  [
   "Notice of the People’s Bank of China on protecting personal financial information (Yin Fa (2011) No. 17)",
   "State Council Gazette, China, Jan 2011",
   "https://www.gov.cn/gongbao/content/2011/content_1918924.htm"
  ],
  [
   "Deadline for compliance with Russian localization law set for September 1, 2015",
   "Hunton & Williams Privacy and Cybersecurity Law Blog, 2 Jan 2015",
   "https://www.hunton.com/privacy-and-cybersecurity-law-blog/2015/01/02/deadline-for-compliance-with-russian-localization-law-set-for-september-1-2015/"
  ],
  [
   "BOFIT Weekly 19/2015",
   "Bank of Finland Institute for Emerging Economies, 8 May 2015",
   "https://bofit.fi/en/monitoring/weekly/2015/vw201519_2"
  ],
  [
   "Russia credit card transactions: NSPK and Mir",
   "Fortune, 1 Apr 2022",
   "https://fortune.com/2022/04/01/russia-credit-card-transactions-nspk-mir/"
  ],
  [
   "Cross-border data transfers: an Indonesian law update",
   "Herbert Smith Freehills, May 2021",
   "https://www.hsfkramer.com/notes/indonesia/2021-05/cross-border-data-transfers-an-indonesian-law-update"
  ],
  [
   "FAQ on Bank Indonesia Regulation 19/8/PBI/2017 on the National Payment Gateway",
   "Bank Indonesia, 2017",
   "https://www.bi.go.id/en/publikasi/peraturan/Documents/FAQ_PBI_190817.pdf"
  ],
  [
   "Vietnam issues new guidance on data localisation requirement",
   "Allens, 25 Aug 2022",
   "https://www.allens.com.au/insights-news/insights/2022/08/Vietnam-issues-new-guidance-on-data-localisation-requirement/"
  ],
  [
   "Annual Report 2013: Law on Payment and Securities Settlement Systems",
   "Central Bank of the Republic of Türkiye, 2014",
   "https://www3.tcmb.gov.tr/yillikrapor/2013/en/m-2-4-5.php"
  ],
  [
   "Turkey’s central bank adopts new secondary legislation on payment services and e-money",
   "CMS, Dec 2021",
   "https://cms.law/en/tur/legal-updates/turkey-s-central-bank-adopts-new-secondary-legislation-on-payment-services-and-e-money"
  ],
  [
   "Regulation (EU) 2018/1807 on a framework for the free flow of non-personal data",
   "Official Journal of the European Union, 28 Nov 2018",
   "https://eur-lex.europa.eu/eli/reg/2018/1807/oj/eng"
  ],
  [
   "SBP issues framework on outsourcing to CSPs",
   "Business Recorder, 17 Jan 2023",
   "https://www.brecorder.com/news/40220652/sbp-issues-framework-on-outsourcing-to-csps"
  ],
  [
   "A preliminary mapping of data localisation measures",
   "OECD Trade Policy Papers, 13 Jun 2022",
   "https://one.oecd.org/document/TAD/TC/WP(2022)2/FINAL/en/pdf"
  ],
  [
   "The nature, evolution and potential implications of data localisation measures",
   "OECD, Nov 2023",
   "https://search.oecd.org/science/the-nature-evolution-and-potential-implications-of-data-localisation-measures-179f718a-en.htm"
  ],
  [
   "How barriers to cross-border data flows are spreading globally, what they cost, and how to address them",
   "ITIF, 19 Jul 2021",
   "https://itif.org/publications/2021/07/19/how-barriers-cross-border-data-flows-are-spreading-globally-what-they-cost/"
  ],
  [
   "The costs of data localisation: a friendly fire on economic recovery",
   "ECIPE, May 2014",
   "https://ecipe.org/publications/dataloc"
  ],
  [
   "Stocktake of international data standards relevant to cross-border payments",
   "Financial Stability Board, 25 Sep 2023",
   "https://fsb.org/uploads/P250923.pdf"
  ],
  [
   "Data localization: a ‘tax’ on the poor (Working Paper 674)",
   "Center for Global Development, Jan 2024",
   "https://www.cgdev.org/sites/default/files/data-localization-tax-poor.pdf"
  ],
  [
   "UNCTAD calls on countries to make digital data flow for the benefit of all",
   "UNCTAD, 29 Sep 2021",
   "https://unctad.org/press-material/unctad-calls-countries-make-digital-data-flow-benefit-all"
  ],
  [
   "Needed: a global approach to data in the digital age",
   "IMF Blog, 26 Oct 2021",
   "https://www.imf.org/en/blogs/articles/2021/10/26/needed-a-global-approach-to-data-in-the-digital-age"
  ]
 ],
 "related": [
  "n373",
  "n363",
  "n350"
 ]
},
{
 "id": "a10",
 "theme": "cyb",
 "sector": "Fintech & payments",
 "region": "Asia-Pacific",
 "country": "bangladesh",
 "date": "26 Dec 2026",
 "readMins": 15,
 "kicker": "Cybersecurity · Bangladesh in South Asian context",
 "title": "Switched off for safety: what Bangladesh’s digital banking freeze says about cyber resilience in South Asian finance",
 "standfirst": "In the week before Christmas, at least 34 Bangladeshi banks shut or limited internet banking, apps and wallet links after a wave of cyberattacks, and the central bank told them not to reopen fully until the national cyber agency gives clearance. Ten years after hackers took $81 million from Bangladesh Bank, and in the same week that attackers moved ₹92.5 crore out of a state-owned bank in Pune, GovTec looks at how the crisis unfolded, what the numbers show, how India, Pakistan, Kenya and the EU handle such shocks, and what it will take to switch digital finance back on safely.",
 "infographic": {
  "title": "Bangladesh’s December banking cyber crisis, at a glance",
  "sub": "A warning in November, a breach on 30 November, and a near-nationwide pause in December.",
  "blocks": [
   {
    "type": "stats",
    "title": "The scale",
    "items": [
     {
      "icon": "bank",
      "v": "14",
      "l": "banks, a finance company and a mobile wallet named by Bangladesh Bank as hit or at risk (22 Dec 2026)",
      "c": 3
     },
     {
      "icon": "alert",
      "v": "34",
      "l": "banks that suspended or restricted online banking from 20 December",
      "c": 7
     },
     {
      "icon": "coin",
      "v": "Tk 27 cr",
      "l": "loss at Bangladesh Krishi Bank alone, initial central bank assessment (23 Dec)",
      "c": 7
     },
     {
      "icon": "server",
      "v": "5,721",
      "l": "IP addresses blocked by the National Cyber Security Agency, plus 428 disconnected",
      "c": 4
     }
    ]
   },
   {
    "type": "flow",
    "title": "How it unfolded",
    "steps": [
     {
      "icon": "alert",
      "date": "17 Nov",
      "status": "done",
      "label": "Government CIRT issues a high-risk alert",
      "c": [
       6
      ]
     },
     {
      "icon": "bank",
      "date": "29 Nov",
      "status": "done",
      "label": "Bangladesh Bank warns all banks",
      "c": [
       1
      ]
     },
     {
      "icon": "server",
      "date": "30 Nov",
      "status": "done",
      "label": "First breach, through a known GeoServer flaw",
      "c": [
       4
      ]
     },
     {
      "icon": "shield",
      "date": "20–21 Dec",
      "status": "done",
      "label": "Banks pause online services; regulator says stay offline until safe",
      "c": [
       2,
       6
      ]
     },
     {
      "icon": "check",
      "date": "24 Dec",
      "status": "planned",
      "label": "Phased reopening, full restart only after cyber agency clearance",
      "c": [
       11
      ]
     }
    ]
   },
   {
    "type": "iconArray",
    "title": "Most developing economies are not ready",
    "pct": 47,
    "icon": "shield",
    "big": "47%",
    "label": "of 74 emerging and developing economies surveyed by the IMF had a national, financial-sector cyber strategy",
    "c": 18,
    "legend": [
     "strategy in place",
     "no strategy"
    ]
   },
   {
    "type": "compare",
    "title": "Two Pune banks, eight years apart",
    "items": [
     {
      "label": "Cosmos Bank, Aug 2018",
      "v": 94.42,
      "text": "₹94.42 crore",
      "icon": "card"
     },
     {
      "label": "Bank of Maharashtra, Dec 2026",
      "v": 92.55,
      "text": "₹92.55 crore",
      "icon": "transfer",
      "hl": true
     }
    ],
    "c": [
     26,
     22
    ],
    "note": "Amounts moved out by attackers, as reported at the time."
   }
  ]
 },
 "keynums": [
  {
   "v": "14",
   "l": "institutions named by Bangladesh Bank on 22 December 2026 as hit by, or at risk from, the attacks",
   "c": 3
  },
  {
   "v": "34",
   "l": "banks that suspended or restricted online banking from 20 December 2026",
   "c": 7
  },
  {
   "v": "Tk 27 crore",
   "l": "Bangladesh Krishi Bank’s loss in the central bank’s initial assessment (23 Dec 2026); the ICT minister had put losses at Tk 48 lakh at three banks",
   "c": 7
  },
  {
   "v": "Tk 102,242 bn",
   "l": "value of digital transactions in Bangladesh in 2025, up 13% on 2024 (Bangladesh Bank Payment Systems Report)",
   "c": 20
  },
  {
   "v": "$81 m",
   "l": "taken in the February 2016 Bangladesh Bank heist through stolen SWIFT credentials; about $18 m was recovered",
   "c": 16
  },
  {
   "v": "47%",
   "l": "of 74 emerging and developing economies had a financial-sector cyber strategy (IMF, April 2024)",
   "c": 18
  }
 ],
 "body": [
  {
   "h": "The short version",
   "p": [
    "From Sunday 20 December 2026, at least 34 banks in Bangladesh suspended or restricted internet banking, mobile apps and links to mobile wallets after a run of cyberattacks [7][13]. On 21 December Bangladesh Bank told lenders not to restart suspended services until they were safe [2], and on 22 December it named 14 institutions that had been hit or were at risk: twelve banks, the finance company Meridian Finance and Investment, and the mobile wallet Nagad [3][37]. Citizens Bank denies it was attacked and Nagad says it stopped every attempt [7].",
    "The National Cyber Security Agency (NCSA) traced the first breach to 30 November, through a known flaw in GeoServer software on Bangladesh Agricultural Research Council servers, followed by a second wave on National Data Centre servers on 5 December. It described the operation as apparently AI-assisted and found no clear evidence of large-scale data theft or ransomware up to 21 December [4]. Losses are still disputed: the ICT minister spoke of Tk 48 lakh at three banks [5], while the central bank’s initial assessment put Bangladesh Krishi Bank’s loss alone at about Tk 27 crore [7].",
    "On 24 December the central bank said services would reopen in phases, bank by bank, and that no full restart would happen without clearance from the NCSA. “Security comes first,” said its spokesperson, Arief Hossain Khan [11][12]. The pause protects customers in the short run, but each day offline pushes people back to branches and cash and tests trust in the digital payments the country has spent a decade building [4][20]."
   ]
  },
  {
   "h": "Background and history: how did Bangladesh get here?",
   "p": [
    "Bangladesh has lived with banking cyber risk since February 2016, when attackers used SWIFT credentials stolen with a keystroke logger to send nearly three dozen payment orders worth $951 million from Bangladesh Bank’s account at the Federal Reserve Bank of New York. Five orders, worth $101 million, were authorised; $81 million reached the Philippines and only about $18 million of it was recovered [16]. The heist became a global case study in weak authentication and missing segregation of duties [16].",
    "Since then the legal base has changed three times. The Digital Security Act 2018 created a national digital security council, the Cyber Security Act 2023 replaced it, and the Cyber Security Ordinance 2025, promulgated on 21 May 2025, repealed the 2023 act; the national cyber body under the ordinance dates from 26 August 2025 [33]. Its role in December, giving the clearance on which banks’ return depends, is the first big test of that new structure [11].",
    "Meanwhile, digital finance grew fast. Internet banking passed Tk 1 trillion in a single month for the first time in January 2025 [21], and internet banking transactions rose by more than Tk 1.99 trillion, or over 32%, in July–January of the 2025–26 financial year compared with a year earlier [19]. The more of the economy runs through these channels, the more a shutdown costs."
   ]
  },
  {
   "h": "What do the data show?",
   "p": [
    "Bangladesh Bank’s Payment Systems Report 2025 counts 546.3 crore digital transactions worth Tk 102,242 billion in 2025, both up 13% on 2024, while the value of non-digital transactions fell 7% [20]. Digital channels now carry about a third of all payment value (GovTec calculation from the same report) [20]. A pause across a large share of banks therefore touches salaries, supplier payments and remittances, not just shopping.",
    "Across the world, the IMF finds that the number of cyberattacks has almost doubled since before the pandemic and that nearly one-fifth of incidents hit financial firms, about half of them banks [17][18]. Financial firms have reported almost $12 billion in direct losses since 2004, and the IMF estimates that an extreme loss for the sector, expected about once in ten years, has grown from about $300 million in 2017 to up to $2.2 billion [18].",
    "Official fraud data can mislead. In India, card, internet and digital payment frauds of ₹1 lakh and above reported by banks fell from 28,836 cases worth ₹1,452 crore in 2023–24 to 293 cases worth ₹29 crore in 2025–26, while the value of all bank frauds rose 46% to ₹48,021 crore [24]. The categories capture large cases reported by banks, not the mass of small scams, and a single attack such as December’s at Bank of Maharashtra (₹92.55 crore) can exceed a whole year of reported digital fraud [22][24]."
   ]
  },
  {
   "h": "What happened when other countries’ banks were attacked?",
   "p": [
    "India has seen two big attacks on Pune banks. In August 2018 attackers hit Cosmos Bank’s ATM switch and moved ₹94.42 crore in two days, about ₹78 crore through some 12,000 card withdrawals abroad and ₹13.92 crore by SWIFT to Hong Kong [26][27]. Between 14 and 17 December 2026, attackers changed administrative roles on Bank of Maharashtra’s online banking platform and moved ₹92.55 crore from institutional accounts in 1,113 transactions, mostly from a state rural roads scheme; the bank restored the money to the scheme account [22][23]. India requires cyber incidents to be reported to CERT-In within six hours [32], and the RBI is considering a “kill switch” that would let customers block all debit transactions at once [25].",
    "Pakistan’s 2018 episode is the closest parallel to Bangladesh’s pause. After BankIslami lost Rs 2.6 million in an attack on 27 October 2018 [28], around ten banks blocked international card payments as a precaution and the State Bank of Pakistan ordered banks to tighten card security and monitor transactions in real time [29]. Officials disagreed on the scale: PakCERT spoke of 19,864 compromised cards at 22 banks, while the central bank said only one bank had been breached [30].",
    "Elsewhere, rules now push for speed and openness. Since 17 January 2025 the EU’s Digital Operational Resilience Act (DORA) has required financial firms to report major ICT incidents to supervisors under a single regime [31]. In December 2026 the Central Bank of Kenya told payment providers to report material fraud, data breaches and disruptions within 24 hours, and barred account opening on an AI decision alone [34][35]."
   ]
  },
  {
   "h": "Where does Bangladesh stand now?",
   "p": [
    "By 23 December Bangladesh Bank teams had visited around 40 banks and financial institutions, and the regulator said most of the missing money was traceable within the banking and mobile wallet networks and had been blocked [8]. It plans inspections at 24 banks and eventually 61 in phases [9][13], gave all banks two working days to audit recovered and unrecovered amounts [10], and ordered transactions frozen in accounts with incomplete or unverified customer checks, which it believes attackers exploited [6].",
    "Banks will repay customers who lost money through the banks’ own failings, with separate treatment for losses caused by customers sharing PINs or one-time codes [9][13]. Banks that ignored the regulator’s instructions will be held liable, though none had been found to do so by 24 December [11]. The finance minister, the central bank and bank associations agreed on 22 December to draw up a joint cyber defence plan within seven to ten days [14].",
    "Two gaps remain. There is still no single official loss figure, and the government and central bank have not published the criteria the NCSA will use to clear banks, beyond an eight-point directive and vulnerability testing [5][7][8]. Mobile money also felt the shock: bKash paused five bank-linked services at the banks’ request while keeping wallet-to-wallet transfers running [15]."
   ]
  },
  {
   "h": "Outlook: what could happen next?",
   "p": [
    "Orderly restart (most likely): banks reopen in phases through January as they pass inspections and testing, the joint plan sets shared monitoring and reporting, and the central bank publishes refund rules. Digital volumes dip in December and recover over the following months [8][9][14].",
    "Slow, uneven restart: clearance takes weeks for weaker banks, especially state-owned lenders that were hit hardest, so customers move money to banks and wallets that are back online. Disputes over who pays for losses drag on, and remittances and merchant payments shift back to cash for a time [7][11].",
    "Second shock: a new breach, or evidence that the attackers took data after all, forces another pause. That would hurt trust far more than the first freeze and could push the government towards tighter, slower rules for remote account opening and app banking [4][6]."
   ]
  },
  {
   "h": "GovTec’s assessment",
   "p": [
    "Switching services off was a defensible emergency step: money was moving out through weak points, and most of it could still be traced and blocked inside the country [8]. But a pause is not a plan. A financial system that can only protect itself by going offline has a resilience problem that the next attack will expose again.",
    "Three things would make the restart credible. First, one official, regularly updated account of what happened, which institutions lost what and how much was recovered, instead of conflicting figures from ministers, regulators and banks [5][7]. Second, published clearance criteria and a reporting deadline in hours, as India, Kenya and the EU already set [31][32][34]. Third, stronger identity checks for remotely opened accounts and wallets, since mule accounts are how stolen money moves [6].",
    "The lesson from 2016, Pune and Karachi is the same: attackers go after the weakest connected system, often a supplier or an old server rather than the bank’s core [4][16][26]. Bangladesh’s new cyber agency now has a chance to show that a coordinated national response can be faster and more open than the scattered responses of the past."
   ]
  }
 ],
 "policy": {
  "intro": "The response draws on a new cyber law and a stack of emergency central bank orders.",
  "rows": [
   [
    "Cyber Security Ordinance",
    "21 May 2025",
    "Repealed the Cyber Security Act 2023; basis for the national cyber body [33]",
    "In force"
   ],
   [
    "Bangladesh Bank warning to all banks",
    "29 Nov 2026",
    "Told banks to follow national cyber security guidance, on the cyber agency’s advice [1][4]",
    "Issued"
   ],
   [
    "Order to keep suspended services offline",
    "21 Dec 2026",
    "No restart until services are safe [2]",
    "In force"
   ],
   [
    "Freeze on accounts with unverified customer checks",
    "Dec 2026",
    "Stops transactions in accounts with incomplete or unverified KYC [6]",
    "In force"
   ],
   [
    "Loss audit letter to all banks",
    "22 Dec 2026",
    "Two working days to report recovered and unrecovered amounts; review of four types of logs [10]",
    "Issued"
   ],
   [
    "Joint cyber defence plan",
    "Agreed 22 Dec 2026",
    "Central bank, bank associations and government to draft a first plan in 7–10 days [14]",
    "In preparation"
   ],
   [
    "NCSA clearance for full restart",
    "Announced 24 Dec 2026",
    "No full-scale digital banking until the cyber agency gives clearance [11][36]",
    "Pending"
   ]
  ]
 },
 "implementation": {
  "intro": "The emergency steps are moving; the rules that would prevent a repeat are not yet written.",
  "rows": [
   [
    "Inspections of affected banks",
    "12 teams from 22 Dec; 24 banks planned, 61 in phases",
    "on track",
    "Teams had visited around 40 institutions by 23 Dec [8][9][13]"
   ],
   [
    "Tracing and blocking stolen money",
    "From 22 Dec",
    "on track",
    "Most funds said to be traceable within banks and wallets [8]"
   ],
   [
    "Official loss figure",
    "Promised at end of investigation",
    "delayed",
    "Minister’s Tk 48 lakh and central bank’s Tk 27 crore (one bank) differ [5][7]"
   ],
   [
    "Refund guidelines for customers",
    "Planned",
    "not started",
    "Banks to repay losses caused by their own failings [9]"
   ],
   [
    "Phased reopening of digital services",
    "From 21–24 Dec",
    "unclear",
    "Most banks back on a limited scale; full restart needs clearance [11]"
   ],
   [
    "Joint cyber defence plan",
    "Due about 1 Jan 2027",
    "unclear",
    "7–10 days from 22 Dec [14]"
   ]
  ]
 },
 "economics": {
  "figures": [
   {
    "v": "Tk 102,242 bn",
    "l": "digital transactions in Bangladesh, 2025",
    "c": 20
   },
   {
    "v": "Tk 1.047 tn",
    "l": "internet banking in January 2025, the first month above Tk 1 trillion",
    "c": 21
   },
   {
    "v": "Tk 27 crore",
    "l": "Bangladesh Krishi Bank’s loss, initial assessment",
    "c": 7
   },
   {
    "v": "$12 bn",
    "l": "direct losses reported by financial firms worldwide since 2004",
    "c": 18
   },
   {
    "v": "$2.2 bn",
    "l": "IMF estimate of a once-in-ten-years extreme cyber loss for financial firms",
    "c": 18
   }
  ],
  "p": [
   "The direct losses reported so far are small next to the flows at risk. Even the larger estimate, about Tk 27 crore at one bank [7], is a tiny fraction of the Tk 102,242 billion that moved digitally in 2025 [20]. The bigger cost is the pause itself: payments delayed, customers queuing at branches [4], and businesses and families falling back on cash.",
   "Who pays matters for incentives. If banks must refund customers when their own controls fail [9], they have a reason to invest; if losses fall on customers, trust in digital channels will suffer. The IMF’s work suggests the sector’s potential extreme losses are now measured in billions of dollars worldwide [18], which argues for shared defences, testing and insurance rather than bank-by-bank responses."
  ]
 },
 "charts": [
  {
   "type": "bar",
   "title": "Digital payments keep growing in Bangladesh",
   "sub": "Value of digital transactions, Tk billion",
   "fmt": "int",
   "rows": [
    [
     "2024",
     90383,
     ""
    ],
    [
     "2025",
     102242,
     "hl"
    ]
   ],
   "c": [
    20
   ]
  },
  {
   "type": "bar",
   "title": "In India, reported digital payment fraud fell sharply",
   "sub": "Card, internet and digital payment frauds of ₹1 lakh and above reported by banks, ₹ crore",
   "fmt": "int",
   "rows": [
    [
     "2023–24",
     1452,
     ""
    ],
    [
     "2024–25",
     517,
     ""
    ],
    [
     "2025–26",
     29,
     "hl"
    ]
   ],
   "c": [
    24
   ]
  },
  {
   "type": "bar",
   "title": "How Cosmos Bank lost ₹94 crore in 2018",
   "sub": "Amounts moved out by attackers, ₹ crore",
   "fmt": "dec",
   "rows": [
    [
     "Card withdrawals abroad (Visa)",
     78,
     "hl"
    ],
    [
     "SWIFT transfers to Hong Kong",
     13.92,
     ""
    ],
    [
     "Card withdrawals in India (RuPay)",
     2.5,
     ""
    ]
   ],
   "c": [
    26
   ]
  },
  {
   "type": "bar",
   "title": "The worst-case cyber loss for finance has grown",
   "sub": "IMF estimate of an extreme loss for financial firms, expected once in ten years, $ million",
   "fmt": "int",
   "rows": [
    [
     "2017",
     300,
     ""
    ],
    [
     "Latest estimate (2024)",
     2200,
     "hl"
    ]
   ],
   "c": [
    18
   ]
  }
 ],
 "timeline": {
  "title": "Bank cyberattacks and the rules that followed",
  "items": [
   [
    "Feb 2016",
    "Hackers take $81 million from Bangladesh Bank through SWIFT",
    16
   ],
   [
    "Aug 2018",
    "Cosmos Bank, Pune, loses ₹94.42 crore through its ATM switch and SWIFT",
    26
   ],
   [
    "27 Oct 2018",
    "Attack on BankIslami; about ten Pakistani banks then block international card use",
    28
   ],
   [
    "May 2022",
    "India requires cyber incidents to be reported to CERT-In within six hours",
    32
   ],
   [
    "Apr 2024",
    "IMF warns that cyber risk threatens financial stability",
    17
   ],
   [
    "17 Jan 2025",
    "EU’s DORA rules for financial firms apply",
    31
   ],
   [
    "21 May 2025",
    "Bangladesh promulgates the Cyber Security Ordinance",
    33
   ],
   [
    "17 Nov 2026",
    "Bangladesh’s government CIRT issues a high-risk alert",
    6
   ],
   [
    "30 Nov 2026",
    "First breach, through a GeoServer flaw on a research council server",
    4
   ],
   [
    "14–17 Dec 2026",
    "₹92.55 crore moved out of Bank of Maharashtra",
    22
   ],
   [
    "Dec 2026",
    "Kenya’s central bank sets 24-hour incident reporting for payment firms",
    34
   ],
   [
    "20 Dec 2026",
    "Dozens of Bangladeshi banks pause online services",
    7
   ],
   [
    "22 Dec 2026",
    "Bangladesh Bank names 14 institutions; inspections begin",
    3
   ],
   [
    "24 Dec 2026",
    "Phased reopening; full restart only after cyber agency clearance",
    11
   ]
  ]
 },
 "impact": [
  {
   "who": "Bank customers",
   "dir": "−",
   "size": "High",
   "text": "Lost access to internet and app banking for days; refunds promised where banks were at fault [9][13]."
  },
  {
   "who": "Customers who lost money",
   "dir": "±",
   "size": "Medium",
   "text": "Most funds said to be traceable and blocked [8]; losses from shared PINs or codes are treated separately [9]."
  },
  {
   "who": "Mobile wallet users",
   "dir": "−",
   "size": "Medium",
   "text": "Bank-linked wallet services paused; wallet-to-wallet transfers kept running [15]."
  },
  {
   "who": "State-owned banks",
   "dir": "−",
   "size": "High",
   "text": "Among the hardest hit, including the largest reported loss at Bangladesh Krishi Bank [3][7]."
  },
  {
   "who": "Bangladesh Bank and the NCSA",
   "dir": "±",
   "size": "High",
   "text": "A first test of coordinated national response; credibility depends on clear figures and criteria [4][11]."
  },
  {
   "who": "Other South Asian regulators",
   "dir": "+",
   "size": "Medium",
   "text": "A live case for faster reporting rules and customer-side kill switches [25][32]."
  }
 ],
 "voices": [
  {
   "who": "Arief Hossain Khan, spokesperson and Executive Director, Bangladesh Bank",
   "group": "Government",
   "stance": "support",
   "view": "“Security comes first.” There is no reason to rush the whole system back until security is fully ensured.",
   "c": 11
  },
  {
   "who": "Faqir Mahbub Anam, Telecommunications and ICT Minister, Bangladesh",
   "group": "Government",
   "stance": "concern",
   "view": "The impact was limited and the money stayed in the country, but “We are concerned about AI.”",
   "c": 5
  },
  {
   "who": "Amir Khosru Mahmud Chowdhury, Finance Minister, Bangladesh",
   "group": "Government",
   "stance": "support",
   "view": "“There is nothing to panic about.”",
   "c": 4
  },
  {
   "who": "Abdul Hai Sarker, chairman, Bangladesh Association of Banks",
   "group": "Industry",
   "stance": "mixed",
   "view": "No damage had been done so far, but there are still chances of hacking.",
   "c": 4
  },
  {
   "who": "Mashrur Arefin, chairman, Association of Bankers Bangladesh, and City Bank MD",
   "group": "Industry",
   "stance": "mixed",
   "view": "“Cyberattacks are now a global problem.”",
   "c": 7
  },
  {
   "who": "Alamgir Hossain, managing director, Citizens Bank",
   "group": "Industry",
   "stance": "concern",
   "view": "Denied that his bank was attacked, although it is on the central bank’s list.",
   "c": 7
  },
  {
   "who": "IMF Global Financial Stability Report team",
   "group": "Development partner",
   "stance": "concern",
   "view": "Only about half of countries surveyed had a financial-sector cyber strategy or dedicated regulations.",
   "c": 17
  },
  {
   "who": "Muhammad Sohail, Cybercrimes Director, Federal Investigation Agency, Pakistan (2018)",
   "group": "Government",
   "stance": "concern",
   "view": "“Banks hide information about cyber robberies.”",
   "c": 30
  }
 ],
 "world": {
  "title": "How other countries handle bank cyber shocks",
  "cols": [
   "Country",
   "What happened or applies",
   "Response",
   "Lesson"
  ],
  "rows": [
   [
    "India",
    "₹92.55 crore moved from Bank of Maharashtra, Dec 2026 [22]; Cosmos Bank ₹94.42 crore, 2018 [26]",
    "Money restored to the scheme account [23]; six-hour reporting to CERT-In [32]",
    "Fast reporting; RBI weighs a customer kill switch [25]"
   ],
   [
    "Pakistan",
    "BankIslami attack, Oct 2018 [28]",
    "About ten banks blocked international card use; SBP ordered real-time monitoring [29]",
    "Precautionary pauses work only with clear public figures [30]"
   ],
   [
    "Kenya",
    "Directive to payment providers, Dec 2026 [34]",
    "24-hour reporting of fraud and breaches; no AI-only onboarding [35]",
    "Identity checks and reporting in one rulebook"
   ],
   [
    "European Union",
    "DORA, applied from 17 Jan 2025 [31]",
    "Single regime for reporting major ICT incidents [31]",
    "Resilience rules cover suppliers as well as banks"
   ],
   [
    "Global",
    "Financial firms face nearly one-fifth of incidents [18]",
    "Only 49% of surveyed developing economies have incident reporting regimes [18]",
    "Most countries still lack the basics"
   ]
  ]
 },
 "home": {
  "title": "Inside Bangladesh: what each institution reported",
  "cols": [
   "Institution",
   "What was reported",
   "Source date",
   "Status"
  ],
  "rows": [
   [
    "Bangladesh Krishi Bank",
    "Largest loss, about Tk 27 crore, in the initial assessment [7]",
    "23 Dec 2026",
    "Under investigation"
   ],
   [
    "Islami Bank",
    "About Tk 38 lakh taken from internet banking accounts on 3 December [6]",
    "22 Dec 2026",
    "Under investigation"
   ],
   [
    "BDBL",
    "Unauthorised transfers of about Tk 13 lakh through the National Payment Switch via its app [1][2]",
    "21 Dec 2026",
    "Under investigation"
   ],
   [
    "Sonali Bank",
    "Several internet services suspended from 15 December [9]",
    "23 Dec 2026",
    "Phased reopening"
   ],
   [
    "Nagad",
    "On the central bank’s list; says all attempts were stopped and no customer lost money [7]",
    "23 Dec 2026",
    "Disputed"
   ],
   [
    "Citizens Bank",
    "On the central bank’s list; managing director denies any attack [7]",
    "23 Dec 2026",
    "Disputed"
   ],
   [
    "bKash",
    "Paused five bank-linked services at banks’ request [15]",
    "21 Dec 2026",
    "Wallet transfers kept running"
   ]
  ]
 },
 "watch": [
  "The joint cyber defence plan due about 1 January 2027, and whether it sets incident reporting deadlines [14].",
  "A single official loss and recovery figure from Bangladesh Bank [5][7].",
  "Published refund guidelines for customers who lost money [9].",
  "The criteria the National Cyber Security Agency uses to clear banks for a full restart [8][11].",
  "Whether India’s RBI moves ahead with a customer kill switch for digital payments [25].",
  "Digital transaction figures for December 2026 and January 2027, to measure the cost of the pause [20]."
 ],
 "sources": [
  [
   "Over two dozen banks suspend or limit digital services amid cyber threat fears",
   "Dhaka Tribune, 21 Dec 2026",
   "https://www.dhakatribune.com/business/428203/over-two-dozen-banks-suspend-or-limit-digital"
  ],
  [
   "No digital banking until security is assured: Bangladesh Bank",
   "bdnews24.com, 21 Dec 2026",
   "https://bdnews24.com/economy/ozzgeg8ag6"
  ],
  [
   "Sonali, Islami Bank, Nagad among 14 institutions hit by cyberattacks: BB",
   "The Financial Express, 22 Dec 2026",
   "https://thefinancialexpress.com.bd/national/sonali-islami-bank-nagad-among-14-institutions-hit-by-cyberattacks-bb"
  ],
  [
   "Regulator lists, sends inspection teams for mending digital holes",
   "The Financial Express, 23 Dec 2026",
   "https://thefinancialexpress.com.bd/trade/regulator-lists-sends-inspection-teams-for-mending-digital-holes"
  ],
  [
   "Tk 4.8m stolen by cyberattacks at three banks: ICT minister",
   "The Financial Express, 22 Dec 2026",
   "https://thefinancialexpress.com.bd/national/tk-480mn-stolen-by-cyberattacks-at-three-banks-ict-minister"
  ],
  [
   "Major setback for digital transactions",
   "Prothom Alo English, 22 Dec 2026",
   "https://en.prothomalo.com/bangladesh/ux3s1e8pl0"
  ],
  [
   "AI-driven cyberattacks pound digital banking in Bangladesh",
   "The Daily Star via Asia News Network, 23 Dec 2026",
   "https://asianews.network/ai-driven-cyberattacks-pound-digital-banking-in-bangladesh/"
  ],
  [
   "Most funds lost in cyberattacks traceable, blocked within banking networks: BB",
   "BSS, 23 Dec 2026",
   "https://www.bssnews.net/news/459702"
  ],
  [
   "Bangladesh Bank plans inspections at 24 banks over cyber risks",
   "bdnews24.com, 23 Dec 2026",
   "https://bdnews24.com/business/wza71q6oec"
  ],
  [
   "Bangladesh Bank orders audits of cyberattack losses",
   "Traders Union, 23 Dec 2026",
   "https://tradersunion.com/news/regulators/show/4847150-bangladesh-bank-cyberattack-loss-audits/"
  ],
  [
   "Bangladesh Bank: No full-scale digital banking without security clearance",
   "Dhaka Tribune (UNB), 24 Dec 2026",
   "https://www.dhakatribune.com/business/banks/428458/bangladesh-bank-no-full-scale-digital-banking"
  ],
  [
   "Cyberattacks: Banks’ digital services will not fully resume until security is ensured, says Bangladesh Bank",
   "Prothom Alo English, 24 Dec 2026",
   "https://en.prothomalo.com/business/local/v8b36c222k"
  ],
  [
   "Cyberattacks force 34 Bangladeshi banks to cut online services",
   "The Next Web, 25 Dec 2026",
   "https://thenextweb.com/news/bangladesh-banks-cyberattacks-online-services-bank-of-india"
  ],
  [
   "BB, other banks to prepare joint plan to tackle cyber threats",
   "The Business Standard, 22 Dec 2026",
   "https://www.tbsnews.net/economy/banking/bb-other-banks-prepare-joint-plan-tackle-cyber-threats-1639916"
  ],
  [
   "bKash suspends bank-linked services, keeps wallet running",
   "The Daily Star, 21 Dec 2026",
   "https://www.thedailystar.net/business/news/bkash-suspends-bank-linked-services-keeps-wallet-running-4366081"
  ],
  [
   "Lessons Learned From the Bangladesh Bank Heist",
   "ISACA Journal, 6 Dec 2023",
   "https://www.isaca.org/resources/isaca-journal/issues/2023/volume-6/lessons-learned-from-the-bangladesh-bank-heist"
  ],
  [
   "Rising Cyber Threats Pose Serious Concerns for Financial Stability",
   "IMF Blog, 9 Apr 2024",
   "https://www.imf.org/en/blogs/articles/2024/04/09/rising-cyber-threats-pose-serious-concerns-for-financial-stability"
  ],
  [
   "Global Financial Stability Report, Chapter 3: Cyber Risk: A Growing Concern for Macrofinancial Stability",
   "IMF, April 2024",
   "https://imf.org/-/media/Files/Publications/GFSR/2024/April/English/ch3.ashx"
  ],
  [
   "Internet banking transactions up over 32pc in July-Jan of FY 26",
   "The Financial Express, 17 Apr 2026",
   "https://thefinancialexpress.com.bd/home/internet-banking-transactions-up-over-32pc-in-july-jan-of-fy-26"
  ],
  [
   "Digital transactions up 13% in volume, value in 2025: BB report",
   "The Daily Star, 2026",
   "https://www.thedailystar.net/business/news/digital-transactions-13-volume-value-2025-bb-report-4201181"
  ],
  [
   "Monthly digital banking deals past Tk 1.0t mark in January",
   "The Financial Express, 29 Mar 2025",
   "https://thefinancialexpress.com.bd/economy/monthly-digital-banking-deals-past-tk-10t-mark-in-january"
  ],
  [
   "Bank of Maharashtra tanks 6% on ₹92-cr cyber fraud; sees no material impact",
   "Business Standard, 21 Dec 2026",
   "https://www.business-standard.com/amp/markets/news/bank-of-maharashtra-share-tanks-6-on-92-cr-cyber-fraud-sees-no-material-impact-126122100386_1.html"
  ],
  [
   "Bank of Maharashtra cyber fraud: ₹86.14 cr returned to govt account; BCCI gets ₹3.92 cr back",
   "Upstox News, 21 Dec 2026",
   "https://upstox.com/news/business-news/latest-updates/bank-of-maharashtra-cyber-fraud-86-14-cr-returned-to-govt-account-bcci-gets-3-92-cr-back/article-205339/"
  ],
  [
   "Bank frauds down 57% to 10,114 cases but up 46% to ₹48,021 Cr in FY26 vs FY25",
   "Outlook Business (PTI), 29 May 2026",
   "https://www.outlookbusiness.com/news/financial-institutions-report-over-10000-cases-of-fraud-involving-48000-cr-in-fy26-rbi-data"
  ],
  [
   "Bank fraud amount jumps 46% to ₹48,021 crore in FY26; RBI weighs kill switch to curb digital risks",
   "Free Press Journal, 29 May 2026",
   "https://www.freepressjournal.in/business/bank-fraud-amount-jumps-46-to-48021-crore-in-fy26-rbi-weighs-kill-switch-to-curb-digital-risks"
  ],
  [
   "Hackers transfer Rs 94 crore from Pune’s Cosmos Bank",
   "Business Standard (IANS), 14 Aug 2018",
   "https://business-standard.com/article/news-ians/hackers-transfer-rs-94-crore-from-pune-s-cosmos-bank-118081400538_1.html"
  ],
  [
   "Cosmos Bank cyberheist",
   "Security Affairs, 17 Aug 2018",
   "https://securityaffairs.com/75406/cyber-crime/cosmos-bank-cyberheist.html"
  ],
  [
   "Cyber attack costs BankIslami Rs2.6m",
   "Dawn, 30 Oct 2018",
   "https://www.dawn.com/news/1442324"
  ],
  [
   "Around 10 banks block international payments on debit and credit cards",
   "Dawn, 4 Nov 2018",
   "https://www.dawn.com/news/1443474"
  ],
  [
   "Banks being hit by cyber attacks: FIA",
   "The Express Tribune, 7 Nov 2018",
   "https://tribune.com.pk/story/1842178/banks-hit-cyber-attacks-fia"
  ],
  [
   "Entry into application of DORA regulation on 17 January 2025",
   "CSSF, Luxembourg, 15 Jan 2025",
   "https://www.cssf.lu/en/2025/01/entry-in-application-of-dora-regulation-on-17-january-2025/"
  ],
  [
   "India: new and onerous cyber security framework and breach reporting obligations",
   "Linklaters, 25 May 2022",
   "https://www.linklaters.com/en/insights/blogs/digilinks/2022/may/india-new-and-onerous-cyber-security-framework-and-breach-reporting-obligations"
  ],
  [
   "National Cyber Security Agency (Bangladesh)",
   "Wikipedia",
   "https://en.wikipedia.org/wiki/National_Cyber_Security_Agency_(Bangladesh)"
  ],
  [
   "Regulatory Directive to Payment Service Providers (PSPs) on Customer and Merchant Onboarding",
   "Central Bank of Kenya, Dec 2026",
   "https://centralbank.go.ke/wp-content/uploads/page/Regulatory-Directive-to-Payment-Service-Providers-on-Customer-and-Merchant-Onboarding.pdf"
  ],
  [
   "CBK Bars AI-Only Account Approvals Under New Payments Onboarding Rules",
   "The Kenyan Wallstreet, 14 Dec 2026",
   "https://kenyanwallstreet.com/cbk-ai-only-approvals-payments-onboarding-rules"
  ],
  [
   "No full-scale digital banking without security clearance: Bangladesh Bank",
   "The Business Standard, 24 Dec 2026",
   "https://www.tbsnews.net/economy/banking/no-full-scale-digital-banking-without-security-clearance-bangladesh-bank-1642181"
  ],
  [
   "BB: 12 banks, 1 NBFI & Nagad affected by cyberattack",
   "Dhaka Tribune, 22 Dec 2026",
   "https://www.dhakatribune.com/business/banks/428274/bb-12-banks-1-nbfi-nagad-affected-by"
  ]
 ],
 "related": [
  "n353",
  "n340",
  "n345",
  "n341",
  "n343",
  "n350"
 ]
},
{
 "id": "a9",
 "theme": "dpi",
 "sector": "Health",
 "region": "Asia-Pacific",
 "country": "nepal",
 "date": "19 Dec 2026",
 "readMins": 16,
 "kicker": "Digital identity · Nepal in global context",
 "title": "No number, no treatment? What Nepal’s health insurance rule says about making national ID the key to public services",
 "standfirst": "Since 16 December, people insured under Nepal’s public health programme must give a national ID number, and those who come back a second time without it get emergency care only. Two days later came reports of the full text of a Supreme Court ruling that banks may not insist on the same ID until a data protection law exists. From India’s ration shops to Uganda’s clinics and Kenya’s new health authority, what happens when an ID becomes the gate to a service, who is left outside, and how to design the gate so that it opens.",
 "infographic": {
  "title": "ID as the key to care, at a glance",
  "sub": "One number can stop double enrolment. It can also stop a patient at the hospital desk.",
  "blocks": [ { "type": "stats", "title": "Nepal’s rule and the global gap", "items": [ { "icon": "health", "v": "16+", "l": "age from which insured Nepalis must give a national ID number, from 16 December 2026", "c": 1 }, { "icon": "people", "v": "9.87 m", "l": "people enrolled in Nepal’s health insurance since 2016; about 5.97 million are active", "c": 9 }, { "icon": "globe", "v": "800 m", "l": "people worldwide without official proof of identity; more than half are children", "c": 13 }, { "icon": "alert", "v": "1.5–2 m", "l": "people in Jharkhand, India, who lost food rations at some point after biometric checks and record matching", "c": 16 } ] }, { "type": "flow", "title": "At a Nepali hospital desk", "steps": [ { "icon": "id", "label": "Patient aged 16 or over shows insurance card and national ID", "note": "Digital card, plastic card or photocopy", "c": [ 1 ] }, { "icon": "check", "label": "Number already in the system: treated", "c": [ 1 ] }, { "icon": "clock", "label": "First visit without it: treated, number requested", "c": [ 3 ] }, { "icon": "alert", "label": "Second visit without it: emergency care only", "c": [ 1 ] } ] }, { "type": "iconArray", "title": "Enrolled is not the same as covered", "pct": 60, "icon": "health", "big": "60%", "label": "of the 9.87 million people ever enrolled in Nepal’s health insurance were active members in April 2026", "c": 9, "legend": [ "active", "not renewed" ] }, { "type": "compare", "title": "What a shared identifier can do well: papers needed for social assistance in Türkiye", "items": [ { "label": "Before", "v": 17, "text": "17 documents", "icon": "server" }, { "label": "After linking 22 institutions", "v": 1, "text": "1 document", "icon": "link", "hl": true } ], "c": [ 11 ], "note": "Figures cited in the World Bank’s December 2026 guidance note, as reported by Biometric Update." }
  ]
 },
 "keynums": [
  { "v": "16 Dec 2026", "l": "national ID number becomes compulsory for insured patients aged 16 and over in Nepal", "c": 1
  },
  { "v": "9 Oct 2026", "l": "Supreme Court verdict barring banks from insisting on the ID before a data protection act; full text reported on 18 December", "c": 6
  },
  { "v": "5.97 m", "l": "active members of Nepal’s health insurance, out of 9.87 million enrolled", "c": 9
  },
  { "v": "800 m", "l": "people without official proof of identity worldwide, down from just over 1 billion in 2017", "c": 13
  },
  { "v": "88%", "l": "of cancelled ration cards in a Jharkhand study belonged to real households", "c": 17
  },
  { "v": "5", "l": "principles in the World Bank’s new guidance on ID in health, social policy and education", "c": 11
  }
 ],
 "body": [
  { "h": "The short version", "p": [ "On 16 December 2026 Nepal’s Health Insurance Board began requiring a national identity number from every insured person aged 16 or over who enrols, renews or asks for treatment [1][4]. The rule has a cushion: on a first visit without the number, the hospital is told to treat the patient and ask for it. On a second visit, anyone whose number has still not been entered receives emergency services only [1][3]. People aged 90 and over and those with complete physical disabilities are exempt [3].", "Two days later, The Kathmandu Post reported that the full text of a Supreme Court verdict had recently been made public. It forbids the central bank from making the same ID compulsory for banking until Parliament passes a data protection act, and tells banks to accept citizenship certificates and driving licences in the meantime [6]. The ruling is about banks and says nothing on health insurance in the reports GovTec read. But the contrast is hard to miss: an ID that the court says cannot be the only key to a bank account is now the only lasting key to routine insured care.", "Nepal is not alone. Indonesia wants its ID number to unlock at least 22 services [28], Kenya has tied health cover to ID and fingerprints [25][26], and the World Bank published guidance on exactly this question on 4 December [11]. The evidence from earlier adopters points the same way: linking services to one ID can remove duplicates and paperwork, but the people cut off are mostly real and entitled, unless the design protects them [11][16][17]." ]
  },
  { "h": "Background and history: from a card to a condition", "p": [ "National ID systems were long a proof of who you are. Over the past fifteen years they have become a condition for what you can get. India’s Aadhaar set the pattern: built as an optional number, it was linked to rations, cooking gas and pensions. In September 2018 India’s Supreme Court upheld its use for welfare but struck down its use by private firms, for bank accounts and for mobile phones, and said no one should be denied benefits because authentication failed [18].", "Uganda’s Registration of Persons Act of 2015 requires institutions that provide public services to ask for a national ID number or card [21]. Three organisations went to the High Court in April 2022, arguing that this shut older people out of the Senior Citizens’ Grant and women out of health centres [21][23]. Ghana chose to merge rather than add: its insurance authority said in 2022 that the Ghana Card would replace the separate health insurance card, with members linking the two by phone [19].", "Nepal’s own path has been uneven. The National Identity Card and Civil Registration Act of 2020 treats the card as a primary basis for services [6]. In May 2024 the government decided to require it for social security allowances and pensions, starting in 28 districts; the Supreme Court halted that with an interim order on 23 August 2024, then on 19 January 2025 a full bench dismissed the petition and told the government to carry on [8]. Banks, SIM cards and now health insurance followed [8][1]." ]
  },
  { "h": "What the data show: fewer people without ID, but the last ones are hardest to reach", "p": [ "The global trend is good. The World Bank’s count of people without official proof of identity fell from just over 1 billion in 2017 to 850 million in 2021 and about 800 million in the latest round [13]. That is roughly one person in ten, and more than half are children whose births were never registered [13][15]. More than 400 million of them live in Sub-Saharan Africa; South Asia, including India, Bangladesh and Nepal, led recent gains [14].", "But progress has slowed: the fall was about 150 million in the first four years and 50 million in the next period, on GovTec’s calculation from these rounded figures [13]. Those still without an ID are not a random group. In low-income countries women are 5.1 percentage points less likely than men to have one, and people with little schooling, outside work or in rural areas are less likely too [12]. Where coverage is lowest, in Sub-Saharan African countries below 70%, people name distance (45%), missing documents (42%) and cost (40%) as reasons [12]. These are often the same people who most need public health care and cash support.", "Nepal shows how many steps lie between enrolment and use. By early 2025 about 16.54 million people had applied for a national ID and 6.05 million cards had been printed, but only 1.95 million had reached their owners [8]. By late May 2026 about 20 million were enrolled and about 4 million held a printed card [37]. This is why the rule accepts a digital card or a photocopy, and why the number, not the plastic, is what counts [1]." ]
  },
  { "h": "What other countries found", "p": [ "The best evidence comes from Jharkhand in India, where economists Karthik Muralidharan, Paul Niehaus and Sandip Sukhtankar studied a randomised roll-out of Aadhaar fingerprint checks in ration shops, covering a sample of 15.1 million people [16]. Fingerprint checks alone did not measurably reduce leakage or average benefits, but raised beneficiaries’ costs by 17% and cut off people whose cards were not linked: nearly 300,000 lost access [16]. A later step, using the new transaction records to reduce grain supplies to shops, did cut leakage but also cut what people received. In all, 1.5 to 2 million people lost rations at some point [16]. About 88% of the cards cancelled in the state belonged to real households, not ghosts [17].", "Kenya shows the administrative version of the problem. Ouma Oluga, Principal Secretary for Medical Services, said the Social Health Authority receives about 6,000 calls a day, over 2,000 of them from people whose ID and SIM card details do not match, and that many people remain unregistered because they have no national ID card [25]. In July 2026 the authority extended fingerprint checks to children aged 7 to 17, but with a fallback: where a fingerprint cannot be taken, facilities use the parent’s ID number and a one-time code [26].", "Others show what helps. Türkiye linked 22 institutions through a common identifier and reportedly cut the papers needed for social assistance from 17 to one, and waiting times from months to days [11]. Ghana’s insurer paid GH¢245 million to the ID authority so that about 3 million children could get cards [20]. Benin ties free ID issuance to enrolment for cash transfers [11]. The common thread is that the state brings the ID to the person before demanding it." ]
  },
  { "h": "Where Nepal stands now", "p": [ "The Board’s reasons are practical: confirm identity, end double enrolment, update customer records and manage claims better [4][5]. They matter because the scheme is in financial trouble. Of 9.87 million people enrolled since 2016, about 5.97 million are active; premiums of Rs 3,500 a family cover only about a quarter of costs; and in April 2026 the shortfall for the coming fiscal year was projected at Rs 25.26 billion [9]. Some hospitals had suspended services, and in July the Board said it had paid Rs 23.44 billion to clear claims up to mid-December 2025 [10]. A clean list of members is worth having when daily claims have risen fivefold in four years, from 9,963 to 50,100 [9].", "The Board has also built in protections that earlier programmes lacked: a grace visit, several forms of proof, exemptions and guaranteed emergency care [1][3]. The reports GovTec read do not say what happens to a patient with a chronic illness who has no ID number by the second visit, whether a refusal can be appealed, or whether the Board will publish how many people are turned away. Reports also differ on the exemption age: two outlets give 90, one gives 80 [2][3][35].", "The legal ground is less settled than the rule suggests. In October the Supreme Court rejected the government’s 2025 security standards as a substitute for legislation, saying ‘law’ means an act passed by Parliament, and said banks’ checks should return only ‘yes’ or ‘no’ [7]. Health insurance involves far more sensitive information than a bank account. Until a data protection act exists, the health programme rests on a Gazette notice and Board directives [3]." ]
  },
  { "h": "Outlook: three scenarios", "p": [ "The gate opens. Hospitals help patients find their number on the spot, most members are linked within a few months, and few people are refused. Duplicate entries fall, claims are checked faster, and Parliament passes a data protection act along the lines the court described [1][7]. The linked register then makes digital health records, which the Board has begun to accept for claims, safer to build [4].", "The quiet drop-off. The rule is applied strictly, but the people it stops do not complain; they simply do not come back. Active membership, already about 60% of those enrolled [9], slips further among older people, migrants’ families and women without papers. The savings look like success until someone checks who disappeared, as researchers did in Jharkhand [16][17].", "Back to court. A patient or an organisation challenges the rule, using the reasoning applied to banks: that an ID cannot be the only accepted proof until a data protection act is in force [6][7]. The Board would then have to accept other documents, as banks now must. Nepal’s courts have moved both ways on this ID since 2024, so the result is hard to predict [8]." ]
  },
  { "h": "GovTec’s assessment", "p": [ "Using one ID across services is sensible, and Nepal’s rule is more careful than many that came before it. The weak point is the second visit. It turns a records problem, which the state can fix, into a treatment problem, which the patient has to bear. The World Bank’s guidance is clear that people should not lose services they are entitled to only because they lack a digital ID when another recognised ID exists, and that treatment should not depend on it [11].", "Four changes would keep the benefits and remove most of the risk. Accept a citizenship certificate or birth registration when the number is missing, as banks must now do [6]. Put the burden of finding the number on the hospital desk and the Board, not the patient. Give the health system its own linked identifier instead of storing the national number in every record, as the World Bank advises [11]. And publish, every month, how many people were asked, linked, exempted and refused. The last is the cheapest and the most important: Jharkhand’s losses came to light because researchers counted them [16].", "For Bangladesh, which has just approved a Tk 9,193 crore plan for a single digital ID partly to prevent duplication in social protection [34][36], and for Sri Lanka, Indonesia and others on the same road, the lesson is about order. Reach people first, pass the data protection law, keep a second door open, and only then make the number compulsory." ]
  }
 ],
 "policy": {
  "intro": "Nepal’s rule sits between an ID law that favours the card and court rulings that limit it.",
  "rows": [ [ "National Identity Card and Civil Registration Act", "2020", "Treats the card as a primary basis for service delivery; the court says it cannot be the only accepted ID [6]", "In force" ], [ "Supreme Court interim order on social security allowances", "23 Aug 2024", "Told the government not to make the ID compulsory for allowances [8]", "Superseded" ], [ "Supreme Court full bench decision", "19 Jan 2025", "Dismissed the petition against compulsory use for government services [8]", "In force" ], [ "Health Insurance Board decision", "Announced Oct 2026", "ID number compulsory for enrolment, renewal and treatment from age 16 [4][5]", "In force since 16 Dec 2026 [1]" ], [ "Supreme Court verdict on banking", "9 Oct 2026; full text reported 18 Dec", "Banks must accept other documents until a data protection act is passed [6][7]", "In force" ], [ "Data protection act covering biometric data", "Ordered Oct 2026", "Purpose, limits, rights, independent oversight, penalties and compensation [6][7]", "Not yet passed" ], [ "World Bank guidance note on ID in health, social policy and education", "4 Dec 2026", "Five principles, including no denial of eligible services only for lack of a digital ID [11]", "Advice, not binding" ]
  ]
 },
 "implementation": {
  "intro": "The rule started on time; the pieces that make it safe are at different stages.",
  "rows": [ [ "Public notice of the rule", "Early Oct 2026", "done", "Reported on 4 October, ten weeks before the start [4]" ], [ "Instructions to hospitals", "Mid-Dec 2026", "done", "Letter from the Board’s spokesperson, reported 11 December [3]" ], [ "Compulsory number at the hospital desk", "16 Dec 2026", "done", "In force, with one grace visit [1]" ], [ "Linking existing members’ numbers", "One-time update", "unclear", "No figure published on how many are already linked [2]" ], [ "Cards in people’s hands", "No published date", "delayed", "About 4 million printed cards held against about 20 million enrolled, late May 2026 [37]" ], [ "Data protection act", "No date", "not started", "Ordered by the Supreme Court; no bill reported in the sources read [6][7]" ]
  ]
 },
 "economics": {
  "figures": [ { "v": "Rs 25.26 bn", "l": "projected shortfall of Nepal’s health insurance for the coming fiscal year (Apr 2026)", "c": 9 }, { "v": "Rs 23.44 bn", "l": "paid to hospitals in the 2025/26 fiscal year, clearing claims up to mid-December 2025", "c": 10 }, { "v": "25%", "l": "share of programme costs covered by the Rs 3,500 family premium", "c": 9 }, { "v": "+17%", "l": "rise in beneficiaries’ costs of collecting rations after fingerprint checks in Jharkhand", "c": 16 }, { "v": "GH¢245 m", "l": "paid by Ghana’s health insurer for children’s ID cards", "c": 20 }
  ],
  "p": [ "Nepal’s insurance gap comes mainly from low premiums, rising use and slow payment, not from a proven volume of fraud. No source GovTec read gives a figure for duplicate members or false claims, so the savings from the ID rule cannot yet be estimated. Set against a shortfall of Rs 25.26 billion [9], even a good clean-up of the register would close only part of it.", "The Jharkhand study is a warning about how savings are counted. When record matching began, the value of grain sent out fell by 19% in areas without fingerprint checks and by 37% in areas with them. In the first, 22% of that fall was food that beneficiaries no longer received; in the second, 34% [16]. The researchers’ simulation found that a ‘clean-slate’ start could have cut leakage without reducing what people received [16]. Design, not technology, decided who paid."
  ]
 },
 "charts": [
  { "type": "bar", "title": "Fewer people lack an ID, but progress has slowed", "sub": "People without official proof of identity worldwide, millions (2017 is ‘just over 1 billion’)", "fmt": "int", "rows": [ [ "2017", 1000, "" ], [ "2021", 850, "" ], [ "Latest round", 800, "hl" ] ], "c": [ 13, 14 ]
  },
  { "type": "bar", "title": "Distance, documents and cost keep people without an ID", "sub": "Reasons given in Sub-Saharan African countries with ID coverage below 70%, %", "fmt": "int", "rows": [ [ "Registration point too far", 45, "hl" ], [ "Missing documents", 42, "" ], [ "Too expensive", 40, "" ] ], "c": [ 12 ]
  },
  { "type": "group", "title": "In Jharkhand, part of the ‘savings’ was food people no longer got", "sub": "Make-up of the fall in value of rations after record matching, %", "fmt": "int", "series": [ "Less leakage", "Less received by people" ], "rows": [ [ "Without fingerprint checks", [ 78, 22 ] ], [ "With fingerprint checks", [ 66, 34 ] ] ], "c": [ 16 ]
  },
  { "type": "bar", "title": "From application to card: where Nepal’s ID got stuck", "sub": "National ID, early 2025, millions", "fmt": "dec", "rows": [ [ "Applied", 16.54, "" ], [ "Cards printed", 6.05, "" ], [ "Sent to districts", 5.53, "" ], [ "Received by owners", 1.95, "hl" ] ], "c": [ 8 ]
  }
 ],
 "timeline": {
  "title": "ID as a condition for services, in Nepal and beyond",
  "items": [ [ "2015", "Uganda’s law tells public services to ask for a national ID", 21 ], [ "2016", "Nepal’s health insurance starts with 32,000 members", 9 ], [ "26 Sep 2018", "India’s Supreme Court limits Aadhaar to welfare and tax", 18 ], [ "2020", "Nepal passes its national ID and civil registration act", 6 ], [ "Apr 2022", "Three groups challenge Uganda’s ID rule in the High Court", 23 ], [ "Aug 2022", "Ghana’s insurer says the Ghana Card will replace its own card", 19 ], [ "23 Aug 2024", "Nepal’s Supreme Court halts compulsory ID for allowances", 8 ], [ "19 Jan 2025", "Full bench dismisses the petition; ID roll-out continues", 8 ], [ "7 Jul 2026", "Kenya extends health insurance fingerprint checks to children", 26 ], [ "9 Oct 2026", "Nepal’s Supreme Court bars compulsory ID for banking", 6 ], [ "4 Dec 2026", "World Bank publishes guidance on ID in health, social policy and education", 11 ], [ "16 Dec 2026", "Nepal’s health insurance rule takes effect", 1 ]
  ]
 },
 "impact": [
  { "who": "Insured patients with an ID number", "dir": "+", "size": "Low", "text": "A one-time update, then little change; cleaner records may speed up claims [2][4]."
  },
  { "who": "Insured patients without a number", "dir": "−", "size": "High", "text": "After one grace visit, emergency care only [1][3]."
  },
  { "who": "Older people and people with disabilities", "dir": "±", "size": "Medium", "text": "Exempt from 90, or with complete physical disability; younger elderly people and those with partial disabilities are not [3]."
  },
  { "who": "Hospitals", "dir": "±", "size": "Medium", "text": "Must check and enter numbers while already waiting on payments [3][10]."
  },
  { "who": "Health Insurance Board", "dir": "+", "size": "Medium", "text": "Fewer double enrolments and better claims control [4]; greater legal exposure without a data protection act [7]."
  },
  { "who": "Other governments linking ID to services", "dir": "±", "size": "Medium", "text": "An early test of the World Bank’s new principles [11]."
  }
 ],
 "voices": [
  { "who": "Dr Pawan Kumar Sah, spokesperson, Health Insurance Board, Nepal", "group": "Government", "stance": "support", "view": "Told hospitals to enter the number from 16 December, but not to block a patient’s first visit.", "c": 3
  },
  { "who": "Justices Sapana Pradhan Malla and Meghraj Pokharel, Supreme Court of Nepal", "group": "Government", "stance": "concern", "view": "‘Law’ means an act enacted by Parliament, ‘not a directive, circular, or standard’ (on banks and the national ID).", "c": 7
  },
  { "who": "World Bank guidance note", "group": "Development partner", "stance": "mixed", "view": "Share ID systems across sectors, but do not deny eligible services only because someone lacks a digital ID.", "c": 11
  },
  { "who": "Karthik Muralidharan, Paul Niehaus and Sandip Sukhtankar, economists", "group": "Expert", "stance": "concern", "view": "Fingerprint checks alone brought no measurable gain on average and hurt the households whose cards were not linked.", "c": 16
  },
  { "who": "Dr Ouma Oluga, Principal Secretary for Medical Services, Kenya", "group": "Government", "stance": "mixed", "view": "When ID and SIM details do not match, ‘the system automatically rejects their applications’.", "c": 25
  },
  { "who": "Aden Duale, Health Cabinet Secretary, Kenya", "group": "Government", "stance": "support", "view": "Says biometrics give each child a secure link to a health record and end duplicate registrations.", "c": 27
  },
  { "who": "Katelyn Cioffi, Center for Human Rights and Global Justice, NYU", "group": "Expert", "stance": "concern", "view": "Ugandans ‘must now prove their identity through this flawed system’ before getting health care or social security.", "c": 21
  },
  { "who": "Bridget Andere, Africa policy analyst, Access Now", "group": "Civil society", "stance": "concern", "view": "Courts must put human rights ‘at the core of any new digital identity system’.", "c": 24
  },
  { "who": "Dr Bernard Okoe Boye, then head of Ghana’s National Health Insurance Authority", "group": "Government", "stance": "support", "view": "Promoted the Ghana Card as ‘one nation, one card for healthcare service’.", "c": 19
  }
 ],
 "world": {
  "title": "How other countries tie ID to services",
  "cols": [ "Country", "What is linked", "Fallback", "What happened"
  ],
  "rows": [ [ "India", "Aadhaar for food rations and other welfare", "Supreme Court: no denial for failed authentication [18]", "In Jharkhand 1.5–2 million people lost rations at some point [16]" ], [ "Uganda", "National ID for health care and old-age grant", "Being sought in court [21]", "Case filed 2022; GovTec found no final judgment in the sources read [22][23]" ], [ "Ghana", "Ghana Card replaces the health insurance card", "Cards for about 3 million children paid for by the insurer [20]", "17.9 million active members in 2024 [20]" ], [ "Kenya", "National ID, SIM and fingerprints for health cover", "ID number plus one-time code if fingerprints fail [26]", "Over 2,000 calls a day about ID–SIM mismatches [25]" ], [ "Indonesia", "ID number for at least 22 services, planned", "Sector numbers would stay [28]", "Law under revision in Dec 2026 [28]" ], [ "Türkiye", "Common identifier across 22 institutions", "—", "Papers for social assistance cut from 17 to 1 [11]" ], [ "United States (Florida)", "Private ID.me checks for food aid, cash and Medicaid", "Kiosks and in-person help [33]", "Announced to start on 17 December 2026 [32]" ]
  ]
 },
 "home": {
  "title": "Inside Nepal and its neighbours: where the number is needed",
  "cols": [ "Service", "Rule", "Alternative accepted", "Status"
  ],
  "rows": [ [ "Health insurance (Nepal)", "ID number from age 16 [1]", "One visit without it; emergency care always [3]", "In force since 16 Dec 2026" ], [ "Bank accounts (Nepal)", "Compulsory ID struck down [6]", "Citizenship certificate, driving licence [6]", "Until a data protection act is passed" ], [ "New SIM cards (Nepal)", "National ID required [8]", "Not stated", "Reported Feb 2025" ], [ "Health ID campaign (Uttar Pradesh, India)", "Aadhaar and mobile number to create an ABHA health ID [29]", "Health workers visit homes [29]", "10 Dec 2026 – 10 Jan 2027" ], [ "Farm benefits (Maharashtra, India)", "Farmer ID required since 15 April 2025 [31]", "Special rules for exceptional cases since Nov 2026 [31]", "1.44 crore IDs issued" ], [ "Farm schemes (Tamil Nadu, India)", "Aadhaar-checked ID for tenant farmers [30]", "Revenue officials verify if the landowner is silent [30]", "Approved Dec 2026" ], [ "Single digital ID (Bangladesh)", "Joins national ID, birth and passport records [34]", "To be decided", "Project approved 8 Dec 2026" ]
  ]
 },
 "watch": [
  "Whether the Health Insurance Board publishes how many patients are refused at the second visit [1].",
  "Any court challenge that applies the banking ruling to health insurance [6].",
  "A data protection bill reaching Nepal’s Parliament, and whether it creates an independent regulator [7].",
  "Active membership figures after the next renewal round, against 5.97 million in April 2026 [9].",
  "How quickly printed cards and digital IDs reach the people who are enrolled but do not have one [37].",
  "Whether Bangladesh and Indonesia write an alternative route into their own ID rules [28][34]."
 ],
 "sources": [
  [ "National Identity Card Number Now Mandatory for Health Insurance Services", "Ratopati, 16 Dec 2026", "https://english.ratopati.com/story/91036/national-id-card-required-to-avail-health-insurance-services-from-today"
  ],
  [ "From today, a national identity card is mandatory to avail health insurance services", "Insurance Khabar, 16 Dec 2026", "https://english.insurancekhabar.com/from-today-a-national-identity-card-is-mandatory-to-avail-health-insurance-services-2/"
  ],
  [ "Health Insurance Board Mandates NIN for Service from Poush 1", "Ratopati, 11 Dec 2026", "https://english.ratopati.com/story/90486/national-id-number-mandatory-for-health-insurance-services-from-december-1"
  ],
  [ "National ID Card Mandatory for Health Insurance from Poush 1", "Ratopati, 4 Oct 2026", "https://english.ratopati.com/story/82234/national-id-card-mandatory-for-health-insurance-from-december-1-with-4-point-decision"
  ],
  [ "Nepal to require national ID for health insurance services from December", "Biometric Update, 16 Oct 2026", "https://www.biometricupdate.com/202610/nepal-to-require-national-id-for-health-insurance-services-from-december"
  ],
  [ "Supreme Court rules national ID cannot be mandatory for banking services until data protection law is enacted", "The Kathmandu Post, 18 Dec 2026", "https://kathmandupost.com/national/2026/12/18/supreme-court-rules-national-id-cannot-be-mandatory-for-banking-services-until-data-protection-law-is-enacted"
  ],
  [ "Nepal Supreme Court Orders Data Protection Law for National ID Biometric Records", "ID Tech, 27 Oct 2026", "https://idtechwire.com/nepal-supreme-court-orders-data-protection-law-for-national-id-biometric-records/"
  ],
  [ "Supreme Court clears way for National ID card implementation, but people continue to face hassles", "The Kathmandu Post, 2 Feb 2025", "https://kathmandupost.com/national/2025/02/02/supreme-court-clears-way-for-national-id-card-implementation-but-people-continue-to-face-hassles"
  ],
  [ "Health insurance scheme faces Rs 25.26bn deficit despite rapid growth", "The Himalayan Times, 10 Apr 2026", "https://thehimalayantimes.com/health/nepals-health-insurance-scheme-enrolls-98-million-but-only-59-million-active-rs-25-billion-funding-gap-looms"
  ],
  [ "Nepal Health Insurance Board Pays Rs 23.44 Billion to Hospitals; Services Set to Resume", "ShareSansar, 3 Jul 2026", "https://www.sharesansar.com/index.php/newsdetail/nepal-health-insurance-board-pays-rs-2344-billion-to-hospitals-services-set-to-resume-2026-07-03"
  ],
  [ "World Bank urges governments to share digital ID infrastructure across public services", "Biometric Update, 9 Dec 2026", "https://www.biometricupdate.com/202612/world-bank-urges-governments-to-share-digital-id-infrastructure-across-public-services"
  ],
  [ "ID4D Global Dataset", "World Bank, Identification for Development", "https://id4d.worldbank.org/global-dataset"
  ],
  [ "Global progress in identification: 3 findings from the latest data", "World Bank Blogs, 30 Oct 2025", "https://blogs.worldbank.org/en/digital-development/global-progress-in-identification--3-findings-from-the-latest-da"
  ],
  [ "2.8B still excluded from digital ID as new gender gaps emerge: World Bank", "Biometric Update, 3 Sep 2026", "https://www.biometricupdate.com/202609/2-8b-still-excluded-from-digital-id-as-new-gender-gaps-emerge-world-bank"
  ],
  [ "New World Bank data shows 800M people worldwide still lack legal identity", "Biometric Update, 5 Nov 2025", "https://www.biometricupdate.com/202511/new-world-bank-data-shows-800m-people-worldwide-still-lack-legal-identity"
  ],
  [ "Identity Verification Standards in Welfare Programs: Experimental Evidence from India", "Muralidharan, Niehaus and Sukhtankar, NBER Working Paper 26744, revised Sep 2021", "https://www.nber.org/papers/w26744.pdf"
  ],
  [ "New Study Backs Reports That Aadhaar-PDS Link in Jharkhand Led to Exclusions", "The Wire, 21 Feb 2020", "https://thewire.in/rights/aadhaar-pds-ration-cards-jharkhand-jpal"
  ],
  [ "SC upholds Aadhaar but with modifications", "Business Standard (IANS), 26 Sep 2018", "https://www.business-standard.com/article/news-ians/sc-upholds-aadhaar-but-with-modifications-third-lead-118092600432_1.html"
  ],
  [ "Ghana Card will soon be the required ID for accessing healthcare – NHIA CEO", "MyJoyOnline, 25 Aug 2022", "https://www.myjoyonline.com/ghana-card-will-soon-be-the-required-id-for-accessing-healthcare-nhia-ceo/"
  ],
  [ "3 million children above 5 to receive Ghana Cards – NHIA", "MyJoyOnline, 2 Jul 2024", "https://www.myjoyonline.com/3-million-children-above-5-to-receive-ghana-cards-nhia/"
  ],
  [ "Human rights gateway or gatekeeper: Digital IDs on trial in Uganda", "OpenGlobalRights, 24 Jul 2023", "https://www.openglobalrights.org/human-rights-gateway-gatekeeper-digital-ids-uganda/"
  ],
  [ "Ruling, Miscellaneous Application No. 650 of 2022", "High Court of Uganda (via Access Now), 24 Mar 2023", "https://www.accessnow.org/court-decision-digital-id-uganda"
  ],
  [ "ISER & Others v Attorney General of Uganda & Another", "Privacy International", "https://privacyinternational.org/legal-action/iser-others-v-attorney-general-uganda-another"
  ],
  [ "Privacy first: Ugandan court hears civil society’s human rights warnings on digital identity system", "Access Now, 27 Mar 2023", "https://www.accessnow.org/press-release/uganda-digital-identity-system-human-rights-warnings/"
  ],
  [ "Thousands locked out of SHA over ID, sim card mismatches", "Nation (Kenya)", "https://beta.nation.co.ke/kenya/health/thousands-locked-out-of-sha-over-id-sim-card-mismatches-5183928"
  ],
  [ "SHA introduces fingerprint checks for children aged 7–17", "The Star (Kenya), 7 Jul 2026", "https://www.the-star.co.ke/news/2026-07-07-sha-introduces-fingerprint-checks-for-children-aged-7-17"
  ],
  [ "Kenya expands digital ID program to minors through health sector rollout", "Biometric Update, 15 Jun 2026", "https://www.biometricupdate.com/202606/kenya-expands-digital-id-program-to-minors-through-health-sector-rollout"
  ],
  [ "Gov’t prioritize using national identity number for 22 public services", "ANTARA News, 28 Nov 2026", "https://en.antaranews.com/news/446043/govt-prioritize-using-national-identity-number-for-22-public-services"
  ],
  [ "Ghaziabad: digital health accounts for 44 lakh people, door-to-door ABHA IDs from 10 December (in Hindi)", "ETV Bharat, 9 Dec 2026", "https://www.etvbharat.com/hi/state/ghaziabad-to-create-digital-health-accounts-for-44-lakh-residents-door-to-door-abha-id-registration-to-begin-december-10-dls26120902147"
  ],
  [ "TN govt opens digital registry for tenant farmers", "DT Next, 12 Dec 2026", "https://www.dtnext.in/news/tamilnadu/tn-govt-opens-digital-registry-for-tenant-farmers"
  ],
  [ "1.44 crore farmer IDs issued in Maharashtra under AgriStack, second-highest in country", "Daily Excelsior (PTI), 27 Nov 2026", "https://www.dailyexcelsior.com/1-44-crore-farmer-ids-issued-in-maharashtra-under-agristack-second-highest-in-country"
  ],
  [ "Florida to require ID.me verification for SNAP, Medicaid and cash assistance", "ID Tech, 27 Nov 2026", "https://idtechwire.com/florida-to-require-id-me-verification-for-snap-medicaid-and-cash-assistance/"
  ],
  [ "Verify your identity with ID.me | MyACCESS", "Florida Department of Children and Families", "https://www.myflfamilies.com/verify"
  ],
  [ "One ID to bind them all", "The Daily Star, 9 Dec 2026", "https://www.thedailystar.net/news/bangladesh/news/one-id-bind-them-all-4356261"
  ],
  [ "Health Insurance National ID Mandatory from Poush 1 for Enrolment and Treatment", "ICT Frame, 13 Dec 2026", "https://ictframe.com/health-insurance-national-id-mandatory/"
  ],
  [ "Govt moves to build secure digital ecosystem", "The Daily Star, 14 Dec 2026", "https://www.thedailystar.net/business/economy/news/govt-moves-build-secure-digital-ecosystem-4360051"
  ],
  [ "Biometrics collected for national identity cards, only 4 million received cards", "Kantipur, 27 May 2026", "https://ekantipur.com/news/2026/05/27/en/biometrics-worth-213-crore-to-make-national-identity-cards-only-4-million-received-cards-49-38.html"
  ]
 ],
 "related": [
  "n319",
  "n320",
  "n296",
  "n192",
  "n260",
  "n317",
  "n241"
 ]
},
{
  id:"a8",
  theme:"dpi",
  sector:"Fintech & payments",
  region:"Europe",
  country:"",
  date:"12 Dec 2026",
  readMins:17,
  kicker:"Digital payments · The euro area in global context",
  title:"Public money goes digital: what Europe’s digital euro deal means, and what the world’s other experiments teach",
  standfirst:"After three and a half years of negotiation, the EU agreed on 10 December to create a digital euro: free for people, usable offline, capped at a few thousand euros per wallet and backed by a guarantee that shops must still take cash. Why Europe wants public digital money when cash is fading and two US card networks carry much of its card spending, what the deal contains, how China, India, Nigeria, the Bahamas, the United States and Britain have fared, and whether the euro can catch up with Pix and UPI.",
  infographic:{"title":"The digital euro deal at a glance","sub":"A public means of payment for 21 countries, agreed in law but still at least two to three years from people’s phones.","blocks":[
    {"type":"stats","title":"The deal in four numbers","items":[
      {"icon":"coin","v":"€0","l":"cost to people of opening a wallet, holding, sending and receiving digital euro","c":1},
      {"icon":"card","v":"€10","l":"payments up to this amount carry no merchant or inter-bank fee","c":1},
      {"icon":"shield","v":"~€3,000","l":"likely holding limit per person, according to ECB President Christine Lagarde (not yet fixed)","c":4},
      {"icon":"clock","v":"24 months","l":"minimum preparation after the ECB decides to issue","c":1}
    ]},
    {"type":"flow","title":"From idea to wallet","steps":[
      {"date":"Oct 2021","status":"done","icon":"chart","label":"ECB opens investigation phase","c":[20]},
      {"date":"28 Jun 2023","status":"done","icon":"law","label":"Commission proposes the single currency package","c":[19]},
      {"date":"19 Dec 2025","status":"done","icon":"law","label":"Council agrees its position","c":[8]},
      {"date":"9 Jul 2026","status":"done","icon":"law","label":"Parliament adopts its position, 416 to 169","c":[3]},
      {"date":"10 Dec 2026","status":"done","icon":"check","label":"Political agreement in trilogue","c":[1]},
      {"date":"H2 2027","status":"planned","icon":"phone","label":"12-month pilot with 36 payment providers","c":[15]},
      {"date":"2029 at earliest","status":"unclear","icon":"coin","label":"Possible first issuance","c":[4]}
    ]},
    {"type":"iconArray","title":"Cash is still used for half of shop payments","pct":52,"icon":"coin","big":"52%","label":"of point-of-sale payments in the euro area were made in cash in 2024, down from 79% in 2016","c":17,"legend":["cash","other means"]},
    {"type":"compare","title":"Public instant payment systems already at scale","items":[
      {"label":"India’s UPI, average per day, Nov 2026","v":824,"text":"824 m payments","icon":"transfer"},
      {"label":"Brazil’s Pix, record day, 4 Dec 2026","v":330.5,"text":"330.5 m payments","icon":"qr"},
      {"label":"Digital euro, today","v":0,"text":"pilot from H2 2027","icon":"coin","hl":true}
    ],"c":[40,38,15],"note":"Pix and UPI are instant payment systems run or overseen by central banks, not central bank digital currencies; they show what public payment rails can reach."}
  ]},
  keynums:[
    {"v":"10 Dec 2026","l":"Council and Parliament reach political agreement on the digital euro and on cash as legal tender","c":1},
    {"v":"~€3,000","l":"holding limit per person mentioned by Christine Lagarde; the exact figure is still to be set","c":4},
    {"v":"52%","l":"share of shop payments made in cash in the euro area in 2024, down from 79% in 2016","c":17},
    {"v":"13","l":"euro area countries that relied only on international card schemes for card payments (ECB, 2025)","c":18},
    {"v":"€1.3 bn","l":"ECB estimate of development costs up to first issuance, plus about €320 m a year to run it","c":14},
    {"v":"146","l":"countries and currency unions exploring a central bank digital currency; only 3 have fully launched one","c":31}
  ],
  body:[
    {"h":"The short version","p":[
      "In the early hours of 10 December 2026, negotiators for the European Parliament and the Council of the EU reached a political agreement on the single currency package: a regulation creating a digital euro, a regulation on how it is offered in EU countries outside the euro area, and a regulation that strengthens the legal tender status of euro notes and coins [1][2][6]. The Irish finance minister, Simon Harris, whose country holds the Council presidency, called the deal ‘truly historic’ [3].",
      "The digital euro will be a form of central bank money that anyone in the euro area can hold in a wallet offered by a bank, a post office, an e-money firm or a regulated crypto-asset provider [1][3]. Opening a wallet, holding money and making and receiving payments will be free; payments between people carry no fee; payments of up to €10 carry no merchant charge; and other merchant fees are capped across the euro area [1]. It will work online and offline, the ECB will not be able to identify users, and offline payments are meant to offer privacy close to cash [1][5]. Most businesses will have to accept it, while shops may no longer refuse cash or put up ‘no cash’ signs [1].",
      "The deal is not a launch. The texts still need formal approval by both institutions; only then will the European Central Bank decide whether to issue, followed by at least 24 months of preparation [1]. A 12-month pilot with ECB and central bank staff starts in the second half of 2027 [15], and the earliest date for people to pay with digital euro is 2029 — a target the ECB’s latest progress report no longer repeats [3][4]."
    ]},
    {"h":"Background and history: why a central bank wants to be in your phone","p":[
      "Today euro area residents can hold public money in only one form: banknotes and coins. Everything on a card or in an app is a claim on a private bank. The Eurosystem began looking at whether to add a digital form of public money in October 2020, opened a formal two-year investigation phase in October 2021 and moved to a preparation phase in November 2023 [20]. The European Commission put forward its legislative proposal on 28 June 2023 [19].",
      "Two arguments drove the project. The first is the decline of cash: the share of shop payments made in cash fell from 79% in 2016 to 52% in 2024 [17]. If cash fades, people lose the only means of payment that is public, free to use and accepted everywhere. The second is dependence. An ECB report in February 2025 found that 13 euro area countries relied only on international card schemes for card payments, and that international schemes handled about 61% of euro area card payments in 2022 [18]. Visa and Mastercard processed 47% of the value of euro area card payments in 2025, according to GlobalData figures reported by Fortune [23]. The ECB warned that this ‘raise[s] questions about the EU’s strategic autonomy in payments’ [18].",
      "The legislation moved slowly. Euro area finance ministers agreed in Copenhagen in September 2025 on how a holding limit would be set: the ECB proposes, member states decide [27][28]. The Council adopted its position on 19 December 2025 under the Danish presidency [8][9]. In Parliament the rapporteur, Fernando Navarrete Rojas of the centre-right EPP, at first wanted the digital euro to be offline-only unless private firms failed to provide a European solution, and had called the project ‘a solution in search of a problem’ [26][9]. He dropped the offline-only position in March 2026, unblocking talks [10]. The economic affairs committee voted 43 to 14 on 23 June and the full Parliament 416 to 169, with 22 abstentions, on 9 July 2026; trilogues began on 13 July [3][12]."
    ]},
    {"h":"What the data show: cash falling, cards foreign, phones rising","p":[
      "The ECB’s 2024 study of consumer payments shows the trend clearly. By number, cash fell from 79% of point-of-sale payments in 2016 to 72% in 2019, 59% in 2022 and 52% in 2024; by value it fell from 42% to 39% between 2022 and 2024 [17]. Cards rose to 39% of payments by number, and mobile and other payments almost doubled to 6% [17]. Yet 62% of consumers still said it was important to have the option to pay in cash [17].",
      "The averages hide wide differences. In 2024 cash made up 22% of shop payments by number in the Netherlands and 27% in Finland, but 64% in Slovenia and 67% in Malta [17]. This matters for the deal: northern countries already pay mostly by card or app, often through a foreign scheme, while southern and central countries still depend on cash and want it protected. The package answers both with one text, which helps explain how it passed.",
      "The private European alternatives are growing but fragmented. Wero, the account-to-account wallet run by the European Payments Initiative, reports 57 million users and 4,600 merchants, with Dutch, Luxembourg and Austrian users still to migrate [29]. Spain’s Bizum, Italy’s Bancomat, Portugal’s MB WAY and others are linking their national schemes so users can pay across borders; Bulgaria’s Blink joined Bizum this month [30]. None of them yet covers all 21 euro area countries, and the ECB’s progress report says 14 countries rely entirely on international card schemes or mobile solutions for in-store payments [16]."
    ]},
    {"h":"What other countries did","p":[
      "Most of the world is still exploring. The Atlantic Council counts 146 countries and currency unions, representing over 98% of global GDP, looking at a central bank digital currency; 41 pilots are under way, but only three countries — the Bahamas, Jamaica and Nigeria — have fully launched one [31]. Early launches struggled. Three years after its October 2020 start, the Bahamas’ Sand Dollar amounted to less than 0.5% of cash in circulation, although about 120,000 of the islands’ 400,000 residents had opened a wallet [35]. Nigeria’s eNaira, launched in 2021, is counted as launched but has had little everyday use [31].",
      "China runs the largest retail project. By the end of November 2025 the e-CNY had processed more than 3.4 billion transactions worth about 16.7 trillion renminbi; a new management and measurement framework took effect on 1 January 2026 as Beijing moved to make the digital yuan more like a deposit [32]. India shows how hard adoption can be next to a free, popular alternative. The RBI says its digital rupee pilots have passed 150 million transactions worth more than Rs 34,000 crore [33], but retail e-rupee in circulation fell 24% in 2025/26, to Rs 771.66 crore [34] — tiny beside UPI, which handled 24.72 billion payments worth ₹31.13 lakh crore in November 2026 alone [40][41].",
      "The two other big currency areas have gone the other way or waited. In the United States, a January 2025 executive order bars federal agencies from promoting or issuing a central bank digital currency, the House passed an anti-CBDC bill in July 2025 [36], and the Fed is now barred from creating one through 2030 [4]. The Bank of England has been in a design phase and said it would announce in 2026 whether to proceed with a digital pound [37]. The lesson most often drawn is that people adopt public payment rails when they are free, fast and everywhere — Brazil’s Pix set a record of 330.5 million payments in a day on 4 December 2026 [38] — and that a digital currency must offer something those rails do not."
    ]},
    {"h":"Where Europe stands now","p":[
      "The agreement settles most of the political fights. Holding limits will be set by the ECB within a ceiling fixed by the Council, which can be reviewed every two years; the limit for companies can be zero, and money above the limit flows automatically to a linked bank account [1][2][3]. Christine Lagarde told a Financial Times event on 9 December that the limit would be around €3,000 [4]. The ECB’s own stress test of a €3,000 limit found that only 9 of 2,025 banks, with 0.1% of banking assets, would risk running their liquidity buffers below the required level [22].",
      "Merchants get a fee cap set as a euro-area average, a ‘no-worse-off’ test against international debit cards, free micropayments up to €10 and free offline payments for at least the first two years; the cap moves to a cost-based model only once that is shown not to be significantly higher [1]. Shops will have 18 months from first issuance to accept the digital euro at the till [3]. Self-employed people and micro-enterprises that accept only cash are exempt [1]. People without a bank account, with disabilities or with limited digital skills can get access through designated providers [1].",
      "The technical work is further ahead than the law. The ECB has selected 36 payment providers from more than 50 applicants for the pilot, chosen two connectivity providers, signed agreements with three European standard setters for tap-to-pay, shop systems and alias payments, and published a revised rulebook after more than 4,000 comments [15][16][21]. Its pilot will start with staff at the ECB and 19 national central banks paying with a ‘beta digital euro’ that is not legal tender [15]. Leadership is also changing: Pablo Hernández de Cos is due to succeed Lagarde early in 2027 and told MEPs the project is ‘a critical project for Europe’ [4]."
    ]},
    {"h":"Outlook: three scenarios","p":[
      "On track. Parliament and Council formally adopt the texts in the first half of 2027, the ECB decides to issue soon after, the pilot runs from the second half of 2027 and the digital euro reaches phones in 2029 or 2030 [3][15]. Banks build it into their own apps, merchants get a cheaper and European way to take card-like payments, and the holding limit of about €3,000 keeps deposits stable [4][22].",
      "Slow start. Formal adoption or the issuance decision slips, the 2029 date goes, as Bloomberg suggests it might [4], and the digital euro arrives into a market where Wero and linked national schemes already cover most countries [29][30]. Use stays low, as with the e-rupee and the Sand Dollar [34][35], and the project mainly serves as a backstop for offline payments and outages.",
      "Infrastructure play. The digital euro becomes less a wallet balance and more a shared European rail: the standards the ECB has signed up for are reused by private schemes [21], merchants route payments over it because fees are capped [1], and cross-border payments stop paying international scheme fees, as the ECB has argued [22]. This is closest to how Pix and UPI succeeded [38][40]."
    ]},
    {"h":"GovTec’s assessment","p":[
      "The deal is a real achievement of law-making: it protects cash, which most people still use and value [17], and it gives Europe a public digital payment option with strong privacy and accessibility rules that consumer groups pressed for [1][12][13]. It also shows that a central bank digital currency is now as much about who owns payment infrastructure as about money itself [18][23].",
      "But the evidence from other countries is sobering. Where a free, instant and widely accepted system already exists, a central bank digital currency struggles to find users [34][40]. Europe’s best chance lies in making the digital euro work as public infrastructure that banks, Wero and national schemes plug into — free for people, cheap for merchants, open in its standards — rather than as one more app competing for attention. For countries in South Asia and Africa watching Europe, the lesson is that a public instant payment switch, like Rwanda’s eKash or India’s UPI [42][40], may deliver most of the benefits sooner and at lower cost."
    ]}
  ],
  policy:{"intro":"The single currency package sets the rules; the ECB still decides whether and when to issue.","rows":[
    ["Regulation establishing the digital euro (2023/0212(COD))","Proposed 2023; agreed 10 Dec 2026","Legal tender status, free basic services, holding limits, merchant fee caps, online and offline use, privacy rules [1]","Political agreement; formal adoption pending [1]"],
    ["Regulation on digital euro services by payment providers in non-euro EU countries (2023/0211(COD))","Proposed 2023; agreed 10 Dec 2026","How banks in non-euro member states may offer the digital euro [1]","Political agreement [1]"],
    ["Regulation on the legal tender of euro banknotes and coins (2023/0208(COD))","Proposed 2023; agreed 10 Dec 2026","Bans refusing cash and ‘no cash’ signs, with exceptions; member states must assess access to cash [1]","Political agreement [1]"],
    ["Council implementing decision on the holding-limit ceiling","After adoption","Sets the maximum the ECB may allow per person; reviewable every two years [2][3]","To come"],
    ["ECB digital euro rulebook","v0.91 published July 2026","Common rules for payment providers using the digital euro [16]","Being finalised"],
    ["ECB issuance decision","After adoption","Decision whether and when to issue, which the Council notes rests with the ECB; at least 24 months of preparation afterwards [1][7]","Not taken"]
  ]},
  implementation:{"intro":"The ECB’s technical work is ahead of the law; the 2029 target is under strain.","rows":[
    ["Investigation and preparation phases","Oct 2021 – Oct 2025","done","Completed over about four years [20]"],
    ["Council and Parliament positions","Dec 2025; Jul 2026","done","Council 19 Dec 2025; Parliament plenary 9 Jul 2026 [8][3]"],
    ["Political agreement","10 Dec 2026","done","Reached in trilogue [1][2]"],
    ["Pilot payment providers selected","Jul 2026","done","36 providers from more than 50 applicants [16][19]"],
    ["Pilot with Eurosystem staff","H2 2027, 12 months","on track","Announced in the 2 Dec 2026 progress report [15]"],
    ["Formal adoption of the regulations","2027","not started","Votes in Parliament and Council still needed [1]"],
    ["First issuance","2029 at earliest","unclear","ECB’s latest progress report no longer repeats the 2029 target [3][4]"]
  ]},
  economics:{"figures":[
    {"v":"€1.3 bn","l":"ECB estimate of development costs up to first issuance","c":14},
    {"v":"€320 m a year","l":"ECB estimate of running costs from 2029, to be covered by seigniorage","c":14},
    {"v":"€4–6 bn","l":"cost banks could bear over four years, as reported by Fortune","c":23},
    {"v":"47%","l":"share of euro area card payment value processed by Visa and Mastercard in 2025 (GlobalData)","c":23},
    {"v":"0.1%","l":"of banking assets held by the 9 banks out of 2,025 that would come under liquidity strain with a €3,000 limit (ECB stress test)","c":22}
  ],"p":[
    "For the ECB, the digital euro is a modest investment: about €1.3 billion to build and about €320 million a year to run, which it expects to cover from seigniorage [14]. Banks face larger costs to connect their apps and systems, put at €4–6 billion over four years in figures reported by Fortune [23]; Italy’s banking association backs the project but has asked for the costs to be spread over time [25].",
    "The economic case rests on fees and resilience. Merchants pay card scheme fees on most electronic payments; the deal caps digital euro fees at a euro-area average, makes payments up to €10 free and promises that merchants will be no worse off than with international debit cards [1]. The ECB has argued that the digital euro would remove international card scheme fees on cross-border euro payments [22]. The main macro-economic risk — people moving deposits out of banks — is what the holding limit is for; the ECB’s stress test suggests a €3,000 limit would strain very few banks [22]."
  ]},
  charts:[
    {"type":"bar","title":"Cash’s share of shop payments has fallen by a third since 2016","sub":"Share of point-of-sale payments made in cash in the euro area, by number, %","fmt":"int","rows":[["2016",79,""],["2019",72,""],["2022",59,""],["2024",52,"hl"]],"c":[17]},
    {"type":"bar","title":"Cash use differs widely across the euro area","sub":"Share of point-of-sale payments made in cash, by number, 2024, %","fmt":"int","rows":[["Netherlands",22,""],["Finland",27,""],["Euro area",52,"hl"],["Slovenia",64,""],["Malta",67,""]],"c":[17]},
    {"type":"group","title":"Cash still matters more by number than by value","sub":"Share of point-of-sale payments in the euro area, %","fmt":"int","series":["Cash","Cards"],"rows":[["2022, by number",[59,34]],["2024, by number",[52,39]],["2022, by value",[42,46]],["2024, by value",[39,45]]],"c":[17]},
    {"type":"bar","title":"India’s retail digital rupee shrank in 2025/26","sub":"Retail e-rupee in circulation at end-March, Rs crore","fmt":"dec","rows":[["Mar 2025",1016.46,""],["Mar 2026",771.66,"hl"]],"c":[34]}
  ],
  timeline:{"title":"The digital euro, from idea to agreement","items":[
    ["Oct 2020","Eurosystem starts preliminary work and a public consultation",20],
    ["Oct 2021","Two-year investigation phase begins",20],
    ["28 Jun 2023","Commission proposes the single currency package",19],
    ["Nov 2023","Preparation phase begins",20],
    ["19 Sep 2025","Euro area finance ministers agree how the holding limit will be set",28],
    ["30 Oct 2025","ECB moves to the next phase and puts costs at €1.3 bn",14],
    ["19 Dec 2025","Council adopts its position",8],
    ["Mar 2026","Parliament rapporteur drops offline-only stance",10],
    ["24 Apr 2026","ECB signs agreements with three European standard setters",21],
    ["9 Jul 2026","Parliament adopts its position, 416 to 169",3],
    ["13 Jul 2026","First trilogue",11],
    ["Jul 2026","36 payment providers chosen for the pilot",19],
    ["2 Dec 2026","ECB progress report sets out the 2027 pilot",15],
    ["10 Dec 2026","Political agreement on the digital euro and cash",1]
  ]},
  impact:[
    {"who":"People in the euro area","dir":"+","size":"Medium","text":"Free basic use, offline payments with cash-like privacy and a right to keep paying in cash [1][5]; holding limited to about €3,000 [4]."},
    {"who":"Merchants","dir":"+","size":"Medium","text":"Capped fees, free payments up to €10 and free offline payments for two years [1]; must accept it within 18 months unless exempt [3]."},
    {"who":"Banks and payment providers","dir":"±","size":"High","text":"Distribute the wallet and keep the customer, but bear set-up costs [23][25]; limit protects deposits [22]."},
    {"who":"International card schemes","dir":"−","size":"Medium","text":"A public alternative for in-store and online payments in countries that rely on them [18][23]."},
    {"who":"People without bank accounts or digital skills","dir":"+","size":"Low","text":"Can get access through designated providers on request [1]."},
    {"who":"Countries outside the euro area","dir":"±","size":"Low","text":"Separate rules for providers in non-euro member states [1]; a reference point for other central banks [31]."}
  ],
  voices:[
    {"who":"Simon Harris, Irish Deputy Prime Minister and Minister for Finance (Council presidency)","group":"Government","stance":"support","view":"Called the agreement ‘truly historic’.","c":3},
    {"who":"Fernando Navarrete Rojas MEP (EPP), Parliament rapporteur","group":"Government","stance":"support","view":"‘Cash and the digital euro go hand in hand, giving Europeans more freedom to choose how they pay’; earlier he had called the project ‘a solution in search of a problem’.","c":1},
    {"who":"Markus Ferber MEP, EPP economic affairs spokesman","group":"Government","stance":"support","view":"‘The digital euro is not a surveillance instrument’; the ECB will not see what users pay for.","c":5},
    {"who":"Christine Lagarde, ECB President","group":"Government","stance":"support","view":"Said the holding limit would be around €3,000 and that the digital euro would counter payment structures dominated by American channels.","c":3},
    {"who":"Piero Cipollone, ECB Executive Board member","group":"Government","stance":"support","view":"‘The timely conclusion of the legislative process would give us and all stakeholders the legal certainty needed to complete preparations.’","c":15},
    {"who":"Agustín Reyna, Director General, BEUC (European consumer organisation)","group":"Civil society","stance":"support","view":"Free and secure basic services are ‘key to consumer take-up’; urged national governments to be equally ambitious.","c":12},
    {"who":"Martina Weimert, CEO, European Payments Initiative (Wero)","group":"Industry","stance":"mixed","view":"‘We are highly dependent on international [payment] solutions’ and ‘we need action urgently’; warned the digital euro will take years.","c":24},
    {"who":"Marco Elio Rottigni, General Manager, Italian Banking Association","group":"Industry","stance":"mixed","view":"Backs the plan as ‘digital sovereignty’ but wants banks’ costs spread over time.","c":25},
    {"who":"Apostolos Thomadakis, Centre for European Policy Studies","group":"Expert","stance":"concern","view":"‘It’s difficult to understand the need for a digital euro.’","c":23},
    {"who":"Radi El Haj, CEO, RS2 (pilot participant)","group":"Industry","stance":"mixed","view":"‘It won’t be easy to replace any of the existing payment methods overnight.’","c":23}
  ],
  world:{"title":"How other central banks have fared with digital money","cols":["Country","Project","Status","What happened"],"rows":[
    ["China","e-CNY","Large-scale pilot","3.4 bn transactions worth about 16.7 trn renminbi by Nov 2025; new framework from Jan 2026 [32]"],
    ["India","Digital rupee (e₹)","Pilot","150 m+ transactions worth Rs 34,000 crore+, but retail circulation fell 24% in 2025/26 [33][34]"],
    ["Nigeria","eNaira","Launched 2021","One of three full launches; little everyday use [31]"],
    ["Bahamas","Sand Dollar","Launched Oct 2020","Under 0.5% of cash in circulation after three years [35]"],
    ["United States","Digital dollar","Barred","Executive order Jan 2025; House anti-CBDC bill Jul 2025; Fed barred through 2030 [36][4]"],
    ["United Kingdom","Digital pound","Design phase","Bank of England said it would decide in 2026 whether to proceed [37]"],
    ["Brazil","Pix (instant payments, not a CBDC)","Live","Record 330.5 m payments in one day, 4 Dec 2026 [38][39]"]
  ]},
  home:{"title":"Inside Europe: private and public payment options","cols":["Scheme","Who runs it","Reach","Status"],"rows":[
    ["Wero","European Payments Initiative (banks)","57 m users; 4,600 merchants [29]","Live in Belgium, France, Germany; more countries migrating [29]"],
    ["Bizum, Bancomat, MB WAY and partners","National bank-owned schemes","Linked across borders; Blink (Bulgaria) added Dec 2026 [30]","Interoperability hub being built with EPI [30]"],
    ["International card schemes","Visa, Mastercard","47% of card payment value in 2025 [23]","Only option for card payments in 13 countries (2025) [18]"],
    ["Digital euro","Eurosystem, distributed by payment providers","All euro area residents [1]","Agreed; pilot H2 2027 [1][15]"],
    ["Cash","Eurosystem","52% of shop payments by number (2024) [17]","Legal tender strengthened by the deal [1]"]
  ]},
  watch:[
    "Formal votes on the three regulations in Parliament and Council [1].",
    "The Council decision on the holding-limit ceiling, and whether it is close to €3,000 [2][4].",
    "Whether the ECB confirms or moves the 2029 issuance date under its new President [4].",
    "The start of the staff pilot in the second half of 2027 and which merchants join [15].",
    "How Wero and the linked national schemes position themselves alongside the digital euro [29][30].",
    "The Bank of England’s decision on a digital pound [37]."
  ],
  sources:[
    ["Digital euro deal: innovation to secure sovereignty, privacy and stability","European Parliament (press release), 10 Dec 2026","https://www.europarl.europa.eu/news/en/press-room/20261116IPR48916/digital-euro-deal-innovation-to-secure-sovereignty-privacy-and-stability"],
    ["Single currency package: Council and Parliament secure agreement on digital euro and cash safeguards","Council of the EU, 10 Dec 2026","https://www.consilium.europa.eu/en/press/press-releases/2026/12/10/single-currency-package-council-and-parliament-secure-agreement-on-digital-euro-and-cash-safeguards/"],
    ["Digital euro moves closer: deal reached, test in 2027","ITdaily, 10 Dec 2026","https://itdaily.com/blogs/innovation/digital-euro-agreement-pilot-2027/"],
    ["European Lawmakers Reach Key Breakthrough on the Digital Euro","Bloomberg via Yahoo Finance, 10 Dec 2026","https://finance.yahoo.com/markets/currencies/articles/european-lawmakers-reach-key-breakthrough-061835832.html"],
    ["Fully protect cash and privacy, enable the digital euro","EPP Group in the European Parliament, 10 Dec 2026","https://www.eppgroup.eu/newsroom/fully-protect-cash-and-privacy-enable-the-digital-euro"],
    ["Parliament and Council agree on digital euro rules to boost sovereignty, privacy and stability","EUalive, 10 Dec 2026","https://eualive.net/parliament-and-council-agree-on-digital-euro-rules-to-boost-sovereignty-privacy-and-stability/"],
    ["Digital euro (policy page)","Council of the EU","https://www.consilium.europa.eu/en/policies/digital-euro"],
    ["Council of the EU agrees position on the digital euro","Lewis Silkin, 29 Dec 2025","https://www.lewissilkin.com/insights/2025/12/29/council-of-the-eu-agrees-position-on-the-digital-euro-102lz5q?page=98"],
    ["European Union reaches landmark agreement on digital euro framework","CPI (PYMNTS), 21 Dec 2025","https://www.pymnts.com/cpi-posts/european-union-reaches-landmark-agreement-on-digital-euro-framework/"],
    ["EU Parliament unblocks key political hurdle in digital euro negotiations","Euronews, 27 Mar 2026","https://www.euronews.com/2026/03/27/eu-parliament-unblocks-key-political-hurdle-in-digital-euro-negotiations"],
    ["Europe’s digital euro heads to last stage of negotiations: what Council and Parliament positions mean","Freshfields, 15 Jul 2026","https://www.freshfields.com/en/our-thinking/blogs/technology-quotient/europes-digital-euro-heads-to-last-stage-of-negotiations-what-council-and-parl-102nbx6"],
    ["Digital euro: European Parliament votes to give consumers more protections","BEUC, 23 Jun 2026","https://www.beuc.eu/press-releases/digital-euro-european-parliament-votes-give-consumers-more-protections"],
    ["Digital Euro: Next steps","BEUC, 26 Aug 2026","https://www.beuc.eu/tools/digital-euro-next-steps"],
    ["Eurosystem moving to next phase of digital euro project","European Central Bank, 30 Oct 2025","https://ecb.europa.eu/press/pr/date/2025/html/ecb.pr251030~8c5b5beef0.en.html"],
    ["ECB publishes new digital euro progress report","European Central Bank (via Banco de España), 2 Dec 2026","https://www.bde.es/f/webbe/GAP/Secciones/SalaPrensa/ComunicadosBCE/NotasInformativasBCE/26/presbce2026-160en.pdf"],
    ["Digital euro progress report – From vision to readiness","European Central Bank, 2 Dec 2026","https://www.ecb.europa.eu/euro/digital_euro/progress/html/ecb.depro261202.pt.html"],
    ["Study on the payment attitudes of consumers in the euro area (SPACE) 2024","European Central Bank, 19 Dec 2024","https://www.ecb.europa.eu/stats/ecb_surveys/space/html/ecb.space2024~19d46f0f17.en.html"],
    ["Most EU countries rely on international card schemes for card payments, ECB report shows","European Central Bank, 28 Feb 2025","https://www.ecb.europa.eu/press/pr/date/2025/html/ecb.pr250228_1~7f0697af45.en.html"],
    ["Digital euro: state of play","Deutsche Bundesbank, 2026","https://www.bundesbank.de/en/tasks/payment-systems/digital-euro/state-of-play-974442"],
    ["Digital euro: project timeline","Banco de España","https://www.bde.es/wbe/en/areas-actuacion/sistemas-pago/euro-digital/calendario-proyecto/"],
    ["ECB signs agreements with European standard setters to facilitate digital euro payments","European Central Bank, 24 Apr 2026","https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.pr260424~202f9d832b.en.html"],
    ["Digital euro: where we stand and what lies ahead (Piero Cipollone, EBF Executive Committee)","European Central Bank, 6 Mar 2026","https://www.ecb.europa.eu/press/key/date/2026/html/ecb.sp260306~d0237cda20.en.pdf"],
    ["Visa and Mastercard handle nearly half of Europe’s card payments. The digital euro aims to change that","Fortune, 1 Oct 2026","https://fortune.com/2026/10/01/europe-digital-euro-challenge-us-visa-mastercard-payments-dominance/"],
    ["European alternatives to Visa and Mastercard ‘urgently’ needed, says banking chief","The Irish Times, 9 Feb 2026","https://www.irishtimes.com/business/2026/02/09/european-alternatives-to-visa-and-mastercard-urgently-needed-says-banking-chief/"],
    ["Italy’s banks support ECB’s digital euro plan, but want to spread out costs over time","The Block (Reuters), 8 Nov 2025","https://www.theblock.co/post/378105/italys-banks-support-ecbs-digital-euro-plan-but-want-to-spread-out-costs-over-time-reuters"],
    ["EU to find common ground on digital euro, but skeptics remain vocal","Unlock Blockchain, 22 Sep 2025","https://www.unlock-bc.com/en/eu-to-find-common-ground-on-digital-euro-but-skeptics-remain-vocal"],
    ["Digital euro, so the European Union finds compromise","Il Sole 24 Ore, 19 Sep 2025","https://en.ilsole24ore.com/art/digital-euro-so-the-european-union-finds-compromise-AHoGSgjC"],
    ["Europe agrees on digital euro framework","Politis, 19 Sep 2025","https://en.politis.com.cy/economy/957861/europe-agrees-on-digital-euro-framework"],
    ["Key figures","European Payments Initiative, 2026","https://epicompany.eu/key-figures/"],
    ["Bizum enables cross-border transfers with Bulgaria’s Blink","The Paypers, 3 Dec 2026","https://thepaypers.com/payments/news/bizum-enables-cross-border-transfers-with-bulgarias-blink"],
    ["Central Bank Digital Currency Tracker","Atlantic Council, 2026","https://www.atlanticcouncil.org/cbdctracker/"],
    ["What to watch as China prepares its digital yuan for prime time","Atlantic Council, 15 Jan 2026","https://www.atlanticcouncil.org/blogs/econographics/what-to-watch-as-china-prepares-its-digital-yuan-for-prime-time/"],
    ["CBDC volume tops 150 million, value exceeds Rs 34,000 crore","Business Standard, 8 Apr 2026","https://www.business-standard.com/finance/news/cbdc-volume-tops-150-million-value-exceeds-rs-34000-crore-126040801229_1.html"],
    ["Retail central bank digital currency in circulation falls by 24% in FY26","The Economic Times via inkl, 2026","https://www.inkl.com/news/retail-central-bank-digital-currency-in-circulation-falls-by-24-in-fy26"],
    ["Bahamas Sand Dollar attracted 0.5% of cash in circulation 3 years on","CoinGeek, 11 Mar 2024","https://coingeek.com/bahamas-sand-dollar-attracted-0-5-of-cash-in-circulation-3-years-on-official/"],
    ["Whip Emmer’s CBDC ban legislation sent to Senate","Office of Rep. Tom Emmer, 29 Apr 2026","https://emmer.house.gov/media-center/press-releases/whip-emmer-s-cbdc-ban-legislation-sent-to-senate"],
    ["Digital pound news","Bank of England, 2026","https://www.bankofengland.co.uk/the-digital-pound/digital-pound-news"],
    ["Pix bateu recorde diário, com 330,5 milhões de transações registradas na sexta-feira, dia 4","Jornal do Comércio, 7 Dec 2026","https://www.jornaldocomercio.com/economia/2026/12/1273075-pix-bateu-recorde-diario-com-3305-milhoes-de-transacoes-registradas-na-sexta-feira-dia-4.html"],
    ["Pix bate recorde com 330,5 milhões de transações em um único dia","IstoÉ, 7 Dec 2026","https://istoe.com.br/pix-recorde-330-milhoes-transacoes-dezembro-2026"],
    ["UPI in November: about 9,500 payments every second, and a record 824 million a day","Business Today, 1 Dec 2026","https://www.businesstoday.in/latest/trends/photo/upi-in-november-about-9500-payments-every-second-and-a-record-824-million-a-day-570538-2026-12-01"],
    ["UPI transactions fall 2.9% MoM to 24.72 bn in November","Inc42, 1 Dec 2026","https://inc42.com/buzz/upi-transactions-fall-2-9-mom-to-24-72-bn-in-november/"],
    ["eKash users reach 8.88 million after transfer fees capped at Rwf20","The New Times, 2 Dec 2026","https://www.newtimes.co.rw/article/40914/news/economy/ekash-users-reach-888-million-after-transfer-fees-capped-at-rwf20/amp"]
  ],
  related:['n259','n214','n250','n249','n245','n221']
},
{
  id:"a7",
  theme:"cyb",
  sector:"Government",
  region:"Africa",
  country:"kenya",
  date:"5 Dec 2026",
  readMins:17,
  kicker:"Cybersecurity · Kenya in global context",
  title:"One gateway, 32 million records: what Kenya’s disputed eCitizen leak means for one-stop government portals",
  standfirst:"A hacker group says it took 740 GB from eCitizen, the portal through which Kenyans reach some 24,000 government services, and files said to cover 32 million people have begun circulating. The operator denies any data was lost and the government has not confirmed a breach. How Kenya built one of Africa’s most centralised digital front doors, what the threat data show, how other countries handled similar attacks, and what has to happen next.",
  infographic:{"title":"Kenya’s eCitizen leak at a glance","sub":"One portal now carries most of the state’s services and revenue; the claimed leak is still unconfirmed.","blocks":[
    {"type":"stats","title":"The claim in four numbers","items":[
      {"icon":"people","v":"32,128,394","l":"people’s records in the leaked files reviewed by the Nation (unverified)","c":3},
      {"icon":"server","v":"740 GB","l":"data the ByteToBreach group claims to hold: KYC files, database content and source code","c":6},
      {"icon":"person","v":"13.67 m","l":"registered eCitizen users (August 2025)","c":25},
      {"icon":"globe","v":"24,000","l":"services reached through eCitizen in 2026, up from 500 in 2022 (ICT ministry)","c":6}
    ]},
    {"type":"flow","title":"From launch to leak","steps":[
      {"date":"2014","status":"done","icon":"globe","label":"eCitizen deployed","c":[11]},
      {"date":"Jul 2023","status":"done","icon":"alert","label":"DDoS attack disrupts eCitizen; no data taken, says government","c":[30]},
      {"date":"Aug 2025","status":"done","icon":"law","label":"Government says it has taken over the eCitizen engine","c":[29]},
      {"date":"15 Nov 2026","status":"unclear","icon":"alert","label":"Attackers allegedly enter through an e-KYC database","c":[3]},
      {"date":"24 Nov 2026","status":"done","icon":"shield","label":"State Department says it is investigating","c":[1]},
      {"date":"27 Nov 2026","status":"delayed","icon":"clock","label":"72-hour window to notify the regulator passes with no public filing","c":[9]},
      {"date":"3 Dec 2026","status":"done","icon":"law","label":"Parliament approves a new Data Commissioner","c":[16]}
    ]},
    {"type":"iconArray","title":"Many services on the portal are not in use","pct":20,"icon":"data","big":"20%","label":"of the 28,373 services onboarded by 30 June 2025 were active (5,731), according to an audit","c":24,"legend":["active","inactive"]},
    {"type":"compare","title":"The leak is bigger than the user base (million)","items":[
      {"label":"Records in the leaked files (claimed)","v":32.1,"text":"32.1 m","icon":"data","hl":true},
      {"label":"Social Health Authority members, who sign in through eCitizen","v":31,"text":"31 m","icon":"health"},
      {"label":"Registered eCitizen users (Nov 2026)","v":13.7,"text":"13.7 m","icon":"person"}
    ],"c":[3,9],"note":"The gap is one reason analysts question the files’ origin; it could also mean linked identity databases were reached."}
  ]},
  keynums:[
    {"v":"32.1 m","l":"people’s records in the files reviewed by the Nation; not confirmed by the government","c":3},
    {"v":"740 GB","l":"data the group claims to hold (600 GB KYC documents, 100 GB database, 40 GB source code)","c":1},
    {"v":"72 hours","l":"deadline for a data controller to notify the regulator of a breach under Kenya’s Data Protection Act","c":9},
    {"v":"2.7 bn","l":"cyber threat events detected in Kenya in July–September 2026, up 14.45% on the quarter","c":21},
    {"v":"+163%","l":"rise in web application attacks year on year, to 27.4 m in the quarter to September 2026","c":4},
    {"v":"KSh 5 m","l":"maximum administrative fine under the Data Protection Act","c":17}
  ],
  body:[
    {"h":"The short version","p":[
      "On 22 November 2026 a group calling itself ByteToBreach posted a claim that it had stolen 740 GB from eCitizen, the Kenyan government’s single online gateway to public services [6]. A US threat-intelligence firm flagged the post the next day [5], and on 24 November the State Department for Immigration and Citizen Services said it was investigating and that services remained available [1]. By 28 November the Nation reported that files holding records of 32,128,394 people — passport scans, ID numbers, dates of birth, tax PINs, fingerprints and Social Health Authority (SHA) digital health IDs — had begun circulating [3][1].",
      "Nothing about the incident is settled. Electronic Citizen Solutions, the consortium that built and runs the platform, says eCitizen has never lost data to a successful attack since 2014 and has asked for independent forensic checks of the archive’s authenticity, source and age [11]. Analysts point to inconsistencies, such as a screenshot showing an 11.5 GB transfer against the 740 GB claimed, and 32 million identities against about 13.5 million registered accounts [13]. As of 3 December no public forensic assessment had confirmed the 32 million figure [12], and the government had issued no update since 24 November [9].",
      "Whether or not the files came from eCitizen itself, the episode exposes the central trade-off of Kenya’s digital state. Since 2023 the government has pushed almost every service and payment through one portal, which now reaches about 24,000 services [6] and collected KSh100.8 billion in the year to June 2024 [25]. That makes services easier to find and revenue easier to trace — and makes one platform, and the identity systems behind it, the most valuable target in the country."
    ]},
    {"h":"Background and history: from a donor-funded pilot to the front door of the state","p":[
      "eCitizen was deployed in 2014 [11]. It was built with financing from the International Finance Corporation, part of the World Bank Group, which contracted Webmasters Kenya and handed the contracts and source code to the National Treasury on 7 August 2017 [27]. The platform’s payments run through Pesaflow and its messaging through Olive Tree Media [29][28]; a handover agreement with Webmasters was signed on 13 January 2023 [27].",
      "The real expansion came in 2023. The platform carried about 350 services in 2022; the number reached 2,800 in March 2023, 5,000 in May, more than 10,000 in October and more than 14,000 in December [24]. President Ruto said in November 2024 that eCitizen hosted 22,515 services for 13 million users [24], and the ICT Cabinet Secretary, William Kabogo, now puts the figure at 24,000 and calls eCitizen ‘the main gateway to government services in Kenya’ [6]. Revenue followed: Africa Check, drawing on official figures, records KSh21.2 billion collected in 2021/22 and KSh100.8 billion in the year to June 2024 [25].",
      "Growth brought scrutiny. A special audit discussed by Parliament’s Public Accounts Committee in August 2025 found losses of about KSh9.4–9.6 billion, KSh2.6 billion overcharged through a flat convenience fee, and warned that ‘the control of the system by the vendor creates a single point of failure and a strategic risk’ [28]. Auditors also said the Treasury did not give them access to assess security at the application, database or network level, and found no evidence of third-party security assurance [27]. An earlier audit for the year to June 2023 found no approved ICT policy, business continuity plan or secondary backup site [15]. In August 2025 Immigration Principal Secretary Belio Kipsang told MPs the government had taken over the eCitizen engine and that the vendor’s contract now covered only maintenance [29][8].",
      "Kenya’s legal frame for data protection is younger than the platform. The Data Protection Act came into force on 25 November 2019 [33]. In October 2021 the High Court quashed the roll-out of the Huduma Namba identity card because no data protection impact assessment had been done [33] — a ruling that still shapes how Kenya builds identity systems. The Computer Misuse and Cybercrimes Act of 2018 was amended in October 2025, giving the national cybercrimes committee new powers that rights groups criticised [34]."
    ]},
    {"h":"What the data show: more attacks, aimed at government web systems","p":[
      "Kenya publishes unusually detailed threat data. The national computer incident response team (National KE-CIRT/CC) at the Communications Authority detected 11.12 billion cyber threat events in the 2025/26 financial year, up from 8.62 billion the year before [23]. Quarterly totals swing widely — from 842 million in July–September 2025 to 4.56 billion in the following quarter [20] — and stood at 2.7 billion in July–September 2026 [21].",
      "The more telling trend is in the kind of attack. Web application attacks — the category that covers attacks on online portals — rose from 12.1 million in January–March 2026 to 17.4 million in April–June and 27.4 million in July–September [20][21], up 163% on a year earlier [4]. The Communications Authority’s reports name government systems as the main targets of web application and brute-force attacks [20], and the latest report acknowledged a breach in the e-government sector ‘earlier this year’ without naming the agency [22].",
      "Enforcement data point the other way. By March 2025 the Office of the Data Protection Commissioner (ODPC) had received 7,128 complaints and issued 215 determinations [18]; an independent review counted 96 determinations in 2025, almost double 2024, with a highest fine of KES 1.5 million [19]. Kenya’s largest previous government data exposure, at the Business Registration Service, which exposed details of about 2.09 million addresses and 832,648 email addresses, ended in November 2026 with an enforcement notice and no financial penalty after an investigation of about 18 months [17].",
      "The scale of the platform makes the stakes clear. eCitizen had 13.67 million registered users in August 2025 [25] and about 500,000 visits a day [29]. The SHA, which uses eCitizen’s single sign-on, has 31 million members [9]. Only part of the catalogue is in use: an audit counted 28,373 services onboarded by 30 June 2025 but only 5,731, or 20%, active [24]."
    ]},
    {"h":"What other countries did","p":[
      "Kenya is not alone. In the same fortnight Poland took its ePUAP e-government platform offline as a precaution after an attack and said no data was lost [39]; Czechia’s Citizen Portal and eDoklady digital ID app went offline from 29 November after the portal’s content system was defaced [40]; and the UK’s Department for Work and Pensions took benefit portals offline after a deliberate attack, while payments continued [41]. In each case the authorities spoke publicly within days and said what had been affected.",
      "Older cases show what follows a confirmed breach. Indonesia’s temporary national data centre was hit by ransomware on 20 June 2024; the government refused to pay a 131 billion rupiah demand, and one centre had not backed up 98% of its data, prompting a presidential audit [42]. Then Vice President Ma’ruf Amin observed that once the data were centralised and hacked, ‘everyone was affected’ [42]. South Africa’s Department of Justice said in October 2021 that a ransomware attack had encrypted all its information systems and that attackers might have accessed more than 1,200 files with personal data [43]. In India, a written reply to Parliament confirmed that five servers at AIIMS hospital had been affected and about 1.3 TB of data encrypted in November 2022 [44].",
      "Estonia offers the clearest example of a state treating an identity failure as a national priority. When a flaw in the chips of about 800,000 ID cards was found in 2017, the state suspended 760,000 certificates and ran a mass update programme [45]. Its information system authority called the ID card ‘the cornerstone of our digital society’ [45]. The lesson for Kenya is less about technology than about disclosure: the countries that kept trust were the ones that told people quickly what was affected and what to do."
    ]},
    {"h":"Where Kenya stands now","p":[
      "Eleven days after the government said it was investigating, there was still no official confirmation, denial or finding [9][12]. Under section 43 of the Data Protection Act, a processor must tell the data controller within 48 hours and the controller must notify the ODPC within 72 hours; HapaKenya noted that the window closed on 27 November with no public sign of a filing [9]. The operator’s director of government relations, David Kiprono, says ‘an attempted attack, an alleged breach and an actual breach are three fundamentally different things’ [11].",
      "Private firms are not waiting. On 1 December the Nairobi cybersecurity firm SCIAT Africa advised organisations that rely on identity documents to tighten checks on remote account opening, SIM swaps, account recovery and first-time credit applications while the claims remain unresolved [12]. Business Daily reported that experts warn of extortion, phishing and attempts to trick people into revealing PINs and one-time codes [2].",
      "The regulator is changing hands in the middle of the incident. Immaculate Kassait’s six-year term as Data Commissioner ended in November, and on 3 December the National Assembly approved Lydia Chelagat Sitienei, until now Director of Legal Services at the Communications Authority, as her successor; she has named tighter enforcement and better investigations as priorities [16]. In the same week the ODPC published guidance on artificial intelligence that treats personal data sent to AI models hosted abroad as a cross-border transfer [48] — a sign that the regulator’s ambitions are growing faster than its record of enforcing against the state."
    ]},
    {"h":"Outlook: three scenarios","p":[
      "Confirmed and contained. An independent forensic review — which the operator itself has asked for [11] — establishes what was taken and from where, the ODPC opens an investigation, and affected people are notified and told what to do. This is the outcome most other governments reached within weeks, and it would let Kenya fix the weak point, whether in eCitizen or in a linked identity-check database.",
      "Disputed and unresolved. Officials, the operator and the attackers keep offering competing accounts, as they have since 24 November [9][11][13]. The files keep circulating and fraud built on them grows, while the state neither confirms nor denies. This is the current path, and it leaves banks, telecom operators and lenders to manage the risk on their own [12].",
      "Structural change. The incident becomes the trigger for changes that auditors and civil society have been asking for: a published forensic report, a data protection officer in every ministry and agency, a public compliance register, and Parliament acting on the audit findings [15]; plus clearer separation between the portal, its payment system and the identity databases behind it. Kenya’s work with France’s IN Groupe on a national authentication platform, announced in August 2026, could support this [8]."
    ]},
    {"h":"GovTec’s assessment","p":[
      "The unanswered question is not only whether eCitizen was breached but who is in charge of saying so. Kenya has the laws — a data protection act with a 72-hour notification rule, a cybercrimes law, a national cybersecurity strategy — and it publishes better threat data than most countries [20][23]. What it lacks is a habit of timely public disclosure when the state itself is the data controller. The Business Registration Service case closed without a fine [17]; the July 2026 defacement of the presidency’s website was met with a statement that there was ‘no evidence of unauthorized access to sensitive data’ [15].",
      "Centralising services on one portal has brought real gains in convenience and revenue [24][25]. But every service, identity check and payment added to a single front door raises the cost of failure. Fingerprints and ID numbers cannot be changed like passwords, as the rights advocate Irũngũ Houghton put it [14]. Kenya’s next step should be the same one other governments took this month: say what is known, appoint an independent investigator, and tell people what to do. The new Data Commissioner’s first test has arrived."
    ]}
  ],
  policy:{"intro":"Kenya has a full set of laws on paper; the gap is in applying them when a state platform is the data controller.","rows":[
    ["Data Protection Act","2019","Rights over personal data; ODPC as regulator; breach notification within 72 hours (s.43); fines of up to KSh5 m [9][17][33]","In force since 25 Nov 2019; new Data Commissioner approved 3 Dec 2026 [16]"],
    ["Computer Misuse and Cybercrimes Act (and 2025 amendment)","2018; 2025","Cybercrime offences; the 2025 amendment gives the national cybercrimes committee power to make sites or apps inaccessible, under judicial oversight [34]","In force; parts of s.27 suspended by the High Court in Oct 2025 [34]"],
    ["National Cybersecurity Strategy 2022–2027","2022","Six pillars, including governance, protection of critical information infrastructure and reducing incidents [36]","Being implemented"],
    ["ODPC guidance note for ministries, departments and agencies","Nov 2025","How public bodies should meet data protection duties [15]","Issued"],
    ["eCitizen handover agreement","Jan 2023","Sets government ownership of the platform built and run by private vendors [27]","Government says it controls the engine; auditors still see vendor dependence [27][29]"],
    ["Draft National Data Governance Policy","May 2026","National framework for data governance [14]","Being finalised"]
  ]},
  implementation:{"intro":"Service onboarding raced ahead; security assurance, disclosure and regulator capacity lag behind.","rows":[
    ["Move government services onto eCitizen","2023–2026","done","24,000 services in 2026, up from about 350 in 2022 [6][24]"],
    ["Services actually used","30 Jun 2025","delayed","5,731 of 28,373 onboarded services active (20%) [24]"],
    ["Government control of the platform","Aug 2025","unclear","State says it took over the engine; auditors found no evidence of third-party security assurance [29][27]"],
    ["Breach notification to the ODPC","27 Nov 2026","delayed","72-hour window passed with no public filing [9]"],
    ["Independent forensic review of the claimed leak","Not set","not started","Requested by the operator; none published by 3 Dec [11][12]"],
    ["New Data Commissioner in office","Dec 2026","on track","Approved by the National Assembly on 3 Dec 2026 [16]"],
    ["National authentication platform with IN Groupe","Announced Aug 2026","unclear","No timetable published [8]"]
  ]},
  economics:{"figures":[
    {"v":"KSh 100.8 bn","l":"collected through eCitizen in the year to June 2024","c":25},
    {"v":"Up to KSh 1 bn","l":"collected on some days, according to the government spokesperson (Feb 2026)","c":26},
    {"v":"KSh 9.4–9.6 bn","l":"losses flagged in the special audit discussed by MPs in Aug 2025","c":28},
    {"v":"KSh 8.6 bn","l":"ICT and digital economy budget for 2026/27, down from KSh12.7 bn","c":37},
    {"v":"KSh 382 m","l":"for cybersecurity programmes under the Digital Superhighway in 2026/27","c":37},
    {"v":"US$4.99 m","l":"global average cost of a data breach, IBM 2026 study","c":35}
  ],"p":[
    "eCitizen is now a revenue system as much as a service portal. Collections rose from KSh21.2 billion in 2021/22 to KSh100.8 billion in the year to June 2024 [25], and monthly collections went from about KSh1.45 billion in 2022 to KSh8.2 billion in 2025 according to the draft 2026 Budget Policy Statement [24]. Government spokesperson Isaac Mwaura said in February 2026 that the platform sometimes collects a billion shillings a day [26].",
    "Spending on protecting that system is modest by comparison. The 2026/27 budget cut the ICT and digital economy allocation by about 32% to KSh8.6 billion, with KSh382 million for cybersecurity programmes under the Digital Superhighway [37]. The World Bank-backed Kenya Digital Economy Acceleration Project, approved at US$390 million in 2023, aims to digitise 80% of public services [38].",
    "The cost of a breach is hard to put a number on for Kenya. IBM’s 2026 study put the global average cost of a data breach at a record US$4.99 million [35][47], up from US$4.44 million in 2025 [46]. For a breach of identity data the larger costs fall on citizens and on the banks, telecom operators and lenders who must absorb fraud — costs that no budget line captures."
  ]},
  charts:[
    {"type":"bar","title":"Cyber threat events detected in Kenya swing widely from quarter to quarter","sub":"Threat events detected by National KE-CIRT/CC, billion","fmt":"dec","rows":[["Apr–Jun 2025",4.59,""],["Jul–Sep 2025",0.84,""],["Oct–Dec 2025",4.56,""],["Jan–Mar 2026",3.37,""],["Apr–Jun 2026",2.36,""],["Jul–Sep 2026",2.70,"hl"]],"c":[20,21]},
    {"type":"bar","title":"Attacks on web applications, the main threat to portals, more than doubled in a year","sub":"Web application attacks detected, million per quarter","fmt":"dec","rows":[["Jul–Sep 2025",10.4,""],["Jan–Mar 2026",12.12,""],["Apr–Jun 2026",17.41,""],["Jul–Sep 2026",27.44,"hl"]],"c":[4,20,21]},
    {"type":"bar","title":"Services on eCitizen grew almost seventyfold in four years","sub":"Government services available on eCitizen","fmt":"int","rows":[["2022",350,""],["Mar 2023",2800,""],["May 2023",5000,""],["Oct 2023",10000,""],["Dec 2023",14000,""],["Nov 2024",22515,""],["2026",24000,"hl"]],"c":[24,6]},
    {"type":"bar","title":"Revenue collected through eCitizen","sub":"KSh billion per financial year","fmt":"dec","rows":[["2021/22",21.2,""],["2022/23 (to June 2023)",26.4,""],["Year to June 2024",100.8,"hl"]],"c":[25]}
  ],
  timeline:{"title":"Kenya’s eCitizen, from launch to leak","items":[
    ["2014","eCitizen deployed",11],
    ["7 Aug 2017","IFC hands eCitizen contracts and source code to the Treasury",27],
    ["25 Nov 2019","Data Protection Act comes into force",33],
    ["14 Oct 2021","High Court quashes Huduma Namba roll-out for lack of an impact assessment",33],
    ["13 Jan 2023","Handover agreement with Webmasters Kenya signed",27],
    ["May 2023","eCitizen reaches 5,000 services",24],
    ["Jul 2023","DDoS attack disrupts eCitizen and other Kenyan services",31],
    ["Aug 2025","MPs hear audit findings; government says it controls the eCitizen engine",28],
    ["15 Oct 2025","Computer Misuse and Cybercrimes (Amendment) Act signed",34],
    ["18 Jul 2026","Presidency website defaced with a ransom note",15],
    ["26 Oct 2026","Communications Authority acknowledges an unnamed e-government breach",22],
    ["17 Nov 2026","ODPC closes Business Registration Service case without a fine",17],
    ["22 Nov 2026","ByteToBreach posts its eCitizen claim",6],
    ["24 Nov 2026","State Department says it is investigating",1],
    ["28 Nov 2026","Nation reports leaked files covering 32 million people; operator denies data loss",3],
    ["1 Dec 2026","SCIAT Africa fraud advisory to organisations relying on ID documents",12],
    ["3 Dec 2026","National Assembly approves Lydia Chelagat Sitienei as Data Commissioner",16]
  ]},
  impact:[
    {"who":"Citizens and residents","dir":"−","size":"High","text":"If the files are genuine, ID numbers, passport scans and fingerprints are exposed for years and cannot be reset [3][14]; risk of extortion and phishing [2]."},
    {"who":"SHA members and patients","dir":"−","size":"Medium","text":"Digital health IDs appear in the files; the SHA signs in 31 million members through eCitizen [1][9]."},
    {"who":"Banks, telecom operators and lenders","dir":"−","size":"High","text":"Must tighten identity checks on remote onboarding, SIM swaps and account recovery [12]."},
    {"who":"Government agencies","dir":"±","size":"High","text":"One platform simplifies services and revenue [24][25], but concentrates risk; a confirmed breach would reach linked identity systems [3]."},
    {"who":"Platform operator and vendors","dir":"−","size":"Medium","text":"Reputation at stake; operator denies any data loss and seeks independent forensic checks [11]."},
    {"who":"Data protection regulator","dir":"±","size":"Medium","text":"New Data Commissioner faces an early test of enforcement against the state [16][17]."}
  ],
  voices:[
    {"who":"William Kabogo, Cabinet Secretary for ICT and the Digital Economy","group":"Government","stance":"support","view":"Calls eCitizen ‘the main gateway to government services in Kenya’, with services up from 500 in 2022 to 24,000 in 2026.","c":6},
    {"who":"State Department for Immigration and Citizen Services","group":"Government","stance":"mixed","view":"Said it was ‘working with the relevant government agencies to respond to the incident’ and that services remained available.","c":1},
    {"who":"David Kiprono, Director of Government Relations and Public Affairs, Electronic Citizen Solutions","group":"Industry","stance":"concern","view":"Rejects the breach claim: ‘An attempted attack, an alleged breach and an actual breach are three fundamentally different things.’","c":11},
    {"who":"Dr Bright Gameli, CEO, Cyber Guard Africa","group":"Expert","stance":"concern","view":"Warned that ‘a compromise of a central authentication system could provide a route into other connected services’.","c":3},
    {"who":"Irũngũ Houghton, human rights advocate","group":"Civil society","stance":"concern","view":"‘We can reset a password, but not an ID number or a passport scan’; called on the Data Commissioner to confirm an independent investigation.","c":14},
    {"who":"Sharlene Muthuri, writing on Amnesty International Kenya’s blog in a personal capacity","group":"Civil society","stance":"concern","view":"Argued that without disclosure ‘the 72-hour clock never starts’, and called for published forensic reports and a public compliance register.","c":15},
    {"who":"SCIAT Africa, Nairobi cybersecurity firm","group":"Industry","stance":"concern","view":"Advised organisations to tighten checks on remote account opening, SIM swaps and account recovery while the claims are unresolved.","c":12},
    {"who":"Isack Ng’ang’a, Deputy Auditor-General","group":"Government","stance":"concern","view":"Told MPs in 2025 that Webmasters Kenya ‘should unconditionally hand over the eCitizen Platform’.","c":28},
    {"who":"Kevin Ngugi, Techweez","group":"Expert","stance":"mixed","view":"Cautioned that ‘until an official investigation confirms the facts, the breach on eCitizen is still unconfirmed’.","c":7}
  ],
  world:{"title":"How other governments handled attacks on central platforms","cols":["Country","Platform","What happened","Response or lesson"],"rows":[
    ["Indonesia","Temporary national data centre","Ransomware, 20 Jun 2024; 131 bn rupiah demanded [42]","Ransom refused; 98% of one centre’s data had no backup; presidential audit ordered [42]"],
    ["South Africa","Department of Justice systems","Ransomware, Sep 2021, encrypted all information systems [43]","Department disclosed that 1,200+ files with personal data may have been accessed [43]"],
    ["India","AIIMS hospital servers","Ransomware, Nov 2022; 1.3 TB encrypted [44]","Minister gave figures to Parliament; data restored from backup [44]"],
    ["Estonia","National ID card","Chip flaw affecting about 800,000 cards, 2017 [45]","760,000 certificates suspended and replaced through a mass update [45]"],
    ["Poland","ePUAP e-government platform","Attack, Nov 2026 [39]","Platform taken offline as a precaution; no data loss reported [39]"],
    ["Czechia","Citizen Portal and eDoklady","Defacement, 29 Nov 2026 [40]","Services taken offline; police and cyber agency investigating; no leak found so far [40]"],
    ["United Kingdom","Department for Work and Pensions portals","Deliberate attack, Nov 2026 [41]","Portals offline, payments continued, data regulator informed [41]"]
  ]},
  home:{"title":"Inside Kenya: earlier incidents and rulings","cols":["Event","Who","When","What happened"],"rows":[
    ["DDoS attack on eCitizen and other services","Anonymous Sudan","Jul 2023","Services disrupted; government said no data was accessed [30][31]"],
    ["Business Registration Service data exposure","BRS; ODPC","Jan 2025 – Nov 2026","Details of about 2 m companies exposed; case closed with no fine [4][17]"],
    ["Presidency website defaced","President’s office","18 Jul 2026","Ransom note demanding 5 BTC; government saw no evidence of access to sensitive data [15]"],
    ["Unnamed e-government breach","Communications Authority","Reported Oct 2026","Acknowledged in the quarterly cybersecurity report without naming the agency [22]"],
    ["Huduma Namba ruling","High Court","14 Oct 2021","Roll-out quashed for lack of a data protection impact assessment [33]"]
  ]},
  watch:[
    "Whether the government or the operator publishes an independent forensic assessment of the 740 GB claim [11][12].",
    "Whether the ODPC, under the new Data Commissioner, opens an investigation and requires notification of affected people [9][16].",
    "Fraud linked to the files: SIM swaps, account takeovers and loan fraud reported by banks and telecom operators [2][12].",
    "Parliament’s response, including follow-up on the eCitizen audit findings [15][28].",
    "Progress on the national authentication platform announced in August 2026 [8].",
    "The next Communications Authority quarterly cybersecurity report, due in early 2027 [21]."
  ],
  sources:[
    ["Hackers Leak Kenyan eCitizen Records, Including Fingerprints, After Claimed Breach","ID Tech, 30 Nov 2026","https://idtechwire.com/hackers-leak-kenyan-ecitizen-records-including-fingerprints-after-claimed-breach/"],
    ["eCitizen hack puts 32 million Kenyans at risk of extortion","Business Daily, 29 Nov 2026","https://www.businessdailyafrica.com/bd/corporate/technology/ecitizen-hack-puts-32-million-kenyans-at-risk-of-extortion-5688792"],
    ["eCitizen hackers begin leaking data of 32 million Kenyans on dark web","Nation, 28 Nov 2026","https://nation.africa/kenya/news/ecitizen-hackers-begin-leaking-data-of-32-million-kenyans-on-dark-web-5687214"],
    ["State investigates claims of eCitizen hack targeting government identity databases","Nation, Nov 2026","https://nation.africa/kenya/news/state-investigates-ecitizen-hack-government-identity-databases-5682984"],
    ["Kenya Investigates Alleged eCitizen Breach as Hackers Claim Theft of Identity Records","Business Today Kenya, 26 Nov 2026","https://businesstoday.co.ke/kenya-investigates-alleged-ecitizen-breach-as-hackers-claim-theft-of-identity-records/"],
    ["Kenya investigates 740GB breach claim","ITWeb Africa, 25 Nov 2026","https://itweb.africa/article/kenya-investigates-740gb-breach-claim/KA3WwqdzbEw7rydZ"],
    ["Kenya’s eCitizen Platform Named in Unverified Data Breach Allegation","Techweez, 24 Nov 2026","https://techweez.com/2026/11/24/ecitizen-data-breach-claim-bytetobreach/"],
    ["Kenya probes 740GB eCitizen data breach claim","Biometric Update, 27 Nov 2026","https://www.biometricupdate.com/202611/kenya-probes-740gb-ecitizen-data-breach-claim"],
    ["Kenyan government remains silent on alleged 32 million eCitizen ID leak","HapaKenya, 29 Nov 2026","https://hapakenya.com/2026/11/29/kenyan-government-remains-silent-on-alleged-32-million-ecitizen-id-leak/"],
    ["Kenya Silent On Alleged eCitizen Breach After 740GB Data Theft Claim","WeeTracker, 25 Nov 2026","https://weetracker.com/2026/11/25/kenya-ecitizen-740gb-breach-single-point-failure/"],
    ["eCitizen Operator Dismisses Claims of Massive Data Breach","Kenyans.co.ke, 28 Nov 2026","https://www.kenyans.co.ke/news/129764-ecitizen-operator-dismisses-claims-massive-data-breach"],
    ["Kenya’s eCitizen Operator Disputes Data Leak Claims as Fraud Concerns Mount","TechMoran, 3 Dec 2026","https://techmoran.com/2026/12/03/kenyas-ecitizen-operator-disputes-data-leak-claims-as-fraud-concerns-mount/"],
    ["Hackers Claim Data of 32 Million Kenyans in Alleged eCitizen Breach as Operator Disputes It","BreachNews, 28 Nov 2026","https://breachnews.com/breaches/kenya-ecitizen-alleged-data-breach/"],
    ["Post eCitizen Breach, How Safe is Our Personal Details?","Irũngũ Houghton, 28 Nov 2026","https://www.irunguhoughton.org/post/post-ecitizen-breach-how-safe-is-our-personal-details"],
    ["Data breaches expose more than systems, they expose accountability failures","Amnesty International Kenya (Our Views), 11 Aug 2026","https://www.amnestykenya.org/data-breaches-expose-more-than-systems-they-expose-accountability-failures/"],
    ["MPs approve Lydia Chelagat Sitienei as Kenya’s Data Commissioner","TechTrendsKE, 3 Dec 2026","https://techtrendske.co.ke/2026/12/03/mps-approve-lydia-chelagat-sitienei-as-kenyas-data-commissioner/"],
    ["Kenya’s biggest government data breach ends with no financial penalty against BRS","TechTrendsKE, 17 Nov 2026","https://techtrendske.co.ke/2026/11/17/brs-data-breach-odpc-investigation/"],
    ["ODPC Urges Public to Report Personal Data Misuse Cases to Protect Their Rights","Office of the Data Protection Commissioner, 18 Mar 2025","https://www.odpc.go.ke/odpc-urges-public-to-report-personal-data-misuse-cases-to-protect-their-rights/"],
    ["Review of 2025 ODPC determinations","Data Privacy and Governance Society of Kenya, 2026","https://www.dataprivacyke.africa/wp-content/uploads/2026/08/ODPC-Determinations-Report-2026.pdf"],
    ["Cybersecurity Report, April–June 2026 (Q4 2025/26), and earlier quarterly editions","Communications Authority of Kenya / National KE-CIRT/CC, Jul 2026","https://ca.go.ke/sites/default/files/2026-07/Cyber%20Security%20Report%20Q4%202025-2026.pdf"],
    ["Kenya Records 2.7 Billion Cyber Threat Events in Three Months","Techweez, 26 Oct 2026","https://techweez.com/2026/10/26/kenya-cyber-threats-q3-2026/"],
    ["CA Confirms Government Cyber Breach Without Naming Agency","Techweez, 26 Oct 2026","https://techweez.com/2026/10/26/kenya-e-government-cyber-breach/"],
    ["Kenya Records 29% Rise in Cyber Threats to 11.12 Billion","Techweez, 18 Sep 2026","https://techweez.com/2026/09/18/kenya-cyber-threats-2026-q4/"],
    ["Ruto@Four: Digital government: How eCitizen has transformed public services","The Star, 4 Sep 2026","https://www.the-star.co.ke/news/2026-09-04-ruto-at-four-how-ecitizen-has-transformed-public-services"],
    ["Fact-checking Kenyan president Ruto and governors’ chair Abdullahi at the 2025 devolution conference","Africa Check, Sep 2025","https://africacheck.org/fact-checks/reports/fact-checking-kenyan-president-ruto-and-governors-chair-abdullahi-2025"],
    ["eCitizen Collects Up to Ksh1 Billion a Day, Says Gov’t Spokesperson Isaac Mwaura","Kenyans.co.ke, 9 Feb 2026","https://www.kenyans.co.ke/news/120620-ecitizen-collects-ksh1-billion-day-says-govt-spokesperson-isaac-mwaura"],
    ["State insists it owns eCitizen, but how did the platform end up in Webmasters’ hands?","Nation, Mar 2026","https://nation.africa/kenya/news/state-owns-ecitizen-how-did-platform-end-up-webmasters-hands-5403526"],
    ["MPs want eCitizen closed over Ksh10B scandal","People Daily, Aug 2025","https://peopledaily.digital/news/mps-want-ecitizen-closed-over-ksh10b-scandal"],
    ["Govt Confirms Full Control Of E-Citizen Data","Kahawatungu, 16 Aug 2025","https://kahawatungu.com/govt-confirms-full-control-of-e-citizen-data/"],
    ["Kenya cyber attacks claimed by Sudan hackers","Semafor, 28 Jul 2023","https://www.semafor.com/article/07/28/2023/kenya-cyber-attacks-claimed-by-sudan-hackers"],
    ["Pro-Sudan hackers attack digital services in Kenya","TechCabal, 27 Jul 2023","https://techcabal.com/2023/07/27/pro-sudan-hackers-attack-digital-services-in-kenya/"],
    ["Two Sudanese Nationals Indicted for Alleged Role in Anonymous Sudan Cyberattacks","US Attorney’s Office, Central District of California, 16 Oct 2024","https://www.justice.gov/usao-cdca/pr/two-sudanese-nationals-indicted-alleged-role-anonymous-sudan-cyberattacks-hospitals"],
    ["Data Protection Impact Assessments and ID systems: the 2021 Kenyan ruling on Huduma Namba","Privacy International, 27 Jan 2022","https://privacyinternational.org/news-analysis/4778/data-protection-impact-assessments-and-id-systems-2021-kenyan-ruling-huduma"],
    ["Kenya: New Cybercrime Amendments Threaten Online Expression","Human Rights Watch, 7 Nov 2025","https://www.hrw.org/news/2025/11/07/kenya-new-cybercrime-amendments-threaten-online-expression"],
    ["2026 Cost of a Data Breach: AI adversaries and enterprise risk","IBM, 29 Jul 2026","https://www.ibm.com/think/x-force/2026-cost-of-a-data-breach-ai-adversaries-enterprise-risk"],
    ["Kenyan National Cybersecurity Strategy (2022–2027)","Digital Watch Observatory","https://dig.watch/resource/kenyan-national-cybersecurity-strategy-2022-2027"],
    ["Digital Priorities Survive as Kenya Cuts ICT Spending","TechTrendsKE, 12 Jun 2026","https://techtrendske.co.ke/2026/06/12/kenya-ict-budget-falls-digital-superhighway-2026/"],
    ["Kenya and the World Bank Group Provide a $390 Million Boost the Digital Economy","World Bank, 5 Apr 2023","https://www.worldbank.org/en/news/press-release/2023/04/05/kenya-afe-and-the-world-bank-group-provide-a-390-million-boost-the-digital-economy"],
    ["Poland takes e-government platform offline following cyberattack","SC Media, 12 Nov 2026","https://www.scworld.com/brief/poland-takes-e-government-platform-offline-following-cyberattack"],
    ["Czech digital ID app eDoklady goes offline after Citizen Portal hack","Biometric Update, 30 Nov 2026","https://www.biometricupdate.com/202611/czech-digital-id-app-edoklady-goes-offline-after-citizen-portal-hack"],
    ["DWP confirms it was targeted by cyber attack","ITV News, 28 Nov 2026","https://www.itv.com/news/2026-11-28/dwp-confirms-it-was-targeted-by-cyber-attack"],
    ["Indonesia president orders audit of government data centers after it finds most of the data they store is not backed up","TechRadar Pro, 1 Jul 2024","https://www.techradar.com/pro/indonesia-president-orders-audit-of-government-data-centers-after-it-finds-most-of-the-data-they-store-is-not-backed-up"],
    ["Personal information potentially compromised in ransomware attack, says Justice dept","SAnews, South African Government, 5 Oct 2021","https://www.sanews.gov.za/node/54239"],
    ["Five AIIMS servers were affected, 1.3 TB of data encrypted in cyber attack: MoS IT","The News Minute (PTI), 17 Dec 2022","https://www.thenewsminute.com/news/five-aiims-servers-were-affected-13-tb-data-encrypted-cyber-attack-mos-it-171032"],
    ["Estonia resolves its ID-card crisis","Estonian Information System Authority (RIA), 8 Dec 2017","https://ria.ee/en/news/estonia-resolves-its-id-card-crisis"],
    ["IBM Report: 13% Of Organizations Reported Breaches Of AI Models or Applications","IBM Newsroom, 30 Jul 2025","https://newsroom.ibm.com/2025-07-30-ibm-report-13-of-organizations-reported-breaches-of-ai-models-or-applications,-97-of-which-reported-lacking-proper-ai-access-controls"],
    ["How Much Does a Data Breach Cost? IBM’s 2026 Report Puts the US Average at $11.5 Million","Security Boulevard, 25 Aug 2026","https://securityboulevard.com/2026/08/how-much-does-a-data-breach-cost-ibms-2026-report-puts-the-us-average-at-11-5-million/"],
    ["Kenya’s data regulator issues AI guidance, treats offshore AI prompts as data transfers","TechTrendsKE, 2 Dec 2026","https://techtrendske.co.ke/2026/12/02/kenyas-data-regulator-issues-ai-guidance/"]
  ],
  related:['n187','n202','n189','n184','n190','n185']
},
{
  id:"a6",
  theme:"dpi",
  sector:"Government",
  region:"Europe",
  country:"",
  date:"28 Nov 2026",
  readMins:18,
  kicker:"Digital identity · The European Union in global context",
  title:"Twenty-seven wallets, one deadline: who will be ready for Europe’s digital identity wallet on 24 December?",
  standfirst:"Every EU member state must offer its people a free European Digital Identity Wallet by 24 December 2026. This week Italy opened its IT-Wallet to all, Czechia handed its wallet to a private concessionaire with a 2027 date, and Kenya agreed to base its ID cooperation with the EU on the wallet’s rules. Only three member states had a wallet in production in October. How Europe got here, what the data show, what it costs, and what comes after the deadline.",
  infographic:{"title":"Europe’s identity wallet at a glance","sub":"The law is in force and the money has been spent on pilots; most national wallets will still arrive late.","blocks":[
    {"type":"flow","title":"From eIDAS to a wallet in every pocket","steps":[
      {"date":"Jul 2014","status":"done","icon":"law","label":"eIDAS Regulation (EU) No 910/2014 adopted","c":[8]},
      {"date":"Jun 2021","status":"done","icon":"id","label":"Commission proposes a European Digital Identity","c":[6]},
      {"date":"May 2024","status":"done","icon":"law","label":"Regulation (EU) 2024/1183 enters into force","c":[5]},
      {"date":"Dec 2024","status":"done","icon":"check","label":"First implementing acts in force; 24-month clock starts","c":[2,3]},
      {"date":"24 Dec 2026","status":"delayed","icon":"clock","label":"Every member state must offer a free wallet","note":"3 in production in Oct 2026","c":[3,22]},
      {"date":"24 Dec 2027","status":"planned","icon":"bank","label":"Banks and other regulated private firms must accept it","c":[3]}
    ]},
    {"type":"stats","title":"The deadline in four numbers","items":[
      {"icon":"globe","v":"3 of 27","l":"member states with a wallet in production (Denmark, France, Italy), October 2026","c":22},
      {"icon":"people","v":"550+","l":"stakeholders in six EU large-scale wallet pilots","c":13},
      {"icon":"coin","v":"€46 m","l":"EU grant for the first four pilots (over €90 m with co-financing)","c":17},
      {"icon":"phone","v":"13 m","l":"Italians who have activated documents in the IO app","c":28}
    ]},
    {"type":"iconArray","title":"How many Europeans already use an eID","pct":52,"icon":"person","big":"52%","label":"of people aged 16–74 in the EU used their electronic ID in 2025 — from 99% in Denmark to 12% in Bulgaria","c":14,"legend":["used an eID","did not"]},
    {"type":"compare","title":"National ID apps that wallets will build on (million)","items":[
      {"label":"Italy · IO, activated ‘Documenti su IO’ (Nov 2026)","v":12.7,"text":"12.7 m people","icon":"phone","hl":true},
      {"label":"Poland · mObywatel, smartphones (May 2026)","v":12,"text":"12 m+","icon":"phone"},
      {"label":"Austria · ID Austria, registrations (Sep 2026)","v":6.3,"text":"almost 6.3 m","icon":"id"},
      {"label":"Portugal · Chave Móvel Digital, active users (Jul 2026)","v":5,"text":"5 m+","icon":"id"},
      {"label":"France · France Identité, users (Mar 2026)","v":4,"text":"4 m","icon":"phone"}
    ],"c":[30,39,42,43,31],"note":"Each figure counts something different (users, devices, registrations), so the comparison is indicative only."}
  ]},
  keynums:[
    {"v":"24 Dec 2026","l":"deadline for every member state to offer at least one free EU Digital Identity Wallet","c":3},
    {"v":"3","l":"member states with a wallet in production in October 2026; 8 in public pilot","c":22},
    {"v":"52%","l":"of EU people aged 16–74 used an eID in 2025; Germany 15%","c":14},
    {"v":"€3.2 bn+","l":"estimated cost of the chosen option in the Commission’s 2021 impact assessment","c":16},
    {"v":"€0.8–6.5 bn","l":"expected net benefits in the same assessment","c":16},
    {"v":"24 Dec 2027","l":"date by which banks and other regulated private firms must accept the wallet","c":3}
  ],
  body:[
    {"h":"The short version","p":[
      "In less than four weeks the European Union reaches the central deadline of its digital identity law. By 24 December 2026 each member state must offer its citizens at least one free European Digital Identity Wallet — a phone app in which people can hold a verified identity, a driving licence, diplomas or a health insurance card, and share only the details a service needs [3][1]. The Commission’s own wording is ‘by the end of 2026’ [1].",
      "Most of the Union will not make it. An independent tracker counted three member states with a wallet in production in October — Denmark, France and Italy — with eight more in public pilots and the rest in closed pilots or the EU’s large-scale pilot projects [22]. Euronews reported in September that 24 of 27 would miss the deadline [23]. In its June 2026 report on the Digital Decade the Commission itself warned that ‘deployment remains uneven’ and that unfinished certification schemes were ‘blocking national deployment timelines’ [13].",
      "This week showed both sides. Italy opened its IT-Wallet to all citizens and residents on 23 November, with legally valid driving licences and IDs, a month before the deadline [28]. Czechia picked a private consortium to build and run its wallet, Valetka, now due only by the end of 2027 [36]. Germany’s upper house approved the law for its d-you wallet, due on 2 January 2027 [34]. And Kenya agreed with the EU that the wallet’s interoperability rules will be the basis of their cooperation on digital identity [62] — a sign that the European design is becoming an export.",
      "The deadline matters less than what follows it. From 24 December 2027 banks, telecoms, energy, transport and health providers that must identify customers will have to accept the wallet [3], and banks face anti-money-laundering identification rules from July 2027 [53]. Whether Europeans use the wallet will depend on trust, on whether everyday services accept it, and on whether late countries catch up."
    ]},
    {"h":"Background and history: from cross-border logins to a wallet in every pocket","p":[
      "The European Union first regulated electronic identification in 2014. Regulation (EU) No 910/2014 of 23 July 2014 — eIDAS — set rules for the mutual recognition of national eID schemes and for trust services such as electronic signatures [8]. It did not oblige any country to have an eID, and take-up was patchy: by 2021 only 14 member states had notified an eID scheme to the others, 59% of EU citizens had access to an eID usable across borders, and only 14% of key public service providers allowed cross-border authentication with one [16].",
      "On 3 June 2021 the Commission proposed a European Digital Identity built around a wallet, adding that very large online platforms would have to accept it at the user’s request [6]. The outline of the Architecture and Reference Framework, the technical blueprint, was adopted on 22 February 2022, and the first toolbox was published on 10 February 2023 [9]. In May 2023 the Commission launched four large-scale pilots — POTENTIAL, EWC, NOBID and DC4EU — with €46 million from the Digital Europe Programme and more than 250 private and public organisations [17].",
      "The European Parliament adopted the regulation on 29 February 2024 and the Council on 26 March; Regulation (EU) 2024/1183 of 11 April 2024 entered into force on 20 May 2024 [5][7]. It gave member states 24 months from the adoption of implementing acts to provide wallets [5]. The Commission adopted the first five implementing regulations on 28 November 2024 [2]; they were published on 4 December and entered into force on 24 December 2024, which is why the deadline falls on 24 December 2026 [3]. Certification, the open-source reference wallet and an EU age-verification app built on the same specifications followed in 2025–2026 [10][9][11][12].",
      "Some countries started early with national apps that are now being converted. Italy put driving licences and health cards into its IO app from 23 October 2024 and opened them to all users on 4 December 2024 [29]. France Identité, Poland’s mObywatel, Austria’s ID Austria and Portugal’s Chave Móvel Digital already serve millions [31][39][42][43]; Greece’s Gov.gr Wallet holds more than 20 digital documents and is being prepared to become a fully compatible European wallet [66]."
    ]},
    {"h":"What the data show: a two-speed Europe","p":[
      "The starting points could hardly be more different. In 2025, 52% of people aged 16–74 in the EU said they had used their eID; the share was 99% in Denmark, 96% in Finland and 95% in the Netherlands, but only 15% in Germany, 14% in Slovakia and 12% in Bulgaria [14]. Cyprus rose from 9% to 57% [14]. The gap between the top and bottom countries is 87 percentage points (GovTec calculation).",
      "Readiness has improved quickly but from a low base. An ENISA draft noted that in early 2026 ‘no EUDI Wallet has been deployed or certified’ [24]. By 2 July only Denmark’s AltID, launched on 3 June, was in production [68][33]; by late October the tracker counted three wallets in production, eight in public pilot and 22 in closed pilots or pilot projects across the jurisdictions it follows [22]. The Commission’s Launchpad testing event in spring found that ‘fewer than one quarter’ of member states took part with wallet-enabled applications [24].",
      "Use is concentrated where national apps already existed. Italy says 13 million people have activated documents on IO [28]; another count puts it at 12.7 million people holding 21.8 million documents in November [30], and Euronews reported close to 8 million monthly users in September [23]. France Identité passed 4 million users in March [31]. Elsewhere numbers are tiny: the Dutch pilot had 57 users, and the Netherlands postponed its roll-out to late 2027 [23].",
      "Public awareness is low. In a survey of 2,000 adults in France and Germany commissioned by the identity firm IDnow, 51% had never heard of the wallet and only 20% clearly understood it; 73% feared systems would not work together, but 63% said they would be more likely to use it to prove they are over 18 without sharing other details [51]. The Commission says 63% of users want a secure single digital ID for all online services [69]."
    ]},
    {"h":"What other countries did","p":[
      "Outside the EU, the closest comparisons are national credential wallets built by governments. India’s DigiLocker had more than 71.66 crore registered users and 936.03 crore documents issued by 2,822 issuers by August 2026 [55]. Ukraine’s Diia app had more than 24 million users in 2026 [56], and Ukraine’s government says its Diia team tested compatibility with European wallets so Ukrainians can use digital documents in the EU [57].",
      "Others moved more cautiously. The UK’s GOV.UK Wallet started with a digital veteran card that more than 15,000 veterans had added by January 2026, with a wider driving licence roll-out to follow [58]. Australia’s Digital ID Act 2024 underpins myID, which had 15 million users a year after the Act began [59]. Singapore’s Singpass serves 5.5 million users [60]. Swiss voters approved a new e-ID law in September 2025 by just 50.39% to 49.61% [54] — a reminder that public consent for digital identity cannot be assumed.",
      "Two developing-country cases this month show the design spreading. Peru launched a free digital national ID in its Perú Pass wallet, built on the open-source Inji platform and with the same legal force as the card [61]. Kenya and the EU agreed that the EU interoperability framework, drawing on the wallet and trust services, will be the basis of their digital identity cooperation [62]."
    ]},
    {"h":"Where Europe stands now","p":[
      "Three groups are emerging. The first has wallets live: Denmark’s AltID, which ‘can be used as official identification’ [33]; France Identité, designated as France’s European wallet and due to open to all residents by the end of 2026 [32]; and Italy’s IT-Wallet, whose decree was published on 3 August 2026 and which public bodies must join as sources of attestations by 3 August 2027 [63][28].",
      "The second will launch around the deadline: Germany on 2 January 2027 [34], Romania on 14 January 2027 [37], Poland with a separate mObywatel Europa pilot app in December 2026 before merging it with mObywatel in early 2028 [39], and Ireland, which opened a pilot for up to 10,000 people in July and plans a wider launch by year-end [41]. Spain put a draft royal decree on its wallet ecosystem out for consultation, with no official name or launch date yet [44].",
      "The third is clearly late: the Netherlands (late 2027) [23], Czechia (end of 2027) [36], Estonia, which only opened an international tender on 18 May 2026 and expects contracting to take about a year [40], and Sweden, which does not expect a wallet before 2028 [25]. Croatia’s digitalisation head warned a year ago: ‘If there’s no scheme, there is no wallet’ [65]."
    ]},
    {"h":"Outlook: what comes next","p":[
      "The legal calendar is fixed. Banks must apply new remote identification rules under the Anti-Money Laundering Regulation from 10 July 2027, and regulated private relying parties must accept the wallet by 24 December 2027 [53][3]. The Commission has said it will enforce relying-party obligations systematically, ‘including through the Digital Omnibus where necessary’ [13]. Member states that miss December 2026 face pressure but no public timetable for sanctions; GovTec found no Commission statement on infringement action.",
      "Best case (GovTec’s view): certification is finalised in early 2027, Germany, Romania, Poland and Ireland launch as planned, and banks’ 2027 deadlines create a pull for use, so most member states have a certified wallet by the end of 2027. Base case: a dozen or so countries have public wallets in 2027, Italy and France carry most of the users, and private acceptance is patchy at the December 2027 date. Worst case: a security incident or privacy dispute in an early wallet, together with continued certification delays, erodes trust and leaves late countries — and their citizens — outside the system into 2028–2029."
    ]},
    {"h":"GovTec’s assessment","p":[
      "GovTec’s view: the December deadline will be missed by most member states, but that is not the main test. The EU has built the law, the technical framework, an open-source reference wallet and a certification route in under six years [5][9][10]. What it has not yet built is demand. Use of eIDs is already near-universal in the Nordic countries and the Netherlands and very low in Germany and parts of eastern Europe [14]; a wallet will not close that gap unless banks, telecoms and everyday services accept it and people trust it.",
      "Trust is the scarce resource. The technical work is not finished either: in September Thomas Lohninger of epicenter.works estimated that Europe was ‘at maybe 50–60% of the technical standards’ needed [27]. Civil-society groups argue that draft implementing rules weaken protection against tracking and make facial biometrics mandatory [45][46]; the Commission replies that users ‘remain in full control of their data’ [47]. The narrow Swiss vote [54] and low awareness in France and Germany [51] suggest these arguments will decide take-up more than launch dates. For developing countries watching — Kenya, Peru, Ukraine — Europe offers a credible template for privacy-preserving, interoperable credentials, but also a lesson: a legal mandate and pilot money are not enough without a functioning certification regime and early, visible uses such as age checks, driving licences and bank onboarding."
    ]}
  ],
  policy:{"intro":"An EU regulation sets the obligation and deadlines; implementing acts, certification schemes and national laws turn it into working wallets.","rows":[
    ["eIDAS Regulation (EU) No 910/2014","2014","Mutual recognition of notified national eIDs and rules for trust services [8]","In force; amended by 2024/1183 [7]"],
    ["Digital Decade Decision (EU) 2022/2481","2022","Target: 100% of EU citizens with access to secure eID recognised across the Union by 2030 [15]","In force; monitored in yearly reports [13]"],
    ["European Digital Identity Regulation (EU) 2024/1183","2024","Requires each member state to provide wallets, free for natural persons; open-source; free qualified e-signatures for non-professional use [1][5]","In force since 20 May 2024 [5]"],
    ["First five implementing regulations","2024","Technical standards for wallets, including a certification framework; in force 24 Dec 2024 [2][3]","In force; set the 24 Dec 2026 deadline [3]"],
    ["Certification scheme under the Cybersecurity Act","2026","EU candidate scheme for certifying wallets; consultation to 30 Apr 2026 [10]","Not finalised (June 2026) [13]"],
    ["Relying-party obligations","2027","Regulated private firms (banking, energy, transport, health, telecoms; not micro and small firms) must accept the wallet from 24 Dec 2027 [3]","Not yet applicable"],
    ["Anti-Money Laundering Regulation (identification rules)","2027","Remote customer identification routes for banks from 10 July 2027 [53]","Adopted; applies from July 2027"],
    ["Germany: Digital Identities Act (Digitale Identitätengesetz)","2026","Legal basis for the d-you wallet [64][34]","Passed Bundestag 15 Oct, Bundesrat 20 Nov 2026 [34]"],
    ["Italy: IT-Wallet decree","2026","Rules for the IT-Wallet system; public bodies must join as authentic sources by 3 Aug 2027 [63]","Published 3 Aug 2026 [63]"],
    ["Spain: draft royal decree on the wallet ecosystem","2026","Would regulate the European wallet ecosystem in Spain [44]","Draft, public consultation [44]"],
    ["Netherlands: wallet implementing law","2026","National legislation for the public EDI wallet [38]","To be consulted towards end-2026 [38]"]
  ]},
  implementation:{"intro":"EU-level building blocks are largely done; national wallets and certification are behind schedule.","rows":[
    ["Architecture and Reference Framework and toolbox","2022–2023","done","ARF outline 22 Feb 2022; toolbox 10 Feb 2023; updated many times [9]"],
    ["First large-scale pilots","May 2023","done","Four pilots, €46 m EU funding, 250+ organisations [17]"],
    ["Implementing acts","Nov–Dec 2024","done","Adopted 28 Nov, in force 24 Dec 2024 [2][3]"],
    ["Wallet certification scheme","2026","delayed","Not finalised by June 2026, ‘blocking national deployment timelines’ [13]"],
    ["A wallet in every member state","24 Dec 2026","delayed","3 in production, 8 in public pilot (Oct 2026) [22]"],
    ["Italy IT-Wallet open to all","23 Nov 2026","done","Legally valid driving licence and IDs in IO [28]"],
    ["Denmark AltID","3 Jun 2026","done","Launched as official identification [33]"],
    ["Germany d-you","2 Jan 2027","on track","Law approved by Bundesrat 20 Nov 2026 [34]"],
    ["Romania RO Wallet","14 Jan 2027","on track","Launch date set [37]"],
    ["Poland mObywatel Europa pilot","Dec 2026","on track","Pilot app; merger with mObywatel early 2028 [39]"],
    ["Netherlands public wallet","Late 2027","delayed","Postponed after a 57-user pilot [23]"],
    ["Czechia Valetka","End 2027","delayed","Concession to Wultra-led consortium [36]"],
    ["Estonia wallet","2027","delayed","Tender opened 18 May 2026; contract could take a year [40]"],
    ["Private relying parties accept the wallet","24 Dec 2027","not started","Obligation applies from that date [3]"]
  ]},
  economics:{"figures":[
    {"v":"€3.2 bn+","l":"estimated cost of the preferred option (Commission impact assessment, 2021)","c":16},
    {"v":"€0.8–6.5 bn","l":"expected net benefits of the preferred option","c":16},
    {"v":"€0.85–1.4 bn","l":"estimated yearly savings from less cybercrime in financial services","c":16},
    {"v":"€350–400 m","l":"estimated yearly administrative savings for users","c":16},
    {"v":"€46 m","l":"EU grant for the first four large-scale pilots (over €90 m in total)","c":17},
    {"v":"€155 m","l":"Germany’s 2027 federal budget for its wallet","c":35}
  ],"p":[
    "The Commission’s 2021 impact assessment, as summarised by the European Parliament’s research service, put the cost of the chosen option at more than €3.2 billion and its net benefits at €800 million to €6.5 billion; it expected €0.85–1.4 billion a year in savings from reduced cybercrime in financial services and €350–400 million a year in administrative savings for users [16]. The wide range shows how much depends on take-up.",
    "EU money has gone mainly into piloting and certification. The first four large-scale pilots received €46 million from the Digital Europe Programme, for a combined investment of over €90 million with 50% co-financing [17]. The second-wave APTITUDE project has a budget of €20.38 million, half co-financed by the Commission [18], and WE BUILD brings together more than 350 participants from 35 countries [19]. A further €15 million call in 2025 offered €10 million for wallet development and certification and €5 million for mobile driving licences [20]. ENISA received €1.6 million for two years of work on certification [10].",
    "National budgets carry the build cost. Germany alone has allocated €155 million in its 2027 budget to the d-you wallet [35] — about 3.4 times the EU grant for all four first-wave pilots (GovTec calculation). Czechia chose a concession in which the contractor builds, operates and bears the risk of the wallet, without disclosing its value [36].",
    "Who pays and who gains: citizens get the wallet and non-professional qualified e-signatures free [1]. Relying parties are not expected to pay wallet providers in the short term, and the EWC pilot warned that ‘a price set too high will discourage adoption by relying parties’ [21]. Banks and other regulated firms bear integration costs ahead of the 2027 deadlines [53][3], while gaining cheaper onboarding and fraud reduction if the impact assessment’s savings materialise [16]. GovTec’s value-for-money view: the economics stand or fall on use — a wallet that most people never open is a cost, not a saving."
  ]},
  charts:[
    {"type":"bar","title":"Wallets in production grew from none to three in 2026","sub":"EU member states with a European Digital Identity Wallet in production","fmt":"int","rows":[["Early 2026",0,""],["2 Jul 2026",1,""],["Late Oct 2026",3,"hl"],["Required by 24 Dec 2026",27,""]],"c":[24,68,22,3]},
    {"type":"bar","title":"Use of eIDs ranges from almost everyone to one in eight","sub":"People aged 16–74 who used their eID, 2025, %","fmt":"pct","rows":[["Denmark",99,""],["Finland",96,""],["Netherlands",95,""],["EU average",52,"hl"],["Germany",15,""],["Slovakia",14,""],["Bulgaria",12,""]],"c":[14]},
    {"type":"bar","title":"EU grants for wallet pilots and roll-out","sub":"EU contribution, € million","fmt":"dec","rows":[["First four pilots (2023)",46,"hl"],["2025 call: wallets and mobile driving licences",15,""],["APTITUDE pilot (EU share, 2025–2027)",10.19,""],["ENISA certification work (2026–2028)",1.6,""]],"c":[17,20,18,10]}
  ],
  timeline:{"title":"Europe’s road to a digital identity wallet","items":[
    ["23 Jul 2014","eIDAS Regulation adopted",8],
    ["3 Jun 2021","Commission proposes a European Digital Identity",6],
    ["22 Feb 2022","Outline of the Architecture and Reference Framework",9],
    ["14 Dec 2022","Digital Decade decision: 100% eID access target for 2030",15],
    ["10 Feb 2023","First wallet toolbox published",9],
    ["23 May 2023","Four large-scale pilots launched",17],
    ["20 May 2024","Regulation (EU) 2024/1183 enters into force",5],
    ["28 Nov 2024","First implementing acts adopted",2],
    ["4 Dec 2024","Italy opens IT-Wallet documents to all IO users",29],
    ["14 Jul 2025","EU age-verification blueprint released",11],
    ["3 Jun 2026","Denmark launches AltID",33],
    ["17 Jun 2026","Digital Decade report warns deployment is uneven",13],
    ["20 Nov 2026","Germany’s Bundesrat approves the wallet law",34],
    ["23 Nov 2026","Italy opens IT-Wallet to all with legally valid IDs",28],
    ["24 Nov 2026","Czechia picks Valetka consortium; due end-2027",36],
    ["24 Dec 2026","Deadline for every member state to offer a wallet",3],
    ["2 Jan 2027","Germany’s d-you wallet due",34],
    ["14 Jan 2027","Romania’s RO Wallet due",37],
    ["10 Jul 2027","Banks’ new remote identification rules apply",53],
    ["3 Aug 2027","Italian public bodies must join IT-Wallet",63],
    ["24 Dec 2027","Regulated private firms must accept the wallet",3]
  ]},
  impact:[
    {"who":"Citizens and residents","dir":"±","size":"High","text":"Free wallet and e-signatures [1], but low awareness (51% in France and Germany had never heard of it) and privacy concerns [51][45]."},
    {"who":"People without recent smartphones","dir":"−","size":"Medium","text":"Germany’s wallet needs an NFC phone with recent Android or iOS; non-digital routes are kept [34][35]."},
    {"who":"Banks and regulated firms","dir":"±","size":"High","text":"Must accept the wallet by Dec 2027 and adapt to AML identification rules from July 2027 [3][53]; potential fraud savings [16]."},
    {"who":"Public administrations","dir":"+","size":"Medium","text":"Must accept wallets and, in Italy, supply attestations by Aug 2027 [4][63]."},
    {"who":"Identity technology firms","dir":"+","size":"Medium","text":"Concessions and contracts such as Czechia’s Valetka and Finland’s wallet build [36][22]."},
    {"who":"Late member states","dir":"−","size":"Medium","text":"Citizens wait until 2027–2029 for a wallet [23][36][40]."},
    {"who":"Partner countries (Ukraine, Kenya)","dir":"+","size":"Low","text":"Can align with EU rules to make IDs work across borders [57][62]."}
  ],
  voices:[
    {"who":"Christiane Kirketerp de Viron, acting Director, DG CNECT, European Commission","group":"Government","stance":"support","view":"Said the implementing rules ‘ensure that users remain in full control of their data’; a portrait cannot be requested for simple age verification.","c":47},
    {"who":"Henna Virkkunen, Executive Vice-President, European Commission","group":"Government","stance":"support","view":"Said the EU age-verification app, built on wallet specifications, lets people ‘keep browsing the Internet in full privacy’ and is ready for member states to roll out.","c":70},
    {"who":"European Digital Rights (EDRi)","group":"Civil society","stance":"concern","view":"Warns that ‘the eID Wallet risks becoming a tool of surveillance and control rather than a tool that empowers users’.","c":45},
    {"who":"Thomas Lohninger, epicenter.works","group":"Civil society","stance":"concern","view":"“Very few member states will be able to hold this deadline.”","c":26},
    {"who":"Ten civil-society groups including the Chaos Computer Club, open letter to the Commission","group":"Civil society","stance":"concern","view":"“Registration certificates must be mandatory”; mandatory biometric data ‘would be disproportionate’.","c":46},
    {"who":"Association of German Banks (BdB)","group":"Industry","stance":"mixed","view":"Supports the wallet if rules stay clear and easy to maintain, but says many proposed rules are ‘unnecessarily technical’.","c":48},
    {"who":"DIHK, Association of German Chambers of Commerce and Industry","group":"Industry","stance":"mixed","view":"Backs Germany’s law but says it ‘can only be one element in successfully implementing the European Wallets’.","c":49},
    {"who":"Jacques Van Zijp, IN Groupe","group":"Industry","stance":"support","view":"“The technology is ready.” “Launching a Wallet is a milestone, not the objective.”","c":50},
    {"who":"Igor Ljubi, Croatian Ministry of Digital Transformation","group":"Government","stance":"concern","view":"“I’m worried about certification. If there’s no scheme, there is no wallet.”","c":65},
    {"who":"Adults surveyed in France and Germany (IDnow/Sapio, 2,000 people)","group":"Users","stance":"mixed","view":"51% had never heard of the wallet; 73% fear systems won’t work together, yet 63% would use it for age checks.","c":51},
    {"who":"Federation of German Consumer Organisations (vzbv)","group":"Civil society","stance":"mixed","view":"Supports a consumer-friendly wallet but warns that otherwise data protection and data security would be put at risk.","c":52},
    {"who":"Swiss voters, e-ID referendum, September 2025","group":"Users","stance":"mixed","view":"Approved the e-ID law by 50.39% to 49.61%.","c":54}
  ],
  world:{"title":"How other countries built digital ID wallets","cols":["Country","Programme","What it did","Result or lesson"],"rows":[
    ["India","DigiLocker","Government document wallet with issuers onboarded [55]","71.66 crore users, 936.03 crore documents (Aug 2026) [55]"],
    ["Ukraine","Diia","National app for digital documents and services [56]","24 million users; tested compatibility with EU wallets [56][57]"],
    ["United Kingdom","GOV.UK Wallet","Started with a digital veteran card, driving licence next [58]","15,000+ veteran cards added by Jan 2026 [58]"],
    ["Australia","myID under the Digital ID Act 2024","Legislated accredited digital ID system [59]","15 million myIDs a year after the Act [59]"],
    ["Singapore","Singpass","National authentication gateway [60]","5.5 million users [60]"],
    ["Switzerland","e-ID (swiyu)","State-issued e-ID after a referendum [54]","Approved by 50.39% — consent is narrow [54]"],
    ["Peru","Perú Pass with DNI digital","Free digital national ID in an open-source Inji wallet [61]","Same legal validity as the card [61]"],
    ["Kenya","EU–Kenya Digital Dialogue","Agreed to base ID cooperation on EU wallet interoperability [62]","First African country with such a roadmap [62]"]
  ]},
  home:{"title":"Inside the EU: earlier and parallel efforts","cols":["Initiative","Lead","Period","What happened"],"rows":[
    ["Notified national eID schemes under eIDAS","Member states","2014–2024","Only 14 member states had notified an eID by 2021 [16]"],
    ["Large-scale pilots (POTENTIAL, EWC, NOBID, DC4EU)","Commission and consortia","2023–2025","€46 m EU funding, 250+ organisations [17]"],
    ["Second-wave pilots (APTITUDE, WE BUILD)","Commission and consortia","2025–2027","€20.38 m APTITUDE budget; 350+ WE BUILD participants [18][19]"],
    ["EU age-verification app","European Commission","2025–2026","Blueprint July 2025; ready for deployment April 2026 [11][12]"],
    ["Italy IO app documents","PagoPA and Department for Digital Transformation","2024 onwards","From 50,000 trial users to all users [29]; 13 m activations [28]"],
    ["France Identité","French state","2024 onwards","4 m users; designated as France’s EU wallet [31][32]"],
    ["Austria ID Austria","Federal Chancellery","Ongoing","Almost 6.3 m registrations (Sep 2026) [42]"],
    ["Greece Gov.gr Wallet","Ministry of Digital Governance","Ongoing","20+ digital documents; upgrade to EU wallet planned [66]"],
    ["Croatia Certilia","FINA","Ongoing","Being re-coded to meet the EU framework [26][65]"]
  ]},
  watch:[
    "Which member states have a public, certified wallet on 24 December 2026, and whether the Commission names laggards or opens infringement procedures [3][13].",
    "Finalisation of the EU wallet certification scheme under the Cybersecurity Act [10][13].",
    "Germany’s d-you launch on 2 January 2027 and Romania’s on 14 January 2027 [34][37].",
    "How banks prepare for the July 2027 AML identification rules and the December 2027 acceptance obligation [53][3].",
    "Whether the Commission changes privacy safeguards in the implementing rules, as civil-society groups demand [45][46][47].",
    "Take-up figures from Italy and France as the first large tests of everyday use [28][31][32].",
    "Partner countries — Ukraine, Kenya and Western Balkan states — aligning their IDs with the EU framework [57][62][67]."
  ],
  sources:[
    ["European Digital Identity Regulation (policy page)","European Commission, Shaping Europe’s digital future","https://digital-strategy.ec.europa.eu/en/policies/eudi-regulation"],
    ["Commission adopts technical standards for cross-border European Digital Identity Wallets","European Commission, 28 Nov 2024","https://digital-strategy.ec.europa.eu/en/news/commission-adopts-technical-standards-cross-border-european-digital-identity-wallets"],
    ["The European Digital Identity Wallet now has a timetable: tasks to be completed by December 2027","Garrigues, 30 Sep 2026","https://www.garrigues.com/en_GB/garrigues-digital/european-digital-identity-wallet-now-has-timetable-tasks-be-completed-december"],
    ["European Union: EUDI Wallet harmonizes identification and age gating","Baker McKenzie, 27 Mar 2026","https://www.bakermckenzie.com/en/insight/publications/2026/03/european-union-eudi-wallet-harmonizes-identification-and-age-gating"],
    ["The legal and technical road to EU Digital Identity Wallets","European Commission, EUDI Wallet site (updated 2 Feb 2026)","https://ec.europa.eu/digital-building-blocks/sites/spaces/EUDIGITALIDENTITYWALLET/pages/915931903/The%2Blegal%2Band%2Btechnical%2Broad%2Bto%2BEU%2BDigital%2BIdentity%2BWallets"],
    ["Commission proposes a trusted and secure Digital Identity for all Europeans","European Commission Representation in Ireland, 3 Jun 2021","https://ireland.representation.ec.europa.eu/news-and-events/news/commission-proposes-digital-identity-all-europeans-2021-06-03_en"],
    ["Regulation (EU) 2024/1183 of 11 April 2024 (European Digital Identity Framework)","EUR-Lex, Official Journal of the EU","https://eur-lex.europa.eu/eli/reg/2024/1183/oj"],
    ["Regulation (EU) No 910/2014 of 23 July 2014 (eIDAS), consolidated version","EUR-Lex","https://eur-lex.europa.eu/eli/reg/2014/910/2024-05-20/eng"],
    ["EUDI Wallet Toolbox","European Commission (updated 24 Nov 2026)","https://digital-strategy.ec.europa.eu/en/policies/eudi-wallet-toolbox"],
    ["ENISA advances the certification of EU Digital Wallets","ENISA, 3 Apr 2026","https://www.enisa.europa.eu/news/enisa-advances-the-certification-of-eu-digital-wallets"],
    ["Commission makes available age verification blueprint","European Commission, 14 Jul 2025","https://digital-strategy.ec.europa.eu/en/news/commission-makes-available-age-verification-blueprint"],
    ["Commission urges fast rollout of age verification app","European Commission, 29 Apr 2026","https://commission.europa.eu/news-and-media/news/commission-urges-fast-rollout-age-verification-app-2026-04-29_en"],
    ["State of the Digital Decade 2026, COM(2026) 288","European Commission (Council doc. 10476/26), 17 Jun 2026","https://data.consilium.europa.eu/doc/document/ST-10476-2026-INIT/en/pdf"],
    ["State of the Digital Decade 2026, Annex 1 (corrigendum)","European Commission (Council doc. 10476/26 ADD 1 REV 1), 3 Nov 2026","https://data.consilium.europa.eu/doc/document/ST-10476-2026-ADD-1-REV-1/en/pdf"],
    ["Decision (EU) 2022/2481 establishing the Digital Decade Policy Programme 2030","Official Journal L 323, 19 Dec 2022 (EU Transition Pathways copy)","https://transition-pathways.europa.eu/system/files/2024-09/CELEX_32022D2481_EN_TXT.pdf"],
    ["European Digital Identity: initial appraisal of the Commission impact assessment","European Parliamentary Research Service, Oct 2021","https://www.europarl.europa.eu/RegData/etudes/BRIE/2021/694244/EPRS_BRI(2021)694244_EN.pdf"],
    ["EU Digital Identity: 4 projects launched to test the EUDI Wallet","European Commission, 23 May 2023","https://digital-strategy.ec.europa.eu/en/news/eu-digital-identity-4-projects-launched-test-eudi-wallet"],
    ["Advanced Project for Trusted Identity Technologies and Unified Digital Ecosystem (APTITUDE)","Latvian Ministry of Smart Administration and Regional Development, 4 Nov 2025","https://www.varam.gov.lv/en/projects/advanced-project-trusted-identity-technologies-and-unified-digital-ecosystem"],
    ["Start of WE BUILD","Betaalvereniging Nederland (Dutch Payments Association), 7 Oct 2025","https://www.betaalvereniging.nl/en/news/start-we-build/"],
    ["EU offers new funding to boost EUDI Wallet certification and rollout","Identity Week, 28 Oct 2025","https://identityweek.net/eu-offers-new-funding-to-boost-eudi-wallet-certification-and-rollout/"],
    ["D4.5 eIDAS Economic Model Analysis","EU Digital Identity Wallet Consortium (EWC), 28 May 2025","https://ec.europa.eu/digital-building-blocks/sites/download/attachments/920064565/D4.5-eIDAS-Economic-Model-Analysis_v1.0_FINAL%20%281%29.pdf"],
    ["EUDI Wallet Tracker","iGrant.io, updated Oct 2026","https://eudi-wallet-tracker.igrant.io/"],
    ["EU digital wallet: 24 of 27 members will miss the deadline","Euronews, 16 Sep 2026","https://www.euronews.com/my-europe/2026/09/16/eu-digital-wallet-24-of-27-members-will-miss-the-deadline"],
    ["EU Commission doubtful all member states will be able to launch EUDI wallets this year","Biometric Update, 28 Apr 2026","https://www.biometricupdate.com/202604/eu-commission-doubtful-all-member-states-will-be-able-launch-eudi-wallets-this-year"],
    ["EUDI wallet deadline nears as Europe’s rollout picture remains uneven","Biometric Update, 24 Sep 2026","https://www.biometricupdate.com/202609/eudi-wallet-deadline-nears-as-europes-rollout-picture-remains-uneven"],
    ["Would you trust one app with all your digital identity?","Euronews, 15 Sep 2026","https://www.euronews.com/2026/09/15/would-you-trust-one-app-with-all-your-digital-identity"],
    ["One wallet, 27 systems: can the EU build an untraceable digital ID?","Euronews, 17 Sep 2026","https://www.euronews.com/my-europe/2026/09/17/one-wallet-27-systems-can-the-eu-build-an-untraceable-digital-id"],
    ["Italy opens digital ID wallet to public with legally valid driving licenses and IDs","Biometric Update, 24 Nov 2026","https://www.biometricupdate.com/202611/italy-opens-digital-id-wallet-to-public-with-legally-valid-driving-licenses-and-ids"],
    ["Da oggi si potranno avere alcuni documenti di identità sullo smartphone","Il Post, 4 Dec 2024","https://www.ilpost.it/2024/12/04/it-wallet-portafoglio-digitale-documenti/"],
    ["Portafoglio digitale: l’Italia è avanti, ma a due mesi dalla scadenza non è ancora pronta","SmartWorld, 6 Nov 2026","https://www.smartworld.it/news/wallet-digitale-europeo-italia-ritardo-scadenza.html"],
    ["France Identité franchit le cap des 4 millions d’utilisateurs","Banque des Territoires (Localtis), 27 Mar 2026","https://www.banquedesterritoires.fr/france-identite-franchit-le-cap-des-4-millions-dutilisateurs"],
    ["France’s national digital ID scaling up after graduating from pilot","Biometric Update, 5 Dec 2025","https://www.biometricupdate.com/202512/frances-national-digital-id-scaling-up-after-graduating-from-pilot"],
    ["AltID er landet: Mobilen kan fra i dag bevise din alder","Ingeniøren, 3 Jun 2026","https://ing.dk/artikel/altid-er-landet-mobilen-kan-fra-i-dag-bevise-din-alder"],
    ["Germany’s Bundesrat approves digital identity law ahead of January EUDI wallet launch","ID Tech, 20 Nov 2026","https://idtechwire.com/germanys-bundesrat-approves-digital-identity-law-ahead-of-january-eudi-wallet-launch/"],
    ["d-you-Wallet: Bundesregierung plant Start der digitalen Brieftasche am 2. Januar","Borncity, 14 Nov 2026","https://borncity.com/news/d-you-wallet-bundesregierung-plant-start-der-digitalen-brieftasche-am-2-januar/"],
    ["Wultra-led consortium wins Czech EUDI Wallet concession, Valetka due by end of 2027","Biometric Update, 24 Nov 2026","https://www.biometricupdate.com/202611/wultra-led-consortium-wins-czech-eudi-wallet-concession-valetka-due-by-end-of-2027"],
    ["Lansarea oficială a aplicației „RO Wallet” este programată pentru 14 ianuarie 2027","Bursa.ro, 12 Nov 2026","https://www.bursa.ro/lansarea-oficiala-a-aplicatiei-8222ro-wallet-in-romania-portofelul-european-pentru-identitate-digitala8221-este-programata-pentru-14-ianuarie-2027-42620167"],
    ["ID-wallet","NL Digital Government (Government of the Netherlands), modified 5 Nov 2026","https://www.nldigitalgovernment.nl/overview/identity/id-wallet/"],
    ["Nowa aplikacja mObywatel Europa: pilotaż już wkrótce","Tabletowo, 31 Jul 2026","https://www.tabletowo.pl/nowa-aplikacja-mobywatel-europa-pilotaz-kiedy/"],
    ["EUDI Wallet","Estonian Information System Authority (RIA), updated 22 Jul 2026","https://www.ria.ee/en/state-information-system/electronic-identity-eid-and-trust-services/eudi-wallet"],
    ["How will the Government’s Digital Wallet work?","The Irish Times, 20 Jul 2026","https://www.irishtimes.com/technology/consumer-tech/2026/07/20/how-will-the-governments-digital-wallet-work/"],
    ["Pröll: 6,3 Millionen ausgestellte ID Austria nach erfolgreicher ID Austria-Servicetour","Bundeskanzleramt Österreich, 8 Sep 2026","https://www.bundeskanzleramt.gv.at/bundeskanzleramt/nachrichten-der-bundesregierung/2026/09/proell-6-3-millionen-ausgestellte-id-austria-nach-erfolgreicher-id-austria-servicetour.html"],
    ["Chave Móvel Digital ultrapassa os 5 milhões de utilizadores ativos","Observador (Lusa), 24 Jul 2026","https://observador.pt/2026/07/24/chave-movel-digital-ultrapassa-os-5-milhoes-de-utilizadores-ativos/"],
    ["La UE ha puesto fecha límite para estrenar la cartera digital: 24 de diciembre","Xataka Móvil, 19 Nov 2026","https://www.xatakamovil.com/movil-y-sociedad/ue-ha-puesto-fecha-limite-para-estrenar-cartera-digital-dni-carnet-conducir-24-diciembre-hay-letra-pequena"],
    ["The eID Wallet still doesn’t deserve your full trust","European Digital Rights (EDRi), 10 Mar 2026","https://edri.org/our-work/the-eid-wallet-still-doesnt-deserve-your-full-trust/"],
    ["Open letter on the eIDAS implementing acts to Executive Vice-President Virkkunen","epicenter.works and nine other organisations, 10 Mar 2026","https://epicenter.works/fileadmin/medienspiegel/user_upload/eIDAS_IAs_OpenLetter_2026.pdf"],
    ["Reply of DG CNECT to epicenter.works (Ares(2026)2594392)","European Commission, 22 May 2026","https://epicenter.works/fileadmin/medienspiegel/user_upload/Ares_2026_2594392_20260420_EPICENTER_reply.pdf"],
    ["Statement on updates to the eIDAS 2.0 regulations","Association of German Banks (Bankenverband), 10 Mar 2026","https://bankenverband.de/en/digital-world/statement-updates-eidas-20-regulations"],
    ["DIHK on the EUDI Wallet: digital identity needs a solid legal framework","DIHK, 11 Sep 2026","https://www.dihk.de/en/newsroom/dihk-on-the-eudi-wallet-digital-identity-needs-a-solid-legal-framework-192870"],
    ["The EUDI Wallet: building trust, unlocking growth in Europe","Euronews (opinion), 6 Oct 2026","https://www.euronews.com/2026/10/06/the-eudi-wallet-building-trust-unlocking-growth-in-europe"],
    ["Most French & Germans don’t know EU identity wallet","SecurityBrief UK, 20 Jul 2026","https://securitybrief.co.uk/story/most-french-germans-don-t-know-eu-identity-wallet"],
    ["EUDI-Wallet stößt auf Kritik","Pharmazeutische Zeitung, 24 Jul 2026","https://www.pharmazeutische-zeitung.de/eudi-wallet-stoesst-auf-kritik-167046/"],
    ["What banks need to know before the EUDI Wallet deadline","FinTech Global, 4 Sep 2026","https://fintech.global/2026/09/04/what-banks-need-to-know-before-the-eudi-wallet-deadline/"],
    ["e-ID Act adopted at the ballot box","Swiss Federal Office of Information Technology (eid.admin.ch), 28 Sep 2025","https://www.eid.admin.ch/en/e-id-gesetz-an-der-urne-angenommen-e"],
    ["Government highlights Digital India initiatives for strengthening digital infrastructure, cyber security and data protection","Press Information Bureau (MeitY), 5 Aug 2026","https://www.pib.gov.in/PressReleasePage.aspx?PRID=2294910"],
    ["Ministry of Digital Transformation: over 24 million Ukrainians use the Diia app","Cabinet of Ministers of Ukraine, 25 May 2026","https://www.kmu.gov.ua/news/mintsyfry-zastosunkom-diia-korystuiutsia-ponad-24-miliony-ukraintsiv"],
    ["EU Digital Identity Wallet to launch by end of 2026: Diia team tested documents","Cabinet of Ministers of Ukraine, 10 Feb 2025","https://www.kmu.gov.ua/news/eu-digital-identity-wallet-zapustiat-do-kintsia-2026-roku-komanda-dii-protestuvala-dokumenty"],
    ["Making the government’s first digital wallet a reality","Government Digital Service blog (GOV.UK), 21 Jan 2026","https://gds.blog.gov.uk/2026/01/21/making-the-governments-first-digital-wallet-a-reality/"],
    ["More than 15 million Australians choose simpler, safer Digital ID","Australian Minister for Finance, Dec 2025","https://ministers.finance.gov.au/financeminister/media-release/2025/12/04/more-15-million-australians-choose-simpler-safer-digital-id"],
    ["Singpass Factsheet (Annex D)","Government of Singapore, 30 Jun 2026","https://isomer-user-content.by.gov.sg/85/16f1b7a4-1da4-4c51-aabe-5334d635ba45/Annex%20D%20-%20Singpass%20Factsheet%20(30%20June%202026).pdf"],
    ["Reniec da un nuevo paso hacia la identidad digital: aprueba características del DNI digital y Perú Pass","El Peruano (official gazette), 18 Nov 2026","https://elperuano.pe/noticia/309217-reniec-da-un-nuevo-paso-hacia-la-identidad-digital-aprueba-caracteristicas-del-dni-digital-y-peru-pass"],
    ["Kenya, EU pursue digital ID interoperability under new DPI collaboration","Biometric Update, 26 Nov 2026","https://www.biometricupdate.com/202611/kenya-eu-pursue-digital-id-interoperability-under-new-dpi-collaboration"],
    ["Meno scartoffie, l’app Io si evolve","L’Espresso, 17 Nov 2026","https://lespresso.it/c/economia/2026/11/17/meno-scartoffie-app-io-si-evolve/65830"],
    ["Digitale Identitäten (Textarchiv, KW 42)","Deutscher Bundestag, 15 Oct 2026","https://www.bundestag.de/dokumente/textarchiv/2026/kw42-de-digitale-identitaeten-1223586"],
    ["Croatian digitalization head shares concerns about EUDI wallet certification","Biometric Update, 3 Oct 2025","https://www.biometricupdate.com/202510/croatian-digitalization-head-shares-concerns-about-eudi-wallet-certification"],
    ["Το Gov.gr Wallet στον δρόμο προς το Ευρωπαϊκό Ψηφιακό Πορτοφόλι","Skai.gr (ANA-MPA), 14 Mar 2026","https://www.skai.gr/news/greece/to-govgr-wallet-ston-dromo-pros-to-eyropaiko-psifiako-portofoli"],
    ["Kosovo launches national digital ID wallet, e-signatures ahead of EUDI alignment","Biometric Update, Nov 2026","https://www.biometricupdate.com/202611/kosovo-launches-national-digital-id-wallet-e-signatures-ahead-of-eudi-alignment"],
    ["EU Digital Identity Wallets: July 2026 snapshot","eID Easy, 2 Jul 2026","https://www.eideasy.com/blog/eu-digital-identity-wallets-july-2026"],
    ["European Digital Identity Wallet (factpage)","European Commission","https://digital-strategy.ec.europa.eu/en/factpages/european-digital-identity-wallet"],
    ["Remarks by Executive Vice-President Virkkunen on the EU age verification app","European Commission Representation in Cyprus, 29 Apr 2026","https://cyprus.representation.ec.europa.eu/news/remarks-executive-vice-president-virkkunen-eu-age-verification-app-2026-04-29_en"]
  ],
  related:["n168","n159","n138","n107","n163","n160"]
},
{
  id:"a5",
  theme:"sec",
  sector:"Fintech & payments",
  region:"Asia-Pacific",
  country:"bangladesh",
  date:"21 Nov 2026",
  readMins:17,
  kicker:"Financial inclusion · Bangladesh in South Asian context",
  title:"Twenty-five crore accounts, one in three adults left out: what Bangladesh’s national financial inclusion survey says",
  standfirst:"Bangladesh’s National Financial Inclusion Survey 2025, presented in Dhaka on 18 November, puts formal financial inclusion at 64.5% of adults — short of the 100% the government aimed for by June 2026. Mobile money accounts have grown sevenfold in a decade, yet only 21% of users use an app and more than half of women have no phone of their own. How the country got here, what the numbers show, what India, Pakistan and Kenya did, and what should come next.",
  infographic:{"title": "Financial inclusion in Bangladesh at a glance", "sub": "Accounts have multiplied; everyday digital use, and women’s access to phones, lag far behind.", "blocks": [{"type": "stats", "title": "The 2025 survey in four numbers", "items": [{"icon": "people", "v": "64.5%", "l": "of adults formally financially included", "c": 1}, {"icon": "alert", "v": "35.5%", "l": "of adults still outside the formal financial system", "c": 4}, {"icon": "card", "v": "8%", "l": "of bank account holders use a debit card", "c": 2}, {"icon": "phone", "v": "55.7%", "l": "of women do not own a personal mobile phone", "c": 2}]}, {"type": "iconArray", "title": "How mobile money is used", "pct": 21, "icon": "phone", "big": "21%", "label": "of mobile financial services (MFS) account holders use a mobile app; about 34% of MFS users transact on basic feature phones", "c": 2, "legend": ["use an app", "do not use an app"]}, {"type": "flow", "title": "From Tk 10 accounts to an inclusive instant payment switch", "steps": [{"date": "Sep 2010", "status": "done", "icon": "bank", "label": "Bangladesh Bank tells state banks to open Tk 10 accounts for the ultra-poor", "c": [25]}, {"date": "Sep 2011", "status": "done", "icon": "phone", "label": "MFS guidelines: bank-led mobile money", "c": [17]}, {"date": "Jan 2014", "status": "done", "icon": "map", "label": "First agent banking outlet opens", "c": [19]}, {"date": "Jul 2021", "status": "done", "icon": "law", "label": "National Financial Inclusion Strategy 2021–2026 begins: 12 goals, 69 targets", "c": [27]}, {"date": "Nov 2025", "status": "done", "icon": "transfer", "label": "Bank–MFS transfers through the national switch, with fee caps", "c": [50]}, {"date": "Jun 2026", "status": "delayed", "icon": "people", "label": "Target of 100% adult inclusion; survey finds 64.5%", "c": [7, 1]}, {"date": "Jul 2027", "status": "planned", "icon": "link", "label": "Inclusive Instant Payment System (IIPS) due to launch", "c": [9]}]}, {"type": "compare", "title": "Inclusion by each country’s own national survey", "items": [{"label": "Kenya (FinAccess 2024)", "v": 84.8, "text": "84.8% formally included", "icon": "phone"}, {"label": "Bangladesh (NFIS 2025)", "v": 64.5, "text": "64.5% formally included", "icon": "bank", "hl": true}, {"label": "Pakistan (SBP, 2023)", "v": 64, "text": "64% financially included", "icon": "bank"}, {"label": "Bangladesh target for June 2026", "v": 100, "text": "100% of adults", "icon": "check"}], "c": [40, 1, 38, 7], "note": "National surveys use different definitions, so the comparison is indicative. On the World Bank’s common Global Findex measure (2024 data), 43% of Bangladeshi adults have an account [6][29]."}]},
  keynums:[{"v": "64.5%", "l": "adults formally financially included, National Financial Inclusion Survey 2025", "c": 1}, {"v": "25 crore", "l": "MFS accounts, 10 crore of them held by women", "c": 1}, {"v": "40%", "l": "share of about 230 million MFS accounts that are active (World Bank, 2025)", "c": 48}, {"v": "43%", "l": "adults with an account on the World Bank’s Global Findex measure (2024 data)", "c": 6}, {"v": "Tk 2.01 lakh crore", "l": "MFS transactions in April 2026 alone, up from Tk 98,307 crore in July 2023", "c": 53}, {"v": "2.72 crore", "l": "agent banking accounts in June 2026, about half held by women", "c": 16}],
  body:[{"h": "The short version", "p": ["Bangladesh now has a national baseline for financial inclusion, and it shows both how far the country has come and how far it still has to go. Findings first reported on 10–11 November from Bangladesh Bank’s Financial Inclusion Report 2025 put formal financial inclusion at 64.5% of adults [1]; the National Financial Inclusion Survey 2025 behind them was presented at the InterContinental Dhaka on 18 November, with M Abdur Razzaque, chairman of Research and Policy Integration for Development (RAPID), giving the keynote [2][3]. That leaves 35.5% of adults outside the formal financial system [4] — against a government goal of financial inclusion for all adults by June 2026 [7].", "The survey’s sharpest findings are about use, not access. Only 8% of bank account holders use debit cards and just 21% of MFS account holders use mobile apps; about 34% of MFS users transact on basic feature phones, and bill payments and other services make up less than 4% of MFS use, because most people mainly send and receive money [2]. And 55.7% of women in Bangladesh do not own a personal mobile phone, compared with 82.5% of men who do [2]. “The largest deficit in financial inclusion is visible among women,” Razzaque said [2].", "This matters because Bangladesh is building its next generation of payment infrastructure — an Inclusive Instant Payment System due by July 2027 [8][9] — on the assumption that people can and will pay digitally. The survey says the binding constraints are now phones, skills, trust and cost, not the number of accounts."]}, {"h": "Background and history: from Tk 10 accounts to 25 crore wallets", "p": ["Bangladesh’s modern push began with the banks. In September 2010 Bangladesh Bank instructed public banks to help the ultra-poor open Tk 10 accounts; by 30 June 2017 banks had opened 1.71 crore such accounts holding Tk 1,311 crore [25]. In November 2010 the central bank asked commercial banks to introduce school banking to build a savings habit among students [24].", "Mobile money followed. Bangladesh Bank’s September 2011 guidelines on ‘Mobile Financial Services for Banks’ chose a bank-led model [17]. bKash, established in 2011, had 29 million users by December 2017 [26]. Agent banking came next: the central bank issued its agent banking guidelines in PSD Circular No. 05 on 9 December 2013 [18], and Bank Asia opened the first outlet on 17 January 2014 [19]. The Bangladesh Post Office’s Nagad was launched on 26 March 2019 [20].", "Rules and strategy then caught up with the market. New MFS Regulations in February 2022 replaced those of 2018 [21]. The cabinet cleared a draft national financial inclusion strategy in November 2020 with the aim of bringing ‘100 per cent people under the financial accounting system’ [28]; the final strategy runs from 1 July 2021 to 30 June 2026 with 12 goals and 69 targets [27]. Parliament passed the Payment and Settlement System Act on 2 July 2024, with penalties of up to five years in prison or a Tk 5 million fine for violations [22], and in November 2025 Bangladesh Bank published draft rules for e-money issuers that would open digital payments to non-bank firms with at least Tk 50 crore of paid-up capital [23]."]}, {"h": "What the data show: rapid growth in accounts, slower growth in use", "p": ["Accounts have multiplied. Registered MFS accounts rose from 3.39 crore in February 2016 [15] to 7.05 crore in May 2019 [14], 19.10 crore in December 2022 [13], 23.87 crore at the end of 2024 [54] and 25 crore in the latest count [1] — roughly a sevenfold increase in a decade (GovTec calculation). Women’s share has grown: in December 2022, 8.01 crore users were women against 11.04 crore men [13]; now 10 crore of 25 crore accounts are held by women [1].", "Money flows have grown faster still. Monthly MFS transactions rose from Tk 16,568.89 crore in February 2016 [15] to Tk 42,236.23 crore in May 2019 [14], Tk 96,132 crore in December 2022 [13], Tk 1,24,548 crore in December 2023 [55] and Tk 2,01,337 crore in April 2026 [53] — about 12 times the 2016 level (GovTec calculation). In April–June 2026 MFS handled Tk 6.60 lakh crore, about two-thirds of it through bKash [52].", "But activity has not kept pace. In February 2016, 59% of MFS accounts were inactive [15]. In May 2019, 3.21 crore of 7.05 crore accounts were active — about 46% (GovTec calculation) [14]. Bangladesh Bank counted 88.89 million active accounts against 238.68 million registered at the end of 2024, about 37% (GovTec calculation) [54], and the World Bank’s Gayle Martin wrote in 2025 that ‘only 40 percent of 230 million MFS accounts are active’ [48]. One researcher warns that rising totals do not by themselves show cash being displaced and that Bangladesh Bank should publish clearer counts and definitions [53].", "The survey adds texture by group. Account ownership rises from 55.1% among adults with no formal education to nearly 90% among those with tertiary education [1]. Women use accounts more than men for savings (62.7% against 58.4%) and for receiving remittances (26.1% against 11.5%), while men more often receive salaries through them (29.6% against 18.9%) [2]. Around 70% of women and 59% of men have no knowledge of investment diversification [2]. In 2025 accounts grew 10% at banks, 19% at finance companies, 8% at MFS providers and 7% at microfinance institutions [1].", "International measures tell a harsher story. On the World Bank’s cross-country Global Findex, 43% of Bangladeshi adults had an account in 2024, against a global average of 73% cited by the World Bank’s Jean Pesme [6]; 21% held a mobile money account and 8% a debit card [30], and 34% made digital payments [29]. Findex also shows 74% of Bangladeshi women owned a mobile phone against 91% of men, and only 27% of women made or received a digital payment against 45% of men [31]. The gap between 64.5% and 43% is largely one of method and definition: the two surveys count different things, and neither is wrong."]}, {"h": "The phone gap is now the inclusion gap", "p": ["Bangladesh’s inclusion model runs through the mobile phone, so phone ownership sets the ceiling. GSMA’s Mobile Gender Gap Report 2025 found that 42% of men but only 26% of women in Bangladesh use mobile internet — a 39% gender gap [37]. The national survey’s finding that 55.7% of women lack their own phone [2] explains why only a minority of users reach app-based services such as bill payments, savings or credit.", "Policy is pulling in two directions here. The government plans low-cost hybrid smartphones that could bring the effective price down to Tk 2,000–3,000, against about Tk 9,000 for the cheapest smartphones now; an ICT adviser to the government said ‘fifty per cent of people in our country still do not use data phones’ [46]. At the same time the proposed 2026–27 budget would raise customs duty on imported phones from 10% to 25%, lifting the total tax burden from 43.43% to 64.25% [45].", "Distance and cost also bite. bKash CEO Kamal Quadir said ‘transportation costs make accessing financial services difficult’ for rural people who must travel to distant bank branches [3]. Agent banking helps: by June 2026 it had 2.72 crore accounts, about half held by women, and Tk 51,907 crore in deposits through 20,597 outlets (GovTec conversion of Tk 519,072.92 million) [16], with 86% of outlets and 85% of accounts in rural areas [1]."]}, {"h": "What other countries did", "p": ["India went for accounts first at enormous scale. Its Pradhan Mantri Jan Dhan Yojana (PMJDY) had 59.09 crore accounts by 19 August 2026, of which 32.92 crore belonged to women [41], but women still trail men in phone ownership (54% against 77%) and digital payments (36% against 54%) [31].", "Pakistan set explicit targets for women. Its National Financial Inclusion Strategy 2024–28 aims to raise inclusion to 75% and cut the gender gap to 25% by 2028, from 64% inclusion in 2023 [38]. The State Bank’s Banking on Equality Policy 2026 records the gender gap falling from 39% in 2021 to 29% in December 2025 and targets 35,000 women branchless-banking agents [39]. Pakistan’s phone gap is wider than Bangladesh’s: 24% of women own a phone against 89% of men [32].", "Kenya shows what mobile money can do when phones are near-universal: formal inclusion reached 84.8% in 2024, with exclusion down to 9.9%, and the central bank says ‘the key driver of financial inclusion remains mobile money’ [40]. Across South Asia, GSMA counts 473 million registered and 110 million 30-day active mobile money accounts in 2025, handling $304 billion [35]; globally there were 2.3 billion registered and 593 million active accounts, with more than $2 trillion transacted [34]. GSMA also finds the mobile money gender gap in South Asia narrowing from 75% in 2017 to 63% in 2021 and 59% now [36]."]}, {"h": "Where Bangladesh stands now", "p": ["Bangladesh has the infrastructure for mass inclusion — 25 crore MFS accounts, over 20 lakh active agents, 11,418 bank branches and 20,501 agent banking outlets [1] — and a regulator now focused on interoperability. Since November 2025 transfers between banks, MFS providers and payment service providers can run through the National Payment Switch Bangladesh, with fee caps of 0.85% from MFS and 0.15% from banks [50]; the system started without bKash and Nagad, and Governor Ahsan H Mansur conceded later that month that the interoperable system ‘has not been successful’ because many institutions were not using it [51]. Bangladesh Bank now targets July 2027 for the Inclusive Instant Payment System, built with the Gates Foundation’s Mojaloop [8][9].", "The national strategy’s period ended in June 2026 without reaching its headline goal. By December 2024, 48 of its 69 targets were fully implemented, 19 partially and two not at all [54]; in December 2024 only 37.7% of women owned a bank deposit account [7]. GovTec could not find a published successor strategy. Bangladesh Bank has, however, revamped a Tk 1,500 crore refinance scheme for inclusion: banks borrow at 1%, lend up to Tk 10 lakh at no more than 7%, and must give at least 25% of loans to women [10]."]}, {"h": "Outlook: what comes next", "p": ["The announced milestones are the IIPS launch in July 2027 [9], final rules for non-bank e-money issuers [23], the low-cost smartphone programme [46] and the fate of the proposed phone duty increase [45]. A successor to the 2021–2026 strategy is the obvious missing piece.", "GovTec’s view — best case: a new strategy sets targets for active use and for women, IIPS launches on time with bKash and Nagad connected, and cheap smartphones reach poor households, pushing inclusion well above 70% and app use far above 21%. Base case: account numbers keep rising, IIPS launches but large wallets join slowly, and active use and the gender gap improve only gradually. Worst case: higher phone taxes and cash-out costs keep women and rural users on basic phones and agents, interoperability stalls again as it did in 2025 [51], and the 35.5% excluded become a hard core that digital channels never reach."]}, {"h": "GovTec’s assessment", "p": ["GovTec’s view: Bangladesh has largely solved the account problem and now faces a use problem. Three choices will decide the next five years. First, measure what matters: future targets should track active use, digital payments and women’s phone ownership, not registered accounts — and Bangladesh Bank should publish consistent definitions, as researchers have asked [53]. Second, treat phones as financial infrastructure: taxing imported handsets more heavily [45] while subsidising cheap smartphones [46] sends mixed signals. Third, bring down the cost of cash-out and cross-platform transfers, which still deter workers paid digitally [47][42]. The 2025 survey gives Bangladesh, for the first time, a baseline to hold itself to; the test is whether the next strategy uses it."]}],
  policy:{"intro": "Bangladesh relies on central bank guidelines, regulations and a national strategy; its first payments law dates only from 2024.", "rows": [["Guidelines on Mobile Financial Services for Banks", "2011", "Allowed mobile money under a bank-led model [17]", "Superseded by MFS Regulations (2018, then 2022) [21]"], ["Guidelines on Agent Banking for the Banks (PSD Circular No. 05)", "2013", "Let banks serve customers through agents outside branches [18]", "In force"], ["Bangladesh MFS Regulations, 2022", "2022", "Replaced the 2018 MFS Regulations and their amendments [21]", "In force"], ["National Financial Inclusion Strategy (NFIS-B) 2021–2026", "2021", "12 goals and 69 targets; aim of 100% adult inclusion by June 2026 [27][7]", "Period ended June 2026; 48 of 69 targets fully met by Dec 2024 [54]"], ["Payment and Settlement System Act 2024", "2024", "Legal basis for payment systems; up to 5 years’ prison or Tk 5 million fine for violations [22]", "In force"], ["Draft Regulations for E-Money Issuers", "2025", "Would open digital payments to non-bank issuers with Tk 50 crore minimum paid-up capital [23]", "Draft published for consultation Nov 2025"], ["Interoperable transfers through NPSB with fee caps", "2025", "From 1 Nov 2025: caps of 0.85% (MFS), 0.15% (banks) and 0.20% (PSPs), VAT included [50]", "In force; low use at first [51]"], ["Refinance scheme for financial inclusion (revamped)", "2026", "Tk 1,500 crore at 1% to banks; loans up to Tk 10 lakh at max 7%; 25% to women [10]", "Issued 12 Nov 2026"]]},
  implementation:{"intro": "The infrastructure milestones were met; the inclusion target and full interoperability were not.", "rows": [["All adults financially included", "June 2026", "delayed", "Survey finds 64.5%; 35.5% still excluded [1][4]"], ["NFIS-B 69 targets", "June 2026", "delayed", "48 fully, 19 partially and 2 not implemented by Dec 2024 [54]"], ["Cross-platform transfers through NPSB", "1 Nov 2025", "done", "Launched with fee caps, but the governor said many institutions were not using it [50][51]"], ["Inclusive Instant Payment System (IIPS)", "July 2027", "unclear", "Target reaffirmed in Nov 2026; no public progress data [9]"], ["Digital G2P social assistance", "FY2025–26", "done", "40.05% of social assistance allocated to digital cash transfers [44]"], ["Low-cost smartphones", "October 2026 (expected)", "unclear", "Plan for Tk 2,000–3,000 effective price; GovTec found no launch confirmation [46]"], ["Women in agent banking", "June 2026", "done", "About 50% of 2.72 crore agent banking accounts held by women [16]"]]},
  economics:{"figures": [{"v": "Tk 200 bn", "l": "estimated yearly cost of cash management (Bangladesh Bank governor)", "c": 12}, {"v": "Tk 44–102 bn", "l": "estimated cash-out fees paid by MFS users in 2024 (TIB)", "c": 42}, {"v": "Tk 20,236 cr", "l": "remittances received through MFS in 2025 (excl. Nagad), up from Tk 10,786 cr", "c": 11}, {"v": "40.05%", "l": "of FY26 social assistance (Tk 47,597 cr) allocated to digital G2P transfers", "c": 44}, {"v": "Tk 1,500 cr", "l": "refinance scheme for inclusion, at 1% to banks", "c": 10}, {"v": "64.25%", "l": "proposed total tax burden on imported phones, up from 43.43%", "c": 45}], "p": ["Who pays for cash: Governor Ahsan H Mansur put the cost of managing cash at about Tk 200 billion a year [12]. Every taka that stays digital saves part of that cost, which is why the central bank wants interoperable, low-cost rails.", "Who pays for digital: users. bKash charges Tk 18.50 per Tk 1,000 to cash out at a regular agent — 1.85% — and Tk 13.95 at a ‘Priyo Agent’ for up to Tk 50,000 a month [43]; Bangladesh Bank officials say there is no fixed cap on MFS charges [42]. Transparency International Bangladesh estimated users paid Tk 44.1–102 billion in cash-out fees in 2024 [42] — a sizeable sum next to the Tk 200 billion cost of cash management. By contrast, cross-platform transfers through the national switch are capped at 0.85% from MFS accounts [50]. GovTec calculation: the regular cash-out fee is more than twice the cross-platform cap.", "Who gains: migrants’ families and safety-net recipients. Remittances through MFS almost doubled to Tk 20,236 crore in 2025 [11]. In FY2025–26, 40.05% of the Tk 47,597 crore social assistance budget was allocated to digital transfers [44] — about Tk 19,060 crore (GovTec calculation). The World Bank’s $200 million social protection project, approved in March 2025, aims to reach at least 3 million poor people, half of them women [49].", "Value for money: the refinance scheme is small (Tk 1,500 crore [10]) next to monthly MFS flows above Tk 2 lakh crore [53]; its value is in steering credit to women and small borrowers. The largest cost-benefit lever is the phone: a smartphone at Tk 2,000–3,000 instead of about Tk 9,000 [46] would open app-based services to far more users, but only if higher import taxes do not offset the subsidy [45]. GovTec’s view is that the phone, fee and interoperability decisions matter more than new account drives."]},
  charts:[{"type": "bar", "title": "Mobile money flows are about 12 times their 2016 level", "sub": "MFS transactions in a single month, Tk thousand crore", "fmt": "dec", "rows": [["Feb 2016", 16.57, ""], ["May 2019", 42.24, ""], ["Dec 2022", 96.13, ""], ["Dec 2023", 124.55, ""], ["Apr 2026", 201.34, "hl"]], "c": [15, 14, 13, 55, 53]}, {"type": "bar", "title": "Registered MFS accounts rose about sevenfold in a decade", "sub": "Registered MFS accounts, crore", "fmt": "dec", "rows": [["Feb 2016", 3.39, ""], ["May 2019", 7.05, ""], ["Dec 2022", 19.1, ""], ["Dec 2024", 23.87, ""], ["2025", 25, "hl"]], "c": [15, 14, 13, 54, 1]}, {"type": "group", "title": "Women trail men on phones and digital payments in Bangladesh and India", "sub": "Share of adults, %, Global Findex 2025 (2024 data)", "fmt": "int", "series": ["Women", "Men"], "rows": [["Bangladesh: own a mobile phone", [74, 91]], ["Bangladesh: made or received a digital payment", [27, 45]], ["India: own a mobile phone", [54, 77]], ["India: made or received a digital payment", [36, 54]]], "c": [31]}],
  timeline:{"title": "Bangladesh’s road to financial inclusion", "items": [["Sep 2010", "Tk 10 accounts for the ultra-poor at public banks", 25], ["Nov 2010", "Bangladesh Bank asks banks to introduce school banking", 24], ["2011", "bKash established", 26], ["Sep 2011", "MFS guidelines adopt a bank-led model", 17], ["9 Dec 2013", "Agent banking guidelines issued", 18], ["17 Jan 2014", "First agent banking outlet opens (Bank Asia)", 19], ["26 Mar 2019", "Nagad launched by the Bangladesh Post Office", 20], ["Nov 2020", "Cabinet clears draft national financial inclusion strategy", 28], ["1 Jul 2021", "NFIS-B 2021–2026 period begins", 27], ["15 Feb 2022", "New MFS Regulations replace 2018 rules", 21], ["2 Jul 2024", "Payment and Settlement System Act passed", 22], ["1 Nov 2025", "Cross-platform transfers through NPSB with fee caps", 50], ["8 Nov 2025", "Draft rules for non-bank e-money issuers", 23], ["30 Jun 2026", "Strategy period ends; 100% inclusion goal missed", 7], ["12 Nov 2026", "Tk 1,500 crore inclusion refinance scheme revamped", 10], ["18 Nov 2026", "National Financial Inclusion Survey 2025 presented: 64.5%", 2], ["Jul 2027", "Inclusive Instant Payment System due to launch", 9]]},
  impact:[{"who": "Women", "dir": "±", "size": "High", "text": "Hold 10 crore MFS accounts and half of agent banking accounts, but 55.7% lack their own phone [1][16][2]."}, {"who": "Rural households", "dir": "±", "size": "High", "text": "Agents bring services closer, but travel costs to branches still deter use [1][3]."}, {"who": "Migrant families", "dir": "+", "size": "Medium", "text": "Remittances via MFS nearly doubled in 2025 [11]."}, {"who": "Safety-net recipients", "dir": "+", "size": "Medium", "text": "40% of social assistance allocated to digital transfers [44]."}, {"who": "Low-income MFS users", "dir": "−", "size": "Medium", "text": "Pay cash-out fees of up to 1.85% with no regulatory cap [43][42]."}, {"who": "MFS providers and banks", "dir": "±", "size": "High", "text": "Huge flows and new non-bank competition under draft e-money rules [52][23]."}, {"who": "Bangladesh Bank", "dir": "+", "size": "Medium", "text": "Gains a baseline to set targets and could cut cash costs of about Tk 200 bn a year [1][12]."}, {"who": "The 35.5% excluded", "dir": "−", "size": "High", "text": "Remain outside formal finance, concentrated among less educated adults and women [4][1]."}],
  voices:[{"who": "M Abdur Razzaque, Chairman, RAPID", "group": "Expert", "stance": "concern", "view": "“The largest deficit in financial inclusion is visible among women.”", "c": 2}, {"who": "Kamal Quadir, CEO, bKash", "group": "Industry", "stance": "concern", "view": "“Transportation costs make accessing financial services difficult” for rural people far from bank branches.", "c": 3}, {"who": "Tareq Refat Ullah Khan, MD & CEO, BRAC Bank", "group": "Industry", "stance": "mixed", "view": "Said high operating costs make conventional branches in remote areas difficult, pointing to agents and digital channels.", "c": 2}, {"who": "Rup Ratan Pine, Executive Director, Bangladesh Bank", "group": "Government", "stance": "support", "view": "Said more financial literacy would encourage account opening and that women and marginalised groups must be brought into formal finance.", "c": 3}, {"who": "Kamrul Hoque Maruf, Joint Secretary, Financial Institutions Division", "group": "Government", "stance": "mixed", "view": "Saw insurance as an opportunity but said insurers remained slow in settling claims.", "c": 3}, {"who": "Ahsan H Mansur, Governor, Bangladesh Bank", "group": "Government", "stance": "support", "view": "“We must transform our entire transaction ecosystem into a cashless one”; IIPS is planned for July 2027.", "c": 8}, {"who": "Gayle Martin, Interim Country Director, World Bank", "group": "Development partner", "stance": "mixed", "view": "Warned that usage is shallow: “Only 40 percent of 230 million MFS accounts are active.”", "c": 48}, {"who": "Stefan Liller (UNDP) and L. Nshuti Mbazi (Better Than Cash Alliance)", "group": "Development partner", "stance": "mixed", "view": "“With the right ecosystem, paying wages electronically works,” but report that nearly half of workers resist cash-out fees.", "c": 47}, {"who": "Ashikur Rahman and Samah Majid, Policy Research Institute", "group": "Expert", "stance": "concern", "view": "A cashless transition done poorly “risks deepening existing inequalities.”", "c": 30}, {"who": "SM Mohidul Islam, researcher", "group": "Expert", "stance": "concern", "view": "Argues rising payment totals do not show cash being displaced and asks Bangladesh Bank for clear counts and definitions.", "c": 53}, {"who": "Dhaka Tribune (editorial)", "group": "Civil society", "stance": "mixed", "view": "Calls 64.5% “a clear sign of Bangladesh making progress” but says inclusion “must extend beyond simply opening accounts.”", "c": 4}, {"who": "Garment workers paid digitally, as reported by UNDP and the Better Than Cash Alliance", "group": "Users", "stance": "concern", "view": "Nearly half resist cash-out fees when wages are paid into accounts.", "c": 47}],
  world:{"title": "How other countries widened financial inclusion", "cols": ["Country", "Programme", "What it did", "Result or lesson"], "rows": [["India", "PM Jan Dhan Yojana (PMJDY)", "Mass basic bank accounts: 14.72 crore in 2015 [41]", "59.09 crore accounts, 32.92 crore held by women (Aug 2026) [41]"], ["Pakistan", "NFIS 2024–28; Banking on Equality 2026", "Targets 75% inclusion and 25% gender gap by 2028 [38]; 35,000 women agents [39]", "Gender gap down from 39% (2021) to 29% (Dec 2025) [39]"], ["Kenya", "Mobile money led (FinAccess 2024)", "Mobile money as the main channel of inclusion [40]", "84.8% formal inclusion, exclusion 9.9% [40]"], ["South Asia", "Mobile money (GSMA)", "473 m registered, 110 m active accounts in 2025 [35]", "Mobile money gender gap narrowed to 59% [36]"], ["Global", "Global Findex 2025", "Phone-led growth in accounts and saving [33]", "1.3 billion adults still lack an account [33]"]]},
  home:{"title": "Inside Bangladesh: earlier and parallel efforts", "cols": ["Initiative", "Lead", "Period", "What happened"], "rows": [["Tk 10 accounts", "Bangladesh Bank, state banks", "2010 onwards", "1.71 crore accounts, Tk 1,311 crore by June 2017 [25]"], ["School banking", "Bangladesh Bank, commercial banks", "2010 onwards", "Banks asked to build students’ savings habit [24]"], ["bKash", "Private MFS provider", "2011 onwards", "29 m users by Dec 2017 [26]; about two-thirds of MFS value in Q2 2026 [52]"], ["Agent banking", "Banks", "2014 onwards", "2.72 crore accounts, about 50% women, June 2026 [16]"], ["Nagad", "Bangladesh Post Office", "2019 onwards", "Launched 26 Mar 2019 [20]"], ["NPSB interoperability and IIPS", "Bangladesh Bank, with Gates Foundation’s Mojaloop", "2025–2027", "Cross-platform transfers from Nov 2025; IIPS due July 2027 [50][9]"], ["Digital G2P", "Finance Division", "FY2025–26", "40.05% of social assistance via digital transfers [44]"], ["Low-cost smartphones", "Government (plan reported Sep 2026)", "2026", "Plan for Tk 2,000–3,000 devices [46]"]]},
  watch:["Publication of the full National Financial Inclusion Survey 2025 report and its definitions, and whether Bangladesh Bank adopts it as the baseline for a successor strategy [1][5].", "A new national financial inclusion strategy after NFIS-B 2021–2026, and whether it sets targets for active use and women’s phone ownership [27][7].", "Whether bKash and Nagad connect fully to the national switch and IIPS launches by July 2027 [51][9].", "Final rules for non-bank e-money issuers [23].", "The final 2026–27 duty on imported phones and the roll-out of low-cost smartphones [45][46].", "Any regulatory cap or guidance on MFS cash-out fees [42]."],
  sources:[["64.5% of adults now financially included: survey", "The Daily Star, 11 Nov 2026", "https://www.thedailystar.net/business/economy/news/645-adults-now-financially-included-survey-4320491"], ["70% of women unaware of investment diversification: Survey", "The Business Standard, 19 Nov 2026", "https://www.tbsnews.net/economy/70-women-unaware-investment-diversification-survey-1607251"], ["Travel costs hinder financial inclusion in rural areas: bKash CEO", "The Business Standard, 18 Nov 2026", "https://www.tbsnews.net/bangladesh/travel-costs-hinder-financial-inclusion-rural-areas-bkash-ceo-1606421"], ["Making progress with financial inclusion (editorial)", "Dhaka Tribune, 11 Nov 2026", "https://www.dhakatribune.com/opinion/editorial/424362/making-progress-with-financial-inclusion"], ["Benchmark Survey on Financial Inclusion in Bangladesh", "Research and Policy Integration for Development (RAPID), accessed 21 Nov 2026", "https://www.rapidbd.org/benchmark-survey-on-financial-inclusion-in-bangladesh/"], ["Bangladesh far behind global average in financial inclusion", "The Daily Star, 10 Sep 2025", "https://www.thedailystar.net/business/news/bangladesh-far-behind-global-average-financial-inclusion-3982686"], ["Many left out as govt eyes full adult financial inclusion by June", "The Daily Star, 20 Jan 2026", "https://www.thedailystar.net/news/many-left-out-govt-eyes-full-adult-financial-inclusion-june-4085236"], ["Bangladesh Bank targets full digital payment interoperability by 2027", "UNB, 24 Nov 2025", "https://unb.com.bd/category/Business/bangladesh-bank-targets-full-digital-payment-interoperability-by-2027/173712"], ["BB targets July ’27 to launch Inclusive Instant Payment System", "Dhaka Tribune, 9 Nov 2026", "https://www.dhakatribune.com/business/424110/bb-targets-july%E2%80%9927-to-launch-inclusive-instant"], ["Bangladesh Bank issues revamped Tk 1,500cr refinance scheme for financial inclusion", "UNB, 12 Nov 2026", "https://unb.com.bd/category/Bangladesh/bangladesh-bank-issues-revamped-tk-1500cr-refinance-scheme-for-financial-inclusion/200177"], ["MFS emerges as fast-growing remittance channel", "The Daily Star, 8 Mar 2026", "https://www.thedailystar.net/business/economy/news/mfs-emerges-fast-growing-remittance-channel-4123081"], ["Bangladesh spends Tk 200b yearly on cash management", "The Financial Express, 19 Jul 2025", "https://thefinancialexpress.com.bd/economy/bangladesh-spends-tk-200b-yearly-on-cash-management"], ["MFS transaction rises over 18% in December", "The Daily Star, 14 Feb 2023", "https://www.thedailystar.net/business/economy/news/mfs-transaction-rises-over-18-december-3247146"], ["MFS transactions hit record high", "The Daily Star, 1 Jul 2019", "https://www.thedailystar.net/business/news/mfs-transactions-hit-record-high-1765525"], ["Half of mobile money accounts inactive", "The Daily Star, 28 Apr 2016", "https://www.thedailystar.net/business/half-mobile-money-accounts-inactive-1216339"], ["Agent banking accounts rise to 27.22m in June", "The Financial Express (BSS), 12 Sep 2026", "https://thefinancialexpress.com.bd/trade/agent-banking-accounts-rise-to-2722m-in-june"], ["Growth of mobile financial services in Bangladesh", "CGAP, 10 Sep 2012", "https://www.cgap.org/blog/growth-of-mobile-financial-services-in-bangladesh"], ["Guidelines on Agent Banking for the Banks (PSD Circular No. 05)", "Bangladesh Bank, 9 Dec 2013 (copy hosted by Dutch-Bangla Bank)", "https://www.dutchbanglabank.com/agent-banking/Guideline/dec092013psd05e.pdf"], ["Agent banking shows signs of promise", "The Daily Star, 17 Jan 2018", "https://www.thedailystar.net/business/agent-banking-shows-signs-promise-1521544"], ["PM opens digital financial service ‘Nagad’", "The Daily Star, 26 Mar 2019", "https://d11.thedailystar.net/country/news/pm-opens-digital-financial-service-nagad-1720663"], ["Bangladesh Bank issues new MFS regulations", "Prothom Alo English, 15 Feb 2022", "https://en.prothomalo.com/business/local/bangladesh-bank-issues-new-mfs-regulations"], ["Parliament passes Payment and Settlement System Bill 2024", "The Financial Express, 2 Jul 2024", "https://thefinancialexpress.com.bd/national/parliament-passes-payment-and-settlement-system-bill-2024"], ["BB unveils draft rules to open digital payments to non-bank players", "The Business Standard, 8 Nov 2025", "https://www.tbsnews.net/economy/banking/bb-unveils-draft-rules-open-digital-payments-non-bank-players-1279741"], ["School banking in the offing", "The Financial Express, 3 Nov 2010", "https://today.thefinancialexpress.com.bd/print/school-banking-in-the-offing"], ["Tk-10 accounts benefit farmers", "The Daily Star, 2017", "https://images.thedailystar.net/node/1487812"], ["bKash’s success establishes mobile financial services in Bangladesh", "IFC / World Bank Group, n.d.", "https://documents1.worldbank.org/curated/fr/792901567689596653/pdf/bKash-s-Success-Establishes-Mobile-Financial-Services-in-Bangladesh.pdf"], ["Bangladesh’s 2021–2026 National Financial Inclusion Strategy", "Alliance for Financial Inclusion (AFI), 21 Apr 2022", "https://afi-global.org/publication/bangladeshs-2021-2026-national-financial-inclusion-strategy/"], ["Cabinet approves draft financial inclusion strategy", "The Financial Express, 17 Nov 2020", "https://today.thefinancialexpress.com.bd/print/cabinet-approves-draft-financial-inclusion-strategy-1605549222"], ["বিশ্বব্যাংকের ফিনডেক্স: দেশে ৪৩% প্রাপ্তবয়স্কের আনুষ্ঠানিক আর্থিক হিসাব (World Bank Findex: 43% of adults have a formal account)", "Prothom Alo, 2 Feb 2026", "https://www.prothomalo.com/business/bank/2fnz44bgzq"], ["Towards a cashless economy: a new lifeline for financial inclusion", "The Daily Star (Policy Research Institute authors), 21 Jan 2026", "https://www.thedailystar.net/news/towards-cashless-economy-new-lifeline-financial-inclusion-4086361"], ["Women still behind men in mobile access and digital payments: Global Findex 2025", "Daily Mirror (Sri Lanka), 16 Jan 2026", "https://www.dailymirror.lk/business/Women-still-behind-men-in-mobile-access-and-digital-payments-Global-Findex-2025/215-330454"], ["From access to agency: the next chapter in women’s financial inclusion", "CGAP, 12 Aug 2025", "https://www.cgap.org/blog/access-to-agency-next-chapter-in-womens-financial-inclusion"], ["Mobile phone technology powers saving surge in developing economies (Global Findex 2025)", "World Bank, 16 Jul 2025", "https://www.worldbank.org/en/news/press-release/2025/07/16/mobile-phone-technology-powers-saving-surge-in-developing-economies"], ["Mobile money accounted for $2 trillion in transactions in 2025", "GSMA, 24 Mar 2026", "https://www.gsma.com/newsroom/press-release/mobile-money-accounted-for-2-trillion-in-transactions-in-2025-doubling-since-2021-as-active-accounts-continue-to-grow/"], ["State of the Industry Report on Mobile Money 2026", "GSMA, 2026", "https://www.gsma.com/sotir/wp-content/plugins/plugin_gsma_sotir/reports/The-State-of-the-Industry-Report-2026_English.pdf"], ["Progress in closing the mobile money gender gap has stalled: latest evidence from Findex 2025", "GSMA, n.d.", "https://www.gsma.com/solutions-and-impact/connectivity-for-good/mobile-for-development/programme/mobile-money/progress-in-closing-the-mobile-money-gender-gap-has-stalled-latest-evidence-from-findex-2025/"], ["The Mobile Gender Gap Report 2025", "GSMA, May 2025", "https://www.gsma.com/wp-content/uploads/2025/12/The-Mobile-Gender-Gap-Report-2025.pdf"], ["SBP aims to achieve 75% financial inclusion by 2028", "Business Recorder, 13 Jan 2025", "https://www.brecorder.com/news/40342500/sbp-aims-to-achieve-75-financial-inclusion-by-2028"], ["Banking on Equality Policy 2026", "State Bank of Pakistan, Oct 2026", "https://www.sbp.org.pk/assets/documents/circulars/BoE_2026_Policy_Document.pdf"], ["2024 FinAccess Household Survey topline findings", "Central Bank of Kenya, Dec 2024", "https://www.centralbank.go.ke/2024/12/13/10960/"], ["PM Jan Dhan Yojana completes 12 years: 59.09 crore accounts, 32.92 crore female beneficiaries", "Outlook Money, 29 Aug 2026", "https://www.outlookmoney.com/banking/pm-jan-dhan-yojana-completes-12-years-5909-crore-accounts-3292-crore-female-beneficiaries"], ["bKash burden (Part 3)", "The Daily Observer, 5 Feb 2026", "https://observerbd.com/news/564983"], ["Cash Out from agent", "bKash, accessed 21 Nov 2026", "https://www.bkash.com/en/products-services/cashout-from-agent"], ["Bulk of social assistance to be distributed through digital cash transfer under FY26 budget", "UNB, 11 Jun 2025", "https://unb.com.bd/category/Bangladesh/bulk-of-social-assistance-to-be-distributed-through-digital-cash-transfer-under-fy26-budget/161653"], ["Proposed duty hike on cell phones may promote grey market", "The Financial Express, 22 Jun 2026", "https://thefinancialexpress.com.bd/trade/proposed-duty-hike-on-cell-phones-may-promote-grey-market"], ["Low-cost smartphones likely to hit market in October", "The Financial Express, 5 Sep 2026", "https://thefinancialexpress.com.bd/trade/low-cost-smartphones-likely-to-hit-market-in-october"], ["Digital wages can unlock women’s economic power in Bangladesh", "UNDP Bangladesh (Stefan Liller and L. Nshuti Mbazi), 11 Sep 2025", "https://www.undp.org/bangladesh/blog/digital-wages-can-unlock-womens-economic-power-bangladesh"], ["Views on cashless Bangladesh: empowering people through digital finance", "FICCI Bangladesh (Gayle Martin, World Bank), 30 Sep 2025", "https://ficci.org.bd/en/blog/views-on-cashless-bangladesh-empowering-people-through-digital-finance-dr-gayle-martin"], ["Bangladesh: World Bank approves $200 million to help modernize the social protection system", "World Bank, 26 Mar 2025", "https://www.worldbank.org/en/news/press-release/2025/03/26/bangladesh-world-bank-approves-200-million-to-help-modernize-the-social-protection-system"], ["Cross-platform MFS transfers from November", "The Daily Star, 13 Oct 2025", "https://www.thedailystar.net/business/news/cross-platform-mfs-transfers-nov-4008981"], ["Interoperable payment system not successful yet: BB governor", "The Business Standard, 24 Nov 2025", "https://www.tbsnews.net/economy/banking/interoperable-payment-system-not-successful-yet-bb-governor-1293496"], ["Dutch-Bangla, BRAC Bank lead digital transactions; bKash dominates MFS", "The Business Standard, 12 Nov 2026", "https://www.tbsnews.net/economy/banking/dutch-bangla-brac-bank-lead-digital-transactions-bkash-dominates-mfs-1599996"], ["What Bangladesh’s payment surge does and does not tell us", "The Daily Star (SM Mohidul Islam), 10 Oct 2026", "https://www.thedailystar.net/business/news/what-bangladeshs-payment-surge-does-and-does-not-tell-us-4295156"], ["Financial Inclusion Report 2024", "Bangladesh Bank, 2025", "https://www.bb.org.bd//pub/annual/finreport/finreport_2024.pdf"], ["MFS transactions grow fourfold in five years", "The Daily Star, 21 Feb 2024", "https://www.thedailystar.net/business/news/mfs-transactions-grow-fourfold-five-years-3549466"]],
  related:["n123", "n92", "n134"]
},
{
  id:"a4",
  theme:"cyb",
  sector:"Government",
  region:"Europe",
  country:"poland",
  date:"16 Nov 2026",
  readMins:16,
  kicker:"Cybersecurity · Poland in European context",
  title:"When the front door goes dark: what Poland’s ePUAP attack says about securing shared e-government platforms",
  standfirst:"On 10 November Poland detected a cyberattack on ePUAP, the platform behind official e-mailboxes and Trusted Profile signatures, and took it offline as a precaution. Four days later it was still down, and the minister said the attackers had been preparing to paralyse public administration in December. What the incident shows about single shared platforms, how Poland’s laws and money stack up, and what Albania, Costa Rica, the Netherlands, Belgium, Moldova, Estonia and Ukraine learned.",
  infographic:{"title": "The ePUAP outage at a glance", "sub": "A precautionary shutdown of a shared platform used by millions, with no restoration date announced.", "blocks": [
    {"type": "flow", "title": "Ten days in November", "steps": [
      {"date": "10 Nov, ~21:00", "status": "done", "icon": "alert", "label": "Attack on ePUAP detected and stopped, minister announces on X", "c": [2]},
      {"date": "10–11 Nov", "status": "done", "icon": "shield", "label": "ePUAP disconnected as a precaution; Internal Security Agency (ABW) joins", "note": "Ministry: no restoration date can be given", "c": [4, 1]},
      {"date": "12 Nov", "status": "done", "icon": "globe", "label": "Minister: attack came from abroad; logs point to a planned December operation", "c": [7]},
      {"date": "13 Nov", "status": "delayed", "icon": "clock", "label": "Platform still unavailable to citizens and public offices", "c": [11]},
      {"date": "14–15 Nov", "status": "done", "icon": "id", "label": "Overnight maintenance on Trusted Profile, national login node and signature services", "c": [12, 14]},
      {"date": "16 Nov", "status": "unclear", "icon": "server", "label": "No announcement of full restoration found by GovTec", "c": [13]}
    ]},
    {"type": "stats", "title": "How many people depend on the state’s digital front door", "items": [
      {"icon": "id", "v": "16 m", "l": "people using the Trusted Profile (Profil Zaufany), April 2023", "c": 17},
      {"icon": "phone", "v": "13.5 m", "l": "mObywatel app users, October 2026", "c": 18},
      {"icon": "link", "v": "4.6 m", "l": "addresses in the e-delivery (e-Doręczenia) address database, August 2026", "c": 20},
      {"icon": "transfer", "v": "100 m+", "l": "e-delivery shipments to date, over 50 m of them in 2026", "c": 20}
    ]},
    {"type": "compare", "title": "Downtime allowed per year by the availability level in the contract", "items": [
      {"label": "ePUAP contract (98%)", "v": 7.3, "text": "up to 7.3 days a year", "icon": "server", "hl": true},
      {"label": "Trusted Profile contract (99%)", "v": 3.6, "text": "up to 3.6 days a year", "icon": "id"},
      {"label": "Level NIK recommended (about 99.9%)", "v": 0.4, "text": "about 0.4 days (8.8 hours) a year — GovTec calculation", "icon": "check"}
    ], "c": [15], "note": "Contract levels and the 99.9% benchmark from the Supreme Audit Office (NIK), 2021. ePUAP was unavailable from the evening of 10 Nov to at least the morning of 14 Nov — about 3.5 days, roughly half the yearly allowance (GovTec calculation) [2][12]."}
  ]},
  keynums:[
    {"v": "3.5+ days", "l": "ePUAP mailboxes unavailable, 10 Nov evening to at least 14 Nov morning (GovTec calculation)", "c": 12},
    {"v": "272,941", "l": "incidents handled by Poland’s national CSIRTs in 2025, up 144.4% on 2024", "c": 28},
    {"v": "13.5 m", "l": "mObywatel users in October 2026; 16 m Trusted Profile users in 2023", "c": 18},
    {"v": "~4 bn zł", "l": "total yearly cybersecurity spending; over 3.1 bn zł of it civilian (2025)", "c": 30},
    {"v": "38.2%", "l": "share of EU cyber incidents that targeted public administration, Jul 2024–Jun 2025", "c": 37},
    {"v": "98%", "l": "availability ePUAP’s operator was contracted to deliver — up to 7.3 days of downtime a year", "c": 15}
  ],
  body:[
    {"h": "The short version", "p": [
      "Shortly before 21:00 on Tuesday 10 November 2026, Deputy Prime Minister and Minister of Digital Affairs Krzysztof Gawkowski announced that a cyberattack on ePUAP, Poland’s Electronic Platform of Public Administration Services, had been “detected and stopped” [1][2][3]. The platform’s electronic mailboxes became unavailable to citizens and public offices, and users trying to log in saw a maintenance notice [2][10]. The ministry’s communications director, Marek Gieorgica, said: “We simply disabled it as a precautionary measure,” adding that the system had not been compromised or disrupted by the attack [1].",
      "Two days later Gawkowski said the attack had come from abroad and that logs showed preparation for a coordinated operation meant to paralyse government administration in December — “some kind of administrative bomb” [7][9]. The Internal Security Agency (ABW) is investigating [7]. On 14 November ePUAP was still unavailable, and gov.pl warned that the Trusted Profile (Profil Zaufany), the national login node and signature services might be unavailable from 18:00 that day to 07:00 on 15 November [12][13]. By the morning of 16 November GovTec had found no announcement that ePUAP was fully restored.",
      "The lesson reaches beyond Poland. Login, signature and official mail are shared “front door” services: when they stop, many unrelated services stop with them. Europe’s cyber agency counts public administration as the most targeted sector in the EU, with 38.2% of incidents [37]. Poland has new law and record budgets; what the ePUAP episode tests is whether it has enough redundancy, fallback channels and openness when the front door has to be shut."
    ]},
    {"h": "What is known — and what is not", "p": [
      "Known: the attack was detected on the evening of 10 November [2]; the platform was taken offline as a precaution, not because it failed [1][4]; the Central IT Centre (Centralny Ośrodek Informatyki, COI), which runs ePUAP, says its infrastructure is secure [2][11]; ABW was brought in under standard procedures [7]; and full restoration will come only after the COI team confirms there is no threat, with no date given [4][13].",
      "Not known: how the attack was carried out, who was behind it, and whether attackers reached any data [1][11]. Specialist outlets suggested a denial-of-service (DDoS) attack [4], but the minister’s description of logs showing “preparatory activity” for a later operation [7] points to something more than a flood of traffic. The two official messages — “not compromised” [1] and “preparation for a specific time” [7] — have not yet been reconciled publicly. Gieorgica also said ePUAP does not collect information about citizens [6].",
      "The context is a run of incidents. A week or two earlier the ministry had preventively shut some Public Information Bulletin (BIP) sites after a vulnerability was found in PHP code [6]. In late 2025 attackers tried to disrupt the power grid, which Gawkowski said pointed to Russian sabotage [33]. In August 2026 data on almost 19 million people was taken from the medical platform MyDr, which Gawkowski called one of the largest incidents in Poland’s history [34]."
    ]},
    {"h": "Background", "p": [
      "ePUAP was conceived in 2001 as a flagship way for citizens to contact offices [16]. For years it struggled: upkeep cost up to about 19 million zł a year, and its improved version, ePUAP2, cost almost 50 million zł [16]. The Trusted Profile — a free online identity used to log in and sign documents — took off only later: from nearly 655,000 profiles in 2016 to over 7.2 million in the first half of 2020 [15], over 10 million in March 2021 [16] and 16 million in April 2023 [17]. The mObywatel app, which shares the same identity layer, had 13.5 million users in October 2026 [18], and users logged in an average of 1.5 million times a day in 2025 [19].",
      "Outages are not new. Spider’s Web counted failures before a corporate filing deadline in March 2019, a nationwide outage of ePUAP, the Trusted Profile and the PESEL register on 22 January 2020, and Trusted Profile failures when COVID-19 vaccination booking opened in April 2021 [16]. In June 2023 the then minister reported “another DDoS attack” on ePUAP, with services available but disrupted [35]. The Supreme Audit Office (NIK) found in 2021 that ePUAP was often unstable, that contracts set availability at only 98% for ePUAP and 99% for the Trusted Profile, and that the operator had not fully implemented ISO/IEC 27001 or full security tests [15].",
      "Since 2025 ePUAP has been shrinking in role. The Act on Electronic Delivery of 18 November 2020 made e-Doręczenia (e-delivery) the legal channel, phased in from 1 January 2025 [22]. At the end of 2025 ePUAP lost its equivalence with e-delivery, so general letters moved to e-Doręczenia [21]. ePUAP is still needed for correspondence between offices and with administrative courts [5]. That is why the outage hit offices hardest — and why it is still serious even though citizens now have another route."
    ]},
    {"h": "What other countries did", "p": [
      "Albania (2022) is the warning about dwell time. Iranian state actors were inside the Albanian government network for about 14 months before ransomware and wiper attacks made websites and services unavailable, according to the US agencies CISA and FBI [38]. After the attack of 15 July 2022 Albania cut diplomatic ties with Iran [39]. Gawkowski’s description of logs showing groundwork for a later strike [7] echoes that pattern.",
      "Costa Rica (2022) is the warning about cost. The Conti ransomware group hit the Finance Ministry and other agencies, taking customs and tax platforms down; the new president declared a national emergency, and an exporters’ group estimated about US$200 million in losses [40]. The Netherlands (2025) shows that a single login is a single target: a large DDoS attack left DigiD, the national login used by the tax office, municipalities and benefit agencies, unreachable for more than five hours [41]. Belgium (October 2026) took its MyMinfin tax portal offline as a precaution just before a 31 October filing deadline and promised extra time to file [42][43].",
      "Moldova (October 2026) shows what attackers do with interconnected systems: they exploited services that needed no login, then pulled data tied to about 750,000 identification numbers from linked registers; the government disconnected more than 30 systems [44]. Estonia built for the worst case: a “data embassy” in a Tier 4 data centre in Luxembourg holds backups and can run the most critical services [45], and its X-Road exchange layer signs and encrypts outgoing data and logs incoming data [46]. Ukraine moved state registers to the cloud in the first days of the 2022 invasion; minister Mykhailo Fedorov said “Russian missiles can’t destroy the cloud” [47]. Even so, a December 2024 attack forced the Justice Ministry to suspend state registers and disrupted five Diia services, with recovery expected to take up to two weeks [48]."
    ]},
    {"h": "Where Poland stands", "p": [
      "Law: the amended National Cybersecurity System Act, which transposes the EU’s NIS2 directive, was passed on 23 January 2026, signed on 19 February, published on 2 March and entered into force on 3 April 2026 [23]. It covers public entities, lets the minister designate high-risk ICT suppliers, and sets fines of up to €10 million or 2% of revenue for key entities — most of them only from 3 April 2028 [23]. Entities have 6 months to register and 12 months to put risk-management measures in place [24]. A new Cybersecurity Strategy to 2029 was adopted on 10 March 2026 [25]. Under the EU’s eIDAS 2.0 regulation, in force since 20 May 2024, Poland must offer a European Digital Identity Wallet by the end of 2026 [26]; the ministry plans an interim mObywatel Europa app by then [18].",
      "Threat level: national CSIRTs handled 272,941 incidents in 2025, up 144.4%; CSIRT NASK alone handled 260,783 [28]. In 2024 the total was 111.66 thousand, and Gawkowski said Russia and Belarus were behind the largest number of attacks [27]; he has also called Poland the most attacked country in Europe [30]. CERT Polska, the NASK team founded in 1996, described 2024 as a record year on practically all its statistics [51], and its 2025 report has a chapter on observed APT group activity [52]. The ABW’s CSIRT GOV, which covers government, received over 23,000 reports in 2025 and classified about 5,000 as incidents, 13 of them serious; it points to sustained activity by Russia- and Belarus-linked groups, including DDoS [29].",
      "Money: Poland spends about 4 billion zł a year on cybersecurity, over 3.1 billion of it civilian [30]. The 2025 civilian plan included 355 million zł from the Cybersecurity Fund, 860 million zł from the National Recovery Plan (KPO) including the “Cyberbezpieczny Rząd” programme, and 1.8 billion zł from the European Funds for Digital Development, including “Cyberbezpieczny Samorząd” [31]. That local-government programme is worth 1.5 billion zł, with up to 850,000 zł per unit, for over 2,000 local governments [32].",
      "Gaps: in early February 2026 more than half of the public entities obliged to have an e-delivery address still had none [5]. NIK’s 2021 audit found 98% availability in the ePUAP contract and recommended about 99.9% [15]; there is no public evidence the target has since been raised. The ministry has promised updates [4] but had not, by the time of writing, said what happened or how the platform was hardened."
    ]},
    {"h": "GovTec’s assessment", "p": [
      "GovTec’s view: taking ePUAP offline was defensible. When logs suggest attackers are preparing a later strike, as in Albania [38][7], shutting the door and checking the house is safer than keeping it open. Belgium did the same with its tax portal [42]. The cost of caution is measurable: about 3.5 days of unavailability by 14 November — roughly half of the 7.3 days a year the ePUAP contract allowed, and about nine times what a 99.9% target would allow (GovTec calculation) [15][12].",
      "The bigger issue is architecture. ePUAP, the Trusted Profile, the national node and signature services are linked, so maintenance on one touches patient accounts and logins elsewhere [14]. Poland’s move to e-Doręczenia has spread risk, and citizens had another channel this time [21]. But offices and administrative courts still rely on ePUAP [5], and we found no public fallback plan for them during the outage. Estonia’s data embassy [45] and Ukraine’s cloud backups [47] show that “where do we run if the primary site is out?” needs an answer before an incident.",
      "Communication is the third weakness. Saying both that the system was not compromised [1] and that attackers prepared an “administrative bomb” [7] confuses the public. Poland has the legal tools (NIS2), the incident teams and record budgets [23][28][30]. What it lacks is a published standard for how long a shared front-door service may be down, and a post-incident report. We would add three things: a 99.9% availability target with independent audit, as NIK proposed [15]; a tested fallback for inter-office and court correspondence; and a public post-incident report within weeks, not months. About 85% of the itemised 2025 civilian cyber plan comes from EU programmes (GovTec calculation) [31]; resilience for core platforms should also be paid for from the regular national budget."
    ]}
  ],
  policy:{"intro": "Poland’s framework is now largely in place on paper; most obligations and penalties phase in from 2026 to 2028.", "rows": [
    ["Act on the National Cybersecurity System (KSC)", "2018", "Created the national cybersecurity system and its CSIRTs (Dz.U. 2018 poz. 1560) [23]", "In force, amended 2026"],
    ["KSC amendment transposing NIS2 (Dz.U. 2026 poz. 252)", "2026", "Covers public entities and 18 sectors; self-registration; high-risk supplier decisions; fines up to €10 m or 2% of revenue [23][24]", "In force 3 Apr 2026; fines from 2028"],
    ["Act on Electronic Delivery (e-Doręczenia)", "2020", "Makes e-delivery the legal channel for official correspondence, phased in from 1 Jan 2025 [22]", "In force; amendment drafted Jul 2026 [20]"],
    ["End of ePUAP’s equivalence with e-delivery", "2025", "From end-2025 general letters go via e-Doręczenia; ePUAP valid only where laws say so [21]", "Done"],
    ["Cybersecurity Strategy of Poland to 2029", "2026", "Strengthens the national system, domestic technologies and action against cybercrime [25]", "Adopted 10 Mar 2026"],
    ["eIDAS 2.0, Regulation (EU) 2024/1183", "2024", "Each member state must offer a European Digital Identity Wallet by the end of 2026 [26]", "Interim mObywatel Europa planned for end-2026 [18]"],
    ["Cyberbezpieczny Samorząd (EU funds)", "2024", "1.5 bn zł, up to 850,000 zł per local government, for over 2,000 units [32]", "Under way"],
    ["Cyberbezpieczny Rząd and other KPO projects", "2025", "860 m zł from the National Recovery Plan, including government and water-sector security [31]", "Under way"]
  ]},
  implementation:{"intro": "The legal milestones were met; operational ones — e-delivery uptake in offices, availability standards and restoration of ePUAP — lag.", "rows": [
    ["e-delivery compulsory for public bodies and new firms", "1 Jan 2025", "done", "Rules in force from 1 Jan 2025 [22]"],
    ["ePUAP loses equivalence with e-delivery", "End-2025", "done", "Transition period ended [21]"],
    ["Every public entity has an e-delivery address", "Jan 2026", "delayed", "More than half still had none in early Feb 2026 [5]"],
    ["Cybersecurity Strategy adopted", "Mar 2026", "done", "Adopted 10 Mar 2026 [25]"],
    ["NIS2 amendment in force", "3 Apr 2026", "done", "Published 2 Mar, in force 3 Apr 2026 [23]"],
    ["Entities register under the new KSC", "6 months after entry into force", "unclear", "No registration figures published [24]"],
    ["Risk-management measures in place", "12 months after entry into force", "on track", "Deadline not yet reached [24]"],
    ["Most NIS2 fines can be imposed", "3 Apr 2028", "not started", "Penalties deferred [23]"],
    ["European Digital Identity Wallet offered", "End-2026", "unclear", "Interim mObywatel Europa planned [18][26]"],
    ["ePUAP fully restored after the attack", "No date given", "delayed", "Still unavailable on 14 Nov [12][13]"],
    ["Availability raised to about 99.9%, as NIK recommended", "Recommended 2021", "unclear", "No public evidence of a new target [15]"]
  ]},
  economics:{"figures": [
    {"v": "~4 bn zł", "l": "total yearly cybersecurity spending, 2025", "c": 30},
    {"v": "1.8 bn zł", "l": "from the European Funds for Digital Development, incl. Cyberbezpieczny Samorząd", "c": 31},
    {"v": "860 m zł", "l": "from the National Recovery Plan (KPO), incl. Cyberbezpieczny Rząd", "c": 31},
    {"v": "1.5 bn zł", "l": "Cyberbezpieczny Samorząd, up to 850,000 zł per local government", "c": 32},
    {"v": "~19 m zł", "l": "yearly upkeep of ePUAP reported in 2021", "c": 16},
    {"v": "US$200 m", "l": "estimated losses from Costa Rica’s 2022 ransomware outages", "c": 40}
  ], "p": [
    "Who pays: the 2025 civilian cybersecurity plan of over 3.1 billion zł was built from targeted grants (90 million zł), the national CSIRT at NASK (40 million zł), the Cybersecurity Fund (355 million zł), the National Recovery Plan (860 million zł) and the European Funds for Digital Development (1.8 billion zł) [31]. The two EU-funded lines make up about 2.66 billion zł, or roughly 85% of the 3.15 billion zł itemised (GovTec calculation) [31]. In 2024 the Cybersecurity Fund signed 112 support agreements worth 331.5 million zł [27].",
    "What platforms cost: ePUAP’s upkeep was up to about 19 million zł a year and ePUAP2 cost almost 50 million zł, according to a 2021 review [16]; NIK found that an annex to the ePUAP and Trusted Profile contracts raised the operator’s maximum pay by nearly 70 million zł, without the ministry verifying the cost calculations [15]. These are small sums next to the national cyber budget, which suggests that higher availability standards are affordable.",
    "What outages cost: Poland has not published an estimate for the ePUAP outage. Elsewhere the bill was large: Costa Rican exporters estimated about US$200 million in losses from the 2022 ransomware bottlenecks [40]. Belgium extended tax deadlines after its October 2026 portal shutdown [43] — a cost borne in delayed revenue and administrative work rather than cash."
  ]},
  charts:[
    {"type": "group", "title": "Incidents handled by Poland’s national CSIRTs more than doubled in 2025", "sub": "Incidents handled, thousands", "fmt": "dec", "series": ["2024", "2025"], "rows": [["CSIRT NASK", [103.45, 260.783]], ["CSIRT MON (defence)", [4.22, 7.125]], ["CSIRT GOV (government, ABW)", [3.99, 5.033]]], "c": [27, 28]},
    {"type": "bar", "title": "The Trusted Profile went from niche to mass identity in seven years", "sub": "Trusted Profile (Profil Zaufany) users, millions", "fmt": "dec", "rows": [["2016", 0.655, ""], ["Feb 2020", 5, ""], ["H1 2020", 7.2, ""], ["Mar 2021", 10, ""], ["Apr 2023", 16, "hl"]], "c": [15, 16, 17]}
  ],
  timeline:{"title": "ePUAP and Poland’s cyber defences", "items": [
    ["2001", "ePUAP conceived as a single platform for contact with offices", 16],
    ["2018", "Act on the National Cybersecurity System", 23],
    ["22 Jan 2020", "ePUAP, Trusted Profile and PESEL register down nationwide for hours", 16],
    ["18 Nov 2020", "Act on Electronic Delivery adopted", 22],
    ["1 Apr 2021", "Trusted Profile down about 24 hours as vaccine booking opens", 16],
    ["7 May 2021", "NIK audit: ePUAP often unstable, 98% availability in contract", 15],
    ["13 Jun 2023", "Minister reports “another DDoS attack” on ePUAP", 35],
    ["1 Jan 2025", "e-delivery becomes compulsory for public bodies", 22],
    ["Late Dec 2025", "Attack on Poland’s power grid repelled; minister points to Russia", 33],
    ["End-2025", "ePUAP loses equivalence with e-delivery", 21],
    ["10 Mar 2026", "Cybersecurity Strategy to 2029 adopted", 25],
    ["3 Apr 2026", "NIS2 amendment of the KSC Act enters into force", 23],
    ["Aug 2026", "Data on almost 19 m people taken from medical platform MyDr", 34],
    ["10 Nov 2026", "Attack on ePUAP detected; platform taken offline", 2],
    ["12 Nov 2026", "Minister: attack from abroad, December operation planned", 7],
    ["14–15 Nov 2026", "Overnight maintenance on Trusted Profile and national node", 12]
  ]},
  impact:[
    {"who": "Public offices", "dir": "−", "size": "High", "text": "Lost the channel still used for inter-office correspondence; no restoration date [5][4]."},
    {"who": "Administrative courts and litigants", "dir": "−", "size": "Medium", "text": "ePUAP remains the route for contacts with administrative courts [5]."},
    {"who": "Citizens and businesses", "dir": "−", "size": "Low", "text": "e-Doręczenia is now the main channel, but logins and signatures were hit during maintenance [21][12]."},
    {"who": "Patients", "dir": "−", "size": "Low", "text": "The Internet Patient Account could be harder to use during the overnight work [14]."},
    {"who": "COI and ministry", "dir": "±", "size": "Medium", "text": "Fast containment and ABW involvement, but scrutiny over communication and availability standards [1][7][15]."},
    {"who": "Local governments", "dir": "±", "size": "Medium", "text": "Exposed to the same threats; 1.5 bn zł programme helps them harden systems [32]."},
    {"who": "e-delivery (e-Doręczenia)", "dir": "+", "size": "Medium", "text": "Outage underlines its role as the legal alternative; 100 m+ shipments to date [20]."},
    {"who": "Trust in the digital state", "dir": "−", "size": "Medium", "text": "Mixed messages and repeat outages since 2019 risk eroding confidence [16][1][7]."}
  ],
  voices:[
    {"who": "Krzysztof Gawkowski, Deputy Prime Minister and Minister of Digital Affairs", "group": "Government", "stance": "support", "view": "Says the attack came from abroad and was preparation for “some kind of administrative bomb” in December; citizens are not at risk but the threat was large.", "c": 7},
    {"who": "Marek Gieorgica, communications director, Ministry of Digital Affairs", "group": "Government", "stance": "support", "view": "“We simply disabled it as a precautionary measure”; says the system was not compromised and restoration waits for COI checks.", "c": 1},
    {"who": "Supreme Audit Office (NIK)", "group": "Government", "stance": "concern", "view": "Found ePUAP frequently unstable, a too-narrow definition of critical incidents, and recommended availability of about 99.9% instead of 98%.", "c": 15},
    {"who": "Radosław Maćkiewicz, Director, Centralny Ośrodek Informatyki (COI)", "group": "Government", "stance": "support", "view": "Says e-Doręczenia will be the main means of electronic communication and that an address is set up very quickly.", "c": 21},
    {"who": "Magdalena Gaj, President, Poczta Polska", "group": "Industry", "stance": "support", "view": "Calls the hybrid e-delivery service a bridge between the digital state and citizens who still need paper.", "c": 20},
    {"who": "Check Point Software Technologies", "group": "Industry", "stance": "concern", "view": "On earlier DDoS attacks on ePUAP in 2023, said the method was typical of pro-Russian hacker groups.", "c": 36},
    {"who": "Juhan Lepassaar, Executive Director, ENISA", "group": "Expert", "stance": "concern", "view": "Warns that systems people rely on are “intertwined”, so a disruption in one area can spread through the supply chain.", "c": 37},
    {"who": "Instytut Sobieski (think tank)", "group": "Civil society", "stance": "concern", "view": "Argues Poland responds to incidents reactively and needs a layered strategy of “resilience, not firefighting”.", "c": 49},
    {"who": "Marcin Wiącek, Commissioner for Human Rights, relaying citizens’ complaints", "group": "Users", "stance": "concern", "view": "Questioned officials being required to use private Trusted Profile or mObywatel accounts for work tasks in e-Doręczenia, citing privacy.", "c": 50}
  ],
  world:{"title": "When shared e-government platforms were hit elsewhere", "cols": ["Country", "Platform / incident", "What happened", "Response or lesson"], "rows": [
    ["Albania", "Government network, July 2022", "Iranian state actors inside for about 14 months; ransomware and wiper made services unavailable [38]", "Cut diplomatic ties with Iran on 7 Sep 2022 [39]"],
    ["Costa Rica", "Finance Ministry and agencies, April–May 2022", "Conti ransomware took tax and customs platforms down; ~US$200 m losses estimated [40]", "National emergency declared; refused to pay [40]"],
    ["Netherlands", "DigiD national login, January 2025", "DDoS left DigiD unreachable for more than five hours [41]", "Shows a single login is a single target [41]"],
    ["Belgium", "MyMinfin tax portal, October 2026", "Taken offline as a precaution before a 31 Oct deadline; no sign of data theft [42][43]", "Filing deadlines extended [43]"],
    ["Moldova", "Government e-services, October 2026", "Unauthenticated services abused; data tied to ~750,000 ID numbers extracted [44]", "More than 30 systems disconnected and restored after checks [44]"],
    ["Estonia", "Data embassy and X-Road", "Backups and critical services in a Tier 4 data centre in Luxembourg [45]; X-Road signs, encrypts and logs data [46]", "Continuity planned before any incident [45]"],
    ["Ukraine", "State registers and Diia", "Registers moved to the cloud in 2022 [47]; Dec 2024 attack suspended registers and five Diia services [48]", "Cloud backups; recovery took up to two weeks [48]"]
  ]},
  home:{"title": "Inside Poland: earlier and parallel efforts", "cols": ["Initiative", "Lead", "Period", "What happened"], "rows": [
    ["ePUAP and ePUAP2", "Ministry of Digital Affairs, COI", "2001 onwards", "Long delays; upkeep up to ~19 m zł a year; frequent outages [16][15]"],
    ["Trusted Profile", "Ministry of Digital Affairs, COI", "2016–2023", "From ~655,000 to 16 m users [15][17]"],
    ["mObywatel app", "Ministry of Digital Affairs, COI", "To Oct 2026", "13.5 m users; 1.5 m logins a day in 2025 [18][19]"],
    ["e-Doręczenia", "Ministry, COI, Poczta Polska", "2025–2029", "4.6 m addresses, 100 m+ shipments by Aug 2026 [20][21]"],
    ["National CSIRTs", "NASK, ABW, Ministry of Defence", "Ongoing", "272,941 incidents handled in 2025 [28]"],
    ["Cyberbezpieczny Samorząd", "Ministry of Digital Affairs", "2024 onwards", "1.5 bn zł for over 2,000 local governments [32]"],
    ["BIP sites shutdown", "Ministry of Digital Affairs", "Late Oct–early Nov 2026", "Sites shut preventively after a PHP vulnerability [6]"]
  ]},
  watch:[
    "When ePUAP is fully restored, and whether the ministry publishes what the attack was and how the platform was hardened [4][13].",
    "Whether the attack the minister says was planned for December materialises, and whether ABW names a perpetrator [7][8].",
    "Whether availability targets for ePUAP and the Trusted Profile are raised towards the 99.9% NIK recommended [15].",
    "Registration and compliance figures under the NIS2 amendment of the KSC Act [23][24].",
    "Whether Poland meets the end-2026 deadline for a European Digital Identity Wallet [26][18].",
    "Progress on e-delivery addresses for public bodies and the draft amendment to the e-delivery law [5][20]."
  ],
  sources:[
    ["Poland shuts down government services platform ePUAP following cyberattack", "The Record, 11 Nov 2026", "https://therecord.media/poland-shuts-down-government-services-platform-cyberattack"],
    ["Cyberatak na system ePUAP. „Infrastruktura jest bezpieczna”", "CyberDefence24, 10 Nov 2026", "https://cyberdefence24.pl/cyberbezpieczenstwo/cyberataki/cyberatak-na-system-epuap-infrastruktura-jest-bezpieczna"],
    ["Gawkowski: Wykryto i zatrzymano cyberatak na państwowy system ePUAP", "Rzeczpospolita (PAP), 10 Nov 2026", "https://www.rp.pl/przestepczosc/art45473901-gawkowski-wykryto-i-zatrzymano-cyberatak-na-system-epuap"],
    ["ePUAP odłączony po cyberataku. Kiedy system znów zacznie działać?", "Filary Biznesu (PAP), 11 Nov 2026", "https://filarybiznesu.pl/innowacje/cyberbezpieczenstwo/epuap-odlaczony-po-cyberataku-kiedy-system-znow-zacznie-dzialac/a31088"],
    ["Cyberatak na ePUAP. System odzyskuje pełną funkcjonalność", "Dobreprogramy, 11 Nov 2026", "https://www.dobreprogramy.pl/cyberatak-na-epuap-system-odzyskuje-pelna-funkcjonalnosc,7349832783374784a"],
    ["Cyberatak na ePUAP. System został czasowo wyłączony", "Radio Szczecin (IAR), 11 Nov 2026", "https://radioszczecin.pl/6,513605,cyberatak-na-epuap-system-zostal-czasowo-wylaczo"],
    ["Atak na ePUAP miał sparaliżować polską administrację. Gawkowski: przyszedł z zagranicy", "CyberDefence24 (PAP), 12 Nov 2026", "https://cyberdefence24.pl/cyberbezpieczenstwo/cyberataki/atak-na-epuap-mial-sparalizowac-polska-administracje-gawkowski-przyszedl-z-zagranicy"],
    ["„Chcieli zrobić Polsce krzywdę”. Próba cyberataku na system ePUAP", "TVN24 Biznes, 12 Nov 2026", "https://tvn24.pl/biznes/z-kraju/chcieli-zrobic-polsce-krzywde-proba-cyberataku-na-system-epuap-st9336000"],
    ["Cyberatak na ePUAP. Gawkowski ujawnia: plan był szerszy", "Money.pl (PAP), 12 Nov 2026", "https://www.money.pl/gospodarka/cyberatak-na-epuap-gawkowski-ujawnia-plan-byl-szerszy-7350150021425632a.html"],
    ["Udaremniono cyberatak na ePUAP. Trwa przerwa w dostępie do systemu", "PAP Serwis Samorządowy, 12 Nov 2026", "https://samorzad.pap.pl/kategoria/e-urzad/udaremniono-cyberatak-na-epuap-trwa-przerwa-w-dostepie-do-systemu"],
    ["Poland’s ePUAP platform remains offline after cyberattack, with Trusted Profile downtime planned", "ID Tech, 13 Nov 2026", "https://idtechwire.com/polands-epuap-platform-remains-offline-after-cyberattack-with-trusted-profile-downtime-planned/"],
    ["Przerwa w dostępie do ePUAP", "WNP.pl (PAP), 14 Nov 2026", "https://www.wnp.pl/tech/przerwa-w-dostepie-do-epuap,1119830.html"],
    ["W weekend dostęp do ePUAP jest ograniczony", "Prawo.pl (PAP), 14 Nov 2026", "https://www.prawo.pl/prawo/w-weekend-dostep-do-epuap-jest-ograniczony,1557538.html"],
    ["Weekendowe problemy z systemem ePUAP. Prace zostały przedłużone", "Telepolis, 14 Nov 2026", "https://www.telepolis.pl/tech/weekendowe-problemy-z-systemem-epuap-wydano-pilny-komunikat"],
    ["NIK about public services for citizens provided via electronic platform ePUAP", "Supreme Audit Office (NIK), 7 May 2021", "https://nik.gov.pl/en/news/nik-about-public-services-for-citizens-provided-via-electronic-platform-epuap.html"],
    ["E-tam państwo vol. 3: kryzys cyfrowego urodzaju (ePUAP, profil zaufany, NIK)", "Spider’s Web, 5 May 2021", "https://spidersweb.pl/plus/2021/05/e-tam-panstwo-vol-3-kryzys-cyfrowego-urodzaju-epuap-profil-zaufany-nik"],
    ["Profil Zaufany ma 16 milionów użytkowników", "Infor.pl, 17 Apr 2023", "https://www.infor.pl/prawo/nowosci-prawne/5725197,profil-zaufany-ma-16-milionow-uzytkownikow.html"],
    ["mObywatel nie jest skończony. Zapowiedziano, czego jeszcze można się spodziewać", "Tabletowo, 23 Oct 2026", "https://www.tabletowo.pl/mobywatel-nowe-funkcje-zapowiedz-10-2026/"],
    ["mObywatel: statystyki za 2025 rok", "Android.com.pl, 28 Jan 2026", "https://android.com.pl/tech/1013840-mobywatel-statystyki-2025-rok/"],
    ["100 mln przesyłek w e-Doręczeniach. Cyfrowa korespondencja z urzędami stała się standardem", "Poczta Polska, 5 Aug 2026", "https://media.poczta-polska.pl/releases/100-mln-przesylek-w-e-doreczeniach-cyfrowa-korespondencja-z-urzedami-stala-sie-standardem"],
    ["E-Doręczenia stają się podstawowym kanałem kontaktu z urzędami", "Polska-IE (Newseria), 5 Jan 2026", "https://www.polska-ie.com/e-doreczenia-staja-sie-podstawowym-kanalem-kontaktu-z-urzedami-konczy-sie-okres-przejsciowy-we-wdrazaniu-tej-uslugi/"],
    ["Obowiązek stosowania e-Doręczeń", "KPMG Poland, 3 Mar 2025", "https://kpmg.com/pl/pl/wiedza/podatki/obowiazek-stosowania-e-doreczen.html"],
    ["NIS2 w Polsce: ustawa o KSC", "Lome Legal, 31 Oct 2026", "https://lome.legal/nis2-ustawa-o-ksc/"],
    ["NIS2 i UKSC. Nowelizacja opublikowana w Dzienniku Ustaw", "Grant Thornton Poland, 19 Feb 2026", "https://grantthornton.pl/publikacja/nis2-i-uksc-jest-podpis-prezydenta-terminy-obowiazki-i-kogo-dotycza-zmiany/"],
    ["Nowa strategia cyberbezpieczeństwa. Polska wzmacnia ochronę przed cyberatakami", "Podatki.biz, 11 Mar 2026", "https://www.podatki.biz/artykuly/nowa-strategia-cyberbezpieczenstwa-polska-wzmacnia-ochrone-przed-cyberatakami_16_61484.htm"],
    ["The legal and technical road to EU Digital Identity Wallets", "European Commission, 2 Feb 2026", "https://ec.europa.eu/digital-building-blocks/sites/spaces/EUDIGITALIDENTITYWALLET/pages/915931903/The%2Blegal%2Band%2Btechnical%2Broad%2Bto%2BEU%2BDigital%2BIdentity%2BWallets"],
    ["Raport o stanie cyberbezpieczeństwa Polski: rekordowa liczba ataków w 2024 r.", "Rzeczpospolita, 16 Apr 2025", "https://www.rp.pl/biznes/art42131381-raport-o-stanie-cyberbezpieczenstwa-polski-rekordowa-liczba-atakow-w-2024-r"],
    ["Sprawozdanie ws. cyberbezpieczeństwa w roku 2025 w Polsce", "Podatki.biz, 17 Apr 2026", "https://www.podatki.biz/artykuly/sprawozdanie-ws-cyberbezpieczenstwa-w-roku-2025-w-polsce_16_61842.htm"],
    ["Polska pod cyberostrzałem: raport ABW o stanie bezpieczeństwa cyberprzestrzeni w 2025 roku", "Spider’s Web, 3 Sep 2026", "https://spidersweb.pl/2026/09/polska-cyberataki-abw-raport.html"],
    ["Wicepremier Krzysztof Gawkowski o rekordowych wydatkach na cyberobronę Polski", "Bank.pl, 25 Nov 2025", "https://bank.pl/wicepremier-krzysztof-gawkowski-o-rekordowych-wydatkach-na-cyberobrone-polski/"],
    ["Polska inwestuje w cyberbezpieczeństwo. Pójdą na to miliardy złotych", "Telepolis, 11 Aug 2025", "https://www.telepolis.pl/wiadomosci/ministerstwo-cyfryzacji-cyberbezpieczenstwo-inwestycje-3-1-mld-zl"],
    ["Rząd ma dla Polaków nową tarczę. Budżet wynosi 1,5 mld zł", "Telepolis, 27 Feb 2024", "https://www.telepolis.pl/wiadomosci/rzad-tarcza-cyberbezpieczny-samorzad-warunki"],
    ["Poland suffers major cyberattack on power grid, says Russia likely responsible", "Notes from Poland, 14 Jan 2026", "https://notesfrompoland.com/2026/01/14/poland-suffers-major-cyberattack-on-power-grid-says-russia-likely-responsible/"],
    ["Poland hit by theft of 19 million patients’ data from medical platform", "Notes from Poland, 13 Aug 2026", "https://notesfrompoland.com/2026/08/13/poland-hit-by-theft-of-19-million-patients-data-from-medical-platform/"],
    ["Atak na ePUAP. Wykorzystano metodę DDoS", "Telepolis, 13 Jun 2023", "https://www.telepolis.pl/wiadomosci/epuap-atak-ddos-rzad-cyfryzacja"],
    ["Hakerzy zaatakowali ważny polski portal. Eksperci wskazują winnych", "Benchmark.pl, 14 Jun 2023", "https://www.benchmark.pl/aktualnosci/atak-hakerow-na-wazny-polski-portal-i-strony-rzadowe.html"],
    ["EU consistently targeted by diverse yet convergent threat groups", "ENISA, 1 Oct 2025", "https://www.enisa.europa.eu/news/eu-consistently-targeted-by-diverse-yet-convergent-threat-groups"],
    ["Iranian State Actors Conduct Cyber Operations Against the Government of Albania", "CISA, 21 Sep 2022", "https://cisa.gov/news-events/alerts/2022/09/21/iranian-state-actors-conduct-cyber-operations-against-government"],
    ["Albania cuts diplomatic ties with Iran over cyberattack", "Al Jazeera, 7 Sep 2022", "https://www.aljazeera.com/news/2022/9/7/albania-cuts-diplomatic-ties-with-iran-over-cyberattack"],
    ["Costa Rica’s new president declares state of emergency after Conti ransomware attack", "The Record, 9 May 2022", "https://therecord.media/costa-ricas-new-president-declares-state-of-emergency-after-conti-ransomware-attack/"],
    ["Government login service DigiD frozen in large-scale cyberattack", "DutchNews, 15 Jan 2025", "https://www.dutchnews.nl/2025/01/government-login-service-digid-frozen-in-large-scale-cyberattack"],
    ["Belgium’s finance and tax agency hit by cyberattack", "Euronews, 28 Oct 2026", "https://www.euronews.com/2026/10/28/belgiums-finance-and-tax-agency-hit-by-cyberattack"],
    ["Cyberattack disrupts Belgian tax services before deadline", "The Record, 29 Oct 2026", "https://therecord.media/cyberattack-disrupts-belgian-tax-services-before-deadline"],
    ["Moldova investigates possible foreign involvement in cyberattacks", "The Record, 28 Oct 2026", "https://therecord.media/moldova-investigates-possible-foreign-involvement-cyberattacks"],
    ["Data Embassy", "e-Estonia, accessed 16 Nov 2026", "https://e-estonia.com/service/e-governance/data-embassy/"],
    ["X-Road", "e-Estonia, accessed 16 Nov 2026", "https://e-estonia.com/solutions/interoperability-services/x-road/"],
    ["Ukraine tech chief: cloud migration ‘saved Ukrainian government and economy’", "Nextgov, 1 Dec 2022", "https://nextgov.com/cxo-briefing/2022/12/ukraine-tech-chief-cloud-migration-saved-ukrainian-government-and-economy/380328"],
    ["Russian one of the largest cyberattack disrupts Ukraine’s digital government services", "Euromaidan Press, 20 Dec 2024", "https://euromaidanpress.com/2024/12/20/russian-one-of-the-largest-cyberattack-disrupts-ukraines-digital-government-services/"],
    ["Rok sabotażu: czego uczą nas ataki na infrastrukturę Polski w latach 2023–2025", "Instytut Sobieski, n.d.", "https://new.sobieski.org.pl/rok-sabotazu-czego-ucza-nas-ataki-na-infrastrukture-polski-w-latach-2023-2025-i-dlaczego-potrzebujemy-strategii-odpornosci-a-nie-gaszenia-pozarow/?pdf=24102"],
    ["Prywatne konta do zadań służbowych w systemie e-Doręczeń. Odpowiedź Ministra Cyfryzacji", "Podatki.biz, 11 Jul 2025", "https://www.podatki.biz/artykuly/prywatne-konta-do-zadan-sluzbowych-w-systemie-e-doreczen-odpowiedz-ministra-cyfryzacji_16_59262.htm"],
    ["Raport roczny z działalności CERT Polska w 2024 roku", "CERT Polska, 3 Apr 2025", "https://cert.pl/posts/2025/04/raport-roczny-2024/"],
    ["Raport roczny z działalności CERT Polska w 2025 roku", "CERT Polska, 8 Apr 2026", "https://cert.pl/posts/2026/04/raport-roczny-2025/"]
  ],
  related:["n103"]
},
{
  id:"a3",
  theme:"dpi",
  sector:"Fintech & payments",
  region:"Asia-Pacific",
  country:"pakistan",
  date:"14 Nov 2026",
  readMins:15,
  kicker:"Payments · Pakistan in South Asian context",
  title:"Paying shops to say yes to QR: can Pakistan’s cashless push beat its cash habit?",
  standfirst:"Pakistan has decided to keep paying the fees on Raast QR payments, after the number of shops accepting digital payments passed two million and the Prime Minister ordered a roadmap to “100%” digital payments. Raast is growing fast, but cash in circulation grew faster still. What the policies, the money, the traders and the comparisons with India, Bangladesh and Indonesia show.",
  infographic:{"title": "Pakistan’s cashless push at a glance", "sub": "Payments by number have gone digital; payments by value, and many shops, have not.", "blocks": [{"type": "flow", "title": "Milestones", "steps": [{"date": "Jan 2021", "status": "done", "icon": "bank", "label": "Raast launched for bulk government payments", "c": [11]}, {"date": "Feb 2022", "status": "done", "icon": "transfer", "label": "Free person-to-person Raast transfers", "c": [12]}, {"date": "Sep 2023", "status": "done", "icon": "qr", "label": "Raast merchant (P2M) payments go live, after two delays", "c": [13]}, {"date": "Sep 2025", "status": "done", "icon": "coin", "label": "Rs3.5 bn subsidy covers merchant fees on Raast QR", "c": [14]}, {"date": "Jan 2026", "status": "done", "icon": "law", "label": "Orders make a digital payment option compulsory for retailers", "c": [27]}, {"date": "16 Nov 2026", "status": "target", "icon": "transfer", "label": "Government assignment-account payments move from cheques to Raast", "c": [1]}, {"date": "Dec 2026", "status": "target", "icon": "check", "label": "Most federal and provincial bodies to pay fully digitally", "c": [3]}]}, {"type": "meters", "title": "Digital share of retail payments, Jan–Mar 2026", "items": [{"label": "By number of payments", "pct": 92, "text": "3.4 bn of 3.7 bn"}, {"label": "By value", "pct": 40, "text": "Rs68.3 trn of Rs168.8 trn (GovTec calculation)"}], "c": [5, 6]}, {"type": "stats", "title": "Targets for FY2026 and results", "items": [{"icon": "qr", "v": "2.03 m", "l": "active digital merchants (target 2 m) — met", "c": 22}, {"icon": "phone", "v": "137 m", "l": "mobile banking users (target 120 m) — met", "c": 21}, {"icon": "chart", "v": "11.9 bn", "l": "digital transactions in FY26 (target 15 bn) — missed", "c": 21}]}, {"type": "compare", "title": "What a small shop pays on a small QR payment", "items": [{"label": "India · UPI (up to ₹2,000)", "v": 0, "text": "0% since 2020; government pays banks an incentive", "icon": "qr"}, {"label": "Indonesia · QRIS micro merchants (up to Rp500,000)", "v": 0, "text": "0%", "icon": "qr"}, {"label": "Bangladesh · Bangla QR", "v": 0, "text": "1% minimum fee scrapped Oct 2026; free or nominal", "icon": "qr"}, {"label": "Pakistan · Raast QR", "v": 0.25, "text": "Up to 0.25% servicing charge; state pays institutions up to 0.5%", "icon": "qr", "hl": true}], "c": [37, 46, 49, 14], "note": "Bar length shows the most a merchant may be charged, in %. Bangladesh has no published cap; shown as 0."}]},
  keynums:[{"v": "742.1 m", "l": "Raast payments in Jan–Mar 2026, up from 295.7 m a year and a half earlier", "c": 5}, {"v": "2.03 m", "l": "merchants actively accepting digital payments, up from 0.5 m", "c": 22}, {"v": "Rs3.5 bn", "l": "yearly ceiling of the Raast QR merchant-fee subsidy, Sep 2025–Jun 2026", "c": 14}, {"v": "Rs12.07 trn", "l": "currency in circulation, March 2026 — up 28.4% in a year", "c": 32}, {"v": "~40%", "l": "digital share of retail payment value, Jan–Mar 2026, against 92% by number (GovTec calculation)", "c": 5}],
  body:[{"h": "The short version", "p": ["On 13 November 2026 Prime Minister Shehbaz Sharif decided to continue the subsidy that covers merchant fees on Raast QR payments, “to maintain momentum in digital payments adoption”, Minister of State for Finance Bilal Azhar Kayani said [2]. A day earlier Kayani told the State Bank of Pakistan (SBP) to prepare a working paper for a Raast QR merchant discount rate (MDR) scheme, and heard that active merchants accepting digital payments had risen from 0.5 million to 2.03 million [1]. The week before, the Prime Minister ordered a roadmap with time-bound targets for “100%” digital payments [4][3].", "By number of payments, Pakistan is already mostly digital: 92% of retail payments in January–March 2026 went through digital channels [5]. By value it is not: digital channels carried Rs68.3 trillion of Rs168.8 trillion, about 40% (GovTec calculation) [5][6]. And cash in circulation reached Rs12.07 trillion in March 2026, 28.4% more than a year earlier [32]. The subsidy buys merchant acceptance; it does not by itself make shops and customers stop using cash."]}, {"h": "How Raast got here", "p": ["The SBP launched Raast, its instant payment system built with Karandaaz and the Gates Foundation, on 11 January 2021 for bulk payments such as salaries and pensions [11]. Free person-to-person transfers followed in February 2022, using a mobile number as a Raast ID, with funds credited within 20 seconds and the SBP providing the service to banks at no cost [12]. Merchant payments by QR were planned for November 2022, then June 2023, and went live in September 2023 with only six participants [13].", "Use has grown quickly since. Quarterly Raast payments rose from 295.7 million in October–December 2024 to 742.1 million worth Rs23.3 trillion in January–March 2026 [7][5]. Person-to-person transfers still dominate: 664 million in that quarter, against 55.9 million merchant payments, although merchant payments grew by more than half in one quarter [5]. In FY2025 digital channels handled 88% of retail transactions, up from 85% in FY2024 and 78% in FY2023 [8][9].", "The merchant subsidy came in 2025. Under SBP Circular 03 of 2025, the government pays the lower of 0.5% of each Raast QR payment or Rs100, split equally between the merchant’s and the customer’s institutions, up to Rs3.5 billion for September 2025 to June 2026; institutions may still charge merchants up to 0.25% for onboarding and servicing [14]. The money came through a technical supplementary grant approved by the Economic Coordination Committee, which asked the SBP for an impact report by July 2026 [15][16]."]}, {"h": "What other countries did", "p": ["India removed MDR on UPI merchant payments from January 2020 and has since paid banks an incentive instead: 0.15% on small-merchant payments of up to ₹2,000 in FY2024-25, with an outlay of ₹1,500 crore [37], and ₹2,000 crore budgeted for UPI and RuPay incentives in FY2026-27 [38]. That model is now changing. India notified a 0.4% MDR on merchant payments above ₹2,000 in September 2026 [39], though its start has been deferred and no date had been announced by 11 November [40], and NPCI’s new UPI Vyapar Saksham scheme will pay acquiring banks ₹300 per QR code and ₹750 per soundbox from a share of MDR income [41]. Merchant payments are now 63.2% of UPI’s 25.47 billion monthly transactions [42].", "Indonesia charges micro merchants 0% on QRIS payments up to Rp500,000 and 0.3% above, and from 1 October 2026 extended 0% to all merchants for payments up to Rp100,000 [46][47]. Bangladesh made Bangla QR compulsory for all merchants from July 2026, scrapped its 1% minimum merchant fee from October, and set up a Tk100 crore fund with the IFC to support small merchants [48][49][50]. Sri Lanka waived QR fees for small merchants on payments up to Rs5,000 in April 2026 [51]. Brazil took another route: Pix is free for individuals by central bank rule, while firms can be charged [45]; Pix reached 55.2% of all payment transactions in the first half of 2026 [44].", "The research is cautious about subsidies. A BIS working paper finds that zero-fee fast payment systems are hard to sustain without outside funding or other revenue [52], and a World Bank review found that subsidies expand acceptance points but more terminals or QR codes do not guarantee more electronic payments [53]."]}, {"h": "Where Pakistan stands", "p": ["Against the targets set in August 2025, FY2026 was a mixed year: active digital merchants passed the 2 million target and mobile banking users reached 137 million against a target of 120 million, but digital transactions reached 11.9 billion against a target of 15 billion [20][21][22]. Merchant counts depend on the definition: more than 2.6 million merchants had been onboarded to Raast merchant payments by March 2026 [7], while 2.03 million were active [22], up from fewer than 700,000 retailers linked to digital payments in November 2025 [19]. The Pakistan Bureau of Statistics counts more than 2.7 million retail units alone [25].", "Government payments are the next lever. The SBP planned to route all government payments through Raast by the end of FY2026 [17]; that slipped, and cheques for Asaan Assignment Accounts end only on 15 November 2026, with Raast taking over from 16 November [1][3]. BISP cash transfers already go to digital wallets [3]. The SBP also capped card fees at fuel stations at Re1 a litre until January 2027 and told banks to enable Raast QR there [18].", "Budgets have mostly used tax on cash rather than rewards for digital payments. The FY2025-26 budget raised withholding tax on cash withdrawals by non-filers from 0.6% to 1% [31]; the FY2026-27 budget proposed cutting tax on card spending at foreign merchants from 5% to 0.5% [30]. Financial inclusion reached 69% in 2025 against a 2028 target of 75%, with a gender gap of 29% [29]."]}, {"h": "The merchant problem", "p": ["Shopkeepers’ hesitation is less about technology than about records. Atiq Mir of the All Karachi Tajir Ittehad says merchants remain hesitant about Raast QR because of confidentiality and income concerns [25]. When Punjab’s revenue authority banned cash payments at salons, hotels and restaurants in February 2026, the hotel and restaurant association asked for six months of parallel cash and digital payments, saying many customers had no wallets [26]. A columnist summed up the trader view: “a paper trail means taxes” [28].", "Fraud is the other brake. Finance Minister Muhammad Aurangzeb said cybersecurity and fraud prevention “must remain central” to the push [34], and the SBP opened a national survey of digital payment users in June 2026 covering reliability, complaints and fraud [36]. The government is also developing a payment system for areas without internet access [4]."]}, {"h": "GovTec’s assessment", "p": ["This is GovTec’s view. Pakistan has built the infrastructure: Raast is free for people, fast, owned by the central bank and already carries most payments by number [12][5]. The subsidy has helped turn merchant registration into acceptance, and Rs3.5 billion a year is small next to the Rs21 billion that printing banknotes cost in FY2023 [14][13].", "But three things limit what the subsidy can do. First, it is temporary and open-ended at the same time: the circular ran to June 2026, the continuation announced in November has no published amount or end date, and the impact report the ECC asked for has not been published [14][2][16]. Second, merchants’ main cost is not the fee but the tax visibility that comes with digital records; India and Bangladesh paired zero or low fees with mandates, and India is now moving to charge larger merchants to fund small ones [39][41][49]. Third, the measure that matters most — cash in the economy — is still rising [32].", "A credible roadmap would publish the subsidy’s cost, length and results; set a target for cash in circulation or the digital share by value, not only by number; pair mandatory acceptance with simple, predictable tax treatment for small traders; and put government payments on Raast on the dates already promised."]}],
  policy:{"intro": "Pakistan relies on central bank circulars, budget measures and executive orders rather than a single cashless law.", "rows": [["Payment Systems and Electronic Fund Transfers Act", "2007", "Gives the SBP power to regulate and supervise payment systems and electronic fund transfers [33]", "In force"], ["SBP card MDR framework", "2020", "Set card merchant fees at 1.5–2.5% with a cap on the issuer share [13]", "In force, later revised"], ["Raast P2P instructions", "2022", "Free person-to-person instant transfers using a Raast ID, credited within 20 seconds [12]", "In force"], ["National Financial Inclusion Strategy 2024–28", "2024", "Targets 75% financial inclusion and a 25% gender gap by 2028 [29]", "In progress (69% in 2025)"], ["Cashless Economy targets", "2025", "2 m active digital merchants, 120 m digital banking users, 15 bn digital transactions a year by FY2026 [20]", "Partly met"], ["FY2025-26 Finance Act", "2025", "Raised withholding tax on cash withdrawals by non-filers from 0.6% to 1% [31]", "In force"], ["SBP PSP&OD Circular 03", "2025", "Subsidy of the lower of 0.5% or Rs100 per Raast QR payment, up to Rs3.5 bn, Sep 2025–Jun 2026; merchants may be charged up to 0.25% [14]", "Continued Nov 2026; terms not published"], ["Executive orders on retail acceptance", "2026", "Every retail outlet must offer at least one digital payment option; legislation being drafted [27]", "In force; law pending"], ["Punjab Revenue Authority cash ban", "2026", "Bans cash payments at salons, hotels and restaurants, with penalties [26]", "In force"], ["SBP fuel-station pricing", "2026", "Caps card MDR at Re1 per litre until 31 Jan 2027 and requires Raast QR acceptance [18]", "In force"], ["FY2026-27 budget", "2026", "Proposed cutting tax on card spending at foreign merchants from 5% to 0.5% [30]", "Proposed"], ["Raast QR MDR scheme", "2026", "SBP to prepare a working paper for approval [1]", "Being prepared"]]},
  implementation:{"intro": "Merchant and user targets were met; the volume target and government-payments deadline slipped.", "rows": [["Raast bulk payments", "Jan 2021", "done", "Launched for government bulk payments [11]"], ["Free person-to-person payments", "Feb 2022", "done", "Instructions issued 3 Feb 2022 [12]"], ["Raast merchant payments (P2M)", "Nov 2022 target; live Sep 2023", "done", "Two delays; six participants at launch [13]"], ["2 m active digital merchants", "Jun 2026", "done", "2.03 m active merchants reported Sep 2026 [22]"], ["120 m digital banking users", "FY2026", "done", "137 m mobile banking users by Jul 2026 [21]"], ["15 bn digital transactions a year", "FY2026", "delayed", "11.9 bn in FY2026 [21]"], ["All government payments on Raast", "End-FY2026", "delayed", "Assignment-account cheques end 15 Nov 2026 [17][1]"], ["Federal and provincial bodies fully digital", "Dec 2026", "on track", "Officials trained; Raast from 16 Nov [3]"], ["SBP impact report on the subsidy", "Jul 2026", "unclear", "Requested by the ECC; not published [16]"], ["75% financial inclusion", "2028", "unclear", "69% in 2025 [29]"]]},
  economics:{"figures": [{"v": "Rs3.5 bn", "l": "subsidy ceiling, Sep 2025–Jun 2026", "c": 14}, {"v": "Rs700 bn", "l": "merchant payments a year the subsidy was expected to cover", "c": 15}, {"v": "Rs21 bn", "l": "cost of printing banknotes in FY2023", "c": 13}, {"v": "Rs12.07 trn", "l": "currency in circulation, 27 Mar 2026", "c": 32}, {"v": "US$13.7 m", "l": "Gates Foundation grant to Karandaaz for Raast over 48 months (Dec 2025)", "c": 23}, {"v": "Rs0.5 trn", "l": "QR merchant payments in Jan–Mar 2026 (87.3 m payments)", "c": 6}], "p": ["Who pays: the federal budget, through a technical supplementary grant, pays up to 0.5% of each Raast QR payment (capped at Rs100) to the two institutions involved [14][15]. The Rs3.5 billion ceiling matches 0.5% of the Rs700 billion of merchant payments the government expected to cover (GovTec calculation) [15]. Merchants may still pay up to 0.25%, so acceptance is cheap but not necessarily free [14].", "Who gains: banks and wallets receive income on payments that would otherwise earn nothing, which is why Kayani asked them to do more in return [2]. Merchants gain cheaper acceptance than cards, which cost 1.5–2.5% under the 2020 framework [13]. The state gains if cash handling falls: the subsidy ceiling is about one-sixth of the FY2023 cost of printing banknotes (GovTec calculation) [14][13], and digital records widen the tax base.", "Value for money is not yet shown. Merchant payments grew from 36.3 million to 55.9 million in one quarter [5], but currency in circulation rose 28.4% in the year to March 2026 [32]. Without the SBP’s impact report, the public cannot tell how much of the growth the subsidy caused. Outside funding is modest: the Gates Foundation committed US$13.7 million to Karandaaz in December 2025 for Raast oversight, wider use and links with six Gulf countries [23]."]},
  charts:[{"type": "bar", "title": "Raast payments have more than doubled in five quarters", "sub": "Raast transactions per quarter, millions", "fmt": "dec", "rows": [["Oct–Dec 2024", 295.7, ""], ["Jan–Mar 2025", 371.2, ""], ["Apr–Jun 2025", 412.1, ""], ["Jul–Sep 2025", 543.9, ""], ["Oct–Dec 2025", 645.7, ""], ["Jan–Mar 2026", 742.1, "hl"]], "c": [7, 5]}, {"type": "group", "title": "Person-to-person still dominates, but merchant payments grow faster", "sub": "Raast transactions, millions", "fmt": "dec", "series": ["Oct–Dec 2025", "Jan–Mar 2026"], "rows": [["Person to person (P2P)", [603, 664]], ["Person to merchant (P2M)", [36.3, 55.9]]], "c": [5, 6]}, {"type": "bar", "title": "Digital channels’ share of retail payments by number", "sub": "Share of retail transactions, % (fiscal years ending June)", "fmt": "pct", "rows": [["FY2023", 78, ""], ["FY2024", 85, ""], ["FY2025", 88, "hl"]], "c": [8, 9]}],
  timeline:{"title": "Pakistan’s road to cashless payments", "items": [["2007", "Payment Systems and Electronic Fund Transfers Act", 33], ["Jan 2020", "SBP card MDR framework (1.5–2.5%)", 13], ["11 Jan 2021", "Raast launched for bulk payments", 11], ["Feb 2022", "Free person-to-person Raast transfers", 12], ["Sep 2023", "Raast merchant payments go live", 13], ["29 Jan 2025", "Easypaisa gets the first digital retail bank licence", 35], ["Aug 2025", "Cashless Economy targets set", 20], ["23 Sep 2025", "Rs3.5 bn Raast QR subsidy circular", 14], ["Jan 2026", "Orders make digital payment options compulsory for retailers", 27], ["Feb 2026", "Punjab bans cash at salons, hotels and restaurants", 26], ["3 Aug 2026", "Fuel-station card fee cap; Raast QR at pumps", 18], ["6 Nov 2026", "PM orders roadmap to 100% digital payments", 4], ["13 Nov 2026", "Raast QR subsidy continued", 2], ["16 Nov 2026", "Assignment-account payments move to Raast", 1]]},
  impact:[{"who": "Small merchants", "dir": "±", "size": "High", "text": "Cheaper acceptance than cards and instant payment, but digital records raise tax and privacy worries [25][14]."}, {"who": "Consumers", "dir": "+", "size": "Medium", "text": "Free, instant transfers and more places to pay by phone; fraud remains a concern [12][34]."}, {"who": "Banks and wallets", "dir": "+", "size": "Medium", "text": "Receive subsidy income on QR payments and may charge merchants up to 0.25% [14]."}, {"who": "Federal budget", "dir": "−", "size": "Low", "text": "Up to Rs3.5 bn a year in subsidy, against possible savings on cash and a wider tax base [14][13]."}, {"who": "Tax authorities", "dir": "+", "size": "Medium", "text": "More traceable retail income; traders resist for the same reason [28]."}, {"who": "People without internet or accounts", "dir": "−", "size": "Medium", "text": "Cash bans and mandates can exclude them until an offline option exists [4][26]."}, {"who": "Women", "dir": "±", "size": "Medium", "text": "A 29% gender gap in financial inclusion means gains reach women more slowly [29]."}, {"who": "Government payees", "dir": "+", "size": "Medium", "text": "Faster payments when assignment accounts move from cheques to Raast [1]."}],
  voices:[{"who": "Bilal Azhar Kayani, Minister of State for Finance", "group": "Government", "stance": "support", "view": "Said the Prime Minister decided to continue the subsidy “to maintain momentum in digital payments adoption”, and urged banks to play a more active role.", "c": 2}, {"who": "Muhammad Aurangzeb, Finance Minister", "group": "Government", "stance": "mixed", "view": "Backs expansion of digital payments but says cybersecurity and fraud prevention “must remain central”.", "c": 34}, {"who": "Jameel Ahmad, Governor, State Bank of Pakistan", "group": "Government", "stance": "support", "view": "Raast lets citizens, businesses and government “transact in real time, securely and at low cost”; he called cash in circulation a major concern.", "c": 10}, {"who": "Atiq Mir, All Karachi Tajir Ittehad", "group": "Industry", "stance": "concern", "view": "Merchants “remain hesitant about the P2M QR code system”, citing confidentiality and income concerns.", "c": 25}, {"who": "Chaudhry Farooq, Hotels, Restaurants and Bakers Association", "group": "Industry", "stance": "concern", "view": "Many customers have no wallets; asked for six months of parallel cash and digital payments after Punjab’s cash ban.", "c": 26}, {"who": "Muhammad Hamayun Sajjad, CEO, Mashreq Pakistan", "group": "Industry", "stance": "mixed", "view": "The focus must “shift from access to adoption”.", "c": 7}, {"who": "Waqas ul Hasan, CEO, Karandaaz Pakistan", "group": "Development partner", "stance": "support", "view": "“We must move beyond person-to-person transfers” to digital merchant payments.", "c": 24}, {"who": "Jamal Roomi, columnist", "group": "Expert", "stance": "concern", "view": "For informal traders, “a paper trail means taxes”, which explains much of the resistance to going cashless.", "c": 28}, {"who": "Sanjay Malhotra, Governor, Reserve Bank of India", "group": "Expert", "stance": "mixed", "view": "UPI is “not free even now” — the government subsidises it, and someone has to pay its costs.", "c": 43}, {"who": "Bank for International Settlements (Working Paper 1295)", "group": "Expert", "stance": "mixed", "view": "Zero-fee fast payment systems are hard to sustain without outside subsidies or other revenue.", "c": 52}],
  world:{"title": "Merchant QR policies in other countries", "cols": ["Country", "System", "Merchant fee policy", "Scale"], "rows": [["India", "UPI (NPCI)", "0% since 2020 with government incentive to banks [37]; 0.4% above ₹2,000 notified, start deferred [39][40]", "25.47 bn transactions in Oct 2026, 63.2% merchant [42]"], ["Indonesia", "QRIS (Bank Indonesia)", "0% up to Rp500,000 for micro merchants, 0.3% above; 0% up to Rp100,000 for all from Oct 2026 [46][47]", "44.86 m merchants, Jun 2026 [47]"], ["Bangladesh", "Bangla QR (Bangladesh Bank)", "Compulsory from Jul 2026; 1% minimum fee scrapped Oct 2026; Tk100 crore support fund [48][49][50]", "About 39 lakh merchant points, Sep 2026 [49]"], ["Sri Lanka", "LANKAQR (Central Bank of Sri Lanka)", "Fee waived for small merchants on payments up to Rs5,000 [51]", "About 450,000 merchant locations [51]"], ["Brazil", "Pix (Banco Central do Brasil)", "Free for individuals; firms may be charged [45]", "55.2% of all payment transactions, H1 2026 [44]"]]},
  home:{"title": "Inside Pakistan: earlier and parallel efforts", "cols": ["Initiative", "Lead", "Period", "What happened"], "rows": [["Raast bulk, P2P and P2M", "SBP with Karandaaz", "2021–2023", "Launched in three phases; merchant payments delayed twice [11][12][13]"], ["Digital retail banks", "SBP", "2022–2025", "Easypaisa received the first digital retail bank licence in Jan 2025 [35]"], ["Raast QR subsidy", "Finance Division, SBP", "Sep 2025 – continued Nov 2026", "Rs3.5 bn ceiling for Sep 2025–Jun 2026 [14][2]"], ["Government payments on Raast", "SBP, Accountant General", "2025–2026", "All government payments planned on Raast by end-FY2026; assignment accounts from 16 Nov 2026 [17][1]"], ["BISP digital wallets", "Benazir Income Support Programme", "Ongoing", "All payments go to digital wallets [3]"], ["Fuel-station acceptance", "SBP", "Aug 2026 – Jan 2027", "Card fee capped at Re1 a litre; Raast QR required [18]"], ["Merchant payments working group", "Karandaaz with the Better Than Cash Alliance", "From Jun 2026", "National group to speed up digital merchant payments [24]"]]},
  watch:["The amount, length and conditions of the continued Raast QR subsidy, and whether the SBP working paper turns it into a standing MDR scheme [1][2].", "Publication of the SBP’s impact report and the third-party validation of cashless targets [16][21].", "Whether assignment-account payments move to Raast smoothly from 16 November, and whether departments are fully digital by December [1][3].", "Currency in circulation and the digital share by value in the next SBP payment systems review [32][5].", "The law on compulsory digital acceptance being drafted, and any offline payment option for areas without internet [27][4].", "When India’s 0.4% UPI merchant fee takes effect, a test of whether larger merchants can fund small ones [40][41]."],
  sources:[["Bilal Kayani calls for further promotion of digital payments", "Radio Pakistan, 12 Nov 2026", "https://www.radio.gov.pk/12-11-2026/bilal-kayani-calls-for-further-promotion-of-digital-payments"], ["PM decides to continue MDR subsidy on Raast QR payments", "Business Recorder, 13 Nov 2026", "https://www.brecorder.com/news/amp/40448745"], ["PM directs authorities to map out cashless economy transition", "The Express Tribune, 7 Nov 2026", "https://tribune.com.pk/story/2638999/pm-directs-authorities-to-map-out-cashless-economy-transition"], ["PM seeks roadmap for ‘100pc’ digital payments system, stresses countrywide internet access", "Dawn, 6 Nov 2026", "https://www.dawn.com/news/2042606/pm-seeks-roadmap-for-100pc-digital-payments-system-stresses-countrywide-internet-access"], ["Payment Systems Review Q3 FY26 (press release)", "State Bank of Pakistan, 25 Jun 2026", "https://www.sbp.org.pk/press/2026/Pr-25-Jun-2026.pdf"], ["Electronic payments reach 3.7b transactions", "The Express Tribune, 28 Jun 2026", "https://tribune.com.pk/story/2615321/electronic-payments-reach-37b-transactions"], ["Digital payments target merchant growth", "The Express Tribune, 19 Sep 2026", "https://tribune.com.pk/story/2630109/digital-payments-target-merchant-growth"], ["Annual Payment Systems Review FY25 (press release)", "State Bank of Pakistan, 3 Nov 2025", "https://www.sbp.org.pk/press/2025/Pr-03-Nov-2025.pdf"], ["Digital payments account for 88% of Pakistan’s retail transactions: SBP", "Profit, 3 Nov 2025", "https://profit.pakistantoday.com.pk/2025/11/03/digital-payments-account-for-88-of-pakistans-retail-transactions-sbp/"], ["Jameel Ahmad: Shaping a future through collaboration in digitization", "BIS central bankers’ speeches (speech of 12 Nov 2025)", "https://www.bis.org/review/r251127a.htm"], ["Launch of Raast, Pakistan’s instant payment system (phase 1)", "State Bank of Pakistan, 11 Jan 2021", "https://www.sbp.org.pk/press/2021/Pr-11-Jan-21.pdf"], ["SBP introduces free P2P payments under Raast", "Business Recorder, 4 Feb 2022", "https://www.brecorder.com/news/amp/40152064"], ["Can Raast do for Pakistan what UPI did for India?", "Profit", "https://profit.pakistantoday.com.pk/?p=158250"], ["PSP&OD Circular No. 03 of 2025: Allocation of subsidy for Raast P2M QR payments", "State Bank of Pakistan, 23 Sep 2025", "https://www.sbp.org.pk/psd/2025/C3.htm"], ["Govt sanctions Rs3.5 billion annual subsidy to expand Raast QR adoption at retail outlets", "Profit, 28 Aug 2025", "https://profit.pakistantoday.com.pk/2025/08/28/govt-sanctions-rs3-5-billion-annual-subsidy-to-expand-raast-qr-adoption-at-retail-outlets"], ["Govt seeks SBP report on impact of Rs3.5 billion Raast QR subsidy", "Profit, 5 Sep 2025", "https://profit.pakistantoday.com.pk/2025/09/05/govt-seeks-sbp-report-on-impact-of-rs3-5-billion-raast-qr-subsidy"], ["SBP to use Raast for govt payments", "The Express Tribune, 3 Oct 2025", "https://tribune.com.pk/story/2570322/sbp-to-use-raast-for-govt-payments"], ["Digital payments at fuel stations: SBP extends concessionary pricing mechanism", "Business Recorder, 4 Aug 2026", "https://www.brecorder.com/news/amp/40433197"], ["Less than 700,000 retailers linked with digital payment systems as PM pushes for cashless economy", "Profit, 11 Nov 2025", "https://profit.pakistantoday.com.pk/?p=217981"], ["Pakistan targets 2 million digital merchants, 120 million online banking users, 15 billion digital transactions by FY26", "Profit, 16 Aug 2025", "https://profit.pakistantoday.com.pk/2025/08/16/pakistan-targets-2-million-digital-merchants-120-million-online-banking-users-15-billion-digital-transactions-by-fy26/"], ["Pakistan mobile banking users jump to 137 million as cashless push gathers pace", "Arab News Pakistan, 14 Jul 2026", "https://www.arabnews.pk/node/2650832"], ["Active digital payment merchants rise to 2.03 mln: Kiyani", "Associated Press of Pakistan, 10 Sep 2026", "https://app.com.pk/business/active-digital-payment-merchants-rise-to-2-03-mln-kiyani"], ["Committed grant INV-086432 to Karandaaz Pakistan", "Gates Foundation, Dec 2025", "https://www.gatesfoundation.org/about/committed-grants/2025/12/inv-086432"], ["Karandaaz Pakistan and the Better Than Cash Alliance launch working group to accelerate digital merchant payments", "Karandaaz, 18 Jun 2026", "https://www.karandaaz.com.pk/news-and-media/press-releases/karandaaz-pakistan-and-the-united-nations-hosted-better-than-cash-alliance-launch-working-group-to-accelerate-digital-merchant-payments-in-pakistan"], ["P2M uptake slow in major markets", "The Express Tribune, 15 Feb 2026", "https://tribune.com.pk/story/2592641/p2m-uptake-slow-in-major-markets"], ["Cashless rule sparks concern among traders", "The Express Tribune, 11 Feb 2026", "https://tribune.com.pk/story/2591920/cashless-rule-sparks-concern-among-traders"], ["QR codes made mandatory for retailers across Pakistan", "ARY News, 26 Jan 2026", "https://arynews.tv/qr-codes-made-mandatory-for-retailers-across-pakistan"], ["Pakistan’s cashless dream has a cash problem", "The Express Tribune (opinion), 22 Jul 2026", "https://tribune.com.pk/article/98185/pakistans-cashless-dream-has-a-cash-problem"], ["SBP report shows financial inclusion rises to 69pc", "The News, 3 Jun 2026", "https://www.thenews.pk/print/1418507-sbp-report-shows-financial-inclusion-rises-to-69pc"], ["Budget 2026-27 proposes 90pc cut in tax on foreign card spending to push digital formalisation", "Profit, 12 Jun 2026", "https://profit.pakistantoday.com.pk/2026/06/12/budget-2026-27-proposes-90pc-cut-in-tax-on-foreign-card-spending-to-push-digital-formalisation"], ["‘Non-filers’ to face the music as income tax rates come down", "Dawn, 11 Jun 2025", "https://www.dawn.com/news/1916440"], ["Currency in circulation jumps 28%", "The Express Tribune, 7 Apr 2026", "https://tribune.com.pk/story/2601433/currency-in-circulation-jumps-28"], ["The Payment Systems and Electronic Fund Transfers Act, 2007 (summary)", "Khalid Zafar & Associates", "https://khalidzafar.com/?p=2495"], ["Govt determined to expand digital payments: Finance Minister", "Radio Pakistan, 4 Nov 2026", "https://www.radio.gov.pk/04-11-2026/govt-determined-to-expand-digital-payments-finance-minister"], ["Easypaisa Bank gets digital bank licence", "Dawn, 29 Jan 2025", "https://www.dawn.com/news/1888366/easypaisa-bank-gets-digital-bank-licence"], ["SBP launches nationwide survey of digital payment users (press release)", "State Bank of Pakistan, 10 Jun 2026", "https://www.sbp.org.pk/press/2026/Pr-10-Jun-2026-1.pdf"], ["Incentive scheme for promotion of low-value BHIM-UPI transactions (P2M), FY2024-25", "Press Information Bureau, Ministry of Finance, 24 Mar 2025", "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/mar/doc2025324525401.pdf"], ["UPI/RuPay subsidy for FY27 at ₹2,000 crore", "Business Standard, 1 Feb 2026", "https://www.business-standard.com/budget/news/upi-rupay-subsidy-fy27-rs-2000-crore-mdr-126020100741_1.html"], ["India sets 0.4% UPI merchant fee above ₹2,000", "The Policy Edge, 15 Sep 2026", "https://www.policyedge.in/p/india-sets-04-upi-merchant-fee-above-2000"], ["UPI MDR charges: when will new merchant transaction fees take effect", "Outlook Money, 11 Nov 2026", "https://www.outlookmoney.com/banking/upi-mdr-charges-when-will-new-merchant-transaction-fees-take-effect"], ["NPCI unveils UPI merchant scheme, QR codes and soundboxes draw incentives", "Free Press Journal, 13 Nov 2026", "https://www.freepressjournal.in/business/npci-unveils-upi-merchant-scheme-qr-codes-and-soundboxes-draw-incentives"], ["UPI transactions hit 25.47 billion in October, led by merchants", "MediaNama, 9 Nov 2026", "https://www.medianama.com/2026/11/223-upi-p2m-p2p-transactions-october-2026/"], ["Govt subsidising to ensure UPI remains free: RBI Governor Malhotra", "Business Standard, 6 Aug 2025", "https://www.business-standard.com/finance/news/govt-subsidising-to-ensure-upi-remains-free-malhotra-125080601793_1.html"], ["Pix chega a 55% das transações, e taxa do cartão cai, aponta BC", "E-Commerce Brasil, 27 Oct 2026", "https://www.ecommercebrasil.com.br/noticias/pix-chega-a-55-das-transacoes-e-taxa-do-cartao-cai-aponta-bc"], ["Pessoas físicas não poderão ser cobradas por uso do Pix", "O Povo, 2 Oct 2020", "https://www.opovo.com.br/noticias/economia/2020/10/02/pessoas-fisicas-nao-poderao-ser-cobradas-por-uso-do-pix.html"], ["MDR QRIS bagi merchant: kategorisasi dan simulasi", "Bank Indonesia, 13 Oct 2026", "https://www.bi.go.id/id/publikasi/ruang-media/cerita-bi/Pages/mdr-qris.aspx"], ["Bank Indonesia lakukan perluasan biaya jasa QRIS 0% per 1 Oktober 2026", "The Iconomics, 17 Aug 2026", "https://www.theiconomics.com/change-management/bank-indonesia-lakukan-perluasan-biaya-jasa-qris-0-per-1-oktober-2026-simak-aturan-mainnya/"], ["BB waives merchant fees to boost Bangla QR adoption", "The Daily Star, 11 Aug 2026", "https://www.thedailystar.net/business/economy/news/bb-waives-merchant-fees-boost-bangla-qr-adoption-4244786"], ["Bangla QR payments to become cheaper, instant for merchants from tomorrow: BB", "The Daily Star, 30 Sep 2026", "https://www.thedailystar.net/business/news/bangla-qr-payments-become-cheaper-instant-merchants-tomorrow-bb-4286986"], ["Bangladesh Bank sets Tk100cr fund to boost Bangla QR use", "The Business Standard, 8 Aug 2026", "https://www.tbsnews.net/economy/bangladesh-bank-sets-tk100cr-fund-boost-bangla-qr-use-1509826"], ["Govt. waives QR payment fees for small merchants in push towards cash-lite economy", "Daily FT, 6 Apr 2026", "https://www.ft.lk/front-page/Govt-waives-QR-payment-fees-for-small-merchants-in-push-towards-cash-lite-economy/44-790530"], ["Pricing in fast payments: a practical and theoretical overview (Working Paper 1295)", "Bank for International Settlements, Oct 2025", "https://www.bis.org/publ/work1295.htm"], ["Incentives for electronic payment acceptance", "World Bank, 2022", "https://documents1.worldbank.org/curated/en/099835105172221271/pdf/P164770087f3b90c20b0940940e7944a13a.pdf"]],
  related:["n98", "n69", "n97"]
},
{
  id:'a1', theme:'dpi', sector:'Fintech & payments', region:'Asia-Pacific', country:'bangladesh', date:'2 Nov 2026', updated:'3 Dec 2026', readMins:16,
  kicker:'Payments · Bangladesh in global context',
  title:'One switch for every taka: can Bangladesh catch up on interoperable payments?',
  standfirst:'From today, eight West African countries route all mobile money transfers through one central bank switch. India and Brazil did this years ago. Bangladesh has tried several times since 2020; this year a compulsory Bangla QR finally took off, and the central bank aims for full interoperability by July 2027. What the laws, the money, the people and the comparisons show.',
  infographic:{title:'Bangladesh’s road to one payment switch', sub:'Bangla QR took off once it became compulsory; full interoperability is the next test.', blocks:[
    {type:'flow', title:'Milestones', steps:[
      {date:'Jan 2023', status:'done', icon:'qr', label:'Bangla QR pilot in Motijheel, Dhaka', c:[28]},
      {date:'Nov 2025', status:'done', icon:'transfer', label:'Transfers between banks, MFS and PSPs through NPSB, with fee caps', c:[7]},
      {date:'Jul 2026', status:'done', icon:'qr', label:'Bangla QR compulsory for all merchants', c:[16]},
      {date:'Oct 2026', status:'done', icon:'coin', label:'Merchant fees removed; payments credited instantly', c:[17,31]},
      {date:'Nov 2026', status:'done', icon:'phone', label:'Person-to-person payments by Bangla QR', c:[19]},
      {date:'Jul 2027', status:'target', icon:'link', label:'All financial institutions interoperable', c:[9]}]},
    {type:'compare', title:'Daily Bangla QR payments rose nearly five-fold after the mandate', items:[{label:'June 2026', v:28, text:'about Tk 28 cr', icon:'qr'},{label:'Late September 2026', v:143.54, text:'Tk 143.54 cr', icon:'qr', hl:true}], c:[18]},
    {type:'compare', title:'Most it can cost to send Tk 1,000 to another provider', items:[{label:'India · UPI', v:0, text:'Free', icon:'phone'},{label:'Brazil · Pix', v:0, text:'Free', icon:'phone'},{label:'Bangladesh · from a bank account', v:1.5, text:'Tk 1.50', icon:'bank'},{label:'Bangladesh · from a PSP', v:2, text:'Tk 2', icon:'card'},{label:'Bangladesh · from an MFS account', v:8.5, text:'Tk 8.50', icon:'phone', hl:true}], note:'Bangladesh figures are GovTec calculations from the fee caps of 0.15%, 0.2% and 0.85% [7]. UPI and Pix are free for individuals [13][14].'},
    {type:'stats', title:'Where the leaders are', items:[{icon:'phone', v:'25.47 bn', l:'UPI payments in India in October 2026', c:1},{icon:'transfer', v:'7.89 bn', l:'Pix payments in Brazil in September 2026', c:2},{icon:'people', v:'38 m', l:'users on West Africa’s PI-SPI a year after launch', c:4}]}]},
  keynums:[
    {v:'25.47 bn',l:'UPI payments in India in October 2026',c:1},
    {v:'7.89 bn',l:'Pix payments in Brazil in September 2026',c:2},
    {v:'38 m',l:'users on West Africa’s PI-SPI, a year after launch',c:4},
    {v:'Tk 201,337 cr',l:'monthly MFS value in Bangladesh, April 2026',c:11},
    {v:'Tk 143.54 cr',l:'daily Bangla QR payments, up from about Tk 28 cr in June 2026',c:18}
  ],
  body:[
    {h:'The short version',p:[
      'Interoperability means a person can pay or send money from any bank, wallet or mobile money account to any other, instantly and cheaply. Countries that achieved it did so with a public switch run or backed by the central bank, a deadline that obliged every provider to join, and transfers that are free or nearly free for individuals.',
      'Bangladesh has a large mobile money market: about 237 million registered MFS accounts at the end of 2024, of which 37.6% were active [23], and monthly MFS value that doubled between July 2023 and April 2026 [11]. Money still moves mostly inside closed networks, but 2026 changed the picture. Bangla QR became compulsory for every merchant on 1 July [16], its daily value rose about fivefold in three months [18], and on 1 November person-to-person payments by QR went live [19]. Governor Md Mostaqur Rahman said in October that charges for interoperable Bangla QR transactions were waived regardless of amount, that average daily volume had risen from Tk 37 crore in the first week of June to about Tk 180 crore in the last week of September, and that about Tk 3,000 crore a day would signal more meaningful adoption [38]. The central bank’s target is that every bank, MFS provider and other financial institution is on an interoperable system by July 2027 [9].'
    ]},
    {h:'What the leaders did',p:[
      'India’s UPI processed 25.47 billion payments worth ₹31.53 lakh crore in October 2026, about 822 million a day [1]. Brazil’s Pix handled 7.89 billion payments worth R$3.81 trillion in September 2026, up 15% in a year [2], and accounted for 55.2% of all payment transactions in Brazil in the first half of 2026 [3]. Both are free for individuals: NPCI says bank-account UPI payments remain free for customers [13], and Brazil’s central bank made Pix free for individuals from launch [14].',
      'West Africa is the newest case. The BCEAO launched PI-SPI on 30 September 2025 with 45 institutions [5]. By October 2026 it connected more than 175 institutions and over 38 million users, and from 2 November 2026 all interoperable person-to-person transfers in the eight WAEMU countries must run through it [4]. Transfers are free up to CFAF 8,000 a day, with fees capped at 0.8% above that [6].'
    ]},
    {h:'Where Bangladesh stands',p:[
      'Bangladesh’s caps on cross-provider transfers are low for bank-originated transfers (0.15%) but high for MFS-originated ones (0.85%, including VAT) [7], which is where most low-income users sit. A sender moving Tk 1,000 from one MFS account to another pays Tk 8.50; in India or Brazil the same transfer is free [7][13][14]. Taking money out is costlier still: MFS cash-out fees run from Tk 12.90 to Tk 18.50 per Tk 1,000 [26].',
      'The country has also been here before. An NPSB interoperability service launched in 2020 was suspended within hours [7]. The Binimoy platform, built for Tk 65 crore and launched in November 2022, attracted only eight banks, three MFS providers and two PSPs before Bangladesh Bank ended it in 2025, citing irregularities and a breach of the agreement behind it [8]. The lesson from both is that technology alone does not create interoperability: the incentives of the largest providers and the pricing for users decide whether people actually switch.'
    ]},
    {h:'Bangla QR: the part that is working',p:[
      'Bangladesh Bank issued the national QR standard, based on the EMV merchant-presented specification, in January 2021 [15], and piloted it in Motijheel, Dhaka, from 18 January 2023 [28]. Adoption stayed voluntary and slow: by the end of 2025 about 9.63 lakh merchants used it, through 46 banks, seven MFS providers and four PSPs [28]. On 1 April 2026 the central bank ordered all providers to replace their own QR codes by 30 June, with penalties of up to Tk 30 lakh [20]; from 1 July one sticker accepts payment from any bank or wallet app [16].',
      'Use jumped. About 39 lakh merchant points now accept Bangla QR, and daily payments rose from about 1 lakh worth Tk 28 crore in June 2026 to nearly 3.5 lakh worth Tk 143.54 crore by late September [18]. Instant crediting of Bangla QR payments had applied to small and marginal merchants since 15 December 2025 [30]. From 1 October 2026 the central bank extended immediate crediting to all Bangla QR payments, removed the 1% minimum merchant fee and set the interchange fee to zero [17][31]; it also told providers that by 31 October every savings and current account holder must be able to pay by scanning Bangla QR in their app [31]. On 1 November it opened person-to-person transfers by Bangla QR: a user scans another person’s code to send money without typing an account number [19][21]. Bangladesh Bank’s directive of 6 August set no separate charge for these transfers: bank-to-bank transfers pay the existing interbank fund transfer charges, and transfers involving MFS or payment service providers pay the rates set for transfers between institutions [37]. Transaction limits had not been published at launch [19].',
      'The fast take-up has side effects. Some merchants have started letting customers withdraw cash through Bangla QR without buying anything, avoiding MFS cash-out fees and undercutting about 2 million agents; in one case Tk 36.4 lakh moved through two banks’ QR codes in five days [26].'
    ]},
    {h:'GovTec’s assessment',p:[
      'Bangladesh has the ingredients that India and Brazil had: a central bank willing to own the switch, open-source infrastructure (Mojaloop), a payments law since 2024 [22] and a deep mobile money base. Bangla QR has now proved the method: a fixed deadline, penalties and lower merchant costs moved the market in three months where years of voluntary adoption had not [16][18][28]. Two things will decide whether the July 2027 target changes behaviour. First, pricing: while sending money from an MFS account costs up to 0.85% [7] and cash-out up to about 1.85% [24], closed networks keep their advantage, so person-to-person QR transfers need to be free or close to free for small amounts, as the BCEAO now does. Second, controls: cash-out through merchants shows that removing fees without limits creates new channels for unrecorded money, so per-merchant limits and monitoring should come with each step. Publishing monthly interoperability data would let everyone see whether it is working.'
    ]}
  ],
  policy:{intro:'Bangladesh now has a dedicated payments law and a run of central bank circulars that push providers towards one interoperable system.',rows:[
    ['Payment and Settlement Systems Act 2024','2024','First dedicated payments law: Bangladesh Bank approval needed to run a payment system or issue e-money; up to five years’ jail or Tk 50 lakh fine for unlicensed operation [22]','Passed by parliament, July 2024 [22]'],
    ['MFS Regulations 2022','2022','Licensing and supervision of mobile financial service providers by Bangladesh Bank’s Payment Systems Department [23]','In force [23]'],
    ['Bangla QR guidelines','2021','National EMV-based QR standard for open-loop, interoperable payments; static QR payments capped at Tk 20,200 [15]','In force [15]'],
    ['NPSB cross-platform transfer circular','Oct 2025','MFS, bank and PSP transfers across providers from 1 Nov 2025; fee caps 0.15% (bank), 0.20% (PSP), 0.85% (MFS) including VAT; receiver pays nothing [7]','In force [7]'],
    ['Bangla QR instant settlement circular','Nov 2025','Payments to small and marginal merchants credited instantly from 15 Dec 2025; other merchants on terms set by providers [30]','In force; widened to all Bangla QR payments from 1 Oct 2026 [31]'],
    ['Bangla QR directive','Apr 2026','All providers to replace proprietary merchant QR codes by 30 June 2026; penalties up to Tk 30 lakh [20]','Complied; mandatory from 1 Jul 2026 [16]'],
    ['Bangla QR pricing and settlement directive','Sep 2026','From 1 Oct: 1% minimum merchant fee removed, interchange set to zero, all Bangla QR payments credited immediately, incentives for payments up to Tk 2,000; by 31 Oct, QR payment from every account holder’s app [17][31]','In force [17]'],
    ['Local Government Division trade licence directive','Sep 2026','Retail businesses and merchants must have a Bangla QR payment facility as a condition for the issue and renewal of trade licences, which enrols them in the Bangla QR network; addressed to city corporations, municipalities and deputy commissioners, and extended to union parishads in 2026 [32][33][34][35]','Builds on an LGD directive of 14 Aug 2025 for city corporations and municipalities that local bodies had not put into effect [35][36]. Reports of the 2026 order differ on dates: a letter of 9 Sep 2026 following a Bangladesh Bank communication of 1 Sep [33][34], or a Bangladesh Bank letter of 1 Oct and a ministry order of 8 Oct [35]; effective date not stated'],['National interoperability target','Nov 2025','All banks, MFS providers, insurers and other institutions on an interoperable system [9]','Target July 2027 [9]']
  ]},
  implementation:{intro:'Most 2025–26 milestones were met on time. The gaps are data and the final, all-institution target.',rows:[
    ['Bangla QR pilot','18 Jan 2023','done','Pilot launched in Motijheel, Dhaka [28]'],
    ['Cross-provider transfers through NPSB','1 Nov 2025','done','Circular issued 12 Oct 2025 with fee caps [7]'],
    ['Inclusive Instant Payment System (Mojaloop)','Nov 2025','done','Launched, per Bangladesh Bank’s Payment Systems Department [10]'],
    ['Instant crediting for small and marginal merchants','15 Dec 2025','done','Circular of 24 Nov 2025 [30]'],
    ['Bangla QR mandatory for all merchants','1 Jul 2026','done','Launched by the governor at a bKash merchant outlet [16]'],
    ['Merchant fee removal and instant settlement','1 Oct 2026','done','Minimum MDR removed, interchange zero, all payments credited immediately [17][31]'],
    ['Bangla QR payment from every bank account app','31 Oct 2026','unclear','Deadline set in the September directive [31]; no compliance data published'],
    ['Person-to-person Bangla QR','1 Nov 2026','done','Live; no separate person-to-person charge, with existing interbank fund transfer (IBFT) charges applying to bank-to-bank transfers [37]; limits not yet published [19]'],
    ['Limits on merchant cash-out misuse','Not set','not started','Officials considering transaction limits on merchants [26]'],
    ['All financial institutions interoperable','Jul 2027','unclear','Target set [9]; no monthly interoperability data published [11]']
  ]},
  economics:{figures:[
    {v:'Tk 20,000 cr',l:'yearly cost of printing and managing cash, per a former governor',c:10},
    {v:'Tk 65 cr',l:'cost of the Binimoy platform, ended in 2025',c:8},
    {v:'Tk 100 cr',l:'central bank fund to subsidise merchant fees for small merchants',c:29},
    {v:'Tk 12.90–18.50',l:'MFS cash-out fee per Tk 1,000',c:26}
  ],p:[
    'Scale. Mobile financial services moved about Tk 2 lakh crore a month by April 2026 [11]. Bangla QR, at Tk 143.54 crore a day [18], is roughly Tk 4,300 crore a month (GovTec calculation), or about 2% of MFS value: fast-growing, but still a small share of digital money flows.',
    'Who pays. Under the old 1% minimum merchant fee, a grocery taking Tk 10,000 a day lost about Tk 3,000 a month [27], and consumer groups asked for a cap of 0.25% [25]. Since October the merchant fee floor and interchange are gone; Bangladesh Bank now pays incentives of 0.10% to acquirers and 0.20% to issuers on payments up to Tk 2,000 [17], backed by a Tk 100 crore fund [29]. For users, an MFS-to-MFS transfer of Tk 1,000 costs Tk 8.50 [7], and in an iDEA survey 90.9% of bKash users rated cash-out charges high or very high [24].',
    'Value for money. Binimoy cost Tk 65 crore and was closed with low use [8]. Bangla QR, with a modest subsidy fund and a mandate, multiplied daily value about five times in three months [18][29]. If wider digital payments cut even a tenth of the Tk 20,000 crore yearly cash-handling cost [10], the saving would be about Tk 2,000 crore a year (GovTec illustration), many times the public money spent so far. The main economic risk is leakage: merchant cash-outs move money outside agent controls and could feed informal hundi channels [26], at a time when remittances are about 6% of GDP [10].'
  ]},
  charts:[
    {type:'bar',title:'Bangla QR took off once it became compulsory',sub:'Average daily Bangla QR payments, Tk crore',fmt:'dec',
     rows:[['June 2026 (before the mandate)',28,''],['Late September 2026 (after 1 July mandate)',143.54,'hl']],c:[18]},
    {type:'bar',title:'What an individual pays to send money across providers',sub:'Maximum fee on a person-to-person transfer, % of amount. Lower is better.',fmt:'pct',
     rows:[['India · UPI (consumers)',0,''],['Brazil · Pix (individuals)',0,''],['West Africa · PI-SPI (up to CFAF 8,000/day)',0,''],['West Africa · PI-SPI (above daily allowance)',0.8,''],['Bangladesh · from a bank account',0.15,'hl'],['Bangladesh · from a PSP',0.20,'hl'],['Bangladesh · from an MFS account',0.85,'hl']],
     c:[6,7,13,14]},
    {type:'bar',title:'West Africa’s switch grew fast once the central bank set a deadline',sub:'Institutions connected to PI-SPI',fmt:'int',
     rows:[['Launch, 30 Sep 2025',45,''],['20 Jul 2026',80,''],['Oct 2026',175,'hl']],c:[4,5]},
    {type:'group',title:'Inside Bangladesh: digital payments are growing, led by internet banking',sub:'Monthly value, Tk crore',fmt:'int',series:['July 2023','April 2026'],
     rows:[['Mobile financial services',[98307,201337]],['Internet banking',[46243,158917]]],c:[11]}
  ],
  timeline:{title:'Bangladesh’s road to interoperable payments',items:[
    ['2020','NPSB interoperability between providers launched and suspended within hours',7],
    ['Jan 2021','Bangla QR national QR standard issued',15],
    ['Nov 2022','Binimoy platform launched (Tk 65 crore)',8],
    ['18 Jan 2023','Bangla QR pilot in Motijheel, Dhaka',28],
    ['Jul 2024','Parliament passes the Payment and Settlement Systems Bill',22],
    ['Aug 2025','Bangladesh Bank ends Binimoy, citing irregularities',8],
    ['1 Nov 2025','Cross-platform MFS, bank and PSP transfers via NPSB, with fee caps',7],
    ['Nov 2025','Mojaloop-based Inclusive Instant Payment System launched',10],
    ['15 Dec 2025','Instant crediting of Bangla QR payments to small merchants',30],
    ['1 Jul 2026','Bangla QR mandatory for all merchants',16],
    ['1 Oct 2026','Minimum merchant fee removed; instant settlement for all Bangla QR payments',31],
    ['1 Nov 2026','Person-to-person transfers by Bangla QR go live',19],
    ['Jul 2027','Target: all financial institutions interoperable',9]
  ]},
  impact:[
    {who:'Small merchants',dir:'+',size:'High',text:'One Bangla QR sticker replaces several provider codes and a POS machine; the 1% minimum fee is gone and money arrives instantly [16][17].'},
    {who:'Low-income users',dir:'+',size:'High',text:'Can pay anyone regardless of provider; gains are largest if MFS-originated fees fall towards zero [7][24].'},
    {who:'Large MFS providers',dir:'±',size:'High',text:'Lose the lock-in of closed networks but gain volume and access to bank customers; the main source of resistance in past attempts [8].'},
    {who:'MFS agents',dir:'−',size:'Medium',text:'About 2 million agents risk losing cash-out business to merchants offering QR withdrawals [26].'},
    {who:'Banks and PSPs',dir:'+',size:'Medium',text:'Low caps (0.15–0.20%) make them competitive for transfers into wallets for the first time [7].'},
    {who:'Government and central bank',dir:'+',size:'High',text:'Less cash to print and manage, against a cash-handling bill of about Tk 20,000 crore a year [10].'},
    {who:'Migrant families',dir:'+',size:'Medium',text:'An instant domestic leg makes formal remittance channels more attractive than hundi [10].'},
    {who:'Financial integrity',dir:'−',size:'Medium',text:'Faster payments and merchant cash-outs open new fraud and laundering routes; IIPS plans fraud screening with the Tazama toolkit [10][26].'}
  ],
  voices:[
    {who:'Md Mostaqur Rahman, Governor, Bangladesh Bank',group:'Government',stance:'support',view:'Launched mandatory Bangla QR as a step towards a cashless society and set up a Tk 100 crore fund to help small merchants adopt it.',c:29},
    {who:'Arief Hossain Khan, spokesperson, Bangladesh Bank',group:'Government',stance:'support',view:'Says person-to-person QR transfers will cut errors from mistyped account details because users no longer re-enter recipient information.',c:21},
    {who:'Rashed Al Mahmud Titumir, Prime Minister’s Adviser on Economy and Planning',group:'Government',stance:'support',view:'Says the government wants to implement a “One Citizen, One ID, One Digital Wallet” system gradually.',c:28},
    {who:'Rashedul Hasan, shopkeeper, Dilkusha, Dhaka',group:'Users',stance:'support',view:'Previously only bKash users could pay him digitally; with one code for all apps he hopes his sales will rise.',c:28},
    {who:'Mohiuddin Ahmed, President, Bangladesh Mobile Phone Consumers’ Association',group:'Civil society',stance:'concern',view:'“Imposing extra charges on digital transactions can never wean people off cash”; asked for merchant fees of at most 0.25%.',c:25},
    {who:'KAS Murshid, former director general, BIDS',group:'Expert',stance:'concern',view:'Argues the mandate and fee withdrawal were rushed, pushing some merchants into the cash-withdrawal business.',c:26},
    {who:'Mohammad Ali, Managing Director, Pubali Bank',group:'Industry',stance:'mixed',view:'Expects QR to replace card payments quickly, but warns merchant cash-outs must be stopped or hundi will grow.',c:26},
    {who:'Md Emdadul Haque, CFO and commentator',group:'Expert',stance:'mixed',view:'Merchants’ worries about fees, tax scrutiny, settlement and data use mean trust matters as much as technology.',c:27}
  ],
  world:{title:'Similar systems around the world',cols:['System','Run by','Launched','Latest scale','Fee for individuals'],
    rows:[
      ['UPI, India','NPCI (central bank–promoted)','2016','25.47 bn payments, Oct 2026 [1]','Free for bank-account payments [13]'],
      ['Pix, Brazil','Banco Central do Brasil','Nov 2020','7.89 bn payments, Sep 2026; 55.2% of all transactions [2][3]','Free [14]'],
      ['PI-SPI, WAEMU (8 countries)','BCEAO','30 Sep 2025','175+ institutions, 38 m users, Oct 2026 [4]','Free to CFAF 8,000/day, then ≤0.8% [6]'],
      ['Kenya','Central Bank of Kenya','Draft law','Draft National Payment System Bill 2026 adds interoperability and open-finance rules [12]','Not yet set'],
      ['IIPS, NPSB and Bangla QR, Bangladesh','Bangladesh Bank','2021–2026','39 lakh QR merchant points; full interoperability targeted Jul 2027 [9][18]','0.15–0.85% cap on transfers [7]']
    ]},
  home:{title:'Inside Bangladesh: earlier and parallel efforts',cols:['Initiative','Lead','Period','What happened'],
    rows:[
      ['NPSB interoperability (first attempt)','Bangladesh Bank','2020','Suspended within hours of launch [7]'],
      ['Binimoy','ICT Division (IDEA), run by Bangladesh Bank','Nov 2022 – 2025','Low uptake; ended over irregularities and unpaid support [8]'],
      ['NPSB cross-platform transfers','Bangladesh Bank','From 1 Nov 2025','MFS, bank and PSP transfers with fee caps; sender pays [7]'],
      ['Inclusive Instant Payment System (IIPS)','Bangladesh Bank, Mojaloop, Gates Foundation support','From Nov 2025','Feature-phone access, simpler accounts, fraud screening; to connect MFIs later [10]'],
      ['Bangla QR (merchant payments)','Bangladesh Bank, via NPSB','Pilot Jan 2023; mandatory 1 Jul 2026','9.63 lakh merchants by end-2025; 39 lakh merchant points by Sep 2026 [18][28]'],
      ['Bangla QR person-to-person','Bangladesh Bank','From 1 Nov 2026','Scan a person’s code to pay across banks and wallets; no separate person-to-person charge, with existing interbank fund transfer (IBFT) charges applying to bank-to-bank transfers [37]; limits not yet published [19]']
    ]},
  watch:[
    'The transaction limits Bangladesh Bank sets for person-to-person Bangla QR transfers, and what the existing interbank transfer charges mean in practice compared with the 0.85% cap on MFS-originated transfers.',
    'Limits on merchant cash-outs through Bangla QR, and whether they slow genuine merchant adoption [26].',
    'Whether the largest MFS providers are required to route person-to-person transfers through IIPS, and by when.',
    'Monthly interoperable transaction data: Bangladesh Bank does not yet publish it separately, which makes progress hard to track.',
    'Kenya’s National Payment System Bill, the next big mobile money market to legislate interoperability [12].'
  ],
  sources:[
    ['UPI recorded 25.47 billion transactions, ₹31.53 lakh crore value in October (NPCI data)','NewsBytes, 1 Nov 2026','https://www.newsbytesapp.com/news/business/upi-recorded-2547-billion-transactions-rs3153lcr-value-in-october/tldr'],
    ['Pix movimenta R$ 3,81 trilhões em setembro, maior valor mensal da série (BCB data)','Carta Circular, 20 Oct 2026','https://www.cartacircular.com/pix-setembro-2026-recorde-valor-mensal/'],
    ['Pix concentra 55% das transações realizadas no Brasil, diz Banco Central','Metrópoles, 27 Oct 2026','https://www.metropoles.com/brasil/pix-concentra-55-das-transacoes-realizadas-no-brasil-diz-banco-central'],
    ['The end of closed mobile money networks in West Africa','TechAfrica News, 26 Oct 2026','https://techafricanews.com/2026/10/26/89825/'],
    ['BCEAO: PI-SPI surpasses 30 million users','Financial Afrik, 23 Jul 2026','https://www.financialafrik.com/en/2026/07/23/bceao-pi-spi-surpasses-30-million-users-and-accelerates-financial-inclusion-in-the-uemoa/'],
    ['BCEAO eases mobile money rules, gives operators more freedom to invest customer funds','Ecofin Agency, 12 Oct 2026','https://www.ecofinagency.com/news-finances/1210-59674-bceao-eases-mobile-money-rules-gives-operators-more-freedom-to-invest-customer-funds'],
    ['Cross-platform MFS transfers from Nov','The Daily Star, 13 Oct 2025','https://www.thedailystar.net/business/news/cross-platform-mfs-transfers-nov-4008981'],
    ['BB suspends Binimoy over irregularities','The Daily Star, 3 Aug 2025','https://www.thedailystar.net/business/news/bb-suspends-binimoy-over-irregularities-3954916'],
    ['Bangladesh Bank targets fully digital transactions by July 2027','The Daily Star, 24 Nov 2025','https://www.thedailystar.net/business/news/bangladesh-bank-targets-fully-digital-transactions-july-2027-4042431'],
    ['Cash management costs BB Tk 200b a year, digital push a must: Mansur','The Financial Express, 23 Jul 2026','https://thefinancialexpress.com.bd/economy/cash-management-costs-bb-tk-200b-a-year-digital-push-a-must-mansur'],
    ['What Bangladesh’s payment surge does and does not tell us','The Daily Star, 10 Oct 2026','https://www.thedailystar.net/business/news/what-bangladeshs-payment-surge-does-and-does-not-tell-us-4295156'],
    ['Draft National Payment System Bill, 2026 gives CBK stronger powers over mobile money','Dawan Africa, 12 Oct 2026','https://www.dawan.africa/news/draft-national-payment-system-bill-2026-gives-cbk-stronger-powers-over-mobile-money-wallets-and-fintechs'],
    ['NPCI clarifies that customers won’t be charged for UPI transactions','The News Minute, 29 Mar 2023','https://www.thenewsminute.com/money/npci-clarifies-customers-wont-be-charged-upi-transactions-175237'],
    ['Central Bank regulates tariff collection under Pix (free for individuals)','Felsberg Advogados, 26 Oct 2020','https://www.felsberg.com.br/en/central-bank-regulates-tariff-collection-and-rediscount-line-under-pix/'],
    ['Central bank issues guidelines on “Bangla QR” payments','The Financial Express, 7 Jan 2021','https://old.thefinancialexpress.com.bd/trade/central-bank-issues-guidelines-on-bangla-qr-payments-1609991144'],
    ['BB launches Bangla QR to drive cashless economy','UNB, 2 Jul 2026','https://unb.com.bd/category/business/bb-launches-bangla-qr-to-drive-cashless-economy/189653'],
    ['Bangla QR payments to get cheaper, faster for merchants','The Daily Star, 1 Oct 2026','https://www.thedailystar.net/business/economy/news/bangla-qr-payments-get-cheaper-faster-merchants-4287316'],
    ['Bangla QR transactions surge nearly fivefold to Tk 143.54cr daily: BB','UNB, 30 Sep 2026','https://unb.com.bd/category/Business/bangla-qr-transactions-surge-nearly-fivefold-to-tk-14354cr-daily-bb/196633'],
    ['Bangladesh Bank launches QR-based P2P payment service','The Business Standard, 1 Nov 2026','https://www.tbsnews.net/economy/banking/bangladesh-bank-launches-qr-based-p2p-payment-service-1589731'],
    ['What is Bangla QR?','The Daily Star, 2 Apr 2026','https://www.thedailystar.net/business/news/what-bangla-qr-4141941'],
    ['BB set to introduce person-to-person money transfer through Bangla QR','The Financial Express, 14 Aug 2026','https://thefinancialexpress.com.bd/trade/bb-set-to-introduce-person-to-person-money-transfer-through-bangla-qr'],
    ['JS passes payment and settlement system bill','The Daily Star, 2 Jul 2024','https://www.thedailystar.net/news/bangladesh/politics/news/js-passes-payment-and-settlement-system-bill-3647316'],
    ['Governance challenges in the mobile financial services sector in Bangladesh','Transparency International Bangladesh, 27 May 2025','https://www.ti-bangladesh.org/en/articles/research/7261'],
    ['Analysis of cost and pricing of MFS in Bangladesh','iDEA Foundation','https://idea-bd.org/article-publication/analysis-of-cost-and-pricing-of-mfs-in-bangladesh'],
    ['Scrap Bangla QR service charge to build cashless Bangladesh: BMPCA','The Financial Express, 12 Jul 2026','https://thefinancialexpress.com.bd/trade/scrap-bangla-qr-service-charge-to-build-cashless-bangladesh-bmpca'],
    ['Misuse of Bangla QR: merchants illegally offering cash-out services, 2m agents at risk','Prothom Alo, 15 Sep 2026','https://en.prothomalo.com/business/local/8mljzomg86'],
    ['Trust is the missing link to Bangla QR’s success','The Daily Star, 11 Aug 2026','https://www.thedailystar.net/opinion/views/news/trust-the-missing-link-bangla-qrs-success-4244856'],
    ['Mandatory Bangla QR code marks new phase in Bangladesh’s digital payments','Prothom Alo, 3 Jul 2026','https://en.prothomalo.com/business/local/h5dlqaen8x'],
    ['BB sets Tk100cr to boost Bangla QR use','The New Nation, 9 Aug 2026','https://dailynewnation.com/news/848095'],
    ['BB asks to ensure instant settlement for Bangla QR code-based transactions','BSS, 24 Nov 2025','https://www.bssnews.net/business/335351'],
    ['Bangla QR payments to reach merchants instantly from Oct 1','The Daily Star, 18 Sep 2026','https://www.thedailystar.net/business/economy/news/bangla-qr-payments-reach-merchants-instantly-oct-1-4275841'],['Mandatory Bangla QR required for trade licences','Dhaka Tribune, 6 Sep 2026','https://www.dhakatribune.com/business/419203/mandatory-bangla-qr-required-for-trade-licences'],
    ['Bangla QR made mandatory for retail business licence issuance, renewal','The Financial Express, 8 Oct 2026','https://thefinancialexpress.com.bd/home/bangla-qr-made-mandatory-for-retail-business-licence-issuance-renewal'],
    ['Bangla QR made mandatory for retail business licences','The Business Standard, 8 Oct 2026','https://www.tbsnews.net/economy/banking/bangla-qr-made-mandatory-retail-business-licences-1566651'],
    ['ব্যবসাপ্রতিষ্ঠানের ট্রেড লাইসেন্সে বাধ্যতামূলক হচ্ছে ‘বাংলা কিউআর’ (Bangla QR becomes mandatory for business trade licences)','Prothom Alo, 9 Oct 2026','https://www.prothomalo.com/business/hz6xxd6ono'],
    ['Every trade licence will now require a cashless transaction option, ‘Bangla QR’','The Business Standard, 12 Oct 2025','https://www.tbsnews.net/economy/every-trade-licence-will-now-require-cashless-transaction-option-bangla-qr-1258381'],
    ['Person-to-person payments coming via Bangla QR; BB orders all apps to be ready by 31 Oct','The Business Standard, 13 Aug 2026','https://www.tbsnews.net/economy/banking/person-person-payments-coming-bangla-qr-bb-orders-all-apps-be-ready-31-oct-1513811'],
    ['BB governor: P2P Bangla QR payments to launch in November','Dhaka Tribune, 10 Oct 2026','https://www.dhakatribune.com/business/421756/bb-governor-p2p-bangla-qr-payments-to-launch-in']
  ],
  related:['n25','n19']
},
{
  id:'a2', theme:'sec', sector:'Health', region:'Asia-Pacific', country:'bangladesh', date:'2 Nov 2026', updated:'9 Nov 2026', readMins:14,
  kicker:'Health tech · Bangladesh in global context',
  title:'A health card for 200 million people: what Bangladesh can learn from India, the UK and Singapore',
  standfirst:'Bangladesh has promised every citizen an e-health card by 2028, linked to a national health database, and has doubled its health budget. Other countries show that the card is the easy part. Linking records, getting hospitals to use them, paying for it and protecting the data take years.',
  infographic:{title:'Bangladesh’s e-health card: plans ahead of delivery', sub:'A card for every citizen is promised for 2028; the first district rollout has slipped.', blocks:[
    {type:'iconArray', title:'Who pays for health care', pct:79, icon:'coin', big:'~79%', label:'of Bangladesh’s health spending is paid out of pocket by patients and families', c:12, legend:['Out of pocket','Other sources']},
    {type:'flow', title:'From pilot to promise', steps:[
      {date:'Nov 2015', status:'done', icon:'health', label:'Shared Health Record pilot in Kaliganj', c:[10]},
      {date:'Mar 2016', status:'done', icon:'health', label:'Extended to Gazipur district', c:[10]},
      {date:'Jun 2026', status:'delayed', icon:'card', label:'e-Health Card in five districts', c:[13,1,3]},
      {date:'Oct 2026', status:'planned', icon:'data', label:'National health database and app booking unveiled, with no budget or timetable', c:[1]},
      {date:'2027', status:'unclear', icon:'server', label:'Electronic health records in all public facilities', c:[15]},
      {date:'2028', status:'target', icon:'id', label:'e-Health Card for every citizen', c:[2]}]},
    {type:'stats', title:'What scale looks like elsewhere', items:[{icon:'id', v:'93 cr+', l:'ABHA health accounts in India, linked to 104 crore records', c:4},{icon:'phone', v:'16.7 m', l:'people used England’s NHS App in September 2026', c:5},{icon:'people', v:'~200 m', l:'people the planned Bangladesh health database would cover', c:1}]}]},
  keynums:[
    {v:'~200 m',l:'people the planned Bangladesh health database would cover',c:1},
    {v:'2028',l:'target for an e-health card for every Bangladeshi citizen',c:2},
    {v:'~79%',l:'share of Bangladesh’s health spending paid out of pocket',c:12},
    {v:'93 cr+',l:'ABHA health accounts in India, linked to 104 crore records',c:4},
    {v:'16.7 m',l:'people used England’s NHS App in September 2026',c:5}
  ],
  body:[
    {h:'The short version',p:[
      'On 18 October 2026, State Minister for Health Dr M A Muhit set out plans for a universal e-health card and a national health database for nearly 200 million people, linking consultations, prescriptions, medicine purchases and test results [1]. The government’s stated target is a card for every citizen by 2028 [2], starting in five districts: Khulna, Noakhali, Bogura, Sirajganj and Narsingdi [3]. The health budget for 2026–27 nearly doubled to Tk 69,409 crore, crossing 1% of GDP for the first time [11], but no budget line or rollout schedule for the card has been published [1][11]. A revised project proposal now before the Planning Commission puts the pilot at Tk 493.88 crore, nearly three times the earlier Tk 168.16 crore, and adds a sixth district, Jhalakathi, for July 2026 to December 2028 [21].'
    ]},
    {h:'What others did',p:[
      'India built a health ID first and records later. The Ayushman Bharat Digital Mission was approved in February 2022 with Rs 1,600 crore for five years [16]; it now has more than 93 crore ABHA accounts and over 104 crore linked health records, and its “scan and share” queue service issued over 23 crore tokens and cut hospital registration waits from about an hour to a few minutes [4]. The scale came from linking the ID to services people already used.',
      'England took the opposite route: a single app on top of existing records. The NHS App had 16.7 million users in September 2026, up 24% in a year, and 6.3 million people used it to order repeat prescriptions that month [5]. A single patient record joining hospital, GP and social care data is due in the app by 2028 under the NHS Modernisation Bill, announced on 11 May 2026 [6][17].',
      'Singapore and Thailand are cutting app sprawl. Singapore is merging four public health apps into an enhanced HealthHub app by November 2026, with the old apps switched off by February 2027 [7]. Thailand announced in 2025 that its Mor Prom+ “super app” would replace more than 50 separate government health apps [8]. In Africa, AU member states validated a continental health data governance framework in October 2026 [9].'
    ]},
    {h:'Where Bangladesh stands',p:[
      'Bangladesh is not starting from zero. The Directorate General of Health Services piloted a Shared Health Record on the open-source OpenHIE and OpenMRS (Bahmni) stack in Kaliganj from November 2015 and in Gazipur district from 2016 [10]. The Bangladesh Digital Health Strategy 2023–2027 already calls for a health ID linked to the national ID, a health information exchange and electronic health records in all public facilities by 2027 [15]. What has been missing is a single identifier used across public and private providers, and the instruction to use it. The e-health card can supply the identifier; the five-district rollout is meant to link cardholders to electronic referral and patient management systems [3].',
      'The money context matters. About 79% of health spending in Bangladesh is paid by households out of pocket [12], so anything that cuts repeat tests, lost records and unnecessary visits has a direct value for families. But the health ministry has a weak record of spending its development budget, which experts say could limit the gains from the larger allocation [11][12].'
    ]},
    {h:'GovTec’s assessment',p:[
      'The international evidence points to four conditions. First, make the record useful on day one: India’s scan-and-share and England’s prescription ordering drove use because they saved patients time [4][5]. Second, build on what exists: the Shared Health Record pilots, the digital health strategy and the national ID give Bangladesh a head start that a card-first approach could waste [10][15]. Third, link the card to money: as health researchers argue, a card that only stores records changes little for a family paying most costs out of pocket, while a card linked to cashless care or insurance changes behaviour [12][13]. Fourth, protect the data before it is pooled: a database of 200 million health records is a high-value target, as Moldova’s October 2026 e-government breach showed for linked registries [20]. A published budget, a rollout timetable and clear access rules under the 2025 data protection ordinance [19] would turn the 2028 promise into a plan.'
    ]}
  ],
  policy:{intro:'Bangladesh has a digital health strategy and a new data protection law, but no health-specific data law and no published plan for the e-health card.',rows:[
    ['Bangladesh Digital Health Strategy 2023–2027','2023','Six pillars; health ID linked to the national ID; health information exchange; EHRs in all public facilities and telehealth in 80% of upazilas by 2027 [15]','In effect until 2027 [15]'],
    ['Personal Data Protection Ordinance 2025','2025','National personal data protection law (Ordinance No. 61 of 2025), relevant to who may access pooled health records [19]','Issued 2025 [19]'],
    ['Health Protection Act','2014 draft','Draft health protection law from 2014, never enacted; commentators urge it be revisited alongside the card [14]','Draft [14]'],
    ['e-Health Card programme','2026','Cards for all citizens by 2028 through a technical assistance project, starting in five districts [2][3]','Revised proposal of Tk 493.88 crore for six districts under Planning Commission review (Nov 2026) [3][21]'],
    ['India: Ayushman Bharat Digital Mission','2022','National health ID and record-linking system run by the National Health Authority; Rs 1,600 crore for five years [16]','Operating [4]'],
    ['UK: NHS Modernisation Bill','2026','Statutory duty to share patient information; single patient record in the NHS App [17]','Before Parliament [6][17]'],
    ['African Union: Continental Health Data Governance Framework','2026','Common rules and federated cross-border health data sharing [9]','Validated Oct 2026; AU process in 2027 [9]']
  ]},
  implementation:{intro:'Planning is ahead of delivery: the card has slipped from its first target date and no rollout has been reported.',rows:[
    ['Shared Health Record pilot','Nov 2015','done','Kaliganj sub-district [10]'],
    ['Shared Health Record extended','Mar 2016','done','Gazipur district [10]'],
    ['e-Health Card in five districts','June 2026 target','delayed','June rollout was planned [13]; project still awaiting approval and no timetable published [1][3]; revised proposal for July 2026–December 2028 under Planning Commission review in November 2026 [21]'],
    ['National health database, app booking and medicine tracking','Unveiled 18 Oct 2026','not started','Plans announced; no budget or timetable [1]'],
    ['EHRs in all public facilities','2027','unclear','Strategy target [15]; no progress report found'],
    ['e-Health Card for every citizen','2028','not started','Government target [2]']
  ]},
  economics:{figures:[
    {v:'Tk 493.88 cr',l:'revised cost of the six-district e-health pilot, up from Tk 168.16 cr',c:21},
    {v:'Tk 165.15 cr',l:'proposed ADB loan; the government would pay Tk 328.73 cr',c:21},
    {v:'Tk 69,409 cr',l:'total health budget 2026–27, 1.01% of GDP',c:11},
    {v:'Tk 23,522 cr',l:'block allocation in the health development budget',c:11},
    {v:'Rs 1,600 cr',l:'India’s five-year budget for its digital health mission',c:16},
    {v:'£14 bn',l:'yearly outpatient spending England aims to reduce with joined-up records and digital advice',c:17}
  ],p:[
    'Funding. Bangladesh’s 2026–27 health budget of Tk 69,409 crore includes a Tk 23,522 crore block allocation in the development budget [11], which could fund the card, but no specific allocation has been published [11][14]. The card is to be delivered through a technical assistance project [2]. A revised proposal before the Planning Commission puts the pilot at Tk 493.88 crore: Tk 328.73 crore from the government and an ADB loan of Tk 165.15 crore, to equip 881 facilities and 9,040 field workers in six districts; DGHS says it would reach 1.64 crore citizens [21]. That is about Tk 301 per targeted citizen (GovTec calculation). The cost nearly tripled from Tk 168.16 crore when the pilot grew from Khulna alone to six districts, and the Planning Commission has asked for the card’s unit cost, distribution cost and sustainability [21].',
    'Benchmarks. India budgeted Rs 1,600 crore over five years for its digital health mission [16] and has created more than 93 crore health accounts [4], roughly Rs 17 per account (GovTec calculation). England is pairing its single patient record with digital advice to cut into £14 billion a year of outpatient costs [17]. Both show that the core digital layer is cheap compared with the health spending it can make more efficient.',
    'Who pays and who gains. With about 79% of spending out of pocket [12], households bear most of the cost of duplicate tests and lost records today, so they would gain most from a working shared record. Researchers argue the card delivers its real economic value only if it is linked to cashless or insured care for poor families [13]. The main fiscal risk is under-spending: experts warn that the ministry’s weak record in using its development budget, and corruption and delays in hospitals, could leave the money unspent or wasted [11][12].'
  ]},
  charts:[
    {type:'bar',title:'India: scale built on one health identifier',sub:'Crore (10 million), as of mid-2026',fmt:'dec',
     rows:[['Health records linked',104,'hl'],['ABHA accounts',93,''],['Scan-and-share tokens issued',23.21,'']],c:[4]},
    {type:'bar',title:'England: what a mature national health app does in a month',sub:'Millions, September 2026',fmt:'dec',
     rows:[['People using the NHS App',16.7,'hl'],['Repeat prescriptions ordered',7.8,''],['People ordering prescriptions',6.3,'']],c:[5]},
    {type:'bar',title:'Cutting app sprawl',sub:'Separate public health apps being merged into one',fmt:'int',
     rows:[['Thailand · Mor Prom+',50,''],['Singapore · HealthHub',4,'']],c:[7,8]}
  ],
  timeline:{title:'Bangladesh’s road to a national health record',items:[
    ['Nov 2015','Shared Health Record pilot in Kaliganj on OpenHIE and OpenMRS',10],
    ['Mar 2016','Pilot extended to Gazipur district',10],
    ['2023','Bangladesh Digital Health Strategy 2023–2027 adopted',15],
    ['Apr 2026','Prime Minister announces e-health cards in five districts within the 180-day programme',3],
    ['Jun 2026','Health Minister tells Parliament: e-health cards for all citizens by 2028; health budget nearly doubles',2],
    ['18 Oct 2026','National health database, app-based appointments and medicine tracking unveiled',1],
    ['2027','Strategy target: electronic health records in all public facilities',15],
    ['2028','Target: every citizen holds an e-health card',2]
  ]},
  impact:[
    {who:'Patients and families',dir:'+',size:'High',text:'Records follow the patient between facilities, cutting repeat tests in a system where about 79% of costs are paid out of pocket [1][12].'},
    {who:'Public hospitals',dir:'±',size:'High',text:'Digital medicine tracking can curb leakage, but staff need devices, connectivity and training, and spending capacity is weak [1][11].'},
    {who:'Doctors and health workers',dir:'±',size:'Medium',text:'Better history at the point of care, more data entry; 100,000 health workers are to be recruited [2].'},
    {who:'Private providers',dir:'±',size:'Medium',text:'Value depends on whether private clinics and pharmacies are required to connect to the national database.'},
    {who:'Privacy and security',dir:'−',size:'High',text:'A national record for ~200 million people is a prime target; access rules under the 2025 data protection ordinance must come first [19][20].'},
    {who:'People without phones or IDs',dir:'−',size:'Medium',text:'App-based booking can exclude the poorest unless assisted channels remain [1].'}
  ],
  voices:[
    {who:'Prof Foara Tasmim, Additional Director General (Planning and Development), DGHS',group:'Government',stance:'support',view:'Said the cost rose because the pilot grew from one district to six, “not a higher budget for any single component”.',c:21},
    {who:'Dr M A Muhit, State Minister for Health and Family Welfare',group:'Government',stance:'support',view:'Unveiled a universal e-health card and a national database linking consultations, prescriptions, medicine purchases and tests.',c:1},
    {who:'Sardar Md Sakhawat Husain, Health and Family Welfare Minister',group:'Government',stance:'support',view:'Told Parliament the target is e-health cards for all citizens by 2028 through a technical assistance project.',c:2},
    {who:'Dr Imrul Mohammad Sifat, Bangladesh Health Watch and BRAC JPGSPH',group:'Expert',stance:'mixed',view:'The card should not be a “digital flash drive for medical records” but should guarantee cashless care for poor families.',c:13},
    {who:'Prof Shafiun Nahin Shimul, Institute of Health Economics, Dhaka University',group:'Expert',stance:'concern',view:'Warns the health ministry’s poor record of spending its development budget could limit gains from the bigger allocation.',c:11},
    {who:'Prof Syed Abdul Hamid, Institute of Health Economics, Dhaka University',group:'Expert',stance:'concern',view:'More money will not improve outcomes without tackling corruption, political interference and bureaucratic delays.',c:12},
    {who:'Pratik Ejaz, President, Bangladesh Health Reporters Forum',group:'Civil society',stance:'concern',view:'Administrative inefficiency means significant health funds go unspent each year; calls for better planning capacity.',c:12},
    {who:'Farjana Yesmin, researcher in trustworthy AI for healthcare',group:'Expert',stance:'mixed',view:'Build governance first: impact assessments and testing of any AI linked to the card on Bangladeshi patients, in Bangla.',c:14},
    {who:'Dr Jean Kaseya, Director-General, Africa CDC',group:'Development partner',stance:'support',view:'“Health sovereignty begins with owning, protecting and using our own data.”',c:18},
    {who:'Karin Smyth, UK health minister',group:'Government',stance:'support',view:'Says England’s single patient record will give patients “real control” over their care.',c:17}
  ],
  world:{title:'Similar programmes around the world',cols:['Country','Programme','Approach','Status and cost'],
    rows:[
      ['India','Ayushman Bharat Digital Mission (ABHA)','Health ID first, records linked to it','93 cr+ accounts, 104 cr records; Rs 1,600 cr over five years [4][16]'],
      ['United Kingdom (England)','NHS App and Single Patient Record','App on existing records; joined record by law','16.7 m monthly users; record in app by 2028 [5][17]'],
      ['Singapore','Enhanced HealthHub','Merge cluster apps into one national app','4 apps merged by Nov 2026 [7]'],
      ['Thailand','Mor Prom+','Super app replacing many ministry apps','50+ apps to be consolidated (announced 2025) [8]'],
      ['African Union','Continental Health Data Governance Framework','Common rules, federated cross-border sharing','Validated Oct 2026; AU process in 2027 [9]'],
      ['Bangladesh','e-Health Card and national health database','Card and database together','5 districts first; all citizens by 2028; budget not published [1][2][3]']
    ]},
  home:{title:'Inside Bangladesh: earlier and parallel efforts',cols:['Initiative','Lead','Period','What happened'],
    rows:[
      ['Shared Health Record pilot','DGHS, with Thoughtworks','2015–2016 onwards','OpenHIE/OpenMRS record piloted in Kaliganj and Gazipur [10]'],
      ['Bangladesh Digital Health Strategy','Ministry of Health and Family Welfare','2023–2027','Health ID, information exchange, EHRs in all public facilities by 2027 [15]'],
      ['e-Health Card, five districts','Government 180-day programme','Announced Apr 2026','Khulna, Noakhali, Bogura, Sirajganj, Narsingdi; project awaiting approval [3]; the revised plan adds Jhalakathi (Nov 2026) [21]'],
      ['e-Health Card for all','Ministry of Health and Family Welfare','Target 2028','Through a technical assistance project [2]'],
      ['National health database and app','Ministry of Health, with WHO','Unveiled Oct 2026','Links consultations, prescriptions, purchases and tests [1]']
    ]},
  watch:[
    'Approval of the revised six-district proposal (Tk 493.88 crore, part-financed by an ADB loan) by the Planning Commission and ECNEC [21].',
    'Whether the card is linked to cashless or insured care for poor families, as researchers propose [13].',
    'Whether private hospitals, diagnostic centres and pharmacies are required to connect.',
    'Rules on who can access records under the Personal Data Protection Ordinance 2025 [19].',
    'How much of the 2026–27 health development budget is actually spent by June 2027 [11].'
  ],
  sources:[
    ['From paper prescriptions to digital care: a new hope for Bangladesh','The Daily Star, 25 Oct 2026','https://www.thedailystar.net/health/news/paper-prescriptions-digital-care-new-hope-bangladesh-4306636'],
    ['Every citizen to get e-health cards by 2028: Health Minister','UNB, 10 Jun 2026','https://unb.com.bd/category/Bangladesh/every-citizen-to-get-e-health-cards-by-2028-health-minister/187860'],
    ['Govt plans to roll out e-health cards in 5 districts: PM','The Business Standard, 15 Apr 2026','https://www.tbsnews.net/bangladesh/govt-plans-rollout-e-health-cards-5-districts-pm-1411756'],
    ['Over 104 crore health records linked to over 93 crore ABHA accounts','Press Information Bureau, Government of India, 6 Jul 2026','https://www.pib.gov.in/PressReleasePage.aspx?PRID=2281466&reg=3&lang=1'],
    ['NHS App reaches 16.7 million monthly users in England','ICT Health, 28 Oct 2026','https://icthealth.org/news/nhs-app-reaches-167-million-monthly-users-in-england'],
    ['NHS moves to national patient record system with mandatory data sharing','Computing','https://www.computing.co.uk/news/2026/security/nhs-moves-to-national-patient-record-system-with-mandatory-data-sharing'],
    ['Public healthcare cluster apps to be unified under enhanced HealthHub app by November 2026','Synapxe, 2 Jul 2026','https://www.synapxe.sg/media-releases/collaboration/healthcare-apps-unified-healthhub-2026'],
    ['Thailand to launch “Moh Promt+” super app for unified health services','The Nation Thailand, 9 Oct 2025','https://www.nationthailand.com/health-wellness/40056535'],
    ['AU member states validate African Continental Health Data Governance Framework','Africa CDC, 22 Oct 2026','https://africacdc.org/news-item/au-member-states-validate-african-continental-health-data-governance-framework/'],
    ['DGHS Bangladesh: Shared Health Record','Thoughtworks','https://www.thoughtworks.com/en-gb/clients/dghs-bangladesh'],
    ['Health gets biggest boost (Budget 2026–27)','The Daily Star, 12 Jun 2026','https://www.thedailystar.net/business/bangladesh-budget-2026-27/news/health-gets-biggest-boost-4196891'],
    ['Experts call for strategic investment to cut out-of-pocket health spending','The Business Standard, 17 Jun 2026','https://www.tbsnews.net/bangladesh/health/experts-call-strategic-investment-cut-out-pocket-health-spending-1465851'],
    ['Bangladesh’s e-Health Card needs to move beyond data to delivery','The Business Standard, 10 Apr 2026','https://www.tbsnews.net/thoughts/bangladeshs-e-health-card-needs-move-beyond-data-delivery-1408186'],
    ['Bangladesh’s health budget just doubled, what happens next?','Prothom Alo, 16 Sep 2026','https://en.prothomalo.com/opinion/op-ed/74lo3d7wfl'],
    ['The Bangladesh Digital Health Strategy 2023–2027','Digital Watch Observatory','https://dig.watch/resource/the-bangladesh-digital-health-strategy-2023-2027'],
    ['Cabinet approves implementation of ABDM with budget of Rs 1,600 crore for five years','BioSpectrum India, 26 Feb 2022','https://www.biospectrumindia.com/news/22/20774/cabinet-approves-implementation-of-abdm-with-budget-of-rs-1600-cr-for-five-years.html'],
    ['NHS Modernisation Bill promises single patient record by 2028','Computer Weekly','https://www.computerweekly.com/news/366643138/NHS-Modernisation-Bill-promises-single-patient-record-by-2028'],
    ['AU member states validate African Continental Health Data Governance Framework','allAfrica, 23 Oct 2026','https://allafrica.com/stories/202610230017.html'],
    ['Personal Data Protection Ordinance 2025 (Ordinance No. 61 of 2025)','Digital Policy Alert','https://digitalpolicyalert.org/change/18756-personal-data-protection-ordinance-2025-ordinance-no-61-of-2025'],
    ['Moldova investigates possible foreign involvement in cyberattacks','The Record, Oct 2026','https://therecord.media/moldova-investigates-possible-foreign-involvement-cyberattacks'],
    ['Digital healthcare project cost nearly triples to Tk494cr as DGHS expands pilot to six districts','The Business Standard, 1 Nov 2026','https://www.tbsnews.net/bangladesh/health/digital-healthcare-project-cost-nearly-triples-tk494cr-dghs-expands-pilot-six'],
  ],
  related:['n21','n20']
}
];
window.DV_ANALYSES = ANALYSES;
