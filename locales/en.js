// English copy for the portfolio. Keep entry IDs aligned with entries.js.
const english = {
  pageTitle: "Hyeonwoo Kim — Portfolio",
  description: "Hyeonwoo Kim's research, projects, awards, and activities portfolio",
  profile: {
    name: "Hyeonwoo Kim",
    bio: "I study AI Convergence & Entrepreneurship and Psychology, with a focus on causal inference and discovery.",
    location: "Ulsan, Korea",
    school: "Handong Global University",
    alt: "Hyeonwoo Kim profile photo",
    label: "Profile",
    detailsLabel: "Location, university, and email",
    socialsLabel: "Social links",
  },
  headings: {
    portfolio: "Hyeonwoo Kim Portfolio",
    experience: "Activities & Achievements",
    education: "Education",
    military: "Military Service",
  },
  ui: {
    about: "About",
    experience: "Experience",
    journey: "Journey",
    resume: "Resume",
    resumeDescription: "A one-page overview of my experience and selected projects.",
    careerLeadership: "Career & Leadership",
    honorsAwards: "Honors & Awards",
    additionalActivities: "Additional Activities",
    readMore: "Read more",
    industryProjects: "Industry Projects",
    relatedProjects: "Related Projects",
    relatedAchievements: "Related Achievements",
    parentActivity: "Parent activity",
    overview: "Overview",
    contents: "Contents",
    metaPeriod: "Period",
    metaRole: "Role",
    metaMethods: "Methods",
    metaDomain: "Domain",
    metaPaper: "Paper",
    figurePending: "Image coming soon",
    period: "Duration",
    skills: "Key skills",
    domain: "Domain",
    category: "Category",
    role: "Role",
    projectDetails: "Project details",
    downloadKo: "KO PDF",
    downloadEn: "EN PDF",
    back: "Back to list",
    skipLink: "Skip to content",
  },
  journey: {
    admission: "Entered Handong Global University",
    exploration: "AI projects and startup competition activity",
    industry: "Impactive AI Internship, Like Lion 13th Cohort Representative",
    startup: "Founded Causal X, KADS Best Paper Award",
  },
  filters: {
    all: "All",
    research: "Research",
    project: "Projects",
    award: "Awards",
    activity: "Other Activities",
    career: "Career / Internships",
  },
  labels: {
    language: "Language",
    ko: "Korean",
    en: "English",
    filters: "Activities and achievements filters",
    back: "Back to Activities & Achievements",
    empty: "No experiences have been added yet.",
    missing: "Experience not found.",
    pending: "Details will be added later.",
    present: "Present",
    expectedGraduation: "Expected graduation",
    dischargeUnverified: "Discharge date: Feb 16 · Enlistment date: Aug 17",
    related: "Related experience",
    jsRequired: "Please enable JavaScript to view the experience timeline.",
    count: "{category} · {count} entries",
    children: "{count} items",
    parentDetail: "View activity details",
  },
  entries: {
    "t-lab": {
      "title": "T-LAB Technology Entrepreneurship Society",
      "summary": "Studied forecasting and causal discovery in a tech-startup society focused on time-series data",
      "detailRole": "Member (ML study · causal discovery)",
      "skills": [
        "Python",
        "Time-series forecasting",
        "Time-series causal discovery"
      ],
      "domain": "Time-series data · Tech startups",
      "sections": [
        {
          "title": "About",
          "heading": "About",
          "blocks": [
            {
              "p": "T-LAB is a **tech-startup society** sponsored by Impactive AI, researching mostly **time-series data**."
            },
            {
              "list": [
                "**Company projects:** real projects for a variety of companies",
                "**Research:** papers in domestic and international journals, and patent filings",
                "**Study groups:** machine learning study, a vacation training program, and Trendbird",
                "**Close mentoring:** a dozen or more projects run every semester under close guidance from the advising professor"
              ]
            }
          ]
        },
        {
          "title": "Activities",
          "heading": "Activities",
          "blocks": [
            {
              "list": [
                "**ML study:** time-series forecasting and study",
                "**Causal discovery:** starting from feature selection in forecasting models, learned and applied time-series causal discovery",
                "**Trendbird study:** summarized and shared tech and investing trend material, pitched the startup idea I would pursue, and played a virtual-investment game"
              ]
            }
          ]
        },
        {
          "title": "Projects I did at T-LAB",
          "heading": "Projects I did at T-LAB",
          "blocks": [
            {
              "p": "In 2025 I took part, through the society, in projects for SK Siltron, SK hynix and SK On, and in the G-Star Startup Competition. Details are in the linked experiences below."
            }
          ]
        },
        {
          "title": "ML study: time-series forecasting",
          "heading": "ML study: time-series forecasting",
          "blocks": [
            {
              "p": "I built forecasting fundamentals by working through the **future sales forecasting** case in a machine learning problem-solving textbook, and compared a range of models hands-on."
            },
            {
              "list": [
                "**Statistical:** ARIMA, SARIMA, auto ARIMA",
                "**Boosting and tree-based:** LightGBM, XGBoost, CatBoost, K-means combination",
                "**Quantum-inspired boosting:** QBoost",
                "**Deep learning:** Transformer, Non-stationary Transformer"
              ]
            },
            {
              "p": "Later I forecast a variety of time series: **commodity prices**, **COMMAX item-level sales**, **health insurance claim counts by disease**, and **stock prices** in a side project."
            }
          ]
        },
        {
          "title": "Why I studied causal discovery",
          "heading": "Why I studied causal discovery",
          "blocks": [
            {
              "p": "Working on time-series forecasting, I began to question **feature selection**. Combining variables by correlation changed predictive performance, and even well-performing combinations were sometimes hard to explain with domain knowledge."
            },
            {
              "quote": "To trust and use a model when market conditions change, we need to explain which variables influence its predictions."
            },
            {
              "p": "I read papers on PC-family algorithms, learned **conditional independence testing** and **lag-wise relationship estimation**, and applied them to commodity market data. But the causal graph alone could not explain a price surge or drop at a given moment, and importance based on edge strength ignored how variables move over time."
            },
            {
              "p": "To close that gap I researched **a framework that combines lag-wise relationship strength with variable change to compute factor contributions at each point in time**, which led to Causal X and a paper."
            },
            {
              "p": "Algorithms I ran hands-on along the way:"
            },
            {
              "list": [
                "**Constraint-based:** PCMCI, PCMCI+, LPCMCI, RPCMCI",
                "**Score and optimization based:** DYNOTEARS, NTS-NOTEARS",
                "**Functional model based:** VARLiNGAM",
                "**Hybrid (noise-based + constraint-based):** NBCB, CBNB",
                "**Other:** Granger causality"
              ]
            }
          ]
        },
        {
          "title": "Activities in pictures",
          "heading": "Activities in pictures",
          "blocks": [
            {
              "gallery": [
                {
                  "src": "./assets/projects/t-lab/study.webp",
                  "width": 1600,
                  "height": 1200,
                  "alt": "Members studying together"
                },
                {
                  "src": "./assets/projects/t-lab/dev.webp",
                  "width": 1600,
                  "height": 1200,
                  "alt": "Development screen with a causal graph document and code"
                },
                {
                  "src": "./assets/projects/t-lab/group.webp",
                  "width": 1600,
                  "height": 1200,
                  "alt": "Group photo of members"
                },
                {
                  "src": "./assets/projects/t-lab/bbq.webp",
                  "width": 1600,
                  "height": 1067,
                  "alt": "Barbecue gathering with members"
                }
              ]
            }
          ]
        }
      ],
      "related": [
        {
          "id": "sk-siltron"
        },
        {
          "id": "sk-hynix-phase-1"
        },
        {
          "id": "sk-on"
        },
        {
          "id": "sk-hynix-phase-2"
        },
        {
          "id": "g-star-award"
        },
        {
          "id": "causal-x"
        },
        {
          "id": "causal-discovery"
        }
      ]
    },
    "impactive-internship": {
      "title": "Impactive AI Internship",
      "summary": "Causal analysis and demand forecasting projects for SK hynix, SK Siltron, SK ON and COMMAX",
      "detailRole": "Data Science team intern (business title: Manager)",
      "domain": "Industrial AI · Causal analysis",
      "sections": [
        {
          "title": "Responsibilities",
          "heading": "Responsibilities",
          "blocks": [
            {
              "list": [
                "Causal analysis modeling",
                "Forecasting model development",
                "In-depth EDA",
                "Service planning"
              ]
            }
          ]
        },
        {
          "title": "Key result",
          "heading": "Key result",
          "blocks": [
            {
              "p": "In the SK hynix PoC, the causal analysis approach reached **about 70% agreement** with practitioners on quarterly direction."
            }
          ]
        },
        {
          "title": "Lessons",
          "heading": "Lessons: a project from start to finish",
          "blocks": [
            {
              "p": "Although I was an intern, I was given considerable authority and responsibility, so I experienced projects **from start to finish** rather than a single stage."
            },
            {
              "p": "I also learned how to **communicate smoothly with practitioners** when requesting data and resolving questions."
            }
          ]
        }
      ]
    },
    "sabong-band": {
      "title": "Sabong Band — Performance Planning & Participation",
      "summary": "Band performances planned and staged by friends who love music",
      "domain": "Event planning · Music",
      "sections": [
        {
          "title": "About",
          "heading": "About",
          "blocks": [
            {
              "p": "Not an official club: friends who enjoy playing and singing came together to **make our own shows**."
            },
            {
              "p": "I played **keyboard**, and we staged **two shows** of about **120 seats**."
            }
          ]
        },
        {
          "title": "What we did",
          "heading": "What we did",
          "blocks": [
            {
              "list": [
                "**Planning** the show",
                "**Booking the venue**",
                "**Design** and decorating the space",
                "**Sound setup**",
                "Rehearsals and the **performance**"
              ]
            }
          ]
        },
        {
          "title": "First show",
          "heading": "First show",
          "blocks": [
            {
              "gallery": [
                {
                  "src": "./assets/projects/sabong-band/first-1.webp",
                  "width": 1600,
                  "height": 1067,
                  "alt": "Group photo with instruments on stage at the first show"
                },
                {
                  "src": "./assets/projects/sabong-band/first-2.webp",
                  "width": 1600,
                  "height": 1066,
                  "alt": "Empty stage and instruments lit before the show"
                },
                {
                  "src": "./assets/projects/sabong-band/first-3.webp",
                  "width": 1600,
                  "height": 1066,
                  "alt": "The band playing together on stage"
                },
                {
                  "src": "./assets/projects/sabong-band/first-4.webp",
                  "width": 1600,
                  "height": 1066,
                  "alt": "Playing the keyboard"
                }
              ]
            }
          ]
        },
        {
          "title": "Second show",
          "heading": "Second show",
          "blocks": [
            {
              "gallery": [
                {
                  "src": "./assets/projects/sabong-band/second-1.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "Group photo with instruments on stage at the second show"
                },
                {
                  "src": "./assets/projects/sabong-band/second-2.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "The band gathered around the keyboard after the second show"
                }
              ]
            }
          ]
        }
      ],
      "detailRole": "Keyboard · Event planning",
      "links": [
        {
          "label": "Watch the performances (YouTube)",
          "url": "https://www.youtube.com/@thesabong/videos"
        }
      ],
      "blurb": "Not an official club: friends who love music put on their own band shows. We handled planning, venue booking, design, decoration and sound setup together, and I played keyboard. We staged two shows of about 120 seats."
    },
    "choir-competition": {
      "title": "College Choir Competition — Music Director",
      "summary": "Music direction for the 2023 and 2024 college choir competitions",
      "detailRole": "Music director",
      "skills": [
        "Cubase",
        "Recording",
        "Mixing"
      ],
      "domain": "Music production",
      "sections": [
        {
          "title": "About",
          "heading": "About: singing together across majors",
          "blocks": [
            {
              "p": "The Handong Global University **college choir competition** is a tradition of more than 20 years in which each school expresses its character on stage. It aims to build **community** across majors."
            }
          ]
        },
        {
          "title": "Music work",
          "heading": "Music work: from recording to mixing",
          "blocks": [
            {
              "p": "I served as music director twice: **2023 and 2024**."
            },
            {
              "list": [
                "Basic **audio editing** and working in a DAW (**Cubase**)",
                "Recording **vocals, keyboard and band**",
                "**Mixing** the recorded tracks"
              ]
            }
          ]
        },
        {
          "title": "Work screens",
          "heading": "Work screens",
          "blocks": [
            {
              "gallery": [
                {
                  "src": "",
                  "width": 16,
                  "height": 9,
                  "alt": ""
                },
                {
                  "src": "",
                  "width": 16,
                  "height": 9,
                  "alt": ""
                },
                {
                  "src": "",
                  "width": 16,
                  "height": 9,
                  "alt": ""
                }
              ]
            }
          ]
        }
      ],
      "links": [
        {
          "label": "2023 performance (YouTube)",
          "url": "https://www.youtube.com/watch?v=5SFd6tbXEw4&t=377s"
        },
        {
          "label": "2024 performance (YouTube)",
          "url": "https://www.youtube.com/watch?v=atCg1DYnSHM&t=2s"
        }
      ],
      "blurb": "I served as music director for the 2023 and 2024 college choir competitions, handling everything from audio editing to vocal, keyboard and band recording and mixing in Cubase."
    },
    "causal-x": {
      "title": "Causal X",
      "summary": "A procurement support service analyzing the causes of commodity price changes and their time-lagged effects.",
      "label": "Startup",
      "detailRole": "Modeling · Product · Sales",
      "skills": [
        "PCMCI+",
        "DoWhy",
        "Python"
      ],
      "domain": "Commodity procurement · Time series",
      "hero": {
        "src": "",
        "width": 16,
        "height": 9,
        "caption": "Causal X web dashboard: key price drivers and their lags for a commodity."
      },
      "sections": [
        {
          "title": "Problem",
          "heading": "Problem: buyers needed the why, not just a forecast",
          "blocks": [
            {
              "p": "During an eight-month internship at a demand forecasting company, I worked on three commodity analysis projects for a major Korean semiconductor manufacturer. Our causal model matched domain experts' market interpretation **more than 70% of the time each quarter**, and the PoC led to a follow-on contract."
            },
            {
              "p": "Along the way I saw that practitioners cared less about the forecast itself than about **evidence linking the key drivers, their timing, and what to do about them**. Forecasting models could not explain how variables influence each other or with what lag, and I started Causal X to close that gap with time-series causal analysis."
            },
            {
              "p": "The problem is widespread: ==49.5%== of Korean small and mid-sized manufacturers name rising raw material prices as their biggest business difficulty (Korea Federation of SMEs, Oct 2026)."
            }
          ]
        },
        {
          "title": "Customer interviews",
          "heading": "Customer interviews: where purchasing decisions get stuck",
          "blocks": [
            {
              "p": "I met purchasing managers at manufacturers and procurement software companies to map how buying decisions are actually made."
            },
            {
              "list": [
                "**KPX Chemical** purchasing manager (in person): buying is constrained by production and sales plans, inventory, contract terms and lead times, so a price outlook has to be turned into an executable plan.",
                "**LS MnM** purchasing manager (in person): actual prices combine benchmark, premium, processing fees and FX, and contract and hedging structures change price exposure, so customer selection matters.",
                "**Purchasing and SCM practitioner** (LinkedIn): what matters is how much a market signal moves prices within the buying window, tied to inventory, open orders and lead times.",
                "**PLYN** CEO (one-hour meeting): a procurement AI automation company for manufacturers, which proposed working together on Causal X's causal analysis."
              ]
            },
            {
              "p": "I also reached purchasing and data practitioners at Hankook Tire, Toss Securities research, SK AX and others through LinkedIn and cold email."
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/causal-x/purchase-process.webp",
                  "width": 1024,
                  "height": 533,
                  "alt": "Purchasing decision flowchart from production and sales planning through supplier selection, contract checks, purchase plan, approval and execution; the market information review and purchase plan steps are marked as where Causal X applies.",
                  "caption": "Purchasing decision process mapped from interviews; red boxes mark where Causal X contributes (Korean labels)."
                }
              ]
            },
            {
              "p": "Two core problems came out of the interviews."
            },
            {
              "list": [
                "Purchasing and contract structures differ by company, so how much they can respond to market changes differs too.",
                "There is no quantitative basis that measures the strength and lag of market signals and connects them to internal purchasing conditions."
              ]
            }
          ]
        },
        {
          "title": "Solution",
          "heading": "Solution: turning drivers and lags into decision evidence",
          "blocks": [
            {
              "p": "Causal X focuses on the **market information review** and **purchase plan** steps, giving quantitative evidence for when to fix prices and how to split orders."
            },
            {
              "list": [
                "**Unified data:** more than 8,000 market indicators (prices, demand, supply, inventory, FX, macro) and 250+ news sources, organized by commodity.",
                "**Drivers and lags:** time-series causal discovery identifies candidate causes, influence paths and lags, and quantifies each driver's direction and contribution.",
                "**Simulation and regime matching:** simulates how a change in one driver would move prices and compares the current market with similar past regimes to surface risks."
              ]
            }
          ]
        },
        {
          "title": "Team & role",
          "heading": "Team & role",
          "blocks": [
            {
              "p": "We are a team of two. We both do a bit of everything, but each of us leads different areas."
            },
            {
              "list": [
                "**Me:** causal modeling and experiment design, product planning, business development and sales (customer interviews, LinkedIn outbound, partnership meetings)",
                "**Teammate:** data collection and preprocessing, news crawling pipeline"
              ]
            }
          ]
        },
        {
          "title": "Progress",
          "heading": "Progress and next steps",
          "blocks": [
            {
              "list": [
                "**Built:** commodity and market data infrastructure, a causal-discovery driver analysis framework, and a web dashboard",
                "**Validating:** comparing causal analysis results with price drivers extracted from about 900,000 news articles (copper)",
                "**Technical milestones:** best paper award and a provisional patent application",
                "**Next:** technical partnership and joint PoC with PLYN, 30 more buyer interviews, and expanding to corn, coffee and crude oil"
              ]
            }
          ]
        }
      ],
      "related": [
        {
          "id": "causal-discovery"
        }
      ]
    },
    "causal-discovery": {
      "title": "Korean Association of Data Science (KADS) Best Paper Award",
      "source": {
        "label": "Paper",
        "title": "A Dynamic Driver Contribution Framework Based on LPCMCI for Practical Interpretation of Time-Series Causal Discovery Results",
        "venue": "KADS 2026 Summer Conference · First author"
      },
      "summary": "",
      "projectTitle": "Causal Discovery Research",
      "projectSummary": "An LPCMCI-based dynamic driver contribution framework for interpreting copper price movements",
      "detailRole": "First author · End-to-end",
      "skills": [
        "LPCMCI",
        "Tigramite"
      ],
      "domain": "Commodity time series",
      "overviewTitle": "Overview & framework",
      "hero": {
        "src": "./assets/papers/kads2026/framework.webp",
        "width": 1182,
        "height": 616,
        "alt": "Four-step framework diagram: input data definition, sliding-window LPCMCI causal estimation, extraction of edges into the target variable, and dynamic driver contribution scoring",
        "caption": "Full pipeline: LPCMCI causal graph estimation over 36-month sliding windows and dynamic driver contribution scoring (Korean labels)."
      },
      "sections": [
        {
          "title": "Problem",
          "heading": "Problem: why the existing statistic falls short",
          "blocks": [
            {
              "p": "The conditional independence test statistic (`val`) produced by PCMCI-family causal discovery measures how clearly two variables are linked, but not how much a driver actually moved at a given point in time, or in which direction."
            },
            {
              "p": "So even with a causal graph in hand, it could not directly answer the question practitioners ask most: **“Why did copper prices rise this month?”**"
            }
          ]
        },
        {
          "title": "Method",
          "heading": "Method: the dynamic driver contribution score",
          "blocks": [
            {
              "p": "I designed an interpretable contribution measure that combines the strength of the causal structure with how much each driver actually moved at its lag."
            },
            {
              "list": [
                "Ran **LPCMCI**, which accounts for latent confounders, over 36-month sliding windows to estimate causal structure that shifts over time.",
                "Multiplied each lagged edge's `val` by the driver's within-window standardized value at that lag to get the dynamic driver contribution score.",
                "Aggregated the scores into demand, supply, inventory, and macro groups to decompose what drove each month's price move."
              ]
            },
            {
              "p": "Data: 13 monthly time series including the LME copper spot price, Jan 2016–Aug 2025 (116 months)."
            }
          ]
        },
        {
          "title": "Results",
          "heading": "Results: agreement with actual price moves",
          "blocks": [
            {
              "p": "Compared against the actual month-over-month change in copper prices, the proposed score reached a Pearson correlation of ==0.75== and was the most consistent of the three scoring methods on every measure."
            },
            {
              "chart": {
                "title": "Agreement with price moves by scoring method",
                "tag": "Copper Monthly Δ",
                "rowLabel": "Scoring method",
                "valueLabel": "Value",
                "max": 1,
                "series": [
                  {
                    "label": "val only"
                  },
                  {
                    "label": "val × raw driver value"
                  },
                  {
                    "label": "Dynamic contribution (proposed)",
                    "emphasis": true
                  }
                ],
                "groups": [
                  {
                    "label": "Pearson r",
                    "values": [
                      0.16,
                      0.46,
                      0.75
                    ]
                  },
                  {
                    "label": "Spearman ρ",
                    "values": [
                      0.2,
                      0.43,
                      0.68
                    ]
                  },
                  {
                    "label": "Directional agreement",
                    "values": [
                      0.62,
                      0.62,
                      0.75
                    ]
                  }
                ]
              }
            },
            {
              "figures": [
                {
                  "src": "./assets/papers/kads2026/val-only.webp",
                  "width": 597,
                  "height": 396,
                  "alt": "Time series from 2019 to 2025 overlaying the val-only score and copper price change; the two lines often diverge.",
                  "caption": "Before: val-only score vs. copper price change. The lines often diverge (Korean labels)."
                },
                {
                  "src": "./assets/papers/kads2026/dynamic-contribution.webp",
                  "width": 597,
                  "height": 396,
                  "alt": "Time series from 2019 to 2025 overlaying the dynamic driver contribution score and copper price change; the lines move together in most periods, with stacked group contributions below.",
                  "caption": "After: dynamic driver contribution and its group breakdown, moving with the price (Korean labels)."
                }
              ]
            },
            {
              "p": "By group, inventory and demand appeared most often in explaining price moves. Directional agreement stayed within 64–66% for all four groups, so no single group carried the result."
            },
            {
              "chart": {
                "type": "bars",
                "title": "How often each driver group appeared",
                "tag": "Appearance rate",
                "rowLabel": "Driver group",
                "valueLabel": "Appearance",
                "detailLabel": "Directional agreement",
                "max": 100,
                "format": "percent",
                "groups": [
                  {
                    "label": "Inventory",
                    "values": [
                      76.5
                    ],
                    "detail": "64.5% direction"
                  },
                  {
                    "label": "Demand",
                    "values": [
                      75.3
                    ],
                    "detail": "65.6% direction"
                  },
                  {
                    "label": "Macro",
                    "values": [
                      65.4
                    ],
                    "detail": "66.0% direction"
                  },
                  {
                    "label": "Supply",
                    "values": [
                      44.4
                    ],
                    "detail": "63.9% direction"
                  }
                ]
              }
            }
          ]
        }
      ],
      "links": [
        {
          "label": "Read the paper (PDF, Korean)",
          "url": "./assets/papers/KADS2026_LPCMCI_Dynamic_Driver_Contribution.pdf"
        }
      ]
    },
    "sk-hynix-phase-2": {
      "title": "SK hynix Phase 2 PoC",
      "summary": "Causal structure analysis that explains, quarter by quarter, what pushed DRAM prices up or down",
      "detailRole": "Causal analysis · Visualization",
      "skills": [
        "LPCMCI",
        "Tigramite",
        "Python"
      ],
      "domain": "Semiconductors · DRAM prices",
      "source": {
        "label": "Client",
        "title": "SK hynix",
        "venue": "Impactive AI data science team · run in parallel with forecasting model work"
      },
      "hero": {
        "src": "./assets/projects/sk-hynix-phase-2/inventory-impact.webp",
        "width": 2000,
        "height": 1898,
        "alt": "Chart overlaying quarterly DRAM price change (black line) with the inventory Impact Score (orange bars) from 2015 to 2025, annotated at 2021 Q1 and 2022 Q4–2023 Q2, above a table of market events compiled by practitioners.",
        "caption": "Inventory Impact Score against actual price change. The table below lists market events compiled by practitioners, highlighting where the model's reading matches."
      },
      "sections": [
        {
          "title": "Brief",
          "heading": "Brief: a forecast that explains why",
          "blocks": [
            {
              "p": "Phase 2 aimed for a DRAM price outlook on par with external market research. Alongside numeric targets, **market reasoning was a hard requirement**."
            },
            {
              "list": [
                "**One quarter ahead:** 95% direction accuracy, 4% error",
                "**Two quarters ahead:** 75% direction accuracy, 10% error",
                "**Qualitative bar:** market reasoning practitioners can use as is"
              ]
            },
            {
              "p": "The team ran forecasting work (separate trend, direction and turning-point models) in parallel with causal structure analysis. I owned the **causal structure track**, from method design through visualization to validation with practitioners."
            }
          ]
        },
        {
          "title": "Model setup",
          "heading": "Model setup: allowing for causes we cannot see",
          "blocks": [
            {
              "list": [
                "**Chose LPCMCI:** not every cause of DRAM prices is observed, so I used LPCMCI, which allows hidden common causes and relaxes the causal sufficiency assumption.",
                "**pc_alpha = 0.1:** set too low, the conditioning variables that block spurious links drop out first and false positives rise; I confirmed this by comparing edge counts.",
                "**20-quarter sliding window:** five years covers the roughly four-year price cycle and the minimum sample size, so the causal structure can be tracked as it shifts.",
                "**Stricter significance:** instead of relying on the MCI p-value alone, I kept only links that also survived the PC step as parent candidates, filtering out links created by a common cause."
              ]
            }
          ]
        },
        {
          "title": "Impact Score",
          "heading": "Impact Score: reading the push, not just the sign",
          "blocks": [
            {
              "p": "A causal coefficient alone could only say that supply and price move in opposite directions. It could not say whether supply actually **pushed prices up or down** in a given quarter."
            },
            {
              "quote": "Impact Score = causal strength × Z(change in the cause at t − lag)"
            },
            {
              "list": [
                "Borrowed historical decomposition from the SVAR literature, but decomposed only along the structure LPCMCI had validated.",
                "Standardized **within each window** rather than over the full period, so the factor that mattered most at a turning point stands out.",
                "Summed upward and downward pushes **separately**, so opposing factors no longer cancel into a single direction."
              ]
            },
            {
              "p": "In the 2018 Q1–2022 Q4 window, for example, inventory had a causal strength of −0.661 and a three-quarter-lagged change of +1.03σ, giving an Impact Score of −0.674: **rising inventory pulled prices down**."
            }
          ]
        },
        {
          "title": "Validation",
          "heading": "Validation: about 70% quarterly agreement with practitioners",
          "blocks": [
            {
              "p": "I compared the per-category Impact Scores with practitioners' quarterly answers on whether demand, inventory or macro factors moved prices. In about **70% of quarters with a signal, the direction of the push matched their judgment**, and in the 2022 Q3–2023 Q1 slump both inventory and macro factors registered as pulling prices down."
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/sk-hynix-phase-2/expert-agreement.webp",
                  "width": 2048,
                  "height": 1661,
                  "alt": "Table of quarterly ASP change, the practitioners' answer and Impact Scores for demand, supply, inventory and macro from 2020 Q1 to 2024 Q1, with cells whose direction matched highlighted in brown.",
                  "caption": "Practitioners' answers against per-category Impact Scores; brown cells are matches."
                }
              ]
            },
            {
              "p": "Split into demand and supply, demand held steady while supply changes drove the swings: a **supply-driven** market."
            }
          ]
        },
        {
          "title": "Regime shifts and next steps",
          "heading": "Detecting regime shifts, and what comes next",
          "blocks": [
            {
              "p": "I measured how much the causal structure changed by computing the **Jaccard similarity** of the edge sets into DRAM price between windows. Similarity fell close to zero when the market turned from rising to falling, and the continuing change after 2024 pointed to new drivers, such as AI demand, that the existing variables did not capture."
            },
            {
              "list": [
                "**Limit:** the Impact Score shows the direction and size of influence, not an effect size such as how many percent prices fall when A rises 1%.",
                "**Next:** regress on the parents confirmed by the causal graph to get quantitative contributions, and connect them to the forecasting model.",
                "**Data diagnosis:** lag correlation, noise normality and linearity tests showed strong nonlinearity, so nonlinear tests such as GPDC and CMIknn are the next candidates."
              ]
            }
          ]
        }
      ],
      "related": [
        {
          "id": "sk-hynix-phase-1"
        }
      ]
    },
    "impactive-ai": {
      "title": "Impactive AI Causal Analysis Solution Planning & Development",
      "summary": "Turned the Impact Score into the causal analysis chart of a commodity price forecasting product",
      "detailRole": "Scoring logic · Chart UI",
      "skills": [
        "Constraint-based causal discovery",
        "Impact Score"
      ],
      "domain": "Commodity price forecasting",
      "source": {
        "label": "Product",
        "title": "Deepflow Materials",
        "venue": "Impactive AI's commodity price forecasting service"
      },
      "hero": {
        "src": "./assets/projects/impactive-ai/causal-chart.webp",
        "width": 938,
        "height": 1108,
        "alt": "The 'Detailed analysis' section of the Deepflow Materials page. The top chart shows monthly 2024 prices with their factor mix; the bottom chart stacks Impact Scores for supply, demand, macro, inventory, index, FX and other factors above and below zero, with 6M, 1Y and 2Y range options.",
        "caption": "The causal analysis chart in Deepflow Materials; the lower bars are monthly Impact Scores by factor."
      },
      "sections": [
        {
          "title": "Product",
          "heading": "Product: price forecasts for commodity buyers",
          "blocks": [
            {
              "p": "Deepflow Materials is Impactive AI's service that forecasts steel, non-ferrous metal, energy, chemical and agricultural prices six to twelve months ahead for procurement teams. A forecast alone cannot answer why a price is rising, so the product needed a way to show what moved it."
            }
          ]
        },
        {
          "title": "What I built",
          "heading": "What I built: an Impact Score chart by factor",
          "blocks": [
            {
              "p": "I owned the scoring logic and chart UI of the **causal analysis chart** in the product's detailed analysis view, computing per-factor Impact Scores on a causal structure found with constraint-based discovery and visualizing them. For each month it groups the factors that pushed the price up or down into supply, demand, macro, inventory, index, FX and other, stacked above and below zero."
            },
            {
              "list": [
                "**Up and down kept apart:** pushes are stacked by direction so opposing factors do not cancel out.",
                "**Aligned with price:** shares a time axis with the price chart above, so the reader sees which factor acted in which month.",
                "**Range selector:** view six months, one year or two years."
              ]
            }
          ]
        },
        {
          "title": "Research to product",
          "heading": "From research to product",
          "blocks": [
            {
              "p": "I designed the Impact Score in the SK hynix phase 2 PoC to explain what pushed DRAM prices up or down. Extending it to commodities in general moved that analysis out of a consulting report and into **a product feature customers check every month**."
            }
          ]
        }
      ],
      "links": [
        {
          "label": "View product page",
          "url": "https://www.impactive-ai.com/deepflow-materials"
        }
      ],
      "related": [
        {
          "id": "sk-hynix-phase-2"
        }
      ]
    },
    "milan-football": {
      "title": "Member of H-Milan Football Team",
      "summary": "Played left back for Handong's football club",
      "detailRole": "Defender (left back)",
      "domain": "Sports · Clubs",
      "sections": [
        {
          "title": "About",
          "heading": "About",
          "blocks": [
            {
              "p": "H-Milan is a **football club at Handong Global University**. I played as a defender at **left back**."
            }
          ]
        },
        {
          "title": "Activities in pictures",
          "heading": "Activities in pictures",
          "blocks": [
            {
              "gallery": [
                {
                  "src": "./assets/projects/milan/team.webp",
                  "width": 791,
                  "height": 423,
                  "alt": "Team photo of the players after a match at the Pohang inter-university festival",
                  "caption": "Team photo after a match at the Pohang inter-university festival"
                },
                {
                  "src": "./assets/projects/milan/training.webp",
                  "width": 752,
                  "height": 421,
                  "alt": "Teammates running together during training",
                  "caption": "Team training"
                },
                {
                  "src": "./assets/projects/milan/lineup-blue.webp",
                  "width": 631,
                  "height": 802,
                  "alt": "Blue team starting lineup; number 77 at left back",
                  "caption": "Blue team lineup (left back, number 77)"
                },
                {
                  "src": "./assets/projects/milan/lineup-red.webp",
                  "width": 632,
                  "height": 805,
                  "alt": "Red team starting lineup",
                  "caption": "Red team lineup"
                }
              ]
            }
          ]
        }
      ],
      "blurb": "I played left back for Handong's football club, including at the Pohang inter-university festival."
    },
    "sk-hynix-phase-1": {
      "title": "SK hynix Phase 1 PoC",
      "summary": "A first PoC that used causal analysis to find leading signals of sharp DRAM price moves",
      "detailRole": "Causal analysis · Visualization",
      "skills": [
        "PCMCI",
        "ParCorr",
        "Python"
      ],
      "domain": "Semiconductors · DRAM prices",
      "source": {
        "label": "Client",
        "title": "SK hynix",
        "venue": "Impactive AI data science team · quarterly DRAM ASP data"
      },
      "hero": {
        "src": "./assets/projects/sk-hynix-phase-1/framework.webp",
        "width": 1764,
        "height": 410,
        "alt": "Three-step flow: causal and correlation analysis screen features, a model is trained and explained with xAI, and domain feedback finalizes the optimal feature set",
        "caption": "Causal feature selection framework: data analysis, modeling, finalized feature set."
      },
      "sections": [
        {
          "title": "Brief",
          "heading": "Brief: find the variables that warn of sharp DRAM price moves",
          "blocks": [
            {
              "p": "SK hynix asked for two things to forecast quarterly DRAM average selling price (ASP): a search for the best ML/DL model, and **causal analysis to select key variables at each point in time**. The targets were a next-quarter (M+3) error under 10% and selection logic that **practitioners would agree with**."
            },
            {
              "p": "I owned the causal analysis: I designed the method and **proposed and built the visual formats** so that practitioners could read the results directly."
            },
            {
              "list": [
                "**Risk signals:** variables found by causal analysis that move ahead of sharp price changes",
                "**Predictive features:** variables that improve accuracy, found with xAI (Integrated Gradients)",
                "**Final features:** model inputs chosen by combining both analyses with domain feedback"
              ]
            }
          ]
        },
        {
          "title": "Method",
          "heading": "Method: filtering for usable variables with causal and correlation coefficients",
          "blocks": [
            {
              "list": [
                "Used **PCMCI** (conditional independence tests with ParCorr) to estimate which variables lead DRAM ASP, with their **lag and causal coefficient**.",
                "Ran correlation analysis alongside and kept only variables whose causal and regression coefficients **had the same sign**.",
                "When several lags shared the sign, kept **the lag with the largest causal coefficient**."
              ]
            },
            {
              "p": "With these rules I ran three analyses: **point-in-time** (for a given forecast quarter), **turning point** (where prices broke), and **regime** (comparing past surges and drops)."
            }
          ]
        },
        {
          "title": "Point in time",
          "heading": "Point in time: leading variables for the 2022 Q4 forecast",
          "blocks": [
            {
              "p": "Using 2017 Q4–2022 Q3 data, I identified the variables that mattered ahead of 2022 Q4. **Oversupply signals** such as total inventory (−0.86) and quarterly industry inventory value (−0.86) appeared together with **weakening demand** such as DRAM revenue, pointing to a sharp drop."
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/sk-hynix-phase-1/point-in-time-2022q4.webp",
                  "width": 1914,
                  "height": 682,
                  "alt": "Timeline from 2021 Q4 to 2022 Q2 placing each variable that influenced DRAM ASP at its lag with its causal coefficient; red is positive, blue negative.",
                  "caption": "Leading variables by lag; red is a positive and blue a negative causal link."
                }
              ]
            }
          ]
        },
        {
          "title": "Turning point",
          "heading": "Turning point: the signals before the 2022 Q3 drop",
          "blocks": [
            {
              "figures": [
                {
                  "src": "./assets/projects/sk-hynix-phase-1/dram-asp-downturn.webp",
                  "width": 1484,
                  "height": 384,
                  "alt": "DRAM ASP from 2020 Q1 to 2024 Q3 with the 2022 Q2–2023 Q2 downturn shaded.",
                  "caption": "DRAM ASP and the 2022–2023 downturn."
                }
              ]
            },
            {
              "p": "Anchoring on the 2022 Q3 break, I traced which causes moved first and read them as demand or supply. DRAM market revenue, for instance, peaked in 2022 Q1 and turned down a quarter before prices did."
            },
            {
              "chart": {
                "type": "bars",
                "title": "Main causes of the 2022 Q3 drop",
                "tag": "|causal coef.|",
                "rowLabel": "Variable",
                "valueLabel": "Coefficient size",
                "detailLabel": "Type · lag · sign",
                "max": 1,
                "groups": [
                  {
                    "label": "DRAM revenue",
                    "values": [
                      0.79
                    ],
                    "detail": "Demand · t−1 · +"
                  },
                  {
                    "label": "Global DRAM supply",
                    "values": [
                      0.74
                    ],
                    "detail": "Supply · t−3 · −"
                  },
                  {
                    "label": "Desktop PC bit demand",
                    "values": [
                      0.64
                    ],
                    "detail": "Demand · t−1 · +"
                  },
                  {
                    "label": "MCU days of inventory",
                    "values": [
                      0.61
                    ],
                    "detail": "Supply · t−3 · −"
                  }
                ]
              }
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/sk-hynix-phase-1/asp-vs-revenue.webp",
                  "width": 2048,
                  "height": 758,
                  "alt": "Quarterly DRAM ASP and DRAM revenue; revenue turns down after 2022 Q1 and ASP follows, annotated with a causal coefficient of +0.79.",
                  "caption": "DRAM revenue (orange) turns first and ASP (blue) follows; causal coefficient +0.79."
                },
                {
                  "src": "./assets/projects/sk-hynix-phase-1/causal-graph-2022q3.webp",
                  "width": 1746,
                  "height": 1174,
                  "alt": "Lagged causal graph from t−3 to t among ASP, desktop PC bit demand, IDM inventory, industry operating income and global supply; edge colour shows the sign and size of the ParCorr statistic.",
                  "caption": "Lagged causal graph at 2022 Q3 (PCMCI, ParCorr)."
                }
              ]
            }
          ]
        },
        {
          "title": "Regimes",
          "heading": "Regimes: what drives surges and drops",
          "blocks": [
            {
              "p": "I counted how often each variable appeared in past surges (2016 Q4–2017 Q2, 2023 Q4–2024 Q2) and drops (2019 Q1–Q3, 2022 Q3–2023 Q1). A variable counted as a surge or drop driver only if it was **selected in at least 40% of that regime's analysis points** and appeared **at least 20 points more often than in the other regimes**."
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/sk-hynix-phase-1/surge-drivers.webp",
                  "width": 2048,
                  "height": 720,
                  "alt": "Timeline of surge drivers from t−3 to t−1 with average causal coefficients, including IDM inventory (0.73), end-user spending (0.72) and industry operating income (0.69) at t−1.",
                  "caption": "Surge drivers and their average causal coefficients; falling inventory and rising end-user spending lead by a quarter."
                }
              ]
            },
            {
              "p": "In drops, **supply expansion** variables such as production-based supply (0.75) and total DRAM shipments kept appearing two to three quarters ahead."
            }
          ]
        }
      ]
    },
    "sk-siltron": {
      "title": "SK siltron PoC",
      "summary": "Causal analysis to pick, from 1,500+ variables, those that lead wafer demand",
      "detailRole": "Causal analysis · Feature selection",
      "skills": [
        "PCMCI+",
        "PCMCI",
        "Elastic Net",
        "LightGBM"
      ],
      "domain": "Silicon wafers · Demand forecasting",
      "source": {
        "label": "Client",
        "title": "SK siltron",
        "venue": "Impactive AI data science team · monthly wafer demand"
      },
      "hero": {
        "src": "./assets/projects/sk-hynix-phase-1/framework.webp",
        "width": 1764,
        "height": 410,
        "alt": "Three-step flow: causal and correlation analysis screen features, a model is trained and explained with xAI, and domain feedback finalizes the optimal feature set",
        "caption": "The same causal feature selection framework as the SK hynix PoC, applied to wafer demand."
      },
      "sections": [
        {
          "title": "Brief",
          "heading": "Brief: 1,565 variables, 123 samples",
          "blocks": [
            {
              "p": "To forecast SK siltron's monthly wafer demand one to three months ahead, the task was to find which of **1,565 variables** (semiconductor shipments and revenue, economic indicators, customer wafer input, company financials) move ahead of demand. This was a study-style PoC: I **explained the causal method** refined in the SK hynix PoC **and demonstrated it on their data**, and the client looked into applying it to its own data."
            },
            {
              "p": "Missing-data analysis showed the variable pool only became usable from 2015, leaving **123 monthly samples** to work with."
            }
          ]
        },
        {
          "title": "Algorithm",
          "heading": "Choosing the algorithm: few samples, many variables, nonlinearity",
          "blocks": [
            {
              "p": "I compared causal discovery algorithms against three constraints."
            },
            {
              "list": [
                "**Small-sample identifiability:** can it recover structure from 123 samples?",
                "**High-dimensional regularization:** is it stable when variables far outnumber samples?",
                "**Nonlinear detection:** can it pick up nonlinear relationships?"
              ]
            },
            {
              "p": "Granger causality does not handle conditional independence rigorously, so it produces spurious links and struggles with autocorrelation; VARLiNGAM and DYNOTEARS cannot detect nonlinear links. **PCMCI and PCMCI+**, which prune candidates in a PC step and verify them in an MCI step, held up best on all three, so I used them."
            }
          ]
        },
        {
          "title": "Feature selection",
          "heading": "Feature selection: screen with correlation, confirm with causality",
          "blocks": [
            {
              "list": [
                "**Correlation screen:** checked linear (Pearson) and nonlinear (mutual information) relationships and used Elastic Net to drop overlapping variables, leaving **136**.",
                "**Causal analysis:** estimated each variable's causal coefficient and lead time with PCMCI and PCMCI+.",
                "**Selection rule:** kept variables whose causal and correlation coefficients share a sign, taking the most recent lag when several qualified."
              ]
            }
          ]
        },
        {
          "title": "Results",
          "heading": "Results: error down from 7.1% to 3.8% with PCMCI+ features",
          "blocks": [
            {
              "p": "I fed different feature sets into the same LightGBM model and compared errors over ten rolling test windows from 2024.03 to 2025.02, each forecasting one to three months ahead."
            },
            {
              "chart": {
                "type": "bars",
                "title": "Forecast error by feature set",
                "tag": "MAPE · lower is better",
                "rowLabel": "Feature set",
                "valueLabel": "MAPE",
                "max": 8,
                "format": "percent",
                "groups": [
                  {
                    "label": "All variables",
                    "values": [
                      7.1
                    ]
                  },
                  {
                    "label": "Correlation-based",
                    "values": [
                      5.5
                    ]
                  },
                  {
                    "label": "PCMCI (linear)",
                    "values": [
                      5.0
                    ]
                  },
                  {
                    "label": "Granger-based",
                    "values": [
                      4.7
                    ]
                  },
                  {
                    "label": "PCMCI (nonlinear)",
                    "values": [
                      4.5
                    ]
                  },
                  {
                    "label": "PCMCI+ (nonlinear)",
                    "values": [
                      4.3
                    ]
                  },
                  {
                    "label": "PCMCI+ (linear)",
                    "values": [
                      3.8
                    ],
                    "emphasis": true
                  }
                ]
              }
            },
            {
              "p": "The 38 variables chosen with **PCMCI+ and a linear test** gave the lowest error, consistent with prior work showing linear tests are more powerful than nonlinear ones when samples are few and dimensions are high."
            },
            {
              "list": [
                "**24 semiconductor product variables:** shipments and revenue for displays, image sensors, NOR flash and more, by product and region",
                "**8 customer input variables:** 300mm wafer input by customer",
                "**5 economic indicators and 1 financial variable:** equipment spending, the US leading index and others"
              ]
            }
          ]
        }
      ],
      "related": [
        {
          "id": "sk-hynix-phase-1"
        }
      ]
    },
    "sk-on": {
      "title": "SK ON Battery Demand Forecasting",
      "summary": "Exploring battery shipment forecasting through lagged causal analysis of production, shipments, sales and inventory",
      "detailRole": "Early data analysis · Causal analysis",
      "skills": [
        "PCMCI",
        "PCMCI+",
        "LPCMCI",
        "Tigramite"
      ],
      "domain": "EV batteries · Demand forecasting",
      "source": {
        "label": "Client",
        "title": "SK On",
        "venue": "Impactive AI Data Science team · Capstone design"
      },
      "sections": [
        {
          "title": "Problem",
          "heading": "Problem: customers don't take what they ordered",
          "blocks": [
            {
              "p": "Carmakers announce battery demand months ahead but often take a different amount. Taking more causes **stockouts**, taking less causes **overstock**, and batteries cannot be stored for long, so both are costly."
            },
            {
              "p": "The goal was to forecast battery shipments per vehicle program (PGM). I handled the groundwork: **data analysis and causal analysis**."
            }
          ]
        },
        {
          "title": "Data",
          "heading": "Data: understanding unfamiliar data first",
          "blocks": [
            {
              "p": "I organized shipments, vehicle production and sales from research firms, and customer demand announced at different points in time by PGM and month, converting cell counts to vehicle units. I also checked whether the data could explain the month-over-month changes reported by the business team."
            },
            {
              "list": [
                "**Driver map:** mapped factors that could affect battery demand and expanded it through conversations with practitioners.",
                "**Launch effect:** major models showed a ramp-up for 10–11 months after launch, followed by a decline.",
                "**Reliability of customer demand:** forecasts closer to the target month were nearer to actual shipments, to a degree that differed by PGM."
              ]
            }
          ]
        },
        {
          "title": "Causal analysis",
          "heading": "Causal analysis: inventory worked the opposite way",
          "blocks": [
            {
              "p": "I estimated lagged causal structure over production, sales, shipments and customer demand, plus two derived variables: **cumulative cell inventory** (shipments − production) and **cumulative vehicle inventory** (production − sales). Rather than relying on one model's p-values, I kept relationships found by **at least two of** PCMCI, PCMCI+ and LPCMCI and checked confidence intervals."
            },
            {
              "quote": "Cell inventory and shipments seemed to rise together, but the causal model showed cumulative cell inventory having a negative effect on shipments two quarters later."
            },
            {
              "p": "Lags and directions for the same variables differed by customer. I suspect differences such as export versus domestic share, a hypothesis that still needs validation through interviews."
            },
            {
              "figures": [
                {
                  "src": "",
                  "width": 16,
                  "height": 9,
                  "caption": "Lagged causal graph around battery shipments"
                }
              ]
            },
            {
              "p": "**Limitations:** with monthly data the sample was small and p-values were unstable, and because the algorithms disagreed, filtering some relationships involved my own judgment."
            }
          ]
        },
        {
          "title": "Baseline",
          "heading": "Baseline: probing what could be forecast",
          "blocks": [
            {
              "p": "Many PGMs had fewer than 100 rows and only internal variables were available, so modeling stopped at **baseline exploration**. Comparing univariate, tree, kernel and linear models showed that the best family differed by PGM. External variables and model refinement were left for follow-on work."
            }
          ]
        },
        {
          "title": "Lessons",
          "heading": "Lessons: working inside a closed network",
          "blocks": [
            {
              "p": "The analysis had to be done on the client's **internal network**. No LLM was available inside; at most, short outputs obtained outside could be carried in. `pip install` did not work, so packages were brought in as wheel files. I learned that **checking environment constraints and planning around them** matters as much as the analysis method."
            }
          ]
        }
      ]
    },
    "commax-demand-forecasting": {
      "title": "COMMAX Demand Forecasting",
      "summary": "Forecasting monthly shipments by first screening which items were predictable from their demand patterns",
      "detailRole": "Solo · analysis through presentation",
      "skills": [
        "ADI/CV",
        "LightGBM",
        "XGBoost",
        "CatBoost",
        "Random Forest"
      ],
      "domain": "Smart home devices · Demand forecasting",
      "source": {
        "label": "Client",
        "title": "COMMAX",
        "venue": "Impactive AI Data Science team · Monthly shipments by item"
      },
      "sections": [
        {
          "title": "Problem",
          "heading": "Problem: forecasting shipments by item",
          "blocks": [
            {
              "p": "To reduce overstock and shortages, the task was to forecast monthly shipments per item up to six months ahead. I handled data exploration, target selection, modeling, the report and the presentation on my own."
            }
          ]
        },
        {
          "title": "Target selection",
          "heading": "Target selection: start with what is predictable",
          "blocks": [
            {
              "p": "Many items shipped rarely, so forecasting all of them the same way was impractical."
            },
            {
              "list": [
                "Excluded discontinued items and those with short or no recent history.",
                "Focused on domestic items rather than irregular export items.",
                "Classified patterns by demand interval (ADI) and variability (CV²) and excluded highly irregular ones."
              ]
            }
          ]
        },
        {
          "title": "Modeling",
          "heading": "Modeling: features and model comparison",
          "blocks": [
            {
              "p": "I added features derived from past shipments and external macro indicators, selected them by XGBoost importance, and compared LightGBM, XGBoost, CatBoost and Random Forest with time-ordered validation."
            }
          ]
        },
        {
          "title": "Results",
          "heading": "Results: about 17% better than baseline",
          "blocks": [
            {
              "p": "On the top suitable items, NRMSE fell from **0.41 to 0.34**, meeting the target. Low-volume and spiky items remained hard to forecast."
            }
          ]
        },
        {
          "title": "Lessons",
          "heading": "Lessons: what to decide before the model",
          "blocks": [
            {
              "p": "Setting **criteria for which items are predictable** came before improving accuracy."
            }
          ]
        }
      ]
    },
    "likelion-leadership": {
      "title": "LikeLion 13th Cohort Lead",
      "summary": "Planned and ran the Handong chapter's 13th-cohort field meeting and Holiday Hackathon; Top Excellence Award at the Central Hackathon",
      "blurb": "As lead of the Handong chapter's 13th cohort, I planned and ran the field meeting and the Holiday Hackathon.",
      "detailRole": "13th cohort lead · Event planning & operations",
      "skills": [
        "Program design",
        "Workshop design",
        "Collaboration training"
      ],
      "domain": "IT club operations · Education planning",
      "sections": [
        {
          "title": "Cohort",
          "heading": "The cohort: from individual to collaboration to practice",
          "blocks": [
            {
              "p": "The Handong chapter's 13th cohort ran its year in three stages: **individual skills, collaboration and real-world practice**. Winter break covered track sessions, a field meeting, an MT and a hackathon; the semester built collaboration through track sessions, a field meeting and an ideathon; and summer break joined the nationwide hackathon."
            },
            {
              "p": "As lead, I planned and ran the winter break's **field meeting and Holiday Hackathon**."
            }
          ]
        },
        {
          "title": "Field meeting",
          "heading": "Field meeting: three weeks of dot, line, shape",
          "blocks": [
            {
              "p": "Before teams of planners, designers and developers built together in the hackathon, I designed a field meeting that combined **soft-skill sessions, project retrospectives and shared insights**. It ran three weeks as **dot, line and shape**, moving from understanding each role to collaboration to results."
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/likelion/session.webp",
                  "width": 1290,
                  "height": 708,
                  "alt": "Participants discussing around desks covered in sticky notes at the field meeting",
                  "caption": "The field meeting in session"
                }
              ]
            }
          ]
        },
        {
          "title": "Dot",
          "heading": "Dot: learning each role",
          "blocks": [
            {
              "p": "Planning, design and development each learn about **their own point**."
            },
            {
              "list": [
                "**Work style:** a DISC work-type test and ground rules per track",
                "**Planners:** Edward de Bono's Six Thinking Hats, with a problem scenario, discussion by hat and a solution per team",
                "**Developers:** understanding front end and back end, a short quiz and a feature specification exercise",
                "**Designers:** the basics of Figma and a UI quiz"
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/likelion/disc.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "Slide describing the four DISC work styles: dominance, steadiness, influence and conscientiousness",
                  "caption": "Checking my work style with DISC"
                }
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/likelion/six-hats.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "Planning session slide showing six colored hats and their thinking styles",
                  "caption": "Planning session: Six Thinking Hats"
                }
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/likelion/design-system.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "Slide explaining what a design system is",
                  "caption": "Designer session: what is a design system"
                }
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/likelion/figma-home.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "Slide explaining the Figma home screen interface",
                  "caption": "Designer session: Figma home screen"
                }
              ]
            }
          ]
        },
        {
          "title": "Line",
          "heading": "Line: connecting the roles",
          "blocks": [
            {
              "p": "The week of **connecting the points**. We began with the definition of collaboration and a brand sprint (what, why, how, identity, naming), then listed and presented the elements of good collaboration and held an IR pitch on random items."
            },
            {
              "p": "Roles were then paired to cover what each needs from the other."
            },
            {
              "list": [
                "**Planning and design:** collecting UX references, moodboards and UI references, and settling a design concept",
                "**Front end and back end:** CORS errors and writing an API specification",
                "**Design and front end:** what each owes the other and why a design system is needed",
                "**Planning and back end:** how to write a feature specification"
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/likelion/brand-sprint.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "Slide defining a brand sprint",
                  "caption": "What is a brand sprint"
                }
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/likelion/brand-formula.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "Brand sentence slide to fill in what, for whom, why and how a brand sells",
                  "caption": "Brand sprint: filling in the brand sentence"
                }
              ]
            }
          ]
        },
        {
          "title": "Shape",
          "heading": "Shape: from talks to the hackathon",
          "blocks": [
            {
              "p": "We invited **alumni who had already achieved results** to give talks, and then moved on to the Holiday Hackathon."
            }
          ]
        },
        {
          "title": "Holiday Hackathon",
          "heading": "Holiday Hackathon: a demo three weeks later",
          "blocks": [
            {
              "p": "Following the earlier sessions, the junior members (mentees) **refined their ideas over three weeks, built them for real and demonstrated them**. The event closed with a demo day on February 21, 2025, and I was in charge of **planning and running it**."
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/likelion/holiday-hackathon.webp",
                  "width": 1800,
                  "height": 1200,
                  "alt": "Group photo of participants and organizers in front of the Holiday Hackathon demo day banner",
                  "caption": "Holiday Hackathon demo day (Feb 21, 2025)"
                }
              ]
            },
            {
              "p": "Each team's slides were collected in one place and presented in order, and a retrospective template wrapped up the day."
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/likelion/hackathon-slides.webp",
                  "width": 1198,
                  "height": 679,
                  "alt": "Figma board gathering the teams' demo day slides and the retrospective template",
                  "caption": "Demo day slides and retrospective template"
                }
              ]
            }
          ]
        }
      ]
    },
    "likelion-hackathon-award": {
      "title": "LikeLion Central Hackathon — Top Excellence Award",
      "summary": "Eoulrim, an online seafood auction platform built from problems found on site",
      "detailRole": "PM · Planning · Design drafts · CNN model · Presentation",
      "skills": [
        "CNN",
        "Image Classification"
      ],
      "domain": "Seafood auctions · Computer vision",
      "source": {
        "label": "Competition",
        "title": "LikeLion Central Hackathon",
        "venue": "Team Mobeom Taxi · 6 members · Aug 2025 · Top Excellence Award"
      },
      "links": [
        {
          "label": "Watch the presentation (YouTube)",
          "url": "https://www.youtube.com/watch?v=SWfwf7zuypk"
        }
      ],
      "sections": [
        {
          "title": "Approach",
          "heading": "Approach: a technology you have to show first",
          "blocks": [
            {
              "p": "The theme was connecting local economy and life with AI, and real user interviews were required. AI is a **technology push** that people do not yet know how to use, so instead of waiting for clear demand we chose to empathize and **build something to show**."
            },
            {
              "quote": "AI is not a product but infrastructure. Focus on problems that technical barriers left unsolved, not on small conveniences."
            }
          ]
        },
        {
          "title": "Field",
          "heading": "Field: problems seen at the dawn auction",
          "blocks": [
            {
              "p": "After studying seafood auctions, we went to Jukdo Market early in the morning to watch and interview practitioners, **testing desk research on site**."
            },
            {
              "list": [
                "**Fishers:** little pricing power or market information, and opaque handwritten trades",
                "**Auction managers (cooperative):** no digital trade data and difficulty countering fraud",
                "**Middlemen:** daily dawn visits, prices set by intuition, records kept by hand"
              ]
            },
            {
              "p": "In a 2023 cooperative study (228 respondents), the top reason for opposing online auctions was **difficulty checking quality**. That is what we set out to solve with AI."
            }
          ]
        },
        {
          "title": "Solution",
          "heading": "Solution: a transparent, quick online auction",
          "blocks": [
            {
              "list": [
                "**Fishers:** register catches in standard units, see recent prices, set a minimum price",
                "**Managers:** AI screens flounder photos for disease, and a person gives final approval",
                "**Middlemen:** join live auctions and manage purchases"
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/eoulrim/fisher.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "Fisher screens for registering catches and settling sales, with four packaging units",
                  "caption": "Fisher screens: registration, minimum price, settlement"
                }
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/eoulrim/disease-check.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "Manager review screen and the CNN structure for disease screening",
                  "caption": "Manager screen: CNN disease screening"
                }
              ]
            },
            {
              "p": "I built the screening model with a CNN, focusing on not discarding healthy fish through false disease calls, with a human check afterwards."
            }
          ]
        },
        {
          "title": "My role",
          "heading": "My role: everything but the backend",
          "blocks": [
            {
              "list": [
                "**Planning and PM**",
                "**Field research and interviews**",
                "**Design drafts**",
                "**CNN disease screening model**",
                "**Presentation**"
              ]
            }
          ]
        },
        {
          "title": "Lessons",
          "heading": "Lessons: build fast, decide together",
          "blocks": [
            {
              "list": [
                "A **prototype** before long documents lets everyone contribute to each other's work.",
                "You have to see and hear a field problem in person to understand it.",
                "Meetings are for **deciding**: set a goal, write notes beforehand, assign tasks."
              ]
            }
          ]
        }
      ],
      "related": [
        {
          "id": "likelion-leadership"
        }
      ]
    },
    "g-star-award": {
      "title": "G-STAR Startup Competition — Top Excellence Award (Gyeongsangbuk-do Governor's Award)",
      "summary": "commit, a service that helps students learn for themselves instead of outsourcing their thinking to AI",
      "detailRole": "PM · Planning · Frontend · Pitch",
      "domain": "EdTech · AI learning tool",
      "source": {
        "label": "Competition",
        "title": "G-STAR Startup Competition",
        "venue": "commit · Team of three · Nov 2025 · Top Excellence Award (Gyeongsangbuk-do Governor's Award)"
      },
      "sections": [
        {
          "title": "Problem",
          "heading": "Problem: getting answers without learning",
          "blocks": [
            {
              "p": "More students hand everything from assignments to exam preparation to AI. In a University of Pennsylvania study, students using GPT scored 48% higher on practice work but **17% lower on exams** taken without AI."
            },
            {
              "quote": "What students need is not a smarter AI but a tool designed to keep them the ones doing the learning."
            }
          ]
        },
        {
          "title": "Service",
          "heading": "Service: supporting remembering, understanding and applying",
          "blocks": [
            {
              "list": [
                "**Remember:** course-level study history and concept-level understanding at a glance",
                "**Understand:** upload a PDF to get quick notes beside it, and drag to ask about any passage",
                "**Apply:** custom quizzes with chosen length, type and difficulty",
                "**Knowledge tree:** structures how basic and advanced concepts connect"
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/g-star/dashboard.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "commit's course screen showing courses, understanding by concept and a yearly study log",
                  "caption": "Course screen: understanding and study history"
                }
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/g-star/knowledge-tree.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "Knowledge tree splitting hallucinogens, stimulants and depressants by class and mechanism",
                  "caption": "Knowledge tree: concept structure of study material"
                }
              ]
            }
          ]
        },
        {
          "title": "My role",
          "heading": "My role: from problem to screens",
          "blocks": [
            {
              "list": [
                "**Problem definition, research and service planning**",
                "**Service flow and UX:** my main focus; I worked with the designer and wrote the **screen definitions and specifications**",
                "**Frontend development** (teammates handled core features and backend)",
                "**Pitching**"
              ]
            }
          ]
        },
        {
          "title": "Result",
          "heading": "Result",
          "blocks": [
            {
              "p": "The project received the **Top Excellence Award (Gyeongsangbuk-do Governor's Award)** at the G-STAR Startup Competition."
            }
          ]
        }
      ]
    },
    "demo-day-award": {
      "title": "Startup Demo Day — Top Excellence Award",
      "summary": "Einstein, a learning support platform for students unsure how to study with AI",
      "detailRole": "Interviews · Planning · Screen design · Frontend · Pitch",
      "skills": [
        "LangGraph",
        "RAG"
      ],
      "domain": "EdTech · AI learning tool",
      "source": {
        "label": "Competition",
        "title": "Handong University Startup Competition",
        "venue": "Team of two · May 2025 · Top Excellence Award"
      },
      "sections": [
        {
          "title": "Problem",
          "heading": "Problem: how do you actually study with AI?",
          "blocks": [
            {
              "p": "Interviews showed that students wanted to use AI but did not know **how** to apply it to studying."
            },
            {
              "quote": "I don't know how I'm supposed to study with AI."
            },
            {
              "p": "We traced this to rote, exam-driven education that leaves little room to build **self-directed learning** skills."
            }
          ]
        },
        {
          "title": "Service",
          "heading": "Service: one flow from upload to review",
          "blocks": [
            {
              "list": [
                "Upload course material and it infers the course, creates a class and splits chapters",
                "Chapter summaries, outlines and key-term flashcards",
                "Quizzes generated from the uploaded material, with wrong answers saved for review",
                "Audio learning that walks through key ideas as a conversation"
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/demo-day/upload.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "Einstein screen recognizing courses from dragged files and creating classes",
                  "caption": "Uploading material and creating classes"
                }
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/demo-day/wrong-notes.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "Review screen collecting missed questions with explanations",
                  "caption": "Wrong-answer notes for focused review"
                }
              ]
            },
            {
              "p": "An open-source LLM with a LangGraph-based **RAG** structure kept answers grounded in the uploaded material."
            }
          ]
        },
        {
          "title": "My role",
          "heading": "My role",
          "blocks": [
            {
              "list": [
                "**User interviews and service planning**",
                "**Screen design and frontend development**",
                "**Pitching**",
                "A teammate built the backend and RAG"
              ]
            }
          ]
        },
        {
          "title": "After",
          "heading": "Result and what followed",
          "blocks": [
            {
              "p": "We received the **Top Excellence Award**. We then sharpened the problem from 'not knowing how to use AI' to 'handing thinking over to AI', developed the service into **commit**, and entered the G-STAR Startup Competition."
            }
          ]
        }
      ],
      "related": [
        {
          "id": "g-star-award"
        }
      ]
    },
    "rpm-award-2025": {
      "title": "RPM Startup Competition — Excellence Award",
      "summary": "Entered with the learning service commit",
      "detailRole": "PM · Planning · Frontend · Pitch",
      "domain": "EdTech · AI learning tool",
      "source": {
        "label": "Competition",
        "title": "RPM Startup Competition",
        "venue": "commit · Nov 2025 · Excellence Award"
      },
      "sections": [
        {
          "title": "Overview",
          "heading": "Overview",
          "blocks": [
            {
              "p": "We entered **commit**, a service that helps students learn for themselves instead of outsourcing their thinking to AI, and received the **Excellence Award**. The problem, features and my role are described on the page for the G-STAR competition, entered around the same time."
            }
          ]
        }
      ],
      "related": [
        {
          "id": "g-star-award"
        }
      ]
    },
    "404-edition": {
      "title": "404 Edition",
      "summary": "A branding project creating football kits that don't exist, using generative AI",
      "detailRole": "Planning · Image generation · Branding",
      "skills": [
        "Midjourney",
        "Runway",
        "Figma"
      ],
      "domain": "Generative AI · Branding · Social content",
      "sections": [
        {
          "title": "Start",
          "heading": "Start: wanting to use new tools well",
          "blocks": [
            {
              "p": "A **hobby project** started when image-generating AI was booming, out of a wish to make good use of new services such as Midjourney and Runway."
            }
          ]
        },
        {
          "title": "Concept",
          "heading": "Concept: 404, kits that don't exist",
          "blocks": [
            {
              "quote": "If 404 means 'not found', let's make kits that don't exist."
            },
            {
              "p": "The name stands for an **Unfound Vision**: not merely something unseen but a space no one has seen yet. We imagined pairings that never happened, such as Chelsea meeting Mercedes-Benz. These are personal concept works, unaffiliated with any club or brand."
            }
          ]
        },
        {
          "title": "Workflow",
          "heading": "Workflow: one shared format",
          "blocks": [
            {
              "list": [
                "**Copy first:** post title, hashtags and caption",
                "**Format:** feed (1080×1080) or story and reels (1080×1920)",
                "**Storyboard:** images and text in swipe order, no design needed"
              ]
            },
            {
              "p": "Images were archived in one place and the selected ones finished into posts, with a **brand guideline** covering logo, color and naming."
            }
          ]
        },
        {
          "title": "Works",
          "heading": "Works",
          "blocks": [
            {
              "gallery": [
                {
                  "src": "",
                  "width": 1,
                  "height": 1,
                  "alt": ""
                },
                {
                  "src": "",
                  "width": 1,
                  "height": 1,
                  "alt": ""
                },
                {
                  "src": "",
                  "width": 1,
                  "height": 1,
                  "alt": ""
                },
                {
                  "src": "",
                  "width": 1,
                  "height": 1,
                  "alt": ""
                },
                {
                  "src": "",
                  "width": 1,
                  "height": 1,
                  "alt": ""
                },
                {
                  "src": "",
                  "width": 1,
                  "height": 1,
                  "alt": ""
                },
                {
                  "src": "",
                  "width": 1,
                  "height": 1,
                  "alt": ""
                },
                {
                  "src": "",
                  "width": 1,
                  "height": 1,
                  "alt": ""
                },
                {
                  "src": "",
                  "width": 1,
                  "height": 1,
                  "alt": ""
                },
                {
                  "src": "",
                  "width": 1,
                  "height": 1,
                  "alt": ""
                }
              ]
            }
          ]
        }
      ],
      "blurb": "A personal branding project that imagines football kits that don't exist, using generative AI. I made the images with Midjourney and Runway and set up the social content formats and brand guideline myself."
    },
    "sw-festival": {
      "title": "Handong SW Festival Smart SW Contest — Two Top Excellence Awards",
      "summary": "Awarded for a stock-recommendation checker and for Groom, a setlist and sheet music manager",
      "detailRole": "Planning · Design · Development · Presentation",
      "domain": "Software convergence · Service planning",
      "source": {
        "label": "Competition",
        "title": "2024 Handong SW Festival Smart SW Contest (SW Convergence)",
        "venue": "Handong University SW-centered College · Nov 2024 · Two Top Excellence Awards"
      },
      "links": [
        {
          "label": "Visit Groom",
          "url": "https://g-room.pages.dev/?landing=1#landing"
        }
      ],
      "sections": [
        {
          "title": "Stock checker",
          "heading": "① Checking YouTube stock picks: preventing stock-tip scams",
          "blocks": [
            {
              "p": "A service to check whether stocks recommended on YouTube **actually rose afterwards**, aimed at preventing stock-tip chat room scams."
            },
            {
              "list": [
                "**Team:** Smart Ants (2 members)",
                "**My role:** service planning and presentation"
              ]
            }
          ]
        },
        {
          "title": "Groom",
          "heading": "② Groom: scattered sheet music in one place",
          "blocks": [
            {
              "p": "A **setlist and sheet music manager** for bands. In a **team of five**, I worked on planning, design and development."
            },
            {
              "p": "In a survey of 178 people, three in five used digital sheet music, yet more than half did not store it. Over 91% of teams shared it through **KakaoTalk**, where files soon expired and chord changes had to be redone."
            },
            {
              "list": [
                "**Library:** search by title, version and key, in list or gallery view",
                "**Setlists:** group songs, track what was played when, and export to PDF",
                "**Members:** invite to a workspace with a code"
              ]
            },
            {
              "p": "The first target was **church praise teams**, which meet most often and regularly. Before launch we **tested the idea for two months with the features built as a Notion page**, and all five participating teams kept using it."
            },
            {
              "p": "**Still running today.** I redesigned the service after the award, now run it on my own, and **about 20 churches** have signed up and use it."
            }
          ]
        },
        {
          "title": "Screens",
          "heading": "Groom: from whiteboard to current version",
          "blocks": [
            {
              "figures": [
                {
                  "src": "./assets/projects/groom/whiteboard.webp",
                  "width": 1080,
                  "height": 1440,
                  "alt": "Hand-drawn sketches of sign-up, library and group screens on a whiteboard",
                  "caption": "Early screen sketches"
                }
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/groom/mvp.webp",
                  "width": 761,
                  "height": 423,
                  "alt": "Early library screen for selecting scores into a setlist",
                  "caption": "MVP sheet music library"
                }
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/groom/current.webp",
                  "width": 1600,
                  "height": 689,
                  "alt": "Current library with score thumbnails, search and key filter",
                  "caption": "Library in the current version"
                }
              ]
            },
            {
              "p": "The current version offers setlist PDF editing, chord transposition across 12 keys, a shared score library and member management."
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/groom/flow-1.webp",
                  "width": 823,
                  "height": 607,
                  "alt": "Flow diagram of landing, onboarding and home screens",
                  "caption": "Service flow: onboarding and home"
                }
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/groom/flow-2.webp",
                  "width": 873,
                  "height": 814,
                  "alt": "Flow diagram of library, setlist, member and settings screens",
                  "caption": "Service flow: library, setlists, members"
                }
              ]
            },
            {
              "gallery": [
                {
                  "src": "",
                  "width": 16,
                  "height": 9,
                  "alt": ""
                },
                {
                  "src": "",
                  "width": 16,
                  "height": 9,
                  "alt": ""
                },
                {
                  "src": "",
                  "width": 16,
                  "height": 9,
                  "alt": ""
                },
                {
                  "src": "",
                  "width": 16,
                  "height": 9,
                  "alt": ""
                },
                {
                  "src": "",
                  "width": 16,
                  "height": 9,
                  "alt": ""
                },
                {
                  "src": "",
                  "width": 16,
                  "height": 9,
                  "alt": ""
                }
              ]
            }
          ]
        }
      ]
    },
    "likelion-planning-track": {
      "title": "Completed the Like Lion Planning Track",
      "summary": "Completed the planning track at Korea's largest IT startup club and practiced teamwork and pitching while building a service with a team",
      "detailRole": "12th cohort planning track graduate",
      "skills": [
        "Figma",
        "Git",
        "GitHub"
      ],
      "domain": "Service planning · IT startups",
      "sections": [
        {
          "title": "About Like Lion",
          "heading": "About Like Lion",
          "blocks": [
            {
              "p": "Like Lion is **Korea's largest IT startup club network**, bringing together **58 universities** and about **2,000 students** (2024 participants)."
            },
            {
              "list": [
                "**12,000+** university students have taken part in total",
                "**1,800** services built in total",
                "Many startups have grown out of it over the past 12 years"
              ]
            },
            {
              "p": "(As of May 2024)"
            }
          ]
        },
        {
          "title": "What I learned in the planning track",
          "heading": "What I learned in the planning track",
          "blocks": [
            {
              "list": [
                "**Problem definition:** techniques such as the Golden Circle and 5 Whys",
                "**Design tool:** using Figma",
                "**Developer collaboration:** Git and GitHub",
                "**Teamwork and pitching:** planning a service as a team and presenting it"
              ]
            }
          ]
        },
        {
          "title": "What followed",
          "heading": "What followed",
          "blocks": [
            {
              "p": "Within the track, my team started **Groom**, a sheet music manager, and I still keep it running today. See the linked experience below for details."
            }
          ]
        },
        {
          "title": "Activities in pictures",
          "heading": "Activities in pictures",
          "blocks": [
            {
              "gallery": [
                {
                  "src": "./assets/projects/likelion/festival.webp",
                  "width": 1600,
                  "height": 1067,
                  "alt": "Handong Like Lion members at the Portfolio Project Festival",
                  "caption": "Handong Like Lion Portfolio Project Festival"
                },
                {
                  "src": "./assets/projects/likelion/hackathon.webp",
                  "width": 1600,
                  "height": 1201,
                  "alt": "Participants at the 12th anniversary hackathon",
                  "caption": "Like Lion 12th Anniversary Hackathon"
                }
              ]
            }
          ]
        }
      ],
      "related": [
        {
          "id": "sw-festival"
        }
      ]
    },
    "rpm-award-2024": {
      "title": "RPM Startup Competition — Encouragement Award",
      "summary": "Alterz, an all-in-one planning solution helping small theater companies book venues and promote shows",
      "detailRole": "Practitioner interviews · Sales",
      "domain": "Performing arts · Show planning and promotion",
      "source": {
        "label": "Competition",
        "title": "RPM Startup Competition",
        "venue": "Team Alterz · 8 members · Nov 2024 · Encouragement Award"
      },
      "sections": [
        {
          "title": "Problem",
          "heading": "Problem: understaffed show planning",
          "blocks": [
            {
              "p": "In small theater companies, actors often handle planning too. In a **survey of 40** people in the field, promotion and marketing, administration and venue booking were the hardest tasks."
            }
          ]
        },
        {
          "title": "Service",
          "heading": "Service: booking and promotion in one place",
          "blocks": [
            {
              "list": [
                "**Curling:** search and compare venues by region, budget and equipment, then handle screening, booking and payment",
                "**Spotlight:** a promotion channel recommending shows based on audience taste and viewing history"
              ]
            }
          ]
        },
        {
          "title": "Lessons",
          "heading": "Lessons: meeting practitioners in person",
          "blocks": [
            {
              "p": "I **met practitioners in person to interview and sell** to them. I learned how to approach customers by listening to their situation and explaining the service."
            }
          ]
        },
        {
          "title": "Result",
          "heading": "Result",
          "blocks": [
            {
              "p": "The team received the **Encouragement Award** at the RPM Startup Competition."
            }
          ]
        }
      ],
      "links": [
        {
          "label": "Example Artause show curation",
          "url": "https://www.artause.com/blog/one-one-three"
        }
      ]
    },
    "addiction-psychology": {
      "title": "Addiction Psychology Society",
      "summary": "Presented an Instagram addiction poster at the Korean Psychological Association annual convention and ran research methods and statistics study groups",
      "source": {
        "label": "Poster",
        "title": "The Effect of Social Comparison Tendency on Instagram Addiction Tendency: A Double Mediating Effect of Shame and Self-control",
        "venue": "2024 78th Korean Psychological Association Annual Convention · Undergraduate poster (Addiction Psychology) · Co-author"
      },
      "detailRole": "Co-researcher · Statistics study leader",
      "skills": [
        "SPSS",
        "jamovi",
        "R",
        "PROCESS Macro"
      ],
      "domain": "Addiction psychology · Research methods",
      "sections": [
        {
          "title": "About",
          "heading": "About",
          "blocks": [
            {
              "p": "A society advised by a **professor of counseling psychology**, where members learn addiction treatment practice grounded in **motivational enhancement theory**, along with basic statistics and experimental design. I joined as an **undergraduate learning research for the first time** and presented a conference poster as a co-researcher. The topic was **Instagram addiction**, and I focused on **model design and research methodology**."
            }
          ]
        },
        {
          "title": "Study: Instagram addiction",
          "heading": "Study: Instagram addiction",
          "blocks": [
            {
              "p": "Drawing on escape theory, we explained how a high tendency toward social comparison leads to Instagram addiction through **shame** and **self-control** as sequential mediators."
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/addiction-psychology/abstract.webp",
                  "width": 1400,
                  "height": 1880,
                  "alt": "Abstract printed in the convention proceedings, with the research purpose, methods, results and keywords",
                  "caption": "Abstract in the convention proceedings (some author details masked)"
                }
              ]
            },
            {
              "list": [
                "**Sample:** 189 valid responses from university students who use Instagram",
                "**Measures:** social comparison tendency, shame, self-control, Korean version of the Instagram addiction scale",
                "**Analysis:** descriptive statistics and correlations, then sequential mediation with PROCESS Macro model 6",
                "**Result:** the sequential mediation from social comparison tendency through shame and self-control to Instagram addiction was significant"
              ]
            }
          ]
        },
        {
          "title": "Vacation study groups",
          "heading": "Vacation study groups",
          "blocks": [
            {
              "p": "To build the knowledge the research needed, we ran these study groups over the vacation, and **I led the basic statistics and R groups myself.**"
            },
            {
              "list": [
                "Basics of psychological statistics",
                "Research methods",
                "Basic statistics (led)",
                "SPSS",
                "R (led)"
              ]
            }
          ]
        }
      ],
      "blurb": "As a co-researcher on an Instagram addiction study, I presented a poster at the Korean Psychological Association annual convention. I focused on model design and research methods, and led the basic statistics and R study groups during vacation."
    },
    "sabong-band-first-performance": {
      title: "Sabong Band 1st Performance",
      summary: "Planning and Performance",
    },
    "sabong-band-second-performance": {
      title: "Sabong Band 2nd Performance",
      summary: "Planning and Performance",
    },
    "choir-director-2024": {
      title: "Second Music Direction",
      summary: "",
    },
    "choir-director-2023": {
      title: "First Music Direction",
      summary: "",
    },
  },
  education: {
    title: "Handong Global University",
    summary: "Majors in AI Convergence & Entrepreneurship and Counseling Psychology",
  },
  militaryService: {
    title: "Republic of Korea Army, V Corps",
    summary: "Driver",
  },
};
