/* GovTec Monthly Focus.
   Each month GovTec picks one Country of the Month and one Sector of the Month and covers them in more depth.
   MONTHS lists every focus month, newest first. The first entry is the current month; older entries form the archive.
   To start a new month: add a new object at the top of MONTHS with the same shape, and tag that month's news items
   in data.js with the focus country id (field `country`) and the focus sector name (field `sector`).
   "[n]" in any text becomes a link to source n of that page (country sources and sector sources are numbered separately).
   Shape of country: {id (matches COUNTRIES in data.js), name, iso2 (for the flag), region, capital, lat, lon, bbox:[west,south,east,north],
     standfirst, facts:[[label,value]], factsNote, keynums:[{v,l,c}], charts:[...], body:[{h,p:[...]}], policy:{rows}, implementation:{rows},
     voices:[...], watch:[...], sources:[[title, publisher and date, url]]}
   Both country and sector take infographic:{...} (see analysis.js for block types).
   Shape of sector: {name, tag (SECTORS value in data.js), icon, standfirst, keynums, body, tracker:{cols,rows}, watch, sources}
   Sector icons: Agriculture 'agri', Education 'edu', Energy & climate 'energy', Fintech & payments 'pay', Government 'gov',
   Health 'health', Social protection 'social', Telecom 'telecom', Trade & business 'trade'.
   ORDER (editor's rule, 2 Dec 2026): from January 2027 the Country of the Month and Sector of the Month follow the Countries page
   and the Sectors page in alphabetical order, one step a month, wrapping round: month m (Jan 2027 = 0) uses country m mod 193 of
   COUNTRIES sorted by name A–Z and sector m mod 9 of SECTORS sorted A–Z. Jan 2027 Afghanistan + Agriculture, Feb Albania + Education,
   Mar Algeria + Energy & climate, Apr Andorra + Fintech & payments, May Angola + Government, Jun Antigua and Barbuda + Health,
   Jul Argentina + Social protection, Aug Armenia + Telecom, Sep Australia + Trade & business, Oct Austria + Agriculture, and so on. */
