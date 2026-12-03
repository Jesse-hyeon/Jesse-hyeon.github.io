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
    navLabel: "Primary navigation",
    about: "About",
    experience: "Experience",
    projects: "Projects",
    journey: "Journey",
    resume: "Resume",
    resumeDescription: "A one-page overview of my experience and selected projects.",
    careerLeadership: "Career & Leadership",
    honorsAwards: "Honors & Awards",
    additionalActivities: "Additional Activities",
    featuredProjects: "Featured Projects",
    industryProjects: "Industry Projects",
    otherProjects: "Other Projects",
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
      title: "T-LAB Technology Entrepreneurship Society",
      summary: "G-STAR Startup Competition Gyeongsangbuk-do Governor's Award and multiple campus startup competition awards",
    },
    "impactive-internship": {
      title: "Impactive AI Internship",
      summary: "Participated in planning and developing a causal analysis solution for SK hynix, SK Siltron, SK ON, and COMMAX",
      sections: [
        { title: "Responsibilities", text: "Participated in SK hynix Phase 1 and 2 and SK Siltron industrial AI PoCs\nParticipated in SK ON battery and COMMAX demand forecasting projects\nParticipated in causal analysis solution planning and development" },
      ],
    },
    "sabong-band": {
      title: "Sabong Band — Performance Planning & Participation",
      summary: "",
    },
    "choir-competition": {
      title: "College Choir Competition — Music Director",
      summary: "",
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
      title: "SK hynix 2nd PoC (Impactive AI Intern)",
      summary: "A second industrial AI PoC completed during the Impactive AI internship",
    },
    "impactive-ai": {
      title: "Impactive-ai Causal Analysis Solution Planning and Development",
      summary: "Participated in planning and developing a causal analysis solution",
    },
    "milan-football": {
      title: "Member of H-Milan Football Team",
      summary: "",
    },
    "sk-hynix-phase-1": {
      "title": "SK hynix Phase 1 PoC (Impactive AI Internship)",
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
      title: "SK Siltron Project PoC",
      summary: "Participated in an industrial AI PoC for SK Siltron",
    },
    "sk-on": {
      title: "SK ON Battery Demand Forecasting Project",
      summary: "Participated in a battery demand forecasting project",
    },
    "commax-demand-forecasting": {
      title: "COMMAX Demand Forecasting Project",
      summary: "Participated in a demand forecasting project",
    },
    "likelion-leadership": {
      title: "Like Lion 13th Cohort Representative",
      summary: "Top Excellence Award at the Central Hackathon",
    },
    "likelion-hackathon-award": {
      title: "Like Lion Central Hackathon — Top Excellence Award",
      summary: "",
    },
    "g-star-award": {
      title: "G-star Startup Competition — Top Excellence Award",
      summary: "",
    },
    "demo-day-award": {
      title: "Startup Demo Day — Top Excellence Award",
      summary: "",
    },
    "rpm-award-2025": {
      title: "RPM Startup Competition — Excellence Award",
      summary: "",
    },
    "404-edition": {
      title: "404 Edition",
      summary: "",
    },
    "sw-festival": {
      title: "Smart SW Contest",
      summary: "",
    },
    "likelion-planning-track": {
      title: "Completed the Like Lion Planning Track",
      summary: "",
    },
    "rpm-award-2024": {
      title: "RPM Startup Competition — Encouragement Award",
      summary: "",
    },
    "addiction-psychology": {
      title: "Addiction Psychology Society",
      summary: "",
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