(function(){
const MONTHS = [
{
 "key": "2027-01",
 "label": "January 2027",
 "published": "1 Jan 2027",
 "country": {
  "id": "afghanistan",
  "name": "Afghanistan",
  "iso2": "af",
  "region": "Asia-Pacific",
  "capital": "Kabul",
  "lat": 34.5553,
  "lon": 69.2075,
  "bbox": [
   60.5,
   29.4,
   74.9,
   38.5
  ],
  "standfirst": "Afghanistan rose 16 places in the 2026 UN E-Government Survey, to 172nd of 194, and has issued 18.3 million electronic ID cards. Yet in September 2025 the Taliban-run de facto authorities switched off internet and phone networks nationwide for 48 hours, and a strong 2026 harvest has not stopped 19.2 million people from facing acute food insecurity this winter. This month GovTec looks at how Afghanistan’s digital services are growing while the network stays under tight control, and how digital tools are used to track crops and target food aid.",
  "facts": [
   [
    "Official name",
    "Islamic Emirate of Afghanistan (name used by the Taliban-run de facto authorities; the UN refers to them as the de facto authorities)"
   ],
   [
    "Capital",
    "Kabul"
   ],
   [
    "Coordinates of capital",
    "34.56° N, 69.21° E"
   ],
   [
    "Region",
    "South/Central Asia, landlocked"
   ],
   [
    "Land borders",
    "Pakistan 2,670 km, Tajikistan 1,357 km, Iran 921 km, Turkmenistan 804 km, Uzbekistan 144 km, China 91 km (total 5,987 km) [47]"
   ],
   [
    "Area",
    "652,230 km² [47]"
   ],
   [
    "Population",
    "43.8 million (2025, UN World Population Prospects 2024) [45]; 45.4 million (Oct 2026, DataReportal) [5]; 36.4 million (1404 solar year estimate of the de facto statistics authority, which says no census has been held since 1979) [46]"
   ],
   [
    "Official languages",
    "Pashto and Dari"
   ],
   [
    "Currency",
    "Afghani (AFN)"
   ],
   [
    "Time zone",
    "Afghanistan Time, UTC+4:30 (no daylight saving)"
   ],
   [
    "Internet domain · calling code",
    ".af · +93"
   ],
   [
    "Governing authority",
    "Taliban-run de facto authorities since August 2021; Russia became the first country to formally recognise them on 3 July 2025 [44]"
   ]
  ],
  "factsNote": "Borders and area from CIA World Factbook data (2021). Population estimates differ widely because no census has been held since 1979 [46]. Other basic facts are general reference information.",
  "keynums": [
   {
    "v": "172 of 194",
    "l": "Afghanistan’s rank in the UN E-Government Development Index 2026 (score 0.356), up from 188th in 2024; it left the ‘low EGDI’ group",
    "c": 1
   },
   {
    "v": "11.1 million",
    "l": "internet users in October 2026, 24.4% of the population; 34.3 million people offline",
    "c": 5
   },
   {
    "v": "30.9 million",
    "l": "cellular mobile connections in late 2026 (68.2% of the population)",
    "c": 5
   },
   {
    "v": "18.3 million",
    "l": "e-Tazkira electronic ID cards issued since May 2018, including 827,060 in Jan–Jun 2026 (27% to women)",
    "c": 9
   },
   {
    "v": "48 hours",
    "l": "nationwide internet and phone shutdown, 29 Sep–1 Oct 2025; the World Bank put output losses at US$3–4 million",
    "c": 22
   },
   {
    "v": "19.2 million",
    "l": "people (38%) projected in IPC Phase 3+ acute food insecurity for the Nov 2026–Apr 2027 lean season, despite a strong harvest",
    "c": 24
   }
  ],
  "infographic": {
   "title": "Afghanistan’s digital state, at a glance",
   "sub": "Services have moved online faster than the network that carries them, and the de facto authorities can switch that network off.",
   "blocks": [
    {
     "type": "stats",
     "title": "Who is connected",
     "items": [
      {
       "icon": "tower",
       "v": "30.9 m",
       "l": "cellular mobile connections in late 2026, 68.2% of the population",
       "c": 5
      },
      {
       "icon": "wifi",
       "v": "10 m+",
       "l": "4G users, up from just over 2 million in 2021 (ministry figure)",
       "c": 6
      },
      {
       "icon": "id",
       "v": "18.3 m",
       "l": "e-Tazkira electronic ID cards issued since May 2018",
       "c": 9
      },
      {
       "icon": "shield",
       "v": "39/100",
       "l": "Internet Society Pulse internet resilience score",
       "c": 8
      }
     ]
    },
    {
     "type": "flow",
     "title": "From blackout to a national internet exchange",
     "steps": [
      {
       "icon": "alert",
       "date": "15 Sep 2025",
       "status": "done",
       "label": "Fibre-optic internet cut in provinces",
       "note": "Ordered ‘to prevent immorality’, according to the Balkh administration [20]",
       "c": [
        14,
        20
       ]
      },
      {
       "icon": "wifi",
       "date": "29 Sep–1 Oct 2025",
       "status": "done",
       "label": "48-hour nationwide internet and phone shutdown",
       "note": "Traffic fell to about 1% of normal; output losses of US$3–4 million [14][22]",
       "c": [
        14,
        22
       ]
      },
      {
       "icon": "phone",
       "date": "Oct 2025",
       "status": "done",
       "label": "Facebook and Instagram restricted on mobile networks",
       "note": "NetBlocks called it an ‘intentional restriction’ [19]",
       "c": [
        19
       ]
      },
      {
       "icon": "alert",
       "date": "Aug 2026",
       "status": "done",
       "label": "Ministry halts all fibre-optic expansion and repair",
       "note": "‘Until further notice’, with no reason given [38]",
       "c": [
        38
       ]
      },
      {
       "icon": "server",
       "date": "Sep 2026",
       "status": "done",
       "label": "National Internet Exchange (NIXA) ready",
       "note": "Keeps domestic traffic in the country, with firewalls and traffic-analysis tools [39]",
       "c": [
        39
       ]
      }
     ]
    },
    {
     "type": "iconArray",
     "title": "A strong harvest, but not enough food",
     "pct": 38,
     "icon": "people",
     "big": "38%",
     "label": "of Afghans, 19.2 million people, projected in IPC Phase 3 or worse (acute food insecurity) for November 2026–April 2027",
     "c": 24,
     "legend": [
      "Phase 3 or worse",
      "Other"
     ]
    },
    {
     "type": "meters",
     "title": "UN EGDI 2026: the three parts of Afghanistan’s score",
     "items": [
      {
       "label": "Online services",
       "pct": 46.2,
       "text": "0.462"
      },
      {
       "label": "Human capital",
       "pct": 31,
       "text": "0.310"
      },
      {
       "label": "Telecommunications infrastructure",
       "pct": 29.6,
       "text": "0.296"
      }
     ],
     "c": [
      1
     ]
    }
   ]
  },
  "charts": [
   {
    "title": "Afghanistan’s UN E-Government rank, 2016–2026",
    "sub": "Rank among countries assessed (194 countries in 2026); a lower number is better",
    "type": "bar",
    "fmt": "int",
    "rows": [
     [
      "2016",
      171
     ],
     [
      "2018",
      177
     ],
     [
      "2020",
      169
     ],
     [
      "2022",
      184
     ],
     [
      "2024",
      188
     ],
     [
      "2026",
      172,
      "hl"
     ]
    ],
    "c": [
     4,
     3,
     2,
     1
    ]
   },
   {
    "title": "Individuals using the internet in Afghanistan, 2016–2024",
    "sub": "% of population (ITU data via World Bank); DataReportal estimates 24.4% for October 2026",
    "type": "bar",
    "fmt": "dec",
    "rows": [
     [
      "2016",
      11
     ],
     [
      "2018",
      16.8
     ],
     [
      "2020",
      17.1
     ],
     [
      "2022",
      15.9
     ],
     [
      "2024",
      16.1,
      "hl"
     ]
    ],
    "c": [
     8,
     5
    ]
   },
   {
    "title": "Afghanistan’s wheat harvest against need",
    "sub": "Million tonnes (figures of the de facto agriculture ministry)",
    "type": "bar",
    "fmt": "dec",
    "rows": [
     [
      "2025",
      4.54
     ],
     [
      "2026",
      5.15,
      "hl"
     ],
     [
      "2026 need",
      7.09
     ]
    ],
    "c": [
     26
    ]
   }
  ],
  "body": [
   {
    "h": "How far has Afghanistan’s e-government come?",
    "p": [
     "A long way in two years: it made one of the largest moves in the 2026 UN E-Government Survey. Afghanistan rose from 188th in 2024 (score 0.208) to 172nd of 194 (score 0.356), and it was the only Asian country to leave the lowest EGDI group [2][1]. The score is the highest in the series since 2016, when Afghanistan ranked 171st with 0.231, although the rank is still below the 169th place it held in 2020 [4].",
     "The gains are uneven. Afghanistan’s online services sub-index (0.462) is well ahead of its telecommunications infrastructure (0.296) and human capital (0.310) scores [1], so the services on offer have moved ahead of the networks and skills needed to use them.",
     "The same period brought the country’s first nationwide internet and phone shutdown. From 29 September to 1 October 2025 the Taliban-run de facto authorities cut connectivity to about 1% of normal levels, after cutting fibre-optic internet in provinces from 15 September [18][14][16]. These authorities have governed Afghanistan since August 2021; in July 2025 Russia became the first country to formally recognise them [44]."
    ]
   },
   {
    "h": "Who is online, and who controls the network?",
    "p": [
     "About a quarter of Afghans use the internet. DataReportal counts 11.1 million internet users (24.4% of the population) and 30.9 million cellular connections in late 2026, leaving 34.3 million people offline [5]. The ministry of communications says 4G users passed 10 million, up from just over 2 million in 2021, and cites about 32 million active SIM cards [6]. ITU data put internet use at 16.1% of the population in 2024, up from 11.0% in 2016 [8].",
     "The network is still growing. The de facto administration reported 851 km of fibre laid and about 350 new telecom antennas in the 1447 lunar year [10], and the regulator ATRA imposed its second retail price cap in four years, cutting mobile data prices by 15 afghanis per GB and voice rates by more than 36% [7].",
     "Control has grown alongside access. In September 2026 the ministry said a National Internet Exchange (NIXA), with firewalls and traffic-analysis tools, was ready to keep domestic traffic inside the country, describing it as a step towards ‘digital sovereignty’ [39]. A month earlier it had ordered telecom companies to halt fibre-optic expansion, repair and relocation work ‘until further notice’, giving no reason [38]. Starlink terminals are banned: two were seized in Khost in July 2026 and three people handed to police [37]. Internet Society’s Pulse rates Afghanistan’s internet resilience at 39 out of 100 and its Global Cybersecurity Index score at 18 out of 100 [8]."
    ]
   },
   {
    "h": "What did the 2025 internet shutdown cost?",
    "p": [
     "The World Bank estimated output losses of about US$2 million a day, or US$3–4 million in total, and said the blackout reinforced the cash-based nature of the economy [22]. Cloudflare saw national web and DNS traffic fall to zero at around 17:00 local time on 29 September 2025 [14].",
     "The wider costs were human. UNAMA’s human rights service found that banks closed, money transfers stopped, biometric registration and cash distribution for returnees stalled, and health workers reported deaths that could have been prevented [16]. UN Women reported that NGOs halted humanitarian operations and that women could not reach emergency cash aid during the blackout [21].",
     "Restrictions did not end when the networks came back. About a week later NetBlocks reported an ‘intentional restriction’ of Facebook and Instagram on mobile networks [19]. Access Now and the #KeepItOn coalition counted the blackout as the fifth shutdown in Afghanistan since 2021 [17]."
    ]
   },
   {
    "h": "How many Afghans have a digital ID?",
    "p": [
     "Nearly 18.3 million people had received the e-Tazkira electronic ID card by October 2026, including 827,060 in the first half of 2026: 600,546 men and 226,514 women [9]. Cards are issued at 87 distribution centres and at an Asan Khedmat centre in Abu Dhabi, and cost AFN 500. According to IOM, women need a male guardian’s authorisation to obtain the ID [9].",
     "Other services are moving online. The de facto authorities report moving passport registration online, digitising work permits and handling about 214,000 ID corrections online in the 1447 lunar year [10]. Herat launched electronic work permits, with online application, document upload and tracking, in February 2026 [41].",
     "Returnees are the largest gap. More than 6 million Afghans have come back from Pakistan and Iran since September 2023, and UNHCR, FAO, UNDP and UNICEF are launching an initiative to issue up to 1.5 million civil documents over three years [48]."
    ]
   },
   {
    "h": "Is Afghanistan moving from cash to digital payments?",
    "p": [
     "Slowly, and largely through aid programmes. In January 2026 Da Afghanistan Bank (DAB) began implementing a strategy for expanding electronic payments, approved by the Prime Minister’s Office, together with a decree from the Taliban leader on collecting revenue through digital systems [12]. UNDP notes DAB’s National Digitalization Strategy 2025–2029, which aims to widen formal financial services for women and rural people [36].",
     "In the 1446 lunar year, to June 2025, DAB licensed further e-money and payment institutions and gave three banks branchless-banking licences [13]. Its September 2024 list shows six licensed e-money institutions, from M-Paisa (2013) to HesabPay (2023) and Aurum Pay (2024) [11].",
     "HesabPay reports more than 1 million users and says it has carried over US$35 million in UNHCR aid to 625,000 returnees [34]. WFP has used it since 2023 and has 49,000 account holders on it, including 20,600 women in its Mother and Child Benefit Programme [28]. The wider system remains fragile: the World Bank found that point-of-sale coverage fell 12% in a year and that interoperability between banks had not been fully restored [22]."
    ]
   },
   {
    "h": "Why does agriculture matter so much to Afghanistan?",
    "p": [
     "Because most Afghans live from it. Agriculture is the main source of food, jobs and income for 80% of Afghans [33], employs 46% of the workforce and accounts for 95% of water withdrawals [23].",
     "A strong 2026 harvest drove nearly all of the year’s 3% economic growth, but output per person fell 3.3% and casual labourers’ wages bought 27% less wheat flour [23]. The de facto agriculture ministry reports a wheat harvest of 5.15 million tonnes, up 13.4%, against needs of 7.09 million tonnes [26], and FAO forecasts cereal imports of 4.6 million tonnes for 2026/27 [25].",
     "Better harvests have not brought food security. FAO and WFP project 19.2 million people, 38% of the population, in IPC Phase 3 or worse for November 2026 to April 2027, with about 5 million in Phase 4 [24]."
    ]
   },
   {
    "h": "How are farmers and food security using digital tools?",
    "p": [
     "Mostly through UN agencies rather than the de facto agriculture ministry. FAO’s GIEWS monitors crops from satellites, using the Agricultural Stress Index, vegetation health and precipitation indicators [25]. Seasonal monitors combine CHIRPS-GEFS rainfall forecasts, ECMWF outlooks and snow-water data; in April 2026 they found record-low snow water volume in three north-eastern basins [32].",
     "FAO’s DIEM system surveys farming households by phone and face to face, and estimated that 1.73 million agricultural households needed emergency support in late 2025 [30]. WFP’s AF-PULSE combines climate, market and nutrition data into hotspot alerts; its early-warning analysis guided aid to more than 2 million people in late 2025, and the full platform is still in development [29]. OCHA’s anticipatory action framework for spring drought targets Balkh, Faryab, Jawzjan, Sar-e-Pul and Badghis [31].",
     "Digital payments are reaching markets too. In Kabul, UNCDF and UNDP are moving merchants onto HesabPay wallets, QR codes and digital loan repayment; one shopkeeper who had been robbed three times while carrying cash said a transaction now takes ‘less than 10 seconds’ [35]."
    ]
   },
   {
    "h": "What is happening with water and regional links?",
    "p": [
     "The largest project is the 285-km Qosh Tepa canal, designed to irrigate about 550,000 ha in Balkh, Jowzjan and Faryab, whose second phase was 99% complete in November 2026 [27]. The de facto authorities say diversion from the Amu Darya will begin soon, while Uzbekistan’s water minister says withdrawals will not begin before 2030 [27]. The World Bank says Afghanistan has lost about 4.9 billion m³ of freshwater reserves a year since 2003 [23].",
     "Regionally, Kabul and Ashgabat set up a committee in August 2026 to advance TAPI, the TAP power line, and railway and fibre-optic projects [42]. Deputy prime minister Abdul Ghani Baradar has said Afghanistan could become a data transit corridor between South and Central Asia [40]. A gravel road through the Wakhan Corridor opened on 4 October 2026, but it ends at a closed Chinese border [43]."
    ]
   }
  ],
  "policy": {
   "rows": [
    [
     "Strategy for expanding electronic payments (approved by the Prime Minister’s Office) and decree on digital revenue collection",
     "2026",
     "Moves government revenue collection and payments from cash to electronic channels; DAB drew up an action plan with e-money and payment institutions [12]",
     "Being implemented"
    ],
    [
     "DAB National Digitalization Strategy 2025–2029",
     "2025",
     "Aims to expand formal financial services, especially for women and rural people, and reduce cash use [36]",
     "Adopted (implementation unclear)"
    ],
    [
     "Licensing of electronic money institutions (DAB)",
     "2013",
     "Six e-money institutions licensed by Sep 2024, from M-Paisa and M-Hawala (2013) to HesabPay (2023) and Aurum Pay (2024) [11]",
     "In force"
    ],
    [
     "Fibre-optic internet ban (order attributed to the Taliban leader)",
     "2025",
     "Cut fibre internet in up to 15 provinces from 15 Sep 2025 ‘to prevent immorality’, followed by a 48-hour nationwide shutdown [14][20]",
     "Lifted Oct 2025; fibre work halted by ministry order Aug 2026 [38]"
    ],
    [
     "Ban on Starlink use",
     "2026",
     "Provincial officials say Starlink devices are prohibited under the laws and directives of the de facto authorities; violators face legal action [37]",
     "Enforced"
    ],
    [
     "ATRA retail price cap (second in four years)",
     "2026",
     "Cuts mobile data by 15 afghanis per GB and voice rates by over 36% [7]",
     "In force"
    ]
   ]
  },
  "implementation": {
   "rows": [
    [
     "e-Tazkira electronic ID coverage",
     "Ongoing (since May 2018)",
     "on track",
     "18.3 million cards issued; 827,060 in Jan–Jun 2026, 27% to women [9]"
    ],
    [
     "UN legal identity initiative for returnees: up to 1.5 million civil documents",
     "2026–2029",
     "not started",
     "Launch announced by UNHCR in June 2026 with FAO, UNDP and UNICEF [48]"
    ],
    [
     "National Internet Exchange of Afghanistan (NIXA)",
     "Sep 2026",
     "done",
     "Ministry said it was ready to begin operations; cost about AFN 10 million [39]"
    ],
    [
     "Fibre-optic network expansion",
     "1447 lunar year",
     "delayed",
     "851 km laid [10], then all expansion and repair work halted ‘until further notice’ in Aug 2026 [38]"
    ],
    [
     "Electronic work permits",
     "Feb 2026 (Herat)",
     "done",
     "Online application, upload and tracking launched [41]"
    ],
    [
     "Digital revenue collection and e-payments action plan",
     "2026",
     "unclear",
     "Plan agreed Jan 2026 [12]; POS coverage fell 12% in the previous year [22]"
    ],
    [
     "Qosh Tepa canal (second phase)",
     "2026",
     "on track",
     "99% complete in Nov 2026; Uzbekistan expects no withdrawals before 2030 [27]"
    ],
    [
     "WFP AF-PULSE unified early-warning platform",
     "2026",
     "on track",
     "Famine early-warning analysis already used to target over 2 million people in Q4 2025; full platform in development [29]"
    ]
   ]
  },
  "voices": [
   {
    "who": "Mullah Abdul Ghani Baradar, deputy prime minister for economic affairs (de facto authorities)",
    "group": "Government",
    "stance": "support",
    "view": "Opening Kabul’s first communications and technology exhibition, he said Afghanistan could become ‘a data transit corridor linking South Asia and Central Asia’ and cited a digital document management system across government institutions.",
    "c": 40
   },
   {
    "who": "Sediqullah Khalid, First Deputy Governor, Da Afghanistan Bank",
    "group": "Government",
    "stance": "support",
    "view": "Said implementing the electronic payments strategy will ‘enable the provision of fast and modern financial services to the public’.",
    "c": 12
   },
   {
    "who": "Haji Attaullah Zaid, spokesperson, Balkh provincial administration (de facto)",
    "group": "Government",
    "stance": "support",
    "view": "Said the fibre-optic internet ban was ‘taken to prevent immorality’, on the order of the Taliban leader.",
    "c": 20
   },
   {
    "who": "UNAMA (UN Assistance Mission in Afghanistan)",
    "group": "Development partner",
    "stance": "concern",
    "view": "Called on the de facto authorities to ‘immediately and fully restore nationwide Internet and telecommunications access’, warning of harm to banking, women and girls, emergency care and remittances.",
    "c": 15
   },
   {
    "who": "Richard Trenchard, FAO Representative in Afghanistan",
    "group": "Development partner",
    "stance": "mixed",
    "view": "‘This year’s strong harvest shows what Afghan farmers can achieve’, though better harvests have not brought food security.",
    "c": 24
   },
   {
    "who": "John Aylieff, WFP Country Director in Afghanistan",
    "group": "Development partner",
    "stance": "concern",
    "view": "Said the crisis is ‘increasingly being defined by the gap between growing needs and shrinking funding’.",
    "c": 24
   },
   {
    "who": "Stephen Rodriques, UNDP Resident Representative",
    "group": "Development partner",
    "stance": "mixed",
    "view": "‘Aid cannot substitute for economic growth, which is essential for long-term job creation and self-reliance.’",
    "c": 36
   },
   {
    "who": "Access Now and the #KeepItOn coalition",
    "group": "Civil society",
    "stance": "concern",
    "view": "‘Unequivocally denounce the ongoing nationwide internet blackout in Afghanistan’ and urged the Freedom Online Coalition to speak out.",
    "c": 17
   },
   {
    "who": "NetBlocks (internet observatory)",
    "group": "Civil society",
    "stance": "concern",
    "view": "Said the Facebook and Instagram disruption after the blackout ‘shows an intentional restriction’ across multiple providers.",
    "c": 19
   },
   {
    "who": "Lucy Ferriss, board president, Afghan Female Student Outreach",
    "group": "Expert",
    "stance": "concern",
    "view": "Had ‘absolutely no idea’ how Afghan women studying online could continue as full-time college students without a connection.",
    "c": 20
   },
   {
    "who": "Hussain Ali, Kabul shopkeeper using HesabPay",
    "group": "Users",
    "stance": "support",
    "view": "Robbed three times while carrying cash, he now pays bills and takes payments by wallet, POS and QR code; a transaction takes ‘less than 10 seconds’.",
    "c": 35
   },
   {
    "who": "Healthcare worker interviewed by UNAMA",
    "group": "Users",
    "stance": "concern",
    "view": "‘It was devastating. The phone call and internet blackout made me feel completely abandoned.’",
    "c": 16
   }
  ],
  "watch": [
   "Whether the de facto authorities lift the August 2026 halt on fibre-optic expansion and repairs, and whether NIXA is used to filter traffic [38][39]",
   "The November 2026–April 2027 lean season: 19.2 million people projected in IPC Phase 3+, with a possible El Niño bringing flood and crop-damage risks [24]",
   "First water diversion into the Qosh Tepa canal and the reaction from Uzbekistan [27]",
   "Progress on DAB’s e-payments strategy and digital revenue decree, and whether wallet use spreads beyond aid recipients [12][34]",
   "Rollout of the UN initiative to document returnees and women’s access to the e-Tazkira [48][9]"
  ],
  "sources": [
   [
    "UN E-Government Survey 2026: From Digital Government to Agentic Government (annex, Afghanistan row)",
    "UN DESA, Nov 2026",
    "https://desapublications.un.org/file/23141/download"
   ],
   [
    "UN E-Government Survey 2024, Technical Appendix (web version)",
    "UN DESA, Oct 2024",
    "https://desapublications.un.org/sites/default/files/publications/2024-10/Technical%20Appendix%20%28Web%20version%29%2030102024.pdf"
   ],
   [
    "UN E-Government Survey 2022, Annexes",
    "UN DESA, Nov 2022",
    "https://desapublications.un.org/sites/default/files/publications/2022-11/Annexes%2BCover.pdf"
   ],
   [
    "Comparative Analysis of the E-Government Development Index: A Case Study of Singapore and Afghanistan (Ramadhan & Purnomo, citing UN E-Government Knowledgebase)",
    "Sosiohumaniora (Universitas Padjadjaran), Nov 2024",
    "https://journals.unpad.ac.id/sosiohumaniora/article/download/56427/24994"
   ],
   [
    "Digital 2027: Afghanistan",
    "DataReportal (Kepios), 5 Nov 2026",
    "https://datareportal.com/reports/digital-2027-afghanistan"
   ],
   [
    "Afghanistan's 4G subscriber base surpasses 10 million",
    "MEA Tech Watch, 27 Aug 2026",
    "https://meatechwatch.com/?p=56904"
   ],
   [
    "Afghanistan cuts internet prices 15% under second price cap as telecom sites surpass 500",
    "MEA Tech Watch, Apr 2026",
    "https://meatechwatch.com/2026/04/13/afghanistan-cuts-internet-prices-15-under-second-price-cap-as-telecom-sites-surpass-500/"
   ],
   [
    "Internet Society Pulse country report: Afghanistan",
    "Internet Society, accessed Dec 2026",
    "https://pulse.internetsociety.org/en/reports/AF"
   ],
   [
    "Afghanistan issues 18.3M digital IDs as returnees face documentation barriers",
    "Biometric Update, 2 Oct 2026",
    "https://www.biometricupdate.com/202610/afghanistan-issues-18-3m-digital-ids-as-returnees-face-documentation-barriers"
   ],
   [
    "IEA presents annual performance reports of 7 key institutions",
    "Pajhwok Afghan News, 9 Aug 2026",
    "https://pajhwok.com/?p=734379"
   ],
   [
    "List of licensed electronic money institutions (Non-Banking Financial Institutions Supervision Directorate)",
    "Da Afghanistan Bank, 8 Sep 2024",
    "https://dab.gov.af/sites/default/files/2024-09/Copy%20of%20EMIs%20List%20For%20Website%20%28DAB%29%20%28003%29.pdf"
   ],
   [
    "DAB holds meeting on expanding electronic payments, digital revenue collection",
    "Da Afghanistan Bank, 12 Jan 2026",
    "https://dab.gov.af/node/14460"
   ],
   [
    "DAB reports on major achievements, performances over past year",
    "Da Afghanistan Bank, 23 Jul 2025",
    "https://www.dab.gov.af/node/13739"
   ],
   [
    "Nationwide Internet shutdown in Afghanistan extends localized disruptions (David Belson)",
    "Cloudflare blog, 30 Sep 2025",
    "https://blog.cloudflare.com/nationwide-internet-shutdown-in-afghanistan"
   ],
   [
    "UNAMA calls on de facto authorities to urgently restore internet, telecommunications access in Afghanistan",
    "UNAMA, 30 Sep 2025",
    "https://unama.unmissions.org/en/node/63881"
   ],
   [
    "Out of reach: The impact of telecommunications shutdowns on the Afghan people",
    "UNAMA Human Rights Service, Oct 2025",
    "https://minusca.unmissions.org/sites/default/files/2026-01/ENGLISH%20-%20Out%20of%20reach%20-%20October%202025_0.pdf"
   ],
   [
    "The Taliban must restore internet access across Afghanistan now",
    "Access Now and #KeepItOn coalition, 1 Oct 2025",
    "https://www.accessnow.org/press-release/the-taliban-must-restore-internet-access-across-afghanistan/"
   ],
   [
    "Afghanistan's cellphone, internet services down, monitoring shows (Reuters)",
    "bdnews24.com, 30 Sep 2025",
    "https://bdnews24.com/world/7977eff2459c"
   ],
   [
    "Afghan mobile access to Facebook, Instagram intentionally restricted: watchdog (AFP)",
    "Arab News, 9 Oct 2025",
    "https://www.arabnews.com/node/2618324"
   ],
   [
    "The Taliban wages war on high-speed internet",
    "The Week, 18 Sep 2025",
    "https://theweek.com/world-news/afghanistan-taliban-high-speed-internet-women-education"
   ],
   [
    "When the Taliban shut down the internet, women lost their lifeline to aid, education and each other",
    "UN Women, 16 Oct 2025",
    "https://www.unwomen.org/en/news-stories/news/2025/10/when-the-taliban-shut-down-the-internet-women-lost-their-lifeline-to-aid-education-and-each-other"
   ],
   [
    "Afghanistan Development Update, November 2025",
    "World Bank, Nov 2025",
    "https://thedocs.worldbank.org/en/doc/ece486358b8822699ada5d12cdb5cd09-0310012025/original/Fall-ADU-November-2025-Final-for-Publication.pdf"
   ],
   [
    "Strong harvest lifts Afghanistan's economy, but falling incomes and water shortages …",
    "World Bank press release, 17 Nov 2026",
    "https://www.worldbank.org/en/news/press-release/2026/11/17/strong-harvest-lifts-afghanistan-s-economy-but-falling-incomes-and-water-shortages"
   ],
   [
    "Food insecurity and child malnutrition worsen in Afghanistan despite strong agricultural season (FAO–WFP joint release)",
    "WFP, 15 Oct 2026",
    "https://www.wfp.org/news/food-insecurity-and-child-malnutrition-worsen-afghanistan-despite-strong-agricultural-season"
   ],
   [
    "GIEWS Country Brief: Afghanistan (with Earth Observation crop monitoring)",
    "FAO GIEWS, 15 Sep 2026",
    "https://www.fao.org/giews/countrybrief/country.jsp?code=AFG"
   ],
   [
    "Afghanistan's wheat harvest rises to 5.15 mln tons, but domestic demand remains higher (citing MAIL via Pajhwok)",
    "UkrAgroConsult, 21 Oct 2026",
    "https://ukragroconsult.com/en/news/afghanistans-wheat-harvest-rises-to-5-15-mln-tons-but-domestic-demand-remains-higher/"
   ],
   [
    "Taliban say Afghanistan will soon begin diverting Amu Darya water into Qosh Tepa canal",
    "Kun.uz, 26 Nov 2026",
    "https://kun.uz/en/news/2026/11/26/taliban-say-afghanistan-will-soon-begin-diverting-amu-darya-water-into-qosh-tepa-canal-62390"
   ],
   [
    "HesabPay: traceable cash-based transfers in Afghanistan (project overview)",
    "WFP Innovation Accelerator, updated 13 Apr 2026",
    "https://innovation.wfp.org/node/511"
   ],
   [
    "AF-PULSE: unified early warning platform for Afghanistan (project overview)",
    "WFP Innovation Accelerator, updated 16 Apr 2026",
    "https://innovation.wfp.org/node/617"
   ],
   [
    "Afghanistan: DIEM-Monitoring emergency agriculture support brief, Round 11",
    "FAO (via ReliefWeb), Nov 2025",
    "https://reliefweb.int/report/afghanistan/afghanistan-diem-monitoring-emergency-agriculture-support-brief-november-2025-round-11"
   ],
   [
    "Afghanistan: Anticipatory Action Framework for drought",
    "UN OCHA (via ReliefWeb), Mar 2026",
    "https://reliefweb.int/report/afghanistan/afghanistan-anticipatory-action-framework-drought-march-2026"
   ],
   [
    "Afghanistan Seasonal Monitor: precipitation received in April–May to allow normal completion of main 2025/26 season",
    "ReliefWeb, 29 Apr 2026",
    "https://reliefweb.int/report/afghanistan/afghanistan-seasonal-monitor-precipitation-received-april-may-allow-normal-completion-main-202526-agricultural-season-april-29-2026"
   ],
   [
    "FAO in Afghanistan: about us",
    "FAO, accessed Dec 2026",
    "https://www.fao.org/afghanistan/about-us/en"
   ],
   [
    "HesabPay scales to over 1 million users on Algorand, driven by Afghan humanitarian aid",
    "Crypto Briefing, 6 Aug 2026",
    "https://cryptobriefing.com/hesabpay-scales-one-million-users-algorand/"
   ],
   [
    "From plastic bags to digital wallets: Afghanistan's modernizing marketplace",
    "UNCDF, 30 Apr 2026",
    "https://www.uncdf.org/article/9178/from-plastic-bags-to-digital-wallets-afghanistans-modernizing-marketplace"
   ],
   [
    "Afghanistan Socioeconomic Review 2024–2025",
    "UNDP, May 2026",
    "https://www.undp.org/sites/g/files/zskgke326/files/2026-05/afghanistan_socioeconomic_review_2024-2025.pdf"
   ],
   [
    "2 illegal Starlink devices seized in Khost",
    "Pajhwok Afghan News, 30 Jul 2026",
    "https://pajhwok.com/2026/07/30/2-illegal-starlink-devices-seized-in-khost/"
   ],
   [
    "Taliban has launched psychological warfare against opponents, says NRF (page also reports ministry order halting fibre-optic work)",
    "Afghanistan International, 27 Aug 2026",
    "https://www.afintl.com/en/202608278997"
   ],
   [
    "Afghanistan launches national internet exchange for domestic traffic",
    "bne IntelliNews, 17 Sep 2026",
    "https://www.intellinews.com/afghanistan-launches-national-internet-exchange-for-domestic-traffic-468593/?source=afghanistan"
   ],
   [
    "Afghanistan can connect South, Central Asia through data transit: Baradar",
    "Pajhwok Afghan News, 26 Jul 2026",
    "https://pajhwok.com/2026/07/26/afghanistan-can-connect-south-central-asia-through-data-transit-baradar/"
   ],
   [
    "First-ever electronic work permits system launched in Herat",
    "Pajhwok Afghan News, 17 Feb 2026",
    "https://pajhwok.com/2026/02/17/first-ever-electronic-work-permits-system-launched-in-herat/"
   ],
   [
    "Kabul, Ashgabat agree to accelerate TAPI, TAP projects",
    "Pajhwok Afghan News, 10 Aug 2026",
    "https://pajhwok.com/2026/08/10/kabul-ashgabat-agree-to-accelerate-tapi-tap-projects/"
   ],
   [
    "Afghanistan's new road to China ends at a closed border",
    "Al Jazeera, 14 Nov 2026",
    "https://www.aljazeera.com/features/2026/11/14/wakhan-corridor-afghanistan-china-taliban"
   ],
   [
    "Russia becomes 1st country to formally recognize Taliban's latest rule in Afghanistan",
    "PBS NewsHour (AP), 3 Jul 2025",
    "https://www.pbs.org/newshour/world/russia-becomes-1st-country-to-formally-recognize-talibans-latest-rule-in-afghanistan"
   ],
   [
    "World Population Dashboard: Afghanistan",
    "UNFPA (UN WPP 2024), accessed Dec 2026",
    "https://www.unfpa.org/data/world-population/AF"
   ],
   [
    "Global, national figures differ: Afghanistan's exact population remains unclear",
    "Pajhwok Afghan News, 31 Oct 2025",
    "https://pajhwok.com/2025/10/31/global-national-figures-differ-afghanistans-exact-population-remains-unclear/"
   ],
   [
    "Afghanistan geography profile (CIA World Factbook data, updated 18 Sep 2021)",
    "IndexMundi, 2021",
    "https://www.indexmundi.com/afghanistan/geography_profile.html"
   ],
   [
    "Over 6m Afghans returned from Pakistan, Iran since 2023: UNHCR",
    "Pajhwok Afghan News, 18 Jun 2026",
    "https://pajhwok.com/2026/06/18/over-6m-afghans-returned-from-pakistan-iran-since-2023-unhcr/"
   ]
  ]
 },
 "sector": {
  "name": "Agriculture",
  "tag": "Agriculture",
  "icon": "agri",
  "standfirst": "Governments are registering farmers one by one: India has created 116.4 million Farmer IDs, and Kenya, Ethiopia, Bangladesh, Nigeria and Sierra Leone are building registries of their own, some tied to national ID or bank accounts. The harder part is turning a registration into a subsidy, a loan or useful advice, and on 30 December 2026 the EU added a new demand: plot geolocation for every shipment of seven commodities. This month GovTec looks at what digital agriculture infrastructure is delivering, and where it is stuck.",
  "keynums": [
   {
    "v": "11.64 crore",
    "l": "Farmer IDs created under India’s AgriStack by 30 November 2026 (116.4 million), ahead of the March 2027 deadline",
    "c": 1
   },
   {
    "v": "70 lakh",
    "l": "farmers (7 million) who had used India’s Bharat-VISTAAR AI advisory by 30 December 2026, asking more than 1 crore questions",
    "c": 2
   },
   {
    "v": "8.9 million",
    "l": "farmers registered on Kenya’s KIAMIS, the figure reported by the government (November 2026)",
    "c": 3
   },
   {
    "v": "~1 million",
    "l": "Ethiopian farmers in the Fayda-linked farmer registry (November 2026); the target is 4 million by 2028",
    "c": 11
   },
   {
    "v": "23.5 million",
    "l": "farmers Bangladesh plans to bring under its bank-linked Farmers’ Card in phases to 2028-29 (December 2026)",
    "c": 15
   },
   {
    "v": "30 Dec 2026",
    "l": "the day the EU Deforestation Regulation began to apply to large and medium operators, who need plot geolocation for every shipment",
    "c": 27
   }
  ],
  "infographic": {
   "title": "Digital infrastructure for farmers, at a glance",
   "sub": "Registries are growing fast; getting benefits to the farmers on them is slower.",
   "blocks": [
    {
     "type": "stats",
     "title": "The global picture",
     "items": [
      {
       "icon": "leaf",
       "v": "608 m+",
       "l": "family farms worldwide; five in six are under 2 hectares",
       "c": 28
      },
      {
       "icon": "map",
       "v": "~35%",
       "l": "of the world’s food produced by farms under 2 ha, on about 12% of farmland",
       "c": 28
      },
      {
       "icon": "people",
       "v": "916 m",
       "l": "people worked in agriculture, forestry and fishing in 2023, 26.1% of all jobs",
       "c": 29
      },
      {
       "icon": "phone",
       "v": "3.1 bn",
       "l": "people live within mobile broadband coverage but do not use mobile internet",
       "c": 33
      }
     ]
    },
    {
     "type": "compare",
     "title": "How many farmers are on the register (millions)",
     "items": [
      {
       "label": "India",
       "v": 116.4,
       "text": "116.4 m",
       "icon": "id",
       "hl": true
      },
      {
       "label": "Kenya",
       "v": 8.9,
       "text": "8.9 m",
       "icon": "id"
      },
      {
       "label": "Nepal",
       "v": 2.7,
       "text": "2.70 m",
       "icon": "id"
      },
      {
       "label": "Ethiopia",
       "v": 1,
       "text": "~1 m",
       "icon": "id"
      },
      {
       "label": "Sierra Leone",
       "v": 0.002,
       "text": "2,000",
       "icon": "id"
      }
     ],
     "c": [
      1,
      3,
      18,
      11,
      8
     ],
     "note": "These are different kinds of counts: Farmer IDs created in India (30 Nov 2026), farmers registered on KIAMIS in Kenya (government figure, Nov 2026), farm households registered in Nepal, of which 0.91 m are verified (20 Dec 2026), farmers in Ethiopia’s Fayda-linked registry (Nov 2026) and farmers in Sierra Leone’s pilot (30 Dec 2026)."
    },
    {
     "type": "meters",
     "title": "Nepal: registered is not delivered (GovTec calculation, 20 Dec 2026)",
     "items": [
      {
       "label": "Registered farm households verified",
       "pct": 33.5,
       "text": "905,025 of 2,698,882 (33.5%)"
      },
      {
       "label": "Given an ID number",
       "pct": 6.7,
       "text": "~180,000 (6.7%)"
      },
      {
       "label": "Issued a farmer card",
       "pct": 0,
       "text": "None"
      }
     ],
     "c": [
      18
     ]
    },
    {
     "type": "flow",
     "title": "EU Deforestation Regulation: the key dates",
     "steps": [
      {
       "icon": "leaf",
       "date": "31 Dec 2020",
       "status": "done",
       "label": "Cut-off date for deforestation",
       "note": "Cattle, wood, cocoa, soy, oil palm, coffee and rubber must not come from land deforested after this date [27]",
       "c": [
        27
       ]
      },
      {
       "icon": "map",
       "date": "30 Dec 2026",
       "status": "done",
       "label": "Applies to large and medium operators",
       "note": "Due diligence statement with plot geolocation before goods are placed on the market or exported [26][27]",
       "c": [
        26,
        27
       ]
      },
      {
       "icon": "clock",
       "date": "30 Jun 2027",
       "status": "target",
       "label": "Most micro and small operators covered",
       "note": "Simplified declaration possible [27]",
       "c": [
        27
       ]
      },
      {
       "icon": "clock",
       "date": "30 Dec 2027",
       "status": "target",
       "label": "Product codes added in September 2026 apply",
       "c": [
        27
       ]
      }
     ]
    }
   ]
  },
  "body": [
   {
    "h": "Who are the world’s farmers?",
    "p": [
     "Mostly smallholders. FAO counts more than 608 million family farms, and five in six farms are under 2 hectares; these small farms produce about 35% of the world’s food on about 12% of farmland (FAO, 2021) [28]. Agriculture, forestry and fishing employed 916 million people in 2023, 26.1% of all jobs worldwide and 46% in Africa, and women were 39.6% of the agricultural workforce [29].",
     "Connectivity is still a barrier. GSMA reported in September 2026 that 3.1 billion people live within mobile broadband coverage but do not use mobile internet, and that in Sub-Saharan Africa an entry-level internet phone cost the poorest fifth of people 76% of average monthly income at the end of 2025 [33]. FAO’s Digital Villages Initiative aims to turn at least 1,000 rural localities into digital village hubs and has pilots in nine African countries: Ghana, Kenya, Liberia, Malawi, Niger, Nigeria, Senegal, Somalia and Zimbabwe [30].",
     "Reaching these farmers with subsidies, credit and advice is the job that farmer registries, national IDs and digital payments are now being asked to do. The sections below show how far each has got."
    ]
   },
   {
    "h": "Is India’s AgriStack now being used?",
    "p": [
     "Yes, for crop procurement and fertiliser. On 30 December 2026 the agriculture ministry said Farmer IDs are used for procurement at minimum support prices (MSP) in nine states and for fertiliser distribution in 556 districts of 32 states [2].",
     "AgriStack had created 11.64 crore (116.4 million) Farmer IDs by 30 November 2026, up from 10.31 crore on 3 August and ahead of the March 2027 deadline [1]. The ministry said the target had been met five months early; it gives that target as 12 crore, while The Policy Edge reports 11.64 crore created [1][2]. Women hold about 20–24% of the IDs [2].",
     "The rabi 2026-27 digital crop survey covered 36.93 crore plots in 676 districts and 4.91 lakh villages [1]. States have ₹13,000 crore of special capital assistance in 2026-27 for uses linked to AgriStack, including ₹5,000 crore for fertiliser distribution and ₹4,000 crore for MSP procurement; in Chhattisgarh, one season of MSP paddy procurement covered more than 32 lakh farmers [1]. PM-KISAN has paid ₹4.66 lakh crore over 24 instalments [2]."
    ]
   },
   {
    "h": "Can AI advice reach farmers at scale?",
    "p": [
     "It is starting to. India’s Bharat-VISTAAR, launched in February 2026, had been used by about 70 lakh (7 million) farmers, who asked more than one crore questions, according to the agriculture minister on 30 December 2026 [2]. It is being expanded to 13 languages and can be reached on helpline 155261 [2].",
     "Digital Green said in July 2026 that its FarmerChat served nearly 3 million farmers in six countries in more than ten languages, and that about 70% of them act on the advice. After its second version, the share of app users who asked a first question rose from 37.7% to 55.8% in Kenya and from 45.1% to 60.2% in Ethiopia [31]. In November 2026 Kenya’s Nakuru County signed an agreement with Digital Green to expand FarmerChat, with IFPRI evaluating it through a randomised controlled trial [7].",
     "Reach is still thin in places. Ethiopia’s HaFAS national digital extension service reached 22,162 farmers through its zonal network in 2025, against a national target of 7 million [13]. Kenya’s draft digital agriculture policy says ethical AI rules are needed so that AI advice and credit-scoring tools do not exclude smallholders [5]."
    ]
   },
   {
    "h": "How are African countries building farmer registries?",
    "p": [
     "At very different scales, and in Ethiopia and Sierra Leone on top of the national ID system. Kenya’s KIAMIS had 7.1 million farmers when FAO handed it to the ministry in November 2025 [4] and more than 7.2 million by the end of 2025 [5]; Techweez reports a government figure of 8.9 million in November 2026 [3]. The 2026/27 fertiliser subsidy has Ksh18 billion for 1.26 million farmers, and the price of a subsidised bag has fallen from about Ksh7,500 to Ksh2,000 [6].",
     "Ethiopia’s farmer registry, built on the Fayda national ID, reached nearly 1 million farmers in 385 districts of seven regions by November 2026. Its target is 4 million of an estimated 20 million farmers by 2028, and registration of pastoralists has not yet begun [10][11].",
     "Sierra Leone’s pilot registry requires a national ID first and records biometrics, farm geolocation, farm size and crops. It had 2,000 farmers by 30 December 2026, aims for 300,000 in phase one and plans a national rollout in the first half of 2027, funded by the World Bank’s Food System Resilience Program [8].",
     "Nigeria’s US$500 million World Bank AGROW credit, approved in March 2026, will set up a national digital farm and farmer registry [22]. US$16 million of it pays states up to US$1 million each for adopting regulations for a common registry, with coverage targets of 40% and 70% of farmers [23]."
    ]
   },
   {
    "h": "What is happening in the rest of South Asia?",
    "p": [
     "Registries are spreading, but delivery lags behind registration. Bangladesh’s Farmers’ Card aims to put 24 million landless, marginal and small farmers into a verified, bank-linked database over four years [14]; in February 2026 the government planned 22 million farmer IDs by 2028 [17]. By 4 December 2026 it had collected data on about 2.8 million farmers and bank details for 1.672 million, and 390,462 farmers had received Tk 80.44 crore in input aid through bank transfers of Tk 2,500 a year. Only 31,325 cards had been handed out, against a plan of 4.3 million in FY2026-27, 9.3 million in 2027-28 and 9.9 million in 2028-29 [15]. On 13 December the Prime Minister launched Farmers’ Cards for about 2.17 lakh farmers in 45 districts [16].",
     "In Nepal, 2,698,882 farm households were registered by 20 December 2026, but only 905,025 had been verified and about 180,000 had received an ID number. No cards have been issued, and the software was hacked and offline from October 2025 to April 2026 [18].",
     "Sri Lanka launched CROPIX in early 2026 with FAO and Gates Foundation funding, linking government agricultural data systems with a national crop registry and yield forecasting [19]. In October it became the first South Asian country to join the World Bank’s AgriConnect, with US$550 million from the World Bank Group and US$115 million from IFAD, aiming to reach 900,000 farmers by 2030 [20]. Pakistan’s Punjab had issued 900,000 Kissan Cards by July 2026 and disbursed Rs360 billion in interest-free loans, about 80% of it spent on fertiliser [21]."
    ]
   },
   {
    "h": "Do registries get subsidies to farmers?",
    "p": [
     "They can, when payments are linked to them, and e-vouchers are replacing bulk input distribution. Zambia’s FISP e-voucher grew from about 220,000 farmers in 17 districts in 2023-24 to about 740,000 in 74 districts in 2024-25, with all districts and more than 1 million farmers planned for 2025-26. In a survey, 97% of farmers had redeemed their inputs by the end of December 2024 and 86% of agro-dealers had hired extra staff [35]. The World Bank says it advises more than 40 countries on agricultural spending [35].",
     "Others link money directly to the register. Bangladesh pays input aid straight into farmers’ bank accounts [15], India links fertiliser distribution to the Farmer ID in 556 districts [2], and Kenya ties subsidised fertiliser to KIAMIS registration [3][6].",
     "Registration alone does not bring benefits. A 2024 study found about 7.2 million farmers registered on Tanzania’s M-Kilimo, but farmers told Al Jazeera that answers can take up to two weeks and that USSD access on basic phones is hard [34]. In Nepal, many registered farmers say they have received no benefit [18]."
    ]
   },
   {
    "h": "What are agricultural data exchanges for?",
    "p": [
     "They let registries, lenders, subsidy systems and advisory services share data under common rules, and several countries are now building them. Ethiopia’s Agricultural Transformation Institute launched Ethiopia OpenAgriNet in February 2026 with India’s Protean eGov Technologies: an interoperable, consent-based data network linked to Fayda, with a voice-based interface [12]. Ethiopia says farmers control when their data is released to lenders, and that it may eventually charge institutions for access, though not within three years [10][11].",
     "Kenya’s draft policy of August 2026 proposes a National Integrated Agricultural Information System built on common standards and secure data exchange, a ‘single source of truth’ for official agricultural data, and new coordination bodies [5].",
     "In October 2026 Google.org gave US$2.5 million to the World Bank Group’s AgriConnect for an Open Network for Agriculture. It connects farmer IDs, credit, subsidy payments, markets and voice advice, aims to reach 1 million farmers by the end of 2027, and starts with a pilot in India [25]. AgriConnect aims to serve 300 million smallholders by 2030; Sierra Leone’s compact under it, about US$1 billion for 2026–2030, includes a national digital farmer registry [9]."
    ]
   },
   {
    "h": "How are satellites changing crop statistics?",
    "p": [
     "Governments are starting to produce their own crop maps and forecasts from space. Kenya’s CroME, launched in February 2026 by the Kenya Space Agency and the agriculture ministry with NASA Harvest and Microsoft’s AI for Good Lab, produces crop maps, yield forecasts and crop-damage detection. In July 2026 Nigeria signed with OCP Africa and Ground Truth Analytics for NAPS, described as its first national crop-monitoring platform using satellites and AI [24].",
     "Not every contract works out: Namibia ended a remote-sensing contract worth about N$39.5 million in August 2026 after a review found it did not meet procurement rules [24]. India’s digital crop survey now records GPS data for 36.93 crore plots [1].",
     "Early warning is widening too. WMO reported in November 2026 that 136 countries (70%) have some multi-hazard early warning capability, 17 more than in March 2025. Coverage in Africa reached 77%, and anticipatory action reached 9.6 million people in 54 countries in 2025 [32]."
    ]
   },
   {
    "h": "What does the EU Deforestation Regulation require?",
    "p": [
     "Proof, down to the plot, that seven commodities do not come from recently deforested land. Since 30 December 2026 the regulation has applied to large and medium operators, and to micro and small operators already covered by the EU Timber Regulation [26]. Cattle, wood, cocoa, soy, oil palm, coffee and rubber must not come from land deforested after 31 December 2020, and before goods are placed on the market or exported the operator must submit a due diligence statement, or a simplified declaration, with the geolocation of the production plots [27].",
     "Most micro and small operators have until 30 June 2027, and product codes added in September 2026 apply only from 30 December 2027. Countries are rated high, standard or low risk [27]. The EU and its Member States have mobilised €81.5 million for partner countries, including support for smallholders in more than 26 countries [27].",
     "For exporting countries, farm and livestock registries become trade infrastructure. Kenya presents its integrated KIAMIS and ANITRAC livestock-traceability systems as a foundation for export traceability [4]."
    ]
   }
  ],
  "tracker": {
   "title": "Who is doing what",
   "cols": [
    "Country or bloc",
    "Initiative",
    "Scale or stage",
    "Status"
   ],
   "rows": [
    [
     "India",
     "AgriStack Farmer IDs and digital crop survey",
     "11.64 crore IDs by 30 Nov 2026; 36.93 crore plots surveyed (rabi 2026-27) [1]",
     "Target met early; now in use for MSP and fertiliser [2]"
    ],
    [
     "India",
     "Bharat-VISTAAR AI advisory",
     "~70 lakh users, 1 crore+ questions; expanding to 13 languages [2]",
     "Live, scaling"
    ],
    [
     "Kenya",
     "KIAMIS registry and fertiliser e-vouchers",
     "8.9 million farmers reported (Nov 2026) [3]; Ksh18 bn subsidy for 1.26 million farmers, 2026/27 [6]",
     "Operating; data policy in draft [5]"
    ],
    [
     "Ethiopia",
     "Fayda-linked farmer registry and OpenAgriNet",
     "~1 million registered in 385 districts; 4 million target by 2028 [10][11]",
     "Scaling"
    ],
    [
     "Sierra Leone",
     "ID-linked digital farmer registry (FSRP)",
     "2,000 registered; 300,000 phase-one target [8]",
     "Pilot; national rollout H1 2027"
    ],
    [
     "Nigeria",
     "National digital farm and farmer registry under World Bank AGROW",
     "US$500 m credit; up to 1 m farmers; US$16 m paid to states that adopt registry rules [22][23]",
     "Approved Mar 2026; states onboarding"
    ],
    [
     "Bangladesh",
     "Farmers’ Card (bank-linked)",
     "390,462 farmers paid Tk 80.44 crore; 23.5 m target by 2028-29 [15]",
     "Phased rollout"
    ],
    [
     "Nepal",
     "Farmer registration system",
     "2.70 m households registered, 0.91 m verified, ~180,000 IDs issued (20 Dec 2026) [18]",
     "Stalled; no cards yet"
    ],
    [
     "Sri Lanka",
     "CROPIX data platform and AgriConnect plan",
     "US$550 m World Bank Group + US$115 m IFAD; 900,000 farmers by 2030 [19][20]",
     "Live / implementation started"
    ],
    [
     "Pakistan (Punjab)",
     "Kissan Card",
     "900,000 cards; Rs360 bn interest-free loans (Jul 2026) [21]",
     "Operating"
    ],
    [
     "Zambia",
     "FISP e-voucher",
     "~740,000 farmers in 74 districts (2024-25); all districts planned for 2025-26 [35]",
     "National rollout"
    ],
    [
     "Tanzania",
     "M-Kilimo digital advisory and registry",
     "~7.2 m farmers registered (2024 study); slow replies reported [34]",
     "Operating, uptake weak"
    ],
    [
     "Kenya / Nigeria",
     "Satellite crop monitoring (CroME; NAPS)",
     "CroME launched Feb 2026; NAPS agreement Jul 2026 [24]",
     "Early operation / development"
    ],
    [
     "European Union",
     "Deforestation Regulation traceability",
     "Applies to large and medium operators from 30 Dec 2026; most micro and small from 30 Jun 2027 [26][27]",
     "In application"
    ]
   ]
  },
  "watch": [
   "Whether Sierra Leone’s farmer registry moves from 2,000 pilot farmers towards 300,000 and starts its national rollout in the first half of 2027 [8].",
   "How EU importers and exporting countries cope in the first months of EUDR application, and the 30 June 2027 date for most micro and small operators [27].",
   "Whether Bangladesh reaches 4.3 million Farmers’ Cards in FY2026-27, given that 31,325 had been distributed by early December [15].",
   "Which Nigerian states adopt common registry regulations to unlock AGROW payments, and whether they reach the 40% and 70% coverage targets [23].",
   "Whether Nepal’s Cabinet approves ID cards with QR codes and national ID numbers, and whether the country reaches 3.2 million registrations this fiscal year [18].",
   "Bharat-VISTAAR’s expansion to 13 languages, and whether Kenya adopts its final digital agriculture data policy [2][5]."
  ],
  "sources": [
   [
    "AgriStack reaches 11.64 crore Farmer IDs as digital crop surveys expand",
    "The Policy Edge, 5 Dec 2026",
    "https://www.policyedge.in/p/agristack-reaches-1164-crore-farmer-ids-as-digital-crop-surveys-expand"
   ],
   [
    "India's agriculture growth surpasses Green Revolution, rice production overtakes China: Shri Shivraj Singh Chouhan",
    "Press Information Bureau, Government of India, 30 Dec 2026",
    "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2357080&reg=3&lang=1"
   ],
   [
    "How to register on KIAMIS and access government fertiliser, seeds and bonuses",
    "Techweez, 25 Nov 2026",
    "https://techweez.com/2026/11/25/how-to-register-on-kiamis-and-access-government-fertiliser-seeds-and-bonuses/"
   ],
   [
    "New dawn for over 7 million farmers as Gov't launches digital agriculture system",
    "Citizen Digital, 28 Nov 2025",
    "https://citizen.digital/article/new-dawn-for-over-7-million-farmers-as-govt-launches-digital-agriculture-system-n373716"
   ],
   [
    "Updated Draft Kenya Agricultural Data, Information and Digital Policy",
    "Ministry of Agriculture and Livestock Development, Kenya, Aug 2026",
    "https://kilimo.go.ke/wp-content/uploads/2026/08/UPDATED-Draft-Kenya-Agricultural-Data-Information-and-Digital-Agriculture-Policy-05-08-2026.pdf"
   ],
   [
    "Sh18bn fertiliser subsidy targets 1.26m farmers",
    "Sacco Review, 6 Nov 2026",
    "https://saccoreview.co.ke/sh18bn-fertiliser-subsidy-targets-1-26m-farmers/"
   ],
   [
    "Nakuru farmers to get digital support via FarmerChat",
    "Kenya News Agency, 4 Nov 2026",
    "https://www.kenyanews.go.ke/nakuru-farmers-to-get-digital-support-via-farmerchat/"
   ],
   [
    "Sierra Leone links digital farmer registry to national ID infrastructure",
    "Biometric Update, 30 Dec 2026",
    "https://www.biometricupdate.com/202612/sierra-leone-links-digital-farmer-registry-to-national-id-infrastructure"
   ],
   [
    "Sierra Leone launches AgriConnect Compact to boost food security and jobs",
    "World Bank, 18 Nov 2026",
    "https://www.worldbank.org/en/news/press-release/2026/11/17/sierra-leone-launches-agriconnect-compact-to-boost-food-security-and-jobs"
   ],
   [
    "Ethiopia uses Fayda digital ID to scale farmer registry initiative",
    "Biometric Update, 10 Nov 2026",
    "https://www.biometricupdate.com/202611/ethiopia-uses-fayda-digital-id-to-scale-farmer-registry-initiative"
   ],
   [
    "Ethiopia targets four million farmers for digital registration by 2028",
    "Capital (Ethiopia), 8 Nov 2026",
    "https://capitalethiopia.com/2026/11/08/ethiopia-targets-four-million-farmers-for-digital-registration-by-2028/"
   ],
   [
    "OpenAgriNet digital network initiative launched to modernize agricultural data systems",
    "Ethiopian News Agency, 3 Feb 2026",
    "https://www.ena.et/web/eng/w/eng_8239492"
   ],
   [
    "HaFAS takes center stage as Ethiopia's national digital agriculture extension service",
    "CGIAR, 7 Jul 2026",
    "https://www.cgiar.org/news-events/news/hafas-takes-center-stage-ethiopias-national-digital-agriculture-extension-service"
   ],
   [
    "Bangladesh rolls out coordinated farm aid to boost rural economy",
    "BSS (Bangladesh Sangbad Sangstha), 1 Dec 2026",
    "https://www.bssnews.net/agriculture-news/452310"
   ],
   [
    "New momentum in northern agriculture as farmer card programme expands",
    "BSS (Bangladesh Sangbad Sangstha), 4 Dec 2026",
    "https://www.bssnews.net/news/453245"
   ],
   [
    "PM launches Family Card for 1 lakh women, Farmers' Card for 2.17 lakh farmers",
    "BSS (Bangladesh Sangbad Sangstha), 13 Dec 2026",
    "https://www.bssnews.net/news-flash/456429"
   ],
   [
    "Bangladesh plans to issue 22M farmer IDs by 2028, pilot imminent",
    "Biometric Update, 27 Feb 2026",
    "https://www.biometricupdate.com/202602/bangladesh-plans-to-issue-22m-farmer-ids-by-2028-pilot-imminent"
   ],
   [
    "Seven years on, farmer registration system has yet to deliver promised benefits",
    "The Kathmandu Post, 27 Dec 2026",
    "https://kathmandupost.com/national/2026/12/27/seven-years-on-farmer-registration-system-has-yet-to-deliver-promised-benefits"
   ],
   [
    "Sri Lanka launches CROPIX DPI to bridge gaps in agriculture",
    "Biometric Update, 22 Feb 2026",
    "https://www.biometricupdate.com/202602/sri-lanka-launches-cropix-dpi-to-bridge-gaps-in-agriculture"
   ],
   [
    "Sri Lanka launches AgriConnect Joint Implementation Plan to transform agriculture",
    "World Bank, 30 Oct 2026",
    "https://www.worldbank.org/en/news/press-release/2026/10/29/sri-lanka-launches-agriconnect-joint-implementation-plan-to-transform-agriculture"
   ],
   [
    "900,000 Kissan Cards distributed among farmers in Punjab",
    "Daily Times (Pakistan), 2 Jul 2026",
    "https://dailytimes.com.pk/1516322/900000-kissan-cards-distributed-among-farmers-in-punjab/"
   ],
   [
    "Nigeria: World Bank approves project to expand agricultural value chains and jobs",
    "World Bank, 31 Mar 2026",
    "https://www.worldbank.org/en/news/press-release/2026/03/31/nigeria-world-bank-approves-project-to-expand-agricultural-value-chains-and-jobs"
   ],
   [
    "World Bank ties $500m agric loan to reforms, digital farmer registry",
    "Economic Confidential, 23 Nov 2026",
    "https://economicconfidential.com/world-bank-agric-loan-reforms/"
   ],
   [
    "Africa's agricultural data race accelerates as satellites and AI reshape crop monitoring",
    "African Sustainability Matters, 22 Sep 2026",
    "https://africasustainabilitymatters.com/africas-agricultural-data-race-accelerates-as-satellites-and-ai-reshape-crop-monitoring/"
   ],
   [
    "We're helping farmers around the world connect to essential services online",
    "Google (Google.org blog), 26 Oct 2026",
    "https://blog.google/company-news/outreach-and-initiatives/google-org/digital-public-infrastructure-farmers/"
   ],
   [
    "EU Deforestation Regulation enters into application on 30 December 2026",
    "EU Delegation to the Republic of Korea (EEAS), 22 Dec 2026",
    "https://www.eeas.europa.eu/delegations/south-korea/eu-deforestation-regulation-enters-application-30-december-2026_en"
   ],
   [
    "EU Deforestation Regulation (EUDR) applies from 30 December 2026",
    "European Commission press corner (via Lovguiden), 21 Dec 2026",
    "https://www.lovguiden.dk/en/det-offentlige/europa-kommissionen-press-corner/2026-12-21-eu-deforestation-regulation-eudr-applies-from-30-december-2026"
   ],
   [
    "Small family farmers produce a third of the world's food",
    "FAO, 23 Apr 2021",
    "https://www.fao.org/newsroom/detail/small-family-farmers-produce-a-third-of-the-world-s-food/en"
   ],
   [
    "Employment indicators 2000–2023 (July 2025 update)",
    "FAO Statistics (FAOSTAT), 24 Jul 2025",
    "https://www.fao.org/statistics/highlights-archive/highlights-detail/employment-indicators-2000-2023-%28july-2025-update%29/en"
   ],
   [
    "Digital Villages Initiative in Africa",
    "FAO, page last modified 18 Sep 2025",
    "https://www.fao.org/digital-villages-initiative/africa/home/en"
   ],
   [
    "FarmerChat V2 launch performance",
    "Digital Green, 9 Jul 2026",
    "https://www.digitalgreen.org/insights/v2-launch-performance"
   ],
   [
    "Early warning protection expands worldwide",
    "World Meteorological Organization, 11 Nov 2026",
    "https://wmo.int/media/press-release/early-warning-protection-expands-worldwide"
   ],
   [
    "GSMA warns of emerging global AI divide as three billion people remain offline and smartphone component costs soar",
    "GSMA, 15 Sep 2026",
    "https://www.gsma.com/newsroom/press-release/gsma-warns-of-emerging-global-ai-divide-as-three-billion-people-remain-offline-and-smartphone-component-costs-soar/"
   ],
   [
    "Tanzania's smallholder farmers struggle to benefit from digital agriculture",
    "Al Jazeera, 6 Nov 2026",
    "https://aljazeera.com/economy/2026/11/6/tanzanias-smallholder-farmers-struggle-to-benefit-from-digital-agriculture"
   ],
   [
    "A smarter way to support farmers in Zambia",
    "World Bank, 23 Feb 2026",
    "https://www.worldbank.org/en/news/feature/2026/02/22/a-smarter-way-to-support-farmers-in-zambia"
   ]
  ]
 }
},
{
 "key": "2026-12",
 "label": "December 2026",
 "published": "2 Dec 2026",
 "country": {
  "id": "kenya",
  "name": "Kenya",
  "iso2": "ke",
  "region": "Africa",
  "capital": "Nairobi",
  "lat": -1.2921,
  "lon": 36.8219,
  "bbox": [
   33.9,
   -4.7,
   41.9,
   5
  ],
  "standfirst": "Kenya built the world’s best-known mobile money system and moved more than 20,000 government services onto one portal, eCitizen. In November 2026 that portal became the centre of a claimed breach of records on 32 million people, while bank-owned Pesalink began to compete with M-PESA in shops and the EU agreed a digital roadmap with Nairobi. This month GovTec looks at how far Kenya’s digital state has come, and what it now has to secure.",
  "facts": [
   [
    "Capital",
    "Nairobi"
   ],
   [
    "Coordinates of capital",
    "1.29° S, 36.82° E"
   ],
   [
    "Region",
    "East Africa (Indian Ocean coast)"
   ],
   [
    "Land borders",
    "Ethiopia, Somalia, South Sudan, Uganda, Tanzania"
   ],
   [
    "Area",
    "About 580,000 km²"
   ],
   [
    "Population",
    "47,564,296 (2019 census) [3]; 53.3 million (2025, KNBS) [4]"
   ],
   [
    "Official languages",
    "English and Swahili"
   ],
   [
    "Currency",
    "Kenyan shilling (KES)"
   ],
   [
    "Time zone",
    "East Africa Time, UTC+3"
   ],
   [
    "Internet domain · calling code",
    ".ke · +254"
   ],
   [
    "Independence",
    "12 December 1963"
   ]
  ],
  "factsNote": "Population from the 2019 census and KNBS’s 2026 Facts and Figures; other basic facts are general reference information.",
  "keynums": [
   {
    "v": "102 of 194",
    "l": "Kenya’s rank in the UN E-Government Development Index 2026 (score 0.676), up from 109th in 2024",
    "c": 1
   },
   {
    "v": "98.91 million",
    "l": "registered mobile money accounts, October 2026, with 585,717 active agents",
    "c": 5
   },
   {
    "v": "KSh 41.68 tn",
    "l": "moved through M-PESA in the year to March 2026, in 46.4 billion transactions",
    "c": 6
   },
   {
    "v": "20%",
    "l": "of 28,373 services onboarded to eCitizen were active at 30 June 2025, according to the Auditor General",
    "c": 13
   },
   {
    "v": "32.1 million",
    "l": "people whose records hackers claim to have taken from eCitizen (Nov 2026, unverified)",
    "c": 17
   },
   {
    "v": "37,000 km",
    "l": "of fibre laid by September 2026, against a 100,000 km target for 2027",
    "c": 27
   }
  ],
  "infographic": {
   "title": "How Kenya’s digital state fits together",
   "sub": "Mass-market payments and a single services portal, with security and inclusion now the weak links.",
   "blocks": [
    {
     "type": "flow",
     "title": "From identity to payment",
     "steps": [
      {
       "icon": "id",
       "label": "Maisha Namba and Maisha Card",
       "note": "Issued since 1 Nov 2023; court challenge continues",
       "c": [
        22,
        24
       ]
      },
      {
       "icon": "globe",
       "label": "eCitizen single portal",
       "note": "22,515 services and 13 million users (Nov 2024)",
       "c": [
        13
       ]
      },
      {
       "icon": "phone",
       "label": "M-PESA and mobile money",
       "note": "98.91 million registered accounts (Oct 2026)",
       "c": [
        5
       ]
      },
      {
       "icon": "transfer",
       "label": "Pesalink bank network",
       "note": "Till, Paybill and QR payments from Nov 2026",
       "c": [
        10
       ]
      },
      {
       "icon": "link",
       "status": "planned",
       "label": "National instant payment switch",
       "note": "Proposed in the draft National Payment System Policy (2026)",
       "c": [
        12
       ]
      }
     ]
    },
    {
     "type": "iconArray",
     "title": "Onboarded is not the same as used",
     "pct": 20,
     "icon": "check",
     "big": "20%",
     "label": "of the 28,373 services onboarded to eCitizen were active at 30 June 2025: 5,731 services, according to the Auditor General",
     "c": 13,
     "legend": [
      "Active",
      "Not active"
     ]
    },
    {
     "type": "stats",
     "title": "Security under pressure",
     "items": [
      {
       "icon": "shield",
       "v": "11.1 bn",
       "l": "cyber threat events detected in 2025/26, up 29% on 2024/25",
       "c": 32
      },
      {
       "icon": "alert",
       "v": "32.1 m",
       "l": "people in records hackers claim to have taken from eCitizen (unverified)",
       "c": 17
      },
      {
       "icon": "law",
       "v": "9,061",
       "l": "complaints received by the Data Protection Commissioner by January 2026",
       "c": 37
      }
     ]
    }
   ]
  },
  "charts": [
   {
    "title": "Kenya’s UN E-Government rank, 2014–2026",
    "sub": "Rank among countries assessed (193 UN member states; 194 countries in 2026); a lower number is better",
    "type": "bar",
    "fmt": "int",
    "rows": [
     [
      "2014",
      119
     ],
     [
      "2016",
      119
     ],
     [
      "2018",
      122
     ],
     [
      "2020",
      116
     ],
     [
      "2022",
      113
     ],
     [
      "2024",
      109
     ],
     [
      "2026",
      102,
      "hl"
     ]
    ],
    "c": [
     2,
     1
    ]
   },
   {
    "title": "Registered mobile money accounts in Kenya, 2019–2025",
    "sub": "Millions, December of each year",
    "type": "bar",
    "fmt": "dec",
    "rows": [
     [
      "2019",
      58.36
     ],
     [
      "2020",
      66.01
     ],
     [
      "2021",
      68.03
     ],
     [
      "2022",
      73.12
     ],
     [
      "2023",
      77.26
     ],
     [
      "2024",
      82.43
     ],
     [
      "2025",
      89.46,
      "hl"
     ]
    ],
    "c": [
     5
    ]
   }
  ],
  "body": [
   {
    "h": "Why Kenya, why now",
    "p": [
     "Kenya is the country most often cited as proof that digital finance can reach poor households, and it has spent the past four years trying to do the same for government services. Its UN E-Government Development Index score rose from 0.381 in 2014 to 0.631 in 2024 [2], and in the 2026 survey it climbed seven places to 102nd of 194, with a score of 0.676 [1]. In 2014 it also ranked 33rd in the world for e-participation [2].",
     "November 2026 brought three signals at once. A group calling itself ByteToBreach began leaking records it says come from eCitizen, the government’s single services portal [17]. Bank-owned Pesalink started taking till, Paybill and QR payments in shops, the market M-PESA dominates [10]. And Kenya and the EU adopted a joint digital roadmap at the EU–Kenya Digital Dialogue in Brussels on 23–24 November, covering digital public infrastructure, AI, data protection, online safety and digital trade [42]."
    ]
   },
   {
    "h": "Background: from M-PESA to a digital master plan",
    "p": [
     "Kenya’s digital economy grew from payments outward. Mobile money accounts rose from 58.36 million in December 2019 to 89.46 million in December 2025, and to 98.91 million in October 2026 [5]. KNBS counts 96.30 mobile money subscriptions per 100 inhabitants in 2025 [4].",
     "The state followed with a plan. The National Digital Master Plan 2022–2032, unveiled in April 2022, set out flagship projects on infrastructure, services, skills and innovation [41]. In April 2023 the World Bank approved US$390 million for the Kenya Digital Economy Acceleration Project, with targets including 100,000 km of fibre, 80% of public services digitised and broadband for more than 70% of people in rural and underserved areas [30]. The Data Protection Act came into force in November 2019 and created the Office of the Data Protection Commissioner [36]."
    ]
   },
   {
    "h": "eCitizen: one portal, uneven depth",
    "p": [
     "eCitizen grew from about 350 services in 2022 to 22,515 services and 13 million users in November 2024, the President said; monthly collections rose from Sh1.45 billion in 2022 to Sh8.2 billion in 2025, according to the draft 2026 Budget Policy Statement cited by The Star [13]. The Auditor General gives a sharper picture: 28,373 services had been onboarded by 30 June 2025, but only 5,731, or 20%, were active [13].",
     "The ICT Cabinet Secretary, William Kabogo, said in June 2026 that of about 6,000 government services assessed, only 12% were fully digital, 30% partly digital and 58% mainly manual [14]. Huduma Centres, where people get services in person, recorded 14.1 million visits in the year to June 2025, up from 13.5 million [44]. Courts have also limited what the portal can charge: the state lost an appeal to keep fees that judges found unauthorised [20], after users complained of an extra Ksh100 on invoices [21]."
    ]
   },
   {
    "h": "The November breach",
    "p": [
     "The State Department for Immigration and Citizen Services acknowledged reports of unauthorised access to eCitizen user data on 24 November 2026, advised users to change their passwords and promised updates [15][16]. ByteToBreach had made its claim on 22 November [15]. Files reviewed by the Nation hold records of 32,128,394 people, including passport scans, ID numbers, KRA tax PINs, fingerprints and Social Health Authority digital health IDs, ID Tech reported; logs cited in the reports suggest access on 15 November through an electronic ID-check database [17]. No further official update had been issued by 29 November, after the 72-hour window in which the Data Protection Act requires controllers to notify the Data Commissioner [15]. Observers have also warned that some screenshots may be staged or recycled [15]. Experts quoted by Business Daily warn of extortion, phishing and attempts to trick people into sharing PINs and one-time codes [18].",
     "Separately, on 28 November the High Court ordered the preservation of eCitizen transaction records in a petition over Sh9.4 billion in flagged transactions, with a hearing on 16 December [19]."
    ]
   },
   {
    "h": "Identity: a new number, an old dispute",
    "p": [
     "Maisha Namba, a lifelong unique identifier, and the chip-based Maisha Card have been issued since 1 November 2023 [22]; the last official count GovTec has found is 972,630 cards by September 2024 [23]. Since 2026 newborns registered through the electronic birth notification system receive the identifier at birth: more than 270,000 in the first two months [26]. The state is also trying to clear a backlog of 557,930 uncollected IDs before the 2027 election [25].",
     "The rollout is still before the High Court. Haki na Sheria Initiative and others ask for published data protection and human rights impact assessments; expert witnesses told the court that about 5 million Kenyans lack ID and that the system assumes everyone can prove they are Kenyan [24]."
    ]
   },
   {
    "h": "What the data shows: payments",
    "p": [
     "M-PESA moved KSh41.68 trillion in the year to March 2026, up 8.9%, in 46.4 billion transactions, up 25.1% [6]. In the half year to September 2026 its revenue passed KSh100 billion for the first time, chargeable transactions rose 48.2% to 12.9 billion and merchants rose 90.3% to 4.5 million [7].",
     "Competition is building through the banks. Pesalink, the bank-owned interbank network, reports more than KSh1.1 trillion a year, more than 3 million active users and over 80 member institutions, and was rated ‘basic inclusivity’ in AfricaNenda’s 2026 instant payments report [9]. The draft National Payment System Policy and Bill, published in September 2026, would let the Central Bank order interoperability, license payment-initiation and account-information services and set minimum capital rules [11]; the policy says the government will develop a national instant payment switch, without a timeline [12].",
     "GovTec calculation: registered mobile money accounts grew by an average of about 7% a year between December 2019 and December 2025 (58.36 million to 89.46 million) [5]. Registered accounts already exceed the 2025 population of 53.3 million [4], because many people hold more than one."
    ]
   },
   {
    "h": "Infrastructure, security and AI",
    "p": [
     "About 37,000 km of the planned 100,000 km of fibre had been laid by September 2026, funded partly through the Universal Service Fund [27]; the Nation reports that the plan is behind schedule [28]. At Konza Technopolis the National Data Centre is operational, while completion of the convention centre has slowed for lack of funding [29]. The World Bank project had disbursed US$32 million, 8.2%, by its February 2026 mid-term review, according to Rio Times, which also reports a downgrade to moderately unsatisfactory [31].",
     "The Communications Authority’s National KE-CIRT/CC detected 11.12 billion cyber threat events in 2025/26, up 29% [32], and about 2.7 billion in July–September 2026 [33]. The Computer Misuse and Cybercrimes (Amendment) Act 2025 came into force on 4 November 2025 [34], and the board of a new National Cybersecurity Agency was inaugurated on 2 November 2026 [35]. The Data Commissioner had received 9,061 complaints and issued 20 penalty notices by January 2026 [37]; Lydia Chelagat was nominated in November to succeed the first commissioner [38]. Kenya’s AI Strategy 2025–2030 was launched in March 2025 [39], but the Senate ICT Committee rejected a private AI bill in October 2026 and asked the government to finish its AI policy first [40]."
    ]
   },
   {
    "h": "GovTec’s assessment",
    "p": [
     "Kenya has scale that few countries match: near-universal mobile money, a single portal that collects billions of shillings a month and a fast-rising UN ranking. The weak links are depth and trust. Most services are still mainly manual, many onboarded services are not used, the ID rollout is contested in court, and the eCitizen breach has been met with weeks of official silence. GovTec’s view is that the next test is not adding services but securing and explaining the ones that exist: a published incident report, faster breach notification and an independent review of how identity data flows between eCitizen, the ID system and the Social Health Authority.",
     "The link to this month’s sector is direct. Kenya’s payment rails are moving from one dominant private wallet towards bank and central bank interoperability; whether the national instant payment switch is built, and on what terms, will shape costs for millions of small merchants. See the Fintech & payments sector page for how other countries are approaching the same choice."
    ]
   }
  ],
  "policy": {
   "rows": [
    [
     "National Digital Master Plan 2022–2032",
     "2022",
     "Ten-year plan for digital infrastructure, services, skills and innovation [41]",
     "In implementation"
    ],
    [
     "Data Protection Act, No. 24 of 2019",
     "2019",
     "Created the Data Commissioner; breach notification within 72 hours [36][15]",
     "In force since 25 Nov 2019; 9,061 complaints by Jan 2026 [37]"
    ],
    [
     "Computer Misuse and Cybercrimes (Amendment) Act 2025",
     "2025",
     "Adds identity-theft offence and court-ordered takedowns and site blocking [34]",
     "In force since 4 Nov 2025"
    ],
    [
     "National Cybersecurity Agency",
     "2026",
     "Central cyber regulator and operations centre [35]",
     "Board inaugurated Nov 2026"
    ],
    [
     "Kenya Artificial Intelligence Strategy 2025–2030",
     "2025",
     "Infrastructure, data and AI governance, research and innovation [39]",
     "Launched Mar 2025; AI bill rejected by Senate committee Oct 2026 [40]"
    ],
    [
     "Draft National Payment System Policy and Bill 2026",
     "2026",
     "Interoperability powers for the Central Bank, open-finance licences, a national instant payment switch [11][12]",
     "Public consultation closed Oct 2026"
    ],
    [
     "Government Interoperability Framework, 3rd edition",
     "2026",
     "Federated integration platform for ministries, counties and agencies [45]",
     "Published Feb 2026"
    ]
   ]
  },
  "implementation": {
   "rows": [
    [
     "eCitizen service onboarding",
     "Ongoing",
     "on track",
     "28,373 services onboarded by Jun 2025 [13]"
    ],
    [
     "eCitizen services actually in use",
     "Ongoing",
     "delayed",
     "Only 5,731 (20%) active at Jun 2025 [13]; 58% of services mainly manual [14]"
    ],
    [
     "Maisha Card issuance",
     "Since 1 Nov 2023",
     "unclear",
     "972,630 cards by Sep 2024; no recent official total; court case pending [23][24]"
    ],
    [
     "Birth registration linked to Maisha Namba",
     "2026",
     "on track",
     "270,000+ newborns in two months [26]"
    ],
    [
     "100,000 km fibre network",
     "2027",
     "delayed",
     "About 37,000 km by Sep 2026 [27][28]"
    ],
    [
     "World Bank Digital Economy Acceleration Project",
     "Closes Oct 2028",
     "delayed",
     "US$32 m (8.2%) disbursed by Feb 2026, per Rio Times [31]"
    ],
    [
     "National instant payment switch",
     "No date",
     "not started",
     "Proposed in the 2026 draft policy [12]"
    ],
    [
     "eCitizen breach response",
     "From 24 Nov 2026",
     "unclear",
     "Notice issued; no follow-up by 29 Nov [15]"
    ]
   ]
  },
  "voices": [
   {
    "who": "William Ruto, President of Kenya (Nov 2024)",
    "group": "Government",
    "stance": "support",
    "view": "“E-citizen currently hosts 22,515 services of a thriving community of 13 million users.”",
    "c": 13
   },
   {
    "who": "William Kabogo, Cabinet Secretary for ICT and the Digital Economy",
    "group": "Government",
    "stance": "support",
    "view": "“Already, we’ve laid down 37,000 kilometres, and it is still ongoing.”",
    "c": 28
   },
   {
    "who": "State Department for Immigration and Citizen Services (24 Nov 2026)",
    "group": "Government",
    "stance": "mixed",
    "view": "“Protecting the personal data entrusted to the State Department is a priority”; users were told to change their passwords.",
    "c": 16
   },
   {
    "who": "Peter Ndegwa, CEO, Safaricom",
    "group": "Industry",
    "stance": "support",
    "view": "“We are growing customers, we are growing usage.”",
    "c": 8
   },
   {
    "who": "Gituku Kirika, CEO, IPSL (Pesalink)",
    "group": "Industry",
    "stance": "support",
    "view": "About half of Pesalink payments already start or end at a business, which is why it is moving into shop payments.",
    "c": 10
   },
   {
    "who": "Irũngũ Houghton, human rights advocate",
    "group": "Civil society",
    "stance": "concern",
    "view": "Password resets do not address the permanent risk of exposed identity documents.",
    "c": 15
   },
   {
    "who": "Sharlene Muthuri, Amnesty International Kenya (writing in her own capacity)",
    "group": "Civil society",
    "stance": "concern",
    "view": "“The warning had already been formally tabled in Parliament before the attack occurred.”",
    "c": 43
   },
   {
    "who": "Tom Fisher, Privacy International (expert witness)",
    "group": "Expert",
    "stance": "concern",
    "view": "“You can change your password, but you cannot change your biometrics.”",
    "c": 24
   },
   {
    "who": "Keith Hansen, World Bank Country Director (2023)",
    "group": "Development partner",
    "stance": "support",
    "view": "Broader access to digital technologies and services is a cross-cutting path to faster growth.",
    "c": 30
   },
   {
    "who": "eCitizen user quoted by Kenyans.co.ke",
    "group": "Users",
    "stance": "concern",
    "view": "“Tell me why I am paying an extra Ksh100 other than the stated invoice amount?”",
    "c": 21
   }
  ],
  "watch": [
   "Any official incident report on the eCitizen breach and whether the Data Commissioner opens an investigation [15].",
   "The High Court hearing on eCitizen records on 16 December 2026 [19].",
   "Whether the National Payment System Bill goes to Parliament and when a national instant payment switch is scheduled [11][12].",
   "How fast Pesalink’s merchant payments spread beyond the first supermarket chain [10].",
   "Vetting of the new Data Commissioner and the start of the National Cybersecurity Agency’s management [38][35].",
   "A ruling in the Maisha Namba petition [24].",
   "Projects under the EU–Kenya digital roadmap and the pending EU data adequacy decision [42]."
  ],
  "sources": [
   [
    "United Nations E-Government Survey 2026, annex: EGDI 2026 by countries",
    "UN DESA, 2026",
    "https://desapublications.un.org/file/23141/download"
   ],
   [
    "Kenya country data",
    "UN E-Government Knowledgebase, UN DESA",
    "https://publicadministration.un.org/egovkb/en-us/Data/Country-Information/id/88-Kenya"
   ],
   [
    "2019 Kenya Population and Housing Census results",
    "Kenya National Bureau of Statistics",
    "https://www.knbs.or.ke/2019-kenya-population-and-housing-census-results/"
   ],
   [
    "2026 Facts and Figures",
    "Kenya National Bureau of Statistics, Apr 2026",
    "https://www.knbs.or.ke/wp-content/uploads/2026/04/2026-Facts-and-Figures.pdf"
   ],
   [
    "Mobile payments statistics",
    "Central Bank of Kenya",
    "https://www.centralbank.go.ke/?p=578"
   ],
   [
    "Safaricom FY26 results: M-PESA explained",
    "tech-ish, 7 May 2026",
    "https://tech-ish.com/2026/05/07/safaricom-fy26-mpesa-results-explained/"
   ],
   [
    "M-PESA transactions surge 48% as revenue crosses Sh100 billion",
    "TechTrendsKE, 5 Nov 2026",
    "https://techtrendske.co.ke/2026/11/05/mpesa-transaction-revenue-growth/"
   ],
   [
    "Safaricom earnings hit Ksh.58.2B as M-Pesa revenue crosses Ksh.100B",
    "Citizen Digital, 6 Nov 2026",
    "https://citizen.digital/article/safaricom-earnings-hit-ksh582b-as-m-pesa-revenue-crosses-ksh100b-n393406"
   ],
   [
    "Pesalink attains basic inclusivity status as Kenya advances payment interoperability",
    "HapaKenya, 25 Nov 2026",
    "https://hapakenya.com/2026/11/25/pesalink-attains-basic-inclusivity-status-as-kenya-advances-payment-interoperability/"
   ],
   [
    "Pesalink takes on Lipa na M-PESA with till numbers, starting at Quickmart",
    "tech-ish, 24 Nov 2026",
    "https://tech-ish.com/2026/11/24/pesalink-takes-on-lipa-na-m-pesa-with-till-numbers-starting-at-quickmart/"
   ],
   [
    "Draft National Payment System Policy and National Payment System Bill, 2026",
    "Central Bank of Kenya, 21 Sep 2026",
    "https://www.centralbank.go.ke/2026/09/21/draft-national-payment-system-policy-and-national-payment-system-bill-2026/"
   ],
   [
    "CBK moves to make bank and mobile money transfers cheaper",
    "Kenyans.co.ke, 1 Oct 2026",
    "https://kenyans.co.ke/news/127491-cbk-moves-make-bank-and-mobile-money-transfers-cheaper"
   ],
   [
    "Ruto@Four: how eCitizen has transformed public services",
    "The Star, 4 Sep 2026",
    "https://www.the-star.co.ke/news/2026-09-04-ruto-at-four-how-ecitizen-has-transformed-public-services"
   ],
   [
    "Kabogo: 58 per cent of government services not digitised",
    "The Standard, 4 Jun 2026",
    "https://www.standardmedia.co.ke/national/article/2001549478/kabogo58-percent-of-government-services-not-digitised"
   ],
   [
    "Kenyan government remains silent on alleged 32 million eCitizen ID leak",
    "HapaKenya, 29 Nov 2026",
    "https://hapakenya.com/2026/11/29/kenyan-government-remains-silent-on-alleged-32-million-ecitizen-id-leak/"
   ],
   [
    "Government issues urgent warning to Kenyans over account security",
    "Nairobi Wire, 25 Nov 2026",
    "https://nairobiwire.com/2026/11/change-ecitizen-password-reported-data-breach-government-warns.html"
   ],
   [
    "Hackers leak Kenyan eCitizen records, including fingerprints, after claimed breach",
    "ID Tech, 30 Nov 2026",
    "https://idtechwire.com/hackers-leak-kenyan-ecitizen-records-including-fingerprints-after-claimed-breach/"
   ],
   [
    "eCitizen hack puts 32 million Kenyans at risk of extortion",
    "Business Daily, 29 Nov 2026",
    "https://businessdailyafrica.com/bd/corporate/technology/ecitizen-hack-puts-32-million-kenyans-at-risk-of-extortion-5688792"
   ],
   [
    "Court orders preservation of eCitizen records amid questions over Sh9.4b",
    "The Standard, 28 Nov 2026",
    "https://www.standardmedia.co.ke/crime-and-justice/article/2001563229/court-orders-preservation-of-ecitizen-records-amid-questions-over-sh94b"
   ],
   [
    "Win for Kenyans as state loses bid to keep unlawful e-Citizen fees",
    "The Standard, 22 Nov 2025",
    "https://www.standardmedia.co.ke/business/amp/crime-and-justice/article/2001534751/win-for-kenyans-as-state-loses-bid-to-keep-unlawful-e-citizen-fees"
   ],
   [
    "Outcry as Kenyans flag extra Ksh100 charge on eCitizen when paying for services",
    "Kenyans.co.ke, 3 Sep 2025",
    "https://www.kenyans.co.ke/news/115905-outcry-kenyans-flag-extra-ksh100-charge-ecitizen-when-paying-services"
   ],
   [
    "Kenyans to receive Maisha cards from November 1",
    "The Standard, 1 Nov 2023",
    "https://www.standardmedia.co.ke/sports/amp/national/article/2001484507/kenyans-to-receive-maisha-cards-from-november-1"
   ],
   [
    "New IDs will be valid for 10 years due to microchip; 972,630 Maisha Cards issued",
    "Nation",
    "https://nation.africa/kenya/news/new-ids-will-be-valid-for-10-years-due-to-microchip-state-4698712"
   ],
   [
    "Kenyan citizens who struggle to obtain IDs still blocked from enrolling to Maisha Namba, court told",
    "Namati, 2 Apr 2025",
    "https://namati.org/news-stories/kenyan-citizens-who-struggle-to-obtain-ids-still-blocked-from-enrolling-to-digital-id-maisha-namba-court-told/"
   ],
   [
    "State turns to chiefs to trace owners of 557,930 uncollected IDs ahead of 2027 polls",
    "The Star, 7 Nov 2026",
    "https://www.the-star.co.ke/news/2026-11-07-state-grapples-with-557930-uncollected-ids-ahead-of-2027-polls"
   ],
   [
    "Kenya’s digital birth registration platform enrols 270k newborns in two months",
    "Biometric Update, 21 Sep 2026",
    "https://www.biometricupdate.com/202609/kenyas-digital-birth-registration-platform-enrols-270k-newborns-in-two-months"
   ],
   [
    "Kenya fiber optic network expansion",
    "Techweez, 27 Oct 2026",
    "https://techweez.com/2026/10/27/kenya-fiber-optic-network-expansion/"
   ],
   [
    "Ruto’s 100,000km fibre optic network plan falters",
    "Nation, 2026",
    "https://nation.africa/kenya/business/ruto-s-100-000km-fibre-optic-network-plan-falters-5580286"
   ],
   [
    "Konza Technopolis records major progress as Silicon Savannah takes shape",
    "Kenya News Agency, 12 Aug 2026",
    "https://www.kenyanews.go.ke/konza-technopolis-records-major-progress-as-silicon-savannah-takes-shape/"
   ],
   [
    "Kenya, AFE and the World Bank Group provide a $390 million boost to the digital economy",
    "World Bank, 5 Apr 2023",
    "https://www.worldbank.org/en/news/press-release/2023/04/05/kenya-afe-and-the-world-bank-group-provide-a-390-million-boost-the-digital-economy"
   ],
   [
    "Kenya digital economy project disbursement 2026",
    "Rio Times, 16 Sep 2026",
    "https://www.riotimesonline.com/kenya-digital-economy-project-disbursement-2026/"
   ],
   [
    "Kenya records 11.1 billion cyber threats in 2025/26 financial year: CA report",
    "Kenyans.co.ke, 26 Sep 2026",
    "https://www.kenyans.co.ke/news/127374-kenya-records-111-billion-cyber-threats-202526-financial-year-ca-report"
   ],
   [
    "Kenya records 2.7 billion cyber threat events in three months",
    "Techweez, 26 Oct 2026",
    "https://techweez.com/2026/10/26/kenya-cyber-threats-q3-2026/"
   ],
   [
    "Computer Misuse and Cybercrimes (Amendment) Act 2025 enters into force",
    "Digital Policy Alert",
    "https://digitalpolicyalert.org/event/34689-computer-misuse-and-cybercrimes-amendment-act-2025-enters-into-force"
   ],
   [
    "Murkomen inaugurates board to tighten Kenya’s cybersecurity",
    "The Star, 2 Nov 2026",
    "https://www.the-star.co.ke/news/2026-11-02-murkomen-inaugurates-board-to-tighten-kenyas-cybersecurity"
   ],
   [
    "The Data Protection Act, No. 24 of 2019",
    "Office of the Data Protection Commissioner",
    "https://www.odpc.go.ke/wp-content/uploads/2024/02/TheDataProtectionAct__No24of2019.pdf"
   ],
   [
    "ODPC issues 184 compensation orders to data protection complainants",
    "Capital FM, Jan 2026",
    "https://www.capitalfm.co.ke/business/2026/01/odpc-issues-184-compensation-orders-to-data-protection-complainants"
   ],
   [
    "Lydia Chelagat nominated as Kenya’s Data Commissioner to succeed Immaculate Kassait",
    "Techweez, 9 Nov 2026",
    "https://techweez.com/2026/11/09/chelagat-nominated-data-commissioner/"
   ],
   [
    "Kenya’s Artificial Intelligence (AI) Strategy 2025–2030 launched at KICC, Nairobi",
    "Ministry of Information, Communications and the Digital Economy",
    "https://ict.go.ke/kenyas-artificial-intelligence-ai-strategy-2025-2030-launched-kicc-nairobi"
   ],
   [
    "Senate committee shoots down Nyamu’s Bill on AI",
    "The Star, 15 Oct 2026",
    "https://www.the-star.co.ke/news/2026-10-15-senate-committee-shoots-down-nyamus-bill-on-ai"
   ],
   [
    "Ten-year National Digital Master Plan unveiled",
    "Kenya News Agency, 12 Apr 2022",
    "https://www.kenyanews.go.ke/ten-year-national-digital-master-plan-unveiled/"
   ],
   [
    "Kenya, EU pursue digital ID interoperability under new DPI collaboration",
    "Biometric Update, 26 Nov 2026",
    "https://www.biometricupdate.com/202611/kenya-eu-pursue-digital-id-interoperability-under-new-dpi-collaboration"
   ],
   [
    "Data breaches expose more than systems, they expose accountability failures",
    "Amnesty International Kenya, 11 Aug 2026",
    "https://www.amnestykenya.org/data-breaches-expose-more-than-systems-they-expose-accountability-failures/"
   ],
   [
    "Huduma Centre visits hit 14.1m as Kenyans stick to in-person services",
    "Business Daily, 14 Jan 2026",
    "https://www.mwanaspoti.co.tz/bd/economy/huduma-centre-visits-hit-14-1m-kenyans-stick-in-person-services-5326544"
   ],
   [
    "Government Interoperability Framework, 3rd edition",
    "ICT Authority, Feb 2026",
    "https://cms.icta.go.ke/sites/default/files/2026-05/v3.0_Government%20Interoperability%20Framework%20(GIF).pdf"
   ]
  ]
 },
 "sector": {
  "name": "Fintech & payments",
  "tag": "Fintech & payments",
  "icon": "pay",
  "standfirst": "Payments have become public infrastructure. Central banks now run or mandate instant payment systems, link them across borders and plan digital currencies, while mobile money moves more than US$2 trillion a year. This month GovTec follows payments as a question of public policy: who builds the rails, who can compete on them, and how they stay up when they are attacked.",
  "keynums": [
   {
    "v": "79%",
    "l": "of adults worldwide have an account, up from 51% in 2011 (Global Findex 2025)",
    "c": 1
   },
   {
    "v": "US$2 tn+",
    "l": "moved through mobile money in 2025, across 2.3 billion registered accounts",
    "c": 4
   },
   {
    "v": "79.8 bn",
    "l": "Pix transactions in Brazil in 2025, worth R$35.3 trillion",
    "c": 10
   },
   {
    "v": "24.72 bn",
    "l": "UPI transactions in India in November 2026 alone",
    "c": 13
   },
   {
    "v": "91%",
    "l": "of 93 central banks surveyed by the BIS are exploring a central bank digital currency",
    "c": 5
   },
   {
    "v": "71.4 bn",
    "l": "transactions worth US$1.8 trillion through Africa’s instant payment systems in 2025",
    "c": 6
   }
  ],
  "infographic": {
   "title": "Payments as public infrastructure",
   "sub": "Rapid growth in use, with concentration and resilience as the open questions.",
   "blocks": [
    {
     "type": "stats",
     "title": "The scale of digital payments",
     "items": [
      {
       "icon": "person",
       "v": "79%",
       "l": "of adults worldwide have an account (2024 data)",
       "c": 1
      },
      {
       "icon": "phone",
       "v": "593 m",
       "l": "mobile money accounts active in a 30-day period, up 15% in 2025",
       "c": 4
      },
      {
       "icon": "transfer",
       "v": "61%",
       "l": "of adults in low- and middle-income countries made or received a digital payment",
       "c": 2
      },
      {
       "icon": "bank",
       "v": "85 of 93",
       "l": "central banks surveyed are exploring a retail or wholesale CBDC",
       "c": 5
      }
     ]
    },
    {
     "type": "iconArray",
     "title": "Registered is not active",
     "pct": 25.7,
     "icon": "phone",
     "big": "25.7%",
     "label": "of registered mobile money accounts were used in a typical month of 2025; almost three-quarters were inactive",
     "c": 4,
     "legend": [
      "Active in the month",
      "Inactive"
     ]
    },
    {
     "type": "meters",
     "title": "What 25 central banks told OMFIF and G+D (Dec 2026)",
     "items": [
      {
       "label": "Say offline payment capability needs public intervention",
       "pct": 71
      },
      {
       "label": "Estimate the top three private providers handle over 75% of volume",
       "pct": 57
      },
      {
       "label": "Fear declining use of public money could weaken its role as an anchor",
       "pct": 56
      },
      {
       "label": "Are somewhat concerned that stablecoins could displace the domestic currency",
       "pct": 40
      }
     ],
     "c": [
      8
     ]
    },
    {
     "type": "compare",
     "title": "Brazil’s Pix: transactions a year (billion)",
     "items": [
      {
       "label": "2021",
       "v": 9.4,
       "text": "9.4 bn",
       "icon": "chart"
      },
      {
       "label": "2022",
       "v": 24,
       "text": "24.0 bn",
       "icon": "chart"
      },
      {
       "label": "2023",
       "v": 41.7,
       "text": "41.7 bn",
       "icon": "chart"
      },
      {
       "label": "2024",
       "v": 63.4,
       "text": "63.4 bn",
       "icon": "chart"
      },
      {
       "label": "2025",
       "v": 79.8,
       "text": "79.8 bn",
       "icon": "chart",
       "hl": true
      }
     ],
     "c": [
      10
     ],
     "note": "GovTec calculation: Pix transactions rose about 8.5 times between 2021 and 2025."
    }
   ]
  },
  "body": [
   {
    "h": "Why payments are a governance topic",
    "p": [
     "For most people in low- and middle-income countries, the first digital public service they use is a payment. In those countries 61% of adults, or 82% of account owners, made or received a digital payment in 2024, up 27 percentage points since 2014 [2]. Three-quarters of people receiving government payments, and half of wage earners, receive the money into an account [1]. Yet 1.3 billion adults still lack access to financial services, about 900 million of whom have a mobile phone [1], and 300 million adults have accounts they do not use [3].",
     "Governments shape payments in three ways: by building rails themselves, as Brazil and India did; by setting rules that force private systems to connect; and by planning public money in digital form. Each of these was in the news in November 2026."
    ]
   },
   {
    "h": "Public instant payment systems",
    "p": [
     "Brazil’s central bank says Pix has become essential public digital infrastructure. It handled 79.8 billion transactions worth R$35.3 trillion in 2025, up from 9.4 billion in 2021 [10]; from January to October 2026 it processed 76 billion transactions, 17.6% more than a year earlier, and set a daily record of 319.7 million on 6 November [11]. India’s UPI processed 24.72 billion transactions worth ₹31.13 lakh crore in November 2026 alone, a record 824 million a day [13].",
     "In Africa, 39 instant payment systems serve 43 countries, but only Nigeria’s NIP is rated mature; 23 countries, home to 56% of the continent’s adults, have access to progressed or mature systems [7]. Together the continent’s systems handled 71.4 billion transactions worth US$1.8 trillion in 2025 [6]. In Europe, the Instant Payments Regulation required euro-area banks to receive instant transfers from January 2025 and send them, with payee verification, from October 2025; non-euro member states follow in 2027 [16]."
    ]
   },
   {
    "h": "Mobile money: big, but often idle",
    "p": [
     "Mobile money passed US$2 trillion in transactions in 2025. It took 20 years to reach US$1 trillion and four more to double [4]. There are 2.3 billion registered accounts, but in a typical month only 25.7% are used [4]. In Sub-Saharan Africa 40% of adults now have a mobile money account, up from 27% in 2021 [2].",
     "Kenya, this month’s focus country, shows the model at full scale: M-PESA moved KSh41.68 trillion in the year to March 2026, in 46.4 billion transactions [27]. It also shows the next stage. Bank-owned Pesalink started taking till, Paybill and QR payments in November 2026 [28], and Kenya’s draft payment law would give the central bank power to order interoperability [29]. Ghana recorded GH¢518.4 billion in mobile money transactions in 2025 [24]."
    ]
   },
   {
    "h": "Fraud, outages and cyberattacks",
    "p": [
     "As payments become instant, so does fraud. UK Finance reports £1.28 billion of payment fraud losses in 2025, including £576.4 million of authorised push payment fraud, up 19%; 66% of those cases started online [9]. Central banks are responding with design changes: Brazil plans a real-time fraud score for every Pix payment in 2027 [12], and the Reserve Bank of India has proposed a ‘stop switch’ and optional approval by a trusted person [15].",
     "Resilience is the other concern. On 29 November 2026 the Bank of Ghana temporarily lowered mobile money and bank transaction limits after cyberattacks on financial firms [25]. In a survey of 25 central banks published on 1 December by OMFIF with Giesecke+Devrient, more than 70% said a 24-hour outage of the largest payment provider would be a critical or significant threat to financial stability, and 71% said offline payment capability needs public intervention [8]."
    ]
   },
   {
    "h": "Across borders and in public money",
    "p": [
     "Regional links are multiplying. Project Nexus, which will connect the instant payment systems of India, Malaysia, the Philippines, Singapore and Thailand, appointed a technical operator in February 2026 and aims to go live in 2027 [19][20]. The Pan-African Payment and Settlement System connects 24 central banks and more than 200 commercial banks and payment providers [21]. In November, ASEAN+3 agreed to set up a working group on cross-border payments [22], and four Central Asian states and Azerbaijan backed linking their national QR systems [23].",
     "On public money, 91% of 93 central banks surveyed by the BIS are exploring a retail or wholesale digital currency [5]. The ECB’s Piero Cipollone said on 1 December that a digital euro could launch in 2029 if legislation is in place by the end of 2026, with a pilot for about 40,000 Eurosystem staff from September 2027 [17]. Consumer group BEUC wants it built as a public, cash-like payment method [18]."
    ]
   },
   {
    "h": "What people say",
    "p": [
     "GSMA Director General Vivek Badrinath says adoption and regular use of mobile money are surging, and “value is scaling even faster than volume” [4]. For the ECB, Piero Cipollone stresses that the central bank is “not a commercial entity that measures success by market share” [17]. UK Finance’s Ruth Ray says fraud “operates on an industrial scale” and that banks “cannot be the only line of defence” [9].",
     "Users and merchants are not all convinced. In Karachi, trader leader Atiq Mir says merchants, shopkeepers and customers remain hesitant about merchant QR payments [30]. In Johannesburg, fruit seller Given Zulu told TechCabal: “With cash, I can go buy stock immediately”, and a vegetable seller said scams made her distrust e-wallets [31]."
    ]
   },
   {
    "h": "GovTec’s assessment",
    "p": [
     "The strongest results in digital payments have come where the public sector built or mandated open rails and let private firms compete on top, as in Brazil and India. Where one private wallet dominates, regulators are now trying to open the market after the fact, as Kenya’s draft payment law shows. Two risks need more attention than they get. Concentration: OMFIF’s survey found 57% of central banks estimate that three private providers handle more than 75% of volume [8]. And dependence: when a country runs its daily commerce on digital rails, an outage or attack becomes a matter of public order, as Ghana saw in late November. Offline options, fraud controls built into the rails and clear rules on liability belong in payment policy from the start."
    ]
   }
  ],
  "tracker": {
   "title": "Who is doing what",
   "cols": [
    "Country or bloc",
    "Initiative",
    "Scale or stage",
    "Status"
   ],
   "rows": [
    [
     "Brazil",
     "Pix (Banco Central do Brasil)",
     "79.8 bn transactions in 2025; 76 bn Jan–Oct 2026 [10][11]",
     "Live; fraud score planned for 2027 [12]"
    ],
    [
     "India",
     "UPI (NPCI)",
     "24.72 bn transactions in Nov 2026 [13]",
     "Live; 30% market-share cap deadline under review [14]"
    ],
    [
     "Kenya",
     "M-PESA and Pesalink",
     "M-PESA KSh41.68 tn a year; Pesalink in shops from Nov 2026 [27][28]",
     "Live; national instant switch proposed"
    ],
    [
     "Nigeria",
     "NIBSS Instant Payment (NIP)",
     "Africa’s only mature instant payment system [7]",
     "Live"
    ],
    [
     "Ghana",
     "Mobile money",
     "GH¢518.4 bn in 2025 [24]",
     "Limits cut after cyberattacks, Nov 2026 [25]"
    ],
    [
     "Bangladesh",
     "Bangla QR",
     "Nearly 3 million merchants; daily value Tk110.38 crore (Aug 2026) [26]",
     "Scaling"
    ],
    [
     "Euro area",
     "Instant Payments Regulation and digital euro",
     "Banks sending instant payments since Oct 2025; digital euro pilot from Sep 2027 [16][17]",
     "Phasing in; launch possible in 2029"
    ],
    [
     "India, Malaysia, Philippines, Singapore, Thailand",
     "Project Nexus",
     "Technical operator appointed Feb 2026 [19]",
     "Go-live planned 2027 [20]"
    ],
    [
     "Africa",
     "PAPSS",
     "24 central banks and 200+ banks and payment providers [21]",
     "Expanding"
    ],
    [
     "ASEAN+3",
     "Cross-border payments working group",
     "Agreed 26 Nov 2026 [22]",
     "Being set up"
    ],
    [
     "Central Asia and Azerbaijan",
     "Linking national QR payment systems",
     "Five central banks backed a plan, Nov 2026 [23]",
     "Planning"
    ]
   ]
  },
  "watch": [
   "Whether NPCI extends the 31 December 2026 deadline for its UPI market-share cap [14].",
   "EU legislation on the digital euro, which the ECB needs by the end of 2026 for a 2029 launch [17].",
   "Brazil’s Pix fraud score and other 2027 security measures [12].",
   "How quickly the Bank of Ghana restores normal limits, and what it publishes about the attacks [25].",
   "Project Nexus testing and the first countries to go live in 2027 [20].",
   "The full OMFIF and G+D report on public intervention in payments [8]."
  ],
  "sources": [
   [
    "Mobile phone technology powers saving surge in developing economies (Global Findex 2025)",
    "World Bank, 16 Jul 2025",
    "https://www.worldbank.org/en/news/press-release/2025/07/16/mobile-phone-technology-powers-saving-surge-in-developing-economies"
   ],
   [
    "Digital technology is unlocking financial inclusion",
    "World Bank, All About Finance blog, 2025",
    "https://blogs.worldbank.org/en/allaboutfinance/digital-technology-is-unlocking-financial-inclusion"
   ],
   [
    "Banking on progress: why the next chapter of financial inclusion is so important",
    "CGAP, 19 Jul 2025",
    "https://www.cgap.org/blog/banking-on-progress-why-next-chapter-of-financial-inclusion-is-so-important"
   ],
   [
    "Mobile money accounted for $2 trillion in transactions in 2025, doubling since 2021",
    "GSMA, 24 Mar 2026",
    "https://www.gsma.com/newsroom/press-release/mobile-money-accounted-for-2-trillion-in-transactions-in-2025-doubling-since-2021-as-active-accounts-continue-to-grow/"
   ],
   [
    "Advancing in tandem: results of the 2024 BIS survey on central bank digital currencies and crypto (BIS Papers No 159)",
    "Bank for International Settlements, 2025",
    "https://www.bis.org/publ/bppdf/bispap159.htm"
   ],
   [
    "Africa’s instant payment systems processed $1.8 trillion in 2025: report",
    "The New Times via allAfrica, 19 Nov 2026",
    "https://allafrica.com/stories/202611200158.html"
   ],
   [
    "Nigeria’s NIP retains position as Africa’s only mature instant payment system",
    "Nairametrics, 19 Nov 2026",
    "https://nairametrics.com/2026/11/19/nigerias-nip-retains-position-as-africas-only-mature-instant-payment-system/"
   ],
   [
    "The case for public sector intervention in payments",
    "OMFIF, 1 Dec 2026",
    "https://www.omfif.org/2026/12/the-case-for-public-sector-intervention-in-payments/"
   ],
   [
    "Fraud report 2026",
    "UK Finance, 15 Jun 2026",
    "https://www.ukfinance.org.uk/news-and-insight/press-release/fraud-report-2026-press-release"
   ],
   [
    "Relatório de Gestão do Pix 2025",
    "Banco Central do Brasil, 2026",
    "https://www.bcb.gov.br/content/estabilidadefinanceira/pix/relatorio_de_gestao_pix/relatorio_gestao_pix_2026.pdf"
   ],
   [
    "Pix celebra 6 anos como motor de inclusão e eficiência financeira em todo o Brasil",
    "Agência Gov, 16 Nov 2026",
    "https://agenciagov.ebc.com.br/noticias/202611/pix-celebra-6-anos-como-motor-de-inclusao-e-eficiencia-financeira-em-todo-o-brasil"
   ],
   [
    "Banco Central projeta novos mecanismos de segurança para o Pix em 2027",
    "Agência Gov, 26 Nov 2026",
    "https://agenciagov.ebc.com.br/noticias/202611/forum-pix-projeta-avancos-para-2027"
   ],
   [
    "UPI in November: about 9,500 payments every second, and a record 824 million a day",
    "Business Today, 1 Dec 2026",
    "https://www.businesstoday.in/latest/trends/photo/upi-in-november-about-9500-payments-every-second-and-a-record-824-million-a-day-570538-2026-12-01"
   ],
   [
    "NPCI likely to defer UPI market cap deadline amid MDR uncertainty: report",
    "Inc42, 1 Dec 2026",
    "https://inc42.com/buzz/npci-likely-to-defer-upi-market-cap-deadline-amid-mdr-uncertainty-report/"
   ],
   [
    "RBI proposes greater customer control over digital payments to curb fraud",
    "Business Standard, 23 Nov 2026",
    "https://www.business-standard.com/amp/finance/news/rbi-proposes-greater-customer-control-over-digital-payments-to-curb-fraud-126112301054_1.html"
   ],
   [
    "Instant Payments Regulation",
    "European Central Bank",
    "https://www.ecb.europa.eu/paym/retail/instant_payments/html/instant_payments_regulation.ff.html"
   ],
   [
    "Interview with Piero Cipollone, Member of the Executive Board of the ECB, conducted by The Banker",
    "European Central Bank, 1 Dec 2026",
    "https://www.ecb.europa.eu/press/inter/date/2026/html/ecb.in261201~8bea2e3164.en.html"
   ],
   [
    "Digital euro: next steps",
    "BEUC, The European Consumer Organisation, 26 Aug 2026",
    "https://www.beuc.eu/tools/digital-euro-next-steps"
   ],
   [
    "Nexus Global Payments appoints technical operator",
    "Nasdaq (Nexus Global Payments press release), 9 Feb 2026",
    "https://www.nasdaq.com/press-release/nexus-global-payments-appoints-technical-operator-2026-02-09"
   ],
   [
    "Philippines nears seamless cross-border payments with Project Nexus link",
    "Manila Bulletin, 3 Mar 2026",
    "https://mb.com.ph/2026/03/03/philippines-nears-seamless-cross-border-payments-with-project-nexus-link"
   ],
   [
    "PAPSS targets accelerated adoption, transaction growth as network expands across Africa",
    "Techeconomy, 17 Sep 2026",
    "https://techeconomy.ng/papss-targets-accelerated-adoption-transaction-growth-as-network-expands-across-africa"
   ],
   [
    "China, Japan, South Korea and ASEAN launch talks on digital payments across borders",
    "Reuters (via Yahoo Finance), 26 Nov 2026",
    "https://finance.yahoo.com/markets/currencies/articles/china-japan-south-korea-asean-050137701.html"
   ],
   [
    "Four Central Asian states and Azerbaijan move to link QR payment systems",
    "The Times of Central Asia, 23 Nov 2026",
    "https://timesca.com/four-central-asian-states-and-azerbaijan-move-to-link-qr-payment-systems/"
   ],
   [
    "Mobile money transactions reach GH¢518b in 2025",
    "Graphic Online, 2 Feb 2026",
    "https://www.graphic.com.gh/business/business-news/mobile-money-transactions-reach-ghc518b-in-2025.html"
   ],
   [
    "Cyberattacks prompt emergency BoG caps on digital payments",
    "Graphic Online, 30 Nov 2026",
    "https://www.graphic.com.gh/business/business-news/cyberattacks-prompt-emergency-bog-caps-on-digital-payments.html"
   ],
   [
    "Bangla QR transactions cross Tk110cr",
    "Dhaka Tribune, 24 Aug 2026",
    "https://www.dhakatribune.com/business/418225/bangla-qr-transactions-cross-tk110cr"
   ],
   [
    "Safaricom FY26 results: M-PESA explained",
    "tech-ish, 7 May 2026",
    "https://tech-ish.com/2026/05/07/safaricom-fy26-mpesa-results-explained/"
   ],
   [
    "Pesalink takes on Lipa na M-PESA with till numbers, starting at Quickmart",
    "tech-ish, 24 Nov 2026",
    "https://tech-ish.com/2026/11/24/pesalink-takes-on-lipa-na-m-pesa-with-till-numbers-starting-at-quickmart/"
   ],
   [
    "Draft National Payment System Policy and National Payment System Bill, 2026",
    "Central Bank of Kenya, 21 Sep 2026",
    "https://www.centralbank.go.ke/2026/09/21/draft-national-payment-system-policy-and-national-payment-system-bill-2026/"
   ],
   [
    "P2M uptake slow in major markets",
    "The Express Tribune, 15 Feb 2026",
    "https://tribune.com.pk/story/2592641/p2m-uptake-slow-in-major-markets"
   ],
   [
    "Johannesburg’s street traders remain fiercely cash-first",
    "TechCabal, Sep 2025",
    "https://techcabal.com/2025/09/02/johannesburg-streets-traders-remain-fiercely-cash-first/"
   ]
  ]
 }
},
{
  key:'2026-11', label:'November 2026', published:'2 Nov 2026',
  country:{
    id:'uganda', name:'Uganda', iso2:'ug', region:'Africa', capital:'Kampala', lat:0.3476, lon:32.5825, bbox:[29.4,-1.7,35.3,4.4],
    standfirst:'Uganda has re-registered most of its population for a new national ID, launched a five-year national data strategy and licensed satellite internet this year. It also switched the internet off for four days around its January election, and its flagship World Bank connectivity project has been cut back. This month GovTec follows how the pieces fit together.',
    facts:[
      ['Capital','Kampala'],
      ['Coordinates of capital','0.35° N, 32.58° E'],
      ['Region','East Africa (landlocked)'],
      ['Land borders','Kenya, South Sudan, DR Congo, Rwanda, Tanzania'],
      ['Area','About 241,550 km², including part of Lake Victoria'],
      ['Population','45,905,417 (2024 census) [2]'],
      ['Official languages','English and Swahili'],
      ['Currency','Ugandan shilling (UGX)'],
      ['Time zone','East Africa Time, UTC+3'],
      ['Internet domain · calling code','.ug · +256'],
      ['Independence','9 October 1962']
    ],
    factsNote:'Population from the final 2024 census; other basic facts are general reference information.',
    keynums:[
      {v:'45.9 million',l:'people counted in the 2024 national census',c:2},
      {v:'145 of 194',l:'Uganda’s rank in the UN E-Government Development Index 2026 (score 0.551), up from 150th of 193 in 2024',c:21},
      {v:'35 million',l:'people in the national ID system after the 2025–26 mass registration',c:3},
      {v:'38 million',l:'active mobile money customers, July 2026',c:10},
      {v:'UGX 1.66 tn',l:'five-year cost of the National Data Strategy launched in October 2026',c:5},
      {v:'4 days',l:'of near-total internet blackout around the January 2026 general election',c:14}
    ],
    infographic:{title:'How Uganda’s digital government fits together', sub:'Strong building blocks; delivery and trust are the weak links.', blocks:[
      {type:'flow', title:'From identity to services', steps:[
        {icon:'id', label:'National ID (NIRA)', note:'About 35 million people in the system', c:[3]},
        {icon:'shield', label:'UGPass digital ID and e-signature', c:[6]},
        {icon:'link', label:'UGhub data exchange', note:'135 platforms integrated; target 300 by 2030/31', c:[5]},
        {icon:'globe', label:'UGOV single services platform', note:'Unveiled in November 2025', c:[7]},
        {icon:'phone', label:'Mobile money', note:'38 million active customers, July 2026', c:[10]}]},
      {type:'iconArray', title:'ID cards: printed is not delivered', pct:35.5, icon:'card', big:'35.5%', label:'of national ID cards shipped to districts had been collected by 8 February 2026: 2.58 million of 7.26 million', c:3, legend:['Collected','Waiting']},
      {type:'stats', title:'Trust and access', items:[{icon:'wifi', v:'4 days', l:'near-total internet blackout around the January 2026 election', c:14},{icon:'coin', v:'UGX 1.4 tn', l:'in expected transactions stalled during the blackout, per Unwanted Witness', c:14},{icon:'law', v:'~14,000', l:'organisations registered with the data protection office, against an estimated 500,000+ handling personal data', c:12}]}]},
    charts:[
      {title:'Uganda’s UN E-Government rank, 2003–2026',sub:'Rank among countries assessed (193 UN member states; 194 countries in 2026); a lower number is better',type:'bar',fmt:'int',
       rows:[['2003',119],['2008',133],['2012',143],['2014',156],['2016',128],['2018',135],['2020',137],['2022',144],['2024',150],['2026',145,'hl']],c:[1,21]},
      {title:'National ID mass registration, results at 8 February 2026',sub:'Share of each target reached, per cent',type:'bar',fmt:'dec',
       rows:[['Legacy records migrated',100],['Renewals and updates (target 15.8 m)',90.5],['New registrations (target 17.2 m)',37.3,'hl'],['Shipped cards collected by citizens',35.5,'hl']],c:[3]}
    ],
    body:[
      {h:'Why Uganda, why now',p:[
        'Uganda is a useful test of what happens when a government invests in the building blocks of digital public infrastructure but the wider environment does not keep pace. Its score in the UN E-Government Development Index, 0.446, is above the African average of 0.425 but well below the world average of 0.638 [7]. Its rank slipped at each survey from 2016 to 2024, from 128th to 150th [1]; in the 2026 survey it climbed five places to 145th of 194, with a score of 0.551 against a new world average of 0.6675 [21]. The online services score is the strongest part of the index (0.607); telecommunications infrastructure is the weakest (0.230) [1].',
        'Officials point to progress on the government side: a 4,387 km national backbone, the UGhub integration platform and the UGPass digital identity and e-signature service. They acknowledge weak integration between systems, limited digital skills, cyber risks and tight funding [6]. October 2026 brought two signals of where the government wants to go next: Kampala hosted the 4th Digital Government Africa summit on 6–8 October [6], and the Ministry of ICT and National Guidance launched a National Data Strategy for 2026/27–2030/31 [5].'
      ]},
      {h:'Identity: almost everyone on the register, but cards and newcomers lag',p:[
        'The national ID run by the National Identification and Registration Authority (NIRA) is the foundation for most services. To migrate old records, renew expiring cards and register new citizens, NIRA ran a parish-level mass registration from May 2025, extended to 8 February 2026. By then about 35 million people were in the system [3].',
        'The results are uneven. All 28.6 million legacy records were migrated and 90.5% of planned renewals and updates were done, but only 37.3% of the 17.2 million targeted new registrations were achieved. Of 7.26 million cards shipped to districts, just 2.58 million had been collected [3]. The registrar called new registration an area for concerted effort [3].',
        'Civil society has long argued that the ID system excludes poorer and marginalised people. Unwanted Witness has pointed to the UGX 50,000 replacement fee, higher than in Kenya and Rwanda, and to the absence of a published data protection impact assessment for the new-generation ID [16]. NIRA has not published reasons for the low collection rate; cost, distance and awareness are all plausible factors that deserve study.'
      ]},
      {h:'Data and integration: a costed plan',p:[
        'The National Data Strategy has three pillars: data governance, data infrastructure and strategic use of data. It is costed at UGX 1,662.6 billion over five years [5], about US$450 million at the Bank of Uganda’s average 2026 exchange rate [10]. Its targets for 2030/31 are to raise the number of government platforms integrated through UGhub from 135 to 300, raise the share of national development plan indicators backed by verifiable data from 36% to 80%, and build two Tier IV data centres with 10 petabytes of sovereign storage [5]. Funding is expected from the government budget, fees for value-added data services, development partners and private co-investment [5].',
        'The strategy was developed with UNDP and UN Global Pulse and validated by 131 organisations [5]. The Permanent Secretary said it lays the groundwork for a planned national AI strategy [5]. Uganda is also exploring AI cooperation with Korea, including AI translation of government information into local languages [17].',
        'Members of Parliament raised two practical tests at the launch: whether data, much of it reportedly hosted abroad, will be kept safe; and whether people can afford the devices to use digital services at all, given a 10% import duty on entry-level devices [4].'
      ]},
      {h:'Connectivity: a flagship project cut back',p:[
        'The World Bank-financed Uganda Digital Acceleration Project – GovNet (UDAP) was approved in June 2021 for US$200 million but only became effective in May 2023 [8]. A 2025 review rated implementation moderately unsatisfactory and proposed cutting the project to about US$87 million, removing the national backbone component and almost all of the US$57 million planned for refugee-hosting communities [8]. By June 2025 US$44.2 million had been disbursed [8]. The project was due to close on 30 May 2026 and the government requested a 17-month extension [9]; GovTec has not found a published decision.',
        'Satellite internet is now an alternative for those who can pay. Uganda ordered Starlink to stop operating on 1 January 2026, before the election [14], then granted it a five-year licence in May 2026 with conditions including a national gateway and local staff. Residential service became available on 1 September 2026 [15].'
      ]},
      {h:'Money: mobile money moves more than the economy produces',p:[
        'Mobile money is Uganda’s most widely used digital public service in practice, even though it is privately run. Transactions worth UGX 365.9 trillion passed through mobile money in 2025, and UGX 263 trillion in the first seven months of 2026 [10]. That is roughly US$99 billion a year at 2026 exchange rates [10], about twice the US$50 billion size of the economy cited in the national plan [5]. Active customers reached 38 million in July 2026, with 1.3 million agents [10].',
        'This dependence raised the cost of the January shutdown. Unwanted Witness, citing industry estimates of about UGX 357 billion in digital payments a day, put the value of stalled transactions over the four-day blackout at about UGX 1.4 trillion; agents reported withdrawals collapsing [14].',
        'Cross-border payments are next. On 3 November 2026 the Minister for EAC Affairs told Parliament that the East African Community is building an integrated payment and settlement system so that people and businesses can pay between partner states in local currencies through bank accounts, mobile money wallets or other authorised channels, under a masterplan adopted in 2025. Today’s East African Payment System links the RTGS systems of Uganda, Kenya, Tanzania and Rwanda; no dates or budget were given for the wider system [20].'
      ]},
      {h:'Rights and trust: enforcement starts, the shutdown lingers',p:[
        'The Data Protection and Privacy Act 2019 is now being enforced. The Personal Data Protection Office ruled in July 2025 that Google had failed to register and had transferred data abroad without adequate safeguards, and secured its first criminal conviction against a digital lender the same month [13][12]. Yet the office says only about 14,000 organisations are registered, against an estimated 500,000 that collect personal data [12].',
        'The internet shutdown is the main mark against trust. Civil society groups describe it as deliberate and centrally coordinated: public internet collapsed nationwide on the evening of 13 January, partial service returned on 18 January and full service on 26 January, with social media blocked for eight more days [14]. They call for judicial oversight of any future shutdown and transparency on regulators’ orders [14].'
      ]},
      {h:'GovTec’s assessment',p:[
        'Uganda has many of the right components: a near-universal ID register, an integration hub, a costed data strategy, an active data protection regulator and one of Africa’s deepest mobile money markets. The weak links are delivery and trust. Card collection and new registrations lag, the main connectivity project has been halved, device costs limit access, and the January shutdown showed that digital services can be switched off with little legal check. Whether the 300-platform target is met will depend less on technology than on funding the strategy in annual budgets and on rebuilding confidence that services will stay on.',
        'The link to this month’s sector is direct: about 65% of Ugandans depend on agriculture, and the new agriculture plan includes e-vouchers for inputs and digital extension [18]. Agro-industrialisation is also one of the priority sectors the data strategy is meant to serve [5]. See the Agritech sector page for how other countries are building farmer registries on top of national ID.'
      ]}
    ],
    policy:{rows:[
      ['Data Protection and Privacy Act 2019 (Cap. 97)','2019','Requires organisations handling personal data to register with the Personal Data Protection Office; sets rules on consent and cross-border transfers [12][13]','In force; enforcement since 2025'],
      ['Digital Transformation Roadmap 2023/24–2027/28','2023','Framework for national digital priorities, used to align partner projects [17]','In implementation'],
      ['National Data Strategy 2026/27–2030/31','2026','Data governance, infrastructure and use; UGhub and data centre targets; UGX 1,662.6 bn [5]','Launched October 2026'],
      ['Agriculture Strategic Plan 2025/26–2029/30','2026','UGX 17 trillion plan including input e-vouchers and e-extension [18]','Launched January 2026'],
      ['National AI strategy','—','Planned; the data strategy is described as its groundwork [5]','Not yet published']
    ]},
    implementation:{rows:[
      ['National ID: legacy data migration','By Feb 2026','done','28.6 million records migrated [3]'],
      ['National ID: renewals and updates','Target 15.8 million','on track','14.3 million done, 90.5% [3]'],
      ['National ID: new registrations','Target 17.2 million','delayed','6.4 million, 37.3% [3]'],
      ['National ID: card collection','Ongoing','delayed','2.58 million of 7.26 million shipped cards collected [3]'],
      ['UDAP-GovNet connectivity project','Closing 30 May 2026','delayed','Cut from US$200 m to about US$87 m; 17-month extension requested [8][9]'],
      ['UGhub integration','300 platforms by 2030/31','not started','Baseline 135 platforms; strategy launched October 2026 [5]'],
      ['Data controller registration','All data handlers','delayed','About 14,000 registered against 500,000+ estimated [12]'],
      ['Satellite internet licensing','2026','done','Starlink licensed May 2026; residential service from 1 Sep 2026 [15]'],
      ['Business registration on mobile (URSB Connect app)','Launched 5 Nov 2026','done','Company and business-name registration, searches, annual returns and trademarks on Android and iOS, alongside the eRegistry [19]'],
      ['EAC cross-border payment and settlement system','No date set','unclear','Masterplan adopted 2025; current EAPS links four RTGS systems; no dates or budget announced [20]']
    ]},
    voices:[
      {who:'Dr Aminah Zawedde, Permanent Secretary, Ministry of ICT and National Guidance',group:'Government',stance:'support',view:'Reliable data lets government decide, for example, whether a community needs a health facility and of what level.',c:4},
      {who:'Hatwib Mugasa, Executive Director, NITA-U',group:'Government',stance:'support',view:'The focus has moved from connecting government institutions to delivering services that change citizens’ lives.',c:6},
      {who:'Claire Ollama, NIRA',group:'Government',stance:'mixed',view:'New registrations remain well below target and need concerted effort; applicants should collect waiting cards.',c:3},
      {who:'Baker Birikujja, Personal Data Protection Office',group:'Government',stance:'mixed',view:'Registration is a legal duty, and citizens should question businesses that photocopy their ID cards.',c:12},
      {who:'Hon. Andrew Ojok Oulanyah, Chair, Parliamentary ICT Committee',group:'Government',stance:'concern',view:'The data strategy means little if people cannot reach services; the 10% duty on entry-level devices should be reviewed.',c:4},
      {who:'Hon. Sheilah Amaniyo, MP',group:'Government',stance:'concern',view:'Asked how citizens’ data will be protected when much of it is reportedly hosted abroad.',c:4},
      {who:'Unwanted Witness and WOUGNET',group:'Civil society',stance:'concern',view:'The January blackout was deliberate and nationwide; future shutdowns should need judicial approval.',c:14},
      {who:'Unwanted Witness',group:'Civil society',stance:'concern',view:'The ID replacement fee and missing privacy safeguards risk excluding poorer people from services.',c:16},
      {who:'Maurice Taremwa, ISACA Kampala Chapter',group:'Expert',stance:'mixed',view:'Digital trust in Uganda is stable but fluid.',c:12}
    ],
    watch:[
      'Whether the World Bank extends UDAP-GovNet and what it delivers before closing [9].',
      'NIRA figures on new registrations and card collection through 2026 [3].',
      'Whether the National Data Strategy is funded in the 2027/28 budget, and progress from 135 towards 300 integrated platforms [5].',
      'Publication of the national AI strategy [5].',
      'Any review of the import duty on entry-level devices [4].',
      'Legal safeguards on internet shutdowns, as demanded by civil society [14].',
      'Whether the EAC sets dates and funding for its regional payment system, and whether mobile money wallets are connected to it [20].'
    ],
    sources:[
      ['Uganda country data','UN E-Government Knowledgebase, UN DESA','https://publicadministration.un.org/egovkb/en-us/Data/Country-Information/id/179-Uganda'],
      ['Uganda’s population stands at 45,905,417','NTV Uganda','https://www.ntv.co.ug/ug/news/national/uganda-s-population-stands-at-45-905-417-4785208'],
      ['35 million Ugandans registered in national ID drive','New Vision, 9 Feb 2026','https://www.newvision.co.ug/category/news/35-million-ugandans-registered-in-national-id-NV_227736_022026'],
      ['Uganda launches UGX 1.663 trillion National Data Strategy','Uganda Broadcasting Corporation, 20 Oct 2026','https://ubc.go.ug/2026/10/20/uganda-launches-ugx-1-663-trillion-national-data-strategy-to-drive-digital-economy-and-public-planning'],
      ['Uganda targets 300 integrated government platforms under new data strategy','allAfrica, 21 Oct 2026','https://allafrica.com/stories/202610220526.html'],
      ['Uganda to host Africa digital summit amid service delivery reform push','Nile Post','https://nilepost.co.ug/news/339521/uganda-to-host-africa-digital-summit-amid-service-delivery-reform-push'],
      ['Uganda launches platform to centralise all government services','Ecofin Agency, 25 Nov 2025','https://www.ecofinagency.com/news-digital/2511-50801-uganda-launches-platform-to-centralize-all-government-services'],
      ['Uganda Digital Acceleration Project-GovNet: mid-term review aide memoire','World Bank, 2025','https://documents1.worldbank.org/curated/en/099062725052021757/pdf/P171305-de6358f2-8cbd-4a74-9160-b2717d5d9b2e.pdf'],
      ['Govt in race against time on Shs750b fibre project','Daily Monitor, 2 Nov 2025','https://www.monitor.co.ug/uganda/news/national/govt-in-race-against-time-on-shs750b-fibre-project-5251526'],
      ['Mobile money value reaches 72 per cent of 2025 total','UG Business (Bank of Uganda data), 9 Oct 2026','https://ugbusiness.com/2026/10/digital-economy/mobile-money-value-reaches-72-per-cent-of-2025-total'],
      ['UCC report: mobile money active users hit 36.7 million','Matooke Republic, 2 Jun 2026','https://www.matookerepublic.com/news/20260602/ucc-report-mobile-money-active-users-hit-36-7-million-as-ugandans-transact-shs2-37-billion-in-three-months/'],
      ['Over 500,000 Ugandan firms collect personal data without registration','Eagle Online, 19 Aug 2026','https://eagle.co.ug/2026/08/19/over-500000-ugandan-firms-collect-personal-data-without-registration-pdpo/'],
      ['Uganda’s data protection office finds Google in breach of privacy','URSB, 12 Aug 2025','https://ursb.go.ug/2025/08/12/ugandas-data-protection-office-finds-google-in-breach-of-privacy/'],
      ['No Signal, No Voice: what really happened during Uganda’s 2026 election shutdown','Unwanted Witness, 23 Feb 2026','https://www.unwantedwitness.org/no-signal-no-voice-what-really-happened-during-ugandas-2026-election-shutdown/'],
      ['Starlink is now live in Uganda','Space in Africa, 1 Sep 2026','https://spaceinafrica.com/2026/09/01/starlink-is-now-live-in-uganda/'],
      ['A call for inclusivity, trust and accountability in reforming Uganda’s national ID system','Unwanted Witness, 10 Jun 2024','https://www.unwantedwitness.org/a-call-for-inclusivity-trust-and-accountability-in-reforming-ugandas-national-id-system/'],
      ['Uganda and South Korea explore AI and digital transformation partnership','TechAfrica News, 15 Oct 2026','https://techafricanews.com/2026/10/15/uganda-south-korea-ai-digital-transformation-partnership/'],
      ['MAAIF unveils strategic blueprints to transform Uganda’s agriculture by 2030','Publicist East Africa, 5 Jan 2026','https://publicisteastafrica.com/maaif-unveils-strategic-blueprints-to-transform-ugandas-agriculture-by-2030/'],
      ['New URSB mobile App aims to end long queues, boost business formalisation','Daily Monitor, 5 Nov 2026','https://www.monitor.co.ug/uganda/news/national/new-ursb-mobile-app-aims-to-end-long-queues-boost-business-formalisation-5659420'],
      ['EAC member states plot to reduce dollar dependence','Parliament of Uganda (via APO Group), 3 Nov 2026','https://www.africa-newsroom.com/press/uganda-east-african-community-affairs-eac-member-states-plot-to-reduce-dollar-dependence?lang=en'],
      ['United Nations E-Government Survey 2026, annex: EGDI 2026 by countries','UN DESA, 2026','https://desapublications.un.org/file/23141/download']
    ]
  },
  sector:{
    name:'Agritech', tag:'Agriculture', icon:'agri',
    standfirst:'Governments are building farmer registries on top of national ID, using AI to give advice in local languages and using satellites to estimate harvests. From 30 December, EU trade rules will require plot-level proof that imported cocoa, coffee and other goods did not come from deforested land. This month GovTec follows agritech as public infrastructure, not only as a start-up market.',
    keynums:[
      {v:'US$16.2 bn',l:'global agrifoodtech venture funding in 2025, flat on 2024, with deals down 12%',c:1},
      {v:'US$9 bn',l:'invested upstream, in farms and food production, in 2025: up 7%',c:1},
      {v:'110 million',l:'Farmer IDs issued under India’s Digital Agriculture Mission by October 2026',c:2},
      {v:'6.58 million',l:'Kenyan farmers registered on KIAMIS for fertiliser e-vouchers (March 2025)',c:5},
      {v:'1,000+',l:'digital agriculture initiatives documented by FAO’s AgriTech Observatory in Europe and Central Asia',c:12},
      {v:'30 Dec 2026',l:'date the EU Deforestation Regulation starts to apply to large and medium operators',c:11}
    ],
    infographic:{title:'How a farmer registry turns into support', sub:'Countries are building agriculture services on top of national ID.', blocks:[
      {type:'flow', title:'The DPI path for agriculture', steps:[
        {icon:'id', label:'National ID', note:'The foundation for registering farmers', c:[3]},
        {icon:'leaf', label:'Farmer registry', note:'Farmer, land plot and crop records', c:[3]},
        {icon:'coin', label:'Targeted subsidies', note:'For example Kenya’s fertiliser e-vouchers', c:[5]},
        {icon:'phone', label:'Advice in local languages', note:'For example India’s Bharat-VISTAAR', c:[4]},
        {icon:'globe', label:'Traceability for trade', note:'EU deforestation rules apply from 30 December 2026', c:[11]}]},
      {type:'stats', title:'Scale so far', items:[{icon:'id', v:'110 m', l:'Farmer IDs issued in India by October 2026', c:2},{icon:'people', v:'6.58 m', l:'Kenyan farmers registered for fertiliser e-vouchers (March 2025)', c:5},{icon:'coin', v:'US$2.65 bn', l:'saved by removing 13 million ineligible beneficiaries from India’s PM-KISAN, according to a 2025 DPI report', c:3}]},
      {type:'compare', title:'Where private agritech money went in 2025', items:[{label:'All agrifoodtech venture funding', v:16.2, text:'US$16.2 bn', icon:'chart'},{label:'Upstream: farms and food production', v:9, text:'US$9 bn', icon:'leaf', hl:true},{label:'Climate tech within agrifood', v:3.9, text:'US$3.9 bn', icon:'globe'}], c:[1]}]},
    body:[
      {h:'Why agritech is a governance topic',p:[
        'Farming is where digital public infrastructure meets the largest number of poor people. In Uganda, this month’s focus country, about 65% of people depend on agriculture for their livelihoods [13]. Governments spend heavily on input subsidies, credit and extension, and the main question is how to get that support to genuine farmers. A 2025 report on DPI for agriculture, backed by the Gates Foundation, argues that most agricultural digitalisation so far has produced isolated systems that cannot share data, and that shared registries, payments and data exchange can fix this [3].'
      ]},
      {h:'Registries are the base layer',p:[
        'The common first step is a farmer registry linked to national ID. India has issued 110 million Farmer IDs under its Digital Agriculture Mission, five months ahead of its March 2027 deadline [2]. The DPI report credits ID-linked payments with removing 13 million ineligible beneficiaries from India’s PM-KISAN income support, which it says saved about US$2.65 billion [3]. Kenya ties its fertiliser subsidy to registration on KIAMIS: 6.58 million farmers and 53.6 million e-vouchers by March 2025 [5].',
        'Others are earlier on the path. Lesotho launched a national farmers portal in August 2026, registering farmers against their national ID and GPS-mapped land parcels using a GovStack specification [8]. Nigeria’s agriculture minister called in September 2026 for one national register anchored on the National Identification Number, with states enumerating farmers and the federal ministry setting one interoperable standard; the ministry itself named siloed and duplicate records as the main obstacle [6][7]. Ethiopia’s Digital Agriculture Roadmap 2025–2033 plans 22 use cases built on its Fayda national ID [3].'
      ]},
      {h:'AI advice in farmers’ own languages',p:[
        'India launched Bharat-VISTAAR in February 2026, describing it as AI-based digital public infrastructure for farm advice. Farmers reach it by phone helpline, chatbot or app for weather, prices, pest alerts, soil health and scheme information, drawing on AgriStack, weather and market data. It launched in Hindi and English, with plans for 11 languages within six months [4].',
        'Language and offline use decide whether tools are used. When the World Food Programme screened 22 local digital agriculture tools in Tajikistan using FAO’s AgriTech Observatory, it kept seven, judged on language, offline functions and relevance to farmers [12].'
      ]},
      {h:'Satellites and statistics',p:[
        'On 24 October 2026 NASA and the US Department of Agriculture signed an agreement to apply Earth observation data and geospatial analytics to crop monitoring, acreage and yield estimates and drought assessment, as part of USDA’s data modernisation plan [9]. Better official crop statistics matter well beyond the United States, because they move global prices and food security planning.'
      ]},
      {h:'Trade rules force traceability',p:[
        'The EU Deforestation Regulation requires proof that products such as cocoa, coffee, palm oil, soy, cattle, rubber and wood were not grown on land deforested after 2020. After two postponements it applies from 30 December 2026 to large and medium operators and from 30 June 2027 to most micro and small operators [11]. Non-EU suppliers acting as operators must still supply plot-level geolocation, while small EU primary operators may use a postal address instead [10]. Nigeria’s ministry links its farmer registry partly to this pressure, so that exports such as cocoa, sesame and cashew are not rejected at port [6].',
        'Uganda, this month’s focus country, sends more than 60% of its coffee exports to the EU, and in the year to March 2025 exported 6.87 million bags worth US$1.84 billion, according to agriculture ministry data reported by Nile Post [18]. It has been registering coffee farmers and mapping their plots for the regulation: by August 2026 more than 1.6 million farmers were registered against a target of 1.2 million, an agricultural officer for Greater Masaka told the Daily Monitor in October [16]. The same report quotes farmers in Masaka and Kyotera who said many villages had never seen an enumerator, that some people were registered without their consent and that some registration cards were rejected [16]. A digital platform built by the Uganda Coffee Farmers Alliance with the National Coffee Research Institute aims to trace each coffee lot back to individual farms; the alliance says farmers’ rights under Uganda’s Data Protection and Privacy Act 2019 apply to the data [17].'
      ]},
      {h:'Where the money is going',p:[
        'Private investment is flat overall but shifting towards the farm. AgFunder counts US$16.2 billion of agrifoodtech venture funding in 2025, the same as 2024, with deal numbers down 12%. Upstream funding rose 7% to US$9 billion, climate technology within the sector recovered to US$3.9 billion, and deep-technology companies made up 32% of deals [1]. Debt reached 18.2% of funding, its highest share in a decade [1]. The summary does not break out Africa or South Asia, where most smallholders farm.'
      ]},
      {h:'GovTec’s assessment',p:[
        'The strongest returns in agritech for lower-income countries are coming from public infrastructure, not from venture-funded products: ID-linked registries that cut leakage from subsidies, and payments that put support directly into farmers’ accounts. The risks are the familiar DPI risks. Farmers without ID or network coverage can be left out, data collected for subsidies can be reused without consent, and registries built by different agencies can duplicate one another, as Nigeria has found [6]. The EU deadline on 30 December will test whether exporting countries can link farmer, plot and shipment data quickly enough to keep market access.'
      ]}
    ],
    tracker:{title:'Who is doing what',cols:['Country or bloc','Initiative','Scale or stage','Status'],rows:[
      ['India','AgriStack Farmer IDs, Digital Agriculture Mission','110 million IDs; deadline 31 Mar 2027 [2]','Ahead of schedule'],
      ['India','Bharat-VISTAAR AI advisory','Launched 17 Feb 2026; Hindi and English first [4]','Live, expanding'],
      ['Kenya','KIAMIS registry and fertiliser e-vouchers','6.58 million farmers; 53.6 million e-vouchers (Mar 2025) [5]','Operating'],
      ['Nigeria','National Digital Farmers Registry, anchored on NIN','Unified register proposed Sep 2026; no total published [6][7]','Planning'],
      ['India','Agri Welfare Portal: single window for PM-KISAN, AgriStack and crop insurance','Upgraded 19 Oct 2026; online eligibility checks, DBT payments, works on basic phones [14]','Live'],
      ['Nigeria','AgroPass (FCMB with Mastercard): farmers linked to buyers, inputs and lenders','FCMB lent ₦364.6 billion to agriculture last year, reaching 196,000+ smallholders [15]','Launched Oct 2026'],
      ['Lesotho','Lesotho Farmers Portal on a GovStack specification','Farmers linked to national ID and GPS land parcels [8]','Live since Aug 2026'],
      ['Ethiopia','Digital Agriculture Roadmap 2025–2033','22 use cases using the Fayda ID [3]','Planned'],
      ['Uganda','E-vouchers and e-extension in the Agriculture Strategic Plan','Part of a UGX 17 trillion plan, 2025/26–2029/30 [13]','Planned'],
      ['United States','NASA–USDA Earth observation agreement','Crop acreage, yield and drought data [9]','Signed 24 Oct 2026'],
      ['Uganda','Coffee farmer registration and plot mapping for EU traceability','1.6 million+ farmers registered by Aug 2026 against a 1.2 million target; farmers report gaps [16]','Under way'],
      ['European Union','Deforestation Regulation traceability','Large and medium operators from 30 Dec 2026 [11]','Upcoming']
    ]},
    watch:[
      'The EU Deforestation Regulation taking effect on 30 December 2026, and whether exporters’ traceability systems are ready [11].',
      'Whether Uganda’s small-scale coffee farmers are registered before their deadline of 30 June 2027, and how consent complaints are handled [16].',
      'Whether Nigeria publishes a single registry standard and first registration numbers [6].',
      'How many languages Bharat-VISTAAR supports and how many farmers use it [4].',
      'First products from the NASA–USDA agreement in official crop estimates [9].',
      'AgFunder’s next annual report, expected in early 2027, for any recovery in funding [1].'
    ],
    sources:[
      ['Agrifoodtech funding is flat. The interesting part is where it isn’t','AgFunder News, 18 Mar 2026','https://agfundernews.com/agrifoodtech-funding-is-flat-the-interesting-part-is-where-it-isnt'],
      ['Farmer ID: 11 crore digital IDs under Digital Agriculture Mission','NEXT IAS, 26 Oct 2026','https://www.nextias.com/ca/current-affairs/26-10-2026/farmer-id-digital-agriculture-mission'],
      ['Digital Public Infrastructure: a new approach for the agriculture sector','Co-Develop and Center for Open Societal Systems, with Gates Foundation support, 2025','https://connect4impact.worldbank.org/system/files/2026-02/DPI-Approach-for-Agriculture-Sector_Final_.pdf'],
      ['Union Minister to launch Bharat-VISTAAR','Press Information Bureau, Government of India, Feb 2026','https://www.pib.gov.in/PressReleasePage.aspx?PRID=2228842&reg=3&lang=1'],
      ['E-voucher registration reaches 6.58M farmers','KBC, 14 Mar 2025','https://www.kbc.co.ke/e-voucher-registration-reaches-6-58m-farmers/'],
      ['Kyari pushes national digital farmers register to eliminate duplication','The Authority, 30 Sep 2026','https://authorityngr.com/2026/09/30/kyari-pushes-national-digital-farmers-register-to-eliminate-duplication/'],
      ['Nigeria launches National Digital Farmers Registry to strengthen food security','Federal Ministry of Agriculture and Food Security, 20 Nov 2025','https://agriculture.gov.ng/nigeria-launches-national-digital-farmers-registry-to-strengthen-food-security/'],
      ['Lesotho launches National Farmers Portal','PR Newswire, Aug 2026','https://www.prnewswire.com/news-releases/lesotho-launches-national-farmers-portal-giving-every-farmer-a-place-in-a-single-digital-registry-302864372.html'],
      ['NASA, USDA sign agreement advancing Earth science, agriculture','NASA, 26 Oct 2026','https://www.nasa.gov/news-release/nasa-usda-sign-agreement-advancing-earth-science-agriculture/'],
      ['EU Deforestation Regulation application postponed to 30 December 2026','EY Tax News, 20 Jan 2026','https://taxnews.ey.com/news/2026-0237-eu-deforestation-regulation-application-postponed-to-30-december-2026'],
      ['Commission updates product scope and tools to support EUDR','European Commission, 13 Jul 2026','https://environment.ec.europa.eu/news/commission-updates-product-scope-and-tools-support-eudr-2026-07-13_en'],
      ['1,000 initiatives and beyond: how FAO’s AgriTech Observatory helps navigate digital agriculture','FAO, 2 Jun 2026','https://www.fao.org/europe/news/detail/1-000-initiatives-and-beyond--how-fao-s-agritech-observatory-helps-navigate-digital-agriculture/en'],
      ['MAAIF unveils strategic blueprints to transform Uganda’s agriculture by 2030','Publicist East Africa, 5 Jan 2026','https://publicisteastafrica.com/maaif-unveils-strategic-blueprints-to-transform-ugandas-agriculture-by-2030/'],
      ['Government to stay live on mobile: Shivraj Singh Chouhan launches new portal for farmers','Press Information Bureau, Government of India, 19 Oct 2026','https://www.pib.gov.in/PressReleasePage.aspx?PRID=2325129&reg=48&lang=2'],
      ['FCMB and Mastercard launch AgroPass to expand finance access for Nigerian farmers','TechAfrica News, 2 Nov 2026','https://techafricanews.com/2026/11/02/fcmb-mastercard-launch-agropass-expand-finance-access-nigerian-farmers'],
      ['Slow registration worries coffee farmers as second deadline draws closer','Daily Monitor, 5 Oct 2026','https://www.monitor.co.ug/uganda/news/national/slow-registration-worries-coffee-farmers-as-second-deadline-draws-closer-5620446'],
      ['Uganda rolls out digital system to boost coffee traceability and meet EU regulations','The Cooperator News, 10 Apr 2026','https://thecooperator.news/uganda-rolls-out-digital-system-to-boost-coffee-traceability-and-meet-eu-regulations/'],
      ['Uganda races to register 2.8 million coffee farmers ahead of EU deforestation law','Nile Post, 28 May 2025','https://nilepost.co.ug/agriculture/261211/uganda-races-to-register-2-8-million-coffee-farmers-ahead-of-eu-deforestation-law']
    ]
  }
}
];
/* NEXT: the editor's choice for the coming month, e.g. {key:'2026-12', label:'December 2026', country:'zambia', sector:'Health'}.
   On the first day of that month the daily update builds the new month at the top of MONTHS from this choice, then sets NEXT back to null.
   If NEXT is null when a month starts, the daily update uses the alphabetical ORDER above and builds the new month the same day. */
const NEXT = null;
window.DV_FOCUS = {MONTHS, NEXT};
})();
