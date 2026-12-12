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
    industryProjects: "Industry Projects",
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
    backShort: "Back",
    skipLink: "Skip to content",
    viewLabel: "View",
    viewList: "View as list",
    viewGraph: "View as graph",
    graphTitle: "Experience, by connection",
    graphHint: "Hover a dot to highlight what it led to, or select it to open its page. Pick a category below to isolate it.",
    graphLabel: "Graph of connected experiences",
    graphPart: "Part of",
    graphFlow: "Led to",
    graphLinks: "{count} links",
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
  graphLabels: {
    "impactive-internship": "Impactive AI Internship",
    "causal-x": "Causal X",
    "causal-discovery": "KADS Best Paper Award",
    "sk-hynix-phase-2": "SK hynix Phase 2 PoC",
    "impactive-ai": "Causal Analysis Solution",
    "milan-football": "H-Milan Football",
    "sk-hynix-phase-1": "SK hynix Phase 1 PoC",
    "sk-siltron": "SK siltron PoC",
    "sk-on": "SK ON Forecasting",
    "commax-demand-forecasting": "COMMAX Forecasting",
    "likelion-leadership": "LikeLion 13th Lead",
    "likelion-hackathon-award": "Central Hackathon Top Excellence",
    "g-star-award": "G-STAR Top Excellence",
    "demo-day-award": "Demo Day Top Excellence",
    "rpm-award-2025": "RPM Excellence Award",
    "404-edition": "404 Edition",
    "sw-festival": "Smart SW Contest: Groom",
    "sw-festival-stock": "Smart SW Contest: Smart Ants",
    "sabong-band": "Sabong Band",
    "donation-taco-booth": "Taco Booth",
    "choir-competition": "Choir Music Director",
    "likelion-planning-track": "LikeLion Planning Track",
    "rpm-award-2024": "RPM Encouragement Award",
    "addiction-psychology": "Addiction Psychology",
    "choir-director-2024": "2nd Direction",
    "choir-director-2023": "1st Direction",
    "t-lab": "T-LAB Society",
  },
  entries: {
    "t-lab": {
      "title": "T-LAB Technology Entrepreneurship Society",
      "summary": "Research on time-series predictive modeling and causal discovery",
      "detailRole": "Member",
      "skills": ["Python", "Causal discovery"],
      "domain": "Time-series data, Tech startups",
      "sections": [
        {
          "title": "About",
          "heading": "About",
          "blocks": [
            {
              "p": "T-LAB is a tech-startup society that connects AI research with real company projects. Working with Impactive AI, it runs 10 or more projects every semester, mainly in time-series forecasting and AI service planning."
            },
            {
              "gallery": [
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
        },
        {
          "title": "Activities",
          "heading": "Activities",
          "blocks": [
            {
              "p": "At T-LAB I built fundamentals in time-series forecasting and learned to read market problems through global tech trends."
            },
            {
              "list": [
                "**ML study and boot camp:** I built fundamentals with the future sales forecasting case in a machine learning problem-solving textbook, comparing ARIMA-family statistical models, tree-based boosting models and Transformer-family deep learning models hands-on. In the vacation boot camp I gained practical experience with data on health insurance claim counts by disease and stock price forecasting, and built on that to carry out the COMMAX sales forecasting project.",
                "**Trendbird study:** I summarized and shared global tech and investing trends, and studied proven cases abroad to develop a sense for the problems a market wants solved and for product-market fit. Pitching service ideas of my own and playing a virtual-investment game broadened my business perspective.",
                "**Sharing new techniques:** So that the society could learn new AI workflows together, when the concept of the harness first appeared, I wrote up how to set up skills and shared it with the study group."
              ]
            }
          ]
        },
        {
          "title": "Main research: time-series causal discovery",
          "heading": "Main research: time-series causal discovery",
          "blocks": [
            {
              "p": "Working on time-series forecasting models, I began to question how features were selected. Combining variables by correlation changed predictive performance, and even well-performing combinations were sometimes hard to explain with domain knowledge. I concluded that to trust and use a model when market conditions change, we need to be able to explain which variables influence its predictions."
            },
            {
              "p": "To tackle this, I surveyed the literature on time-series causal discovery systematically. I organized how the main families, including Granger, constraint-based, noise-based, score-based and hybrid methods, determine causal direction and what they assume statistically, and identified the strengths and weaknesses of each. I then ran experiments myself, from synthetic data in papers to natural phenomena such as El Niño and data on copper and semiconductors, to see which methods suit which kinds of data."
            },
            {
              "p": "However, applying algorithms built on theoretical assumptions to real industry data ran into the following limits."
            },
            {
              "list": [
                "**Differing observation frequencies:** Because variables were observed at different intervals, aligning their lagged relationships on one time axis and estimating them was constrained.",
                "**Spurious causality from common factors:** When an unobserved common factor was involved, spurious relationships appeared even between variables with no actual causal link.",
                "**Structure that changes over time:** Producing one fixed graph for the whole period made it hard to reflect a causal structure that shifts over time.",
                "**Comparing causal graphs in extreme situations:** The causal structure differs between normal periods and extremes such as surges and drops, but a single graph could not compare the regimes.",
                "**Evaluating against the truth in real data:** Unlike synthetic data, the actual causal structure of real data is unknown, so the accuracy of the estimates was difficult to verify objectively.",
                "**Limited interpretability at specific points in time:** Edge strength and lag information alone made it hard to see intuitively how much each factor contributed to a change at a given moment."
              ]
            },
            {
              "p": "The field of time-series causal discovery is likewise relaxing theoretical assumptions and overcoming limits to widen its use on real data. In line with this, I organized the constraints and researched ways to turn the results into a form usable for practical decisions."
            },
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
        }
      ]
    },
    "impactive-internship": {
      "title": "Impactive AI Internship",
      "summary": "Conducted demand forecasting and causal analysis projects for major Korean enterprises",
      "detailRole": "Data Science team intern",
      "skills": ["Causal Discovery", "Demand Forecasting"],
      "domain": "Semiconductors, Batteries, Home appliances",
      "sections": []
    },
    "donation-taco-booth": {
      "title": "Charity Taco Booth — Planning & Operations",
      "summary": "Planned and ran a charity taco booth",
      "detailRole": "Planning, Operations",
      "sections": [
        {
          "title": "Why we ran it",
          "heading": "Why we ran it",
          "blocks": [
            {
              "p": "We started it with friends from the class of 2020, whom I grew close to through the football club, out of a wish to help local children. We agreed to open a booth during the university festival and donate the proceeds to support football equipment for Sunrin Orphanage."
            }
          ]
        },
        {
          "title": "Preparation and operation",
          "heading": "Preparation and operation",
          "blocks": [
            {
              "p": "One of our friends happened to have run a taco food truck for about a year, so we drew on that know-how and chose Doritos walking tacos, which are easy to enjoy at a festival, as our menu. We decorated the booth by hanging the football jerseys each of us owned and making the posters by hand."
            },
            {
              "gallery": [
                {
                  "src": "./assets/projects/taco-booth/booth.webp",
                  "width": 1290,
                  "height": 2293,
                  "alt": "The taco booth decorated with handmade posters, a menu board and football jerseys"
                },
                {
                  "src": "./assets/projects/taco-booth/cooking.webp",
                  "width": 568,
                  "height": 1008,
                  "alt": "Making a Doritos walking taco"
                }
              ],
              "caption": "The festival booth on site",
              "proportional": true
            },
            {
              "p": "Rather than splitting up roles, we all prepared ingredients, set up the site and handled cooking and sales together over two days. The response was hotter than expected and the 300 or so bags we had ordered in advance sold out, forcing us to stop selling, but customers came back carrying chips they had bought themselves at the campus store and convenience stores. We ended up leaving behind the story of the whole school running out of Doritos, and finished selling happily."
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/taco-booth/selling.webp",
                  "width": 1600,
                  "height": 1021,
                  "alt": "Friends in football jerseys preparing tacos at the festival booth",
                  "caption": "Selling at the festival booth"
                }
              ]
            }
          ]
        },
        {
          "title": "Donation",
          "heading": "Donation",
          "blocks": [
            {
              "p": "After the festival, we visited Sunrin Orphanage in person and handed over the 750,000 won raised from running the booth to support football equipment. Carrying out an idea with like-minded friends and seeing it turn into real help for the children made it a meaningful memory."
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/taco-booth/donation.webp",
                  "width": 1800,
                  "height": 899,
                  "alt": "Group photo after visiting Sunrin Orphanage and delivering the 750,000 won donation",
                  "caption": "Delivering the donation to Sunrin Orphanage"
                }
              ]
            }
          ]
        }
      ],
      "links": [
        {
          "label": "Charity taco booth vlog (YouTube)",
          "url": "https://www.youtube.com/watch?v=pIslkYmcvCQ"
        }
      ]
    },
    "sabong-band": {
      "title": "Sabong Band — Performance Planning & Participation",
      "summary": "Independently planned and performed in on-campus band concerts",
      "domain": "Event planning, Music",
      "sections": [
        {
          "title": "About",
          "heading": "About",
          "blocks": [
            {
              "p": "Sabong Band is a **project team that made its own concerts**, formed by people who love playing instruments and singing. About **20 people** across performance, filming, sound and lighting teams handled **every part of the show** ourselves: booking the venue, decorating the space, installing lights, designing and promoting posters, selling tickets, sound and running the event."
            }
          ]
        },
        {
          "title": "My roles",
          "heading": "My roles",
          "blocks": [
            {
              "p": "With a lot of hands-on work from stage setup to on-site operations, I took on **concert planning, sound mixing and keyboard**."
            },
            {
              "list": [
                "**Concert planning:** I built the full setlist and running time and coordinated the members' rehearsal schedule. Before the shows, I also handled notices and contact with people who had reserved tickets.",
                "**Sound mixing:** As assistant to the main sound engineer, I worked on balancing the sound, including EQ adjustment and compressor settings.",
                "**Keyboard:** I joined the performance team as its keyboard player and was on stage for both the first and second concerts."
              ]
            },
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
              ],
              "caption": "1st concert (2024.04)"
            },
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
              ],
              "caption": "2nd concert (2024.10)"
            }
          ]
        }
      ],
      "detailRole": "Concert planning, sound mixing, keyboard",
      "links": [
        {
          "label": "Watch the performances (YouTube)",
          "url": "https://www.youtube.com/@thesabong/videos"
        }
      ]
    },
    "choir-competition": {
      "title": "College Choir Competition — Music Director",
      "summary": "Oversaw musical arrangements and overall stage direction for the college choir competition",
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
          "heading": "About",
          "blocks": [
            {
              "p": "The Handong Global University **college choir competition** is a campus tradition of more than 20 years, in which each school plans and produces its own **performance of about 12 minutes** reflecting the character and vision of its majors. Video, skits, parody lyrics, choreography and choral singing are woven into a single narrative, strengthening the sense of **community** within each school."
            },
            {
              "gallery": [
                {
                  "src": "./assets/projects/choir/2023.webp",
                  "width": 1600,
                  "height": 868,
                  "alt": "Students of the school posing outdoors with their 2023 choir competition banner",
                  "caption": "2023 College Choir Competition group photo"
                },
                {
                  "src": "./assets/projects/choir/2024.webp",
                  "width": 1600,
                  "height": 1019,
                  "alt": "Students of the school on stage with their cheering award board at the 2024 choir competition",
                  "caption": "2024 College Choir Competition group photo"
                }
              ],
              "proportional": true
            }
          ]
        },
        {
          "title": "Role",
          "heading": "Role",
          "blocks": [
            {
              "p": "I served twice, in **2023 and 2024**, as music director for the School of ICT and Entrepreneurship, responsible for the **entire sound** of the 12-minute performance. I did all the audio work a stage needs myself, from cut editing to recording and mixing."
            },
            {
              "p": "Throughout, I focused on **communication with the other teams**: turning the moods the directing team described in abstract terms into concrete sound, and placing audio effects to match the choreography cues. I also put a lot of care into coordinating participants' schedules and renting and running recording spaces to see the performance through."
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/choir/daw.webp",
                  "width": 2000,
                  "height": 1242,
                  "alt": "Cubase project with stacked vocal, drum, bass, keyboard and guitar tracks",
                  "caption": "DAW work screen"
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
      ]
    },
    "causal-x": {
      "title": "Causal X",
      "summary": "A procurement support service analyzing the causes of commodity price changes and their time-lagged effects.",
      "label": "Startup",
      "detailRole": "Product planning, Modeling, Customer validation",
      "skills": ["Causal Discovery", "Causal Inference"],
      "domain": "Commodities, Agriculture",
      "relatedNotes": { "causal-discovery": "presented research on analyzing commodity price drivers with time-series causal discovery" },
      "sections": [
        {
          "title": "Problem definition",
          "blocks": [
            {
              "p": "During an eight-month internship at a demand forecasting company, I worked on commodity analysis projects for a major Korean semiconductor manufacturer. Along the way I saw that practitioners cared far more about evidence linking the key drivers, their timing, and what to do about them than about the forecast figure alone. I started Causal X to close the gap that forecasting models left open: the causal structure and time lags between variables."
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/causal-x/why-causality.webp",
                  "width": 1600,
                  "height": 630,
                  "alt": "Three diagrams on why causality matters: black-box forecasts, unclear direction and spurious correlation, and missing time lags (Korean labels).",
                  "caption": "Three limits of conventional forecasting (Korean labels)"
                }
              ]
            }
          ]
        },
        {
          "title": "Customer interviews",
          "blocks": [
            {
              "p": "I met purchasing managers at manufacturers and a procurement software company to validate how buying decisions are actually made."
            },
            {
              "list": [
                "**Tying in internal operating conditions** (KPX Chemical): buying is constrained at once by the market outlook, production and sales plans, inventory, contract terms and lead times, so price outlooks and internal conditions need to be combined into an executable plan",
                "**Segmenting by contract and hedging structure** (LS MnM): benchmark, premium, processing fees and FX set the actual price, and exposure varies with contracts and hedging, so clear customer selection criteria are needed",
                "**Linking market lags to SCM data** (SCM practitioner): the key is how much a market signal moves prices within the decision lead time, connected to inventory and open-order data",
                "**Demand for solution partnership** (CEO, PLYN): a meeting with a company building AI automation for manufacturers' purchasing teams led to a proposal to integrate Causal X's causal analysis module"
              ]
            },
            {
              "p": "I also used LinkedIn Sales Navigator to reach purchasing and data practitioners in Korea and abroad, including at a tire maker, a financial research center and a conglomerate's IT affiliate, to validate market demand."
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/causal-x/purchase-flow.webp",
                  "width": 1600,
                  "height": 774,
                  "alt": "Purchasing decision flowchart from production and sales planning through supplier selection, contract checks, purchase plan, approval and execution; the market information review and purchase plan steps are marked as where Causal X applies.",
                  "caption": "Purchasing decision process mapped from interviews (Korean labels)"
                }
              ]
            },
            {
              "p": "Two core problems came out of the interviews."
            },
            {
              "list": [
                "**Different room to respond:** how far each company can respond to market changes depends on its purchasing and contract structures and price exposure",
                "**No basis for combining external and internal conditions:** nothing quantifies the strength and lag of market signals and combines them with internal purchasing conditions"
              ]
            }
          ]
        },
        {
          "title": "Solution",
          "blocks": [
            {
              "p": "Focused on how a purchasing manager decides when and on what terms to order, Causal X provides quantitative evidence for weighing market changes together with internal purchasing conditions."
            },
            {
              "list": [
                "**Data integration:** over 8,000 market indicators across price, demand, supply, inventory, FX and macro, plus 250+ news sources, collected and served by commodity",
                "**Drivers and lags:** time-series causal discovery to find candidate causes, influence paths and lags, and to quantify each driver's direction and contribution",
                "**Simulation and regime matching:** simulating how a change in one driver would move prices with point-in-time causal structures, and comparing with similar past regimes to surface risks"
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/causal-x/dashboard-screens.webp",
                  "width": 1672,
                  "height": 987,
                  "alt": "Four screens of the Causal X web dashboard: copper price history with causal structure exploration, intervention effect simulation, price outlook simulation, and comparison of possible future causal structures.",
                  "caption": "Causal X web dashboard"
                }
              ]
            }
          ]
        },
        {
          "title": "Progress",
          "blocks": [
            {
              "list": [
                "Developed a driver analysis framework based on time-series causal discovery, and built the commodity and market data pipeline and web dashboard",
                "Filed a patent with a provisional specification, won the KADS Best Paper Award, and pursuing a technology partnership with a procurement AI solution company for manufacturers"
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
      "summary": "An LPCMCI-based dynamic driver contribution framework for the practical interpretation of time-series causal discovery results",
      "projectTitle": "Causal Discovery Research",
      "projectSummary": "An LPCMCI-based dynamic driver contribution framework for interpreting copper price movements",
      "detailRole": "First author",
      "skills": [
        "LPCMCI",
        "Tigramite"
      ],
      "domain": "Commodity time series",
      "sections": [
        {
          "title": "Problem definition",
          "heading": "Problem definition",
          "blocks": [
            {
              "p": "`val`, the conditional independence test statistic produced by PCMCI-family causal discovery algorithms, only measures how clear the relationship between two variables is; it does not reflect which way, or by how much, the causal variable actually moved at a given time. Add unobserved common factors such as geopolitical shocks and a market structure that changes from phase to phase, and existing methods alone struggle to explain real price movements."
            },
            {
              "p": "As a result, even after finding a causal graph, it was hard to directly answer the question practitioners ask most, **“Why did the copper price rise this month?”**, or to explain the drivers of change at a specific point in time."
            }
          ]
        },
        {
          "title": "Proposed method",
          "heading": "Proposed method",
          "blocks": [
            {
              "p": "I combined the strength of the causal structure with the actual lagged change in the causal variable to design a contribution measure that can explain price movements at each point in time."
            },
            {
              "list": [
                "Applied **LPCMCI**, which accounts for latent confounding, repeatedly over a 36-month sliding window moving one month at a time, to estimate a dynamic causal structure that differs by period.",
                "Multiplied the `val` of each selected lagged edge by the within-window standardized value of the causal variable at that lag to get the dynamic driver contribution score. Reflecting how far the variable moved relative to its usual level, not just the raw change, made the score easier to interpret.",
                "Aggregated the scores into four driver groups, demand, supply, inventory and macro, to break down the key drivers of each month's price rise or fall."
              ]
            },
            {
              "p": "The experiments used 13 monthly time series over 116 months, January 2016 to August 2025: the LME copper spot price and 12 market variables."
            },
            {
              "figures": [
                {
                  "src": "./assets/papers/kads2026/driver-framework.webp",
                  "width": 2000,
                  "height": 1120,
                  "alt": "Four-step framework diagram: input data definition, sliding-window LPCMCI causal estimation, extraction of edges into the target variable, and dynamic driver contribution scoring",
                  "caption": "Dynamic driver contribution framework"
                }
              ]
            }
          ]
        },
        {
          "title": "Experimental results",
          "heading": "Experimental results",
          "blocks": [
            {
              "p": "Comparing three scoring methods against the actual month-on-month change in the copper price, the proposed dynamic driver contribution score agreed best on every measure, with a Pearson correlation of ==0.75==, a Spearman correlation of 0.68 and a direction agreement rate of 0.75. In particular, agreement rose sharply when `val` was combined with the window-standardized value instead of the raw value, confirming the value of reflecting strength relative to usual variation."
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
              "gallery": [
                {
                  "src": "./assets/papers/kads2026/score-val.webp",
                  "width": 1616,
                  "height": 1074,
                  "alt": "Time series from 2019 to 2025 overlaying the val-only score and copper price change; the two lines often diverge.",
                  "caption": "val-only score"
                },
                {
                  "src": "./assets/papers/kads2026/score-dynamic.webp",
                  "width": 1616,
                  "height": 1074,
                  "alt": "Time series from 2019 to 2025 overlaying the dynamic driver contribution score and copper price change; the lines move together in most periods, with stacked group contributions below.",
                  "caption": "Dynamic driver contribution score"
                }
              ]
            },
            {
              "p": "By driver group, inventory and demand appeared most often in explaining price movements, at 76.5% and 75.3%, while supply, which relies mostly on monthly aggregate indicators and is slow to reflect short-term shocks, appeared less often. Direction agreement ranged only from 63.9% to 66.0% across the four groups, a gap of at most 2.1 percentage points, confirming stable interpretation that does not lean on any one group."
            },
            {
              "chart": {
                "type": "bars",
                "title": "How often each driver group appeared",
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
            },
            {
              "gallery": [
                {
                  "src": "./assets/papers/kads2026/presentation.webp",
                  "width": 1024,
                  "height": 768,
                  "alt": "Presenting the method with slides at the conference",
                  "caption": "Presenting the paper at the conference"
                },
                {
                  "src": "./assets/papers/kads2026/certificate.webp",
                  "width": 1024,
                  "height": 768,
                  "alt": "Korean Association of Data Science Best Paper Award certificate dated June 19, 2026",
                  "caption": "Best Paper Award certificate"
                }
              ]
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
      "summary": "Time-series causal structure analysis to identify the drivers of quarterly DRAM price increases and decreases",
      "detailRole": "Causal analysis design, Visualization",
      "skills": [
        "LPCMCI",
        "Tigramite",
        "Python"
      ],
      "domain": "Semiconductors, DRAM prices",
      "sections": [
        {
          "title": "The task",
          "blocks": [
            {
              "p": "Following Phase 1, the goal of the Phase 2 PoC was to build a DRAM price outlook system on par with external market research. Alongside quantitative targets of 95% direction accuracy and 4% error one quarter ahead, and 75% direction accuracy and 10% error two quarters ahead, it required market reasoning that practitioners could use as is."
            },
            {
              "p": "On this project I took the causal structure analysis track and led it end to end: variable structure design, causal discovery modeling, devising our own interpretation metric, visualization, and validation against practitioners' answers."
            }
          ]
        },
        {
          "title": "Method design",
          "blocks": [
            {
              "subheading": "Causal discovery design: modeling hidden causes and regime changes"
            },
            {
              "p": "In the real semiconductor market it is hard to observe every variable that affects price, and the causal structure itself changes over time. I reflected these market characteristics in the statistical assumptions and designed the analysis pipeline accordingly."
            },
            {
              "list": [
                "**Same-level variables, grouped by category:** I kept variables at one level of aggregation so that total demand and its segments (PC, server, mobile and so on) would not mix and create duplicate causal links. Because demand alone cannot fully explain price movements, I also expanded step by step from 6 to 50 variables covering supply, inventory and macro indicators, and sorted them into five groups so that influence could be compared consistently across categories."
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/sk-hynix-phase-2/variable-groups.webp",
                  "width": 2010,
                  "height": 980,
                  "alt": "Hierarchy diagram splitting the variables of the causal analysis dataset provided by SK hynix into five groups: target (ASP), demand, supply, inventory and macro indicators.",
                  "caption": "Five variable groups in the causal analysis dataset (Korean labels)"
                }
              ]
            },
            {
              "list": [
                "**Adopted LPCMCI:** because unobserved common causes may exist, I used LPCMCI, which relaxes the causal sufficiency assumption and also expresses uncertainty about edge direction."
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/sk-hynix-phase-2/pcmci-vs-lpcmci.webp",
                  "width": 1800,
                  "height": 1797,
                  "alt": "Top: a DAG with latent variables L, and the PAG that expresses it with uncertain edge ends drawn as open circles. Bottom: causal graphs from PCMCI+ and LPCMCI, where LPCMCI marks uncertainty with white dots.",
                  "caption": "PCMCI+ vs. LPCMCI results (Korean labels)"
                }
              ]
            },
            {
              "list": [
                "**Parameters and sliding window:** setting pc_alpha too low drops the conditioning variables that block spurious correlations early on, which actually increases false positives (FP). I verified this by comparing edge counts and set it to 0.1. In designing the window, I took into account the consistency throughout time assumption: the causal structure between variables at a given lag stays the same at every point in time. An expanding window over the whole period keeps only the edges that hold throughout, so as it grew and mixed different market regimes, the number of significant edges fell. To track the local causal structure, I therefore used a five-year sliding window that covers the roughly four-year DRAM price cycle and meets the minimum sample size."
              ]
            },
            {
              "gallery": [
                {
                  "src": "./assets/projects/sk-hynix-phase-2/pc-alpha-edges.webp",
                  "width": 1740,
                  "height": 965,
                  "alt": "Line chart comparing total edge count and edges connected to ASP at pc_alpha 0.05, 0.1, 0.2 and 0.3. Edges jump at 0.05 and stay low from 0.1 up.",
                  "caption": "Edge counts by pc_alpha value"
                },
                {
                  "src": "./assets/projects/sk-hynix-phase-2/edge-stability.webp",
                  "width": 1557,
                  "height": 727,
                  "alt": "Line chart of the causal structure instability index and the number of significant edges from 2015 to 2025. Significant edges fall from about 500 to about 60.",
                  "caption": "Fewer significant edges as the expanding window grows"
                }
              ],
              "stretch": true
            },
            {
              "list": [
                "**Stricter significance:** checking only the p-value at the MCI step can miss spurious links created by a common cause, so I counted a link as significant only if it had also survived the PC step as a parent candidate."
              ]
            },
            {
              "subheading": "Impact Score: quantifying how hard a factor pushed price, not just its direction"
            },
            {
              "p": "A causal coefficient only gives the direction of a relationship, such as \"supply and price move in opposite directions\". It was hard to tell whether supply actually pushed prices up or down in a particular quarter. To solve this, I borrowed the idea of historical decomposition from econometrics and designed the Impact Score, which works on top of the causal structure validated by LPCMCI."
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/sk-hynix-phase-2/impact-score-example.webp",
                  "width": 1040,
                  "height": 1070,
                  "alt": "Worked example of the Impact Score: the causal strength of 0.849 multiplied by the z-score of the lag-1 macro change, with the edge result table and the 20-quarter window of changes behind it.",
                  "caption": "Worked example of the Impact Score (Korean labels)"
                }
              ]
            },
            {
              "list": [
                "**Normalization within each window:** I z-normalized each cause's change within each sliding window rather than over the full period, which picks up the factor that mattered most at a regime shift.",
                "**Upward and downward pushes summed separately:** simply adding up the variables in a category let positive and negative effects cancel out, leaving only one direction. Summing upward and downward pushes separately shows the opposing pressures in the market at the same time."
              ]
            }
          ]
        },
        {
          "title": "Validation results",
          "blocks": [
            {
              "subheading": "Checking trend recovery and agreement with practitioners' market reading"
            },
            {
              "list": [
                "**Tracking the trend from past causal structure alone:** even after removing contemporaneous links and the price's own autocorrelation, so that only the causal structure of past external variables remained, the model followed the rising and falling phases of actual ASP QoQ reliably. Expanding from 6 to 50 variables made it track sharp swings more precisely."
              ]
            },
            {
              "gallery": [
                {
                  "src": "./assets/projects/sk-hynix-phase-2/impact-5-vars.webp",
                  "width": 1800,
                  "height": 906,
                  "alt": "Net Impact Score against ASP QoQ, with a stacked chart by category, using 5 variables. The score stays at zero in most quarters.",
                  "caption": "With 5 variables"
                },
                {
                  "src": "./assets/projects/sk-hynix-phase-2/impact-50-vars.webp",
                  "width": 1800,
                  "height": 906,
                  "alt": "Net Impact Score against ASP QoQ, with a stacked chart by category, using 50 variables. The score follows the rising and falling phases of price.",
                  "caption": "With 50 variables"
                }
              ]
            },
            {
              "list": [
                "**Cross-checking against practitioners' answers:** I compared the model's Impact Scores with practitioners' quarterly market events and their answers on which category drove price. In about 70% of the quarters with a significant signal, the direction of the push matched their judgment. In the slump from Q3 2022 to Q1 2023 in particular, inventory and macro factors were both correctly captured as pulling prices down."
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/sk-hynix-phase-2/expert-validation.webp?v=2",
                  "width": 1800,
                  "height": 2550,
                  "alt": "Top: inventory Impact Score against actual price change, annotated for three periods. Middle: market events compiled by practitioners. Bottom: practitioners' answers against per-category Impact Scores from 2020 Q1 to 2024 Q1, with matching directions highlighted in yellow.",
                  "caption": "Practitioners' answers against Impact Scores; yellow cells are matches (Korean labels)."
                }
              ]
            },
            {
              "list": [
                "**A supply-driven market:** comparing demand and supply variables separately showed that demand held relatively steady while changes in the supply chain drove price swings."
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/sk-hynix-phase-2/demand-supply-impact.webp",
                  "width": 1800,
                  "height": 777,
                  "alt": "Stacked bars of quarterly demand (green) and supply (red) Impact Scores from 2015 to 2026, with actual ASP QoQ as a line. Supply bars are large in both rising and falling phases.",
                  "caption": "Demand and supply Impact Scores against actual ASP QoQ"
                }
              ]
            },
            {
              "subheading": "Detecting structural change and setting the next steps"
            },
            {
              "p": "I quantified how much the causal structure moved by computing the Jaccard similarity of the sets of causal edges into DRAM price across windows. Similarity fell close to zero when the market turned from rising to falling, which captured the structural change clearly. The continued change after 2024 showed that new factors such as AI demand, which the existing five indicator groups cannot easily explain, are at work."
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/sk-hynix-phase-2/jaccard-similarity.webp",
                  "width": 1800,
                  "height": 655,
                  "alt": "Jaccard similarity of the causal structure between windows from 2015 to 2026, with actual ASP QoQ and edge count. Similarity drops to zero around regime changes and swings often after mid-2023.",
                  "caption": "Jaccard similarity of the causal structure between windows"
                }
              ]
            },
            {
              "p": "I also laid out the limits of the current method and the next steps."
            },
            {
              "list": [
                "**Toward precise simulation:** the Impact Score shows only the direction and relative strength of an influence. It is not an elasticity that tells how many percent price moves when a variable changes by 1%. To fill this gap, I proposed a next step: a regression on only the parent variables confirmed by the causal graph, to estimate quantitative contributions and connect them to the forecasting model.",
                "**Diagnosing nonlinearity from the data:** lag correlation, normality and linearity tests revealed mixed noise and strong nonlinear patterns, which gives grounds for moving to nonlinear independence tests such as GPDC or CMIknn.",
                "**Extending the reading to the whole structure:** with validation against practitioners' answers confirming that the reading of market phases could be trusted, I proposed tracking over time not only the edges directly connected to ASP but also how the causal structure among all the variables in the model changes, to see in full how effects spread through the market."
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/sk-hynix-phase-2/window-causal-graphs.webp",
                  "width": 2400,
                  "height": 1792,
                  "alt": "Grid of causal graphs for each sliding window from 2010 to 2022. The connected variables and the number and direction of edges differ from window to window.",
                  "caption": "How the causal structure among variables changes across windows"
                }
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
      "title": "Impactive AI Causal Analysis Solution Planning and Development",
      "summary": "Planned and built a causal analysis chart that automatically analyzes why commodity prices move and that buyers can read at a glance",
      "detailRole": "Solution planning, Pipeline, Visualization",
      "skills": ["Causal discovery", "Impact Score"],
      "domain": "Commodity price forecasting",
      "sections": [
        {
          "title": "About the service",
          "heading": "About the service",
          "blocks": [
            {
              "p": "Deepflow Materials is an Impactive AI service that forecasts steel, non-ferrous metal, energy, chemical and agricultural prices 6 to 12 months ahead to support buyers' decisions. But a forecast alone struggles to answer “why is it going up?”, so I decided the service needed a causal analysis part that automatically finds what moved the price and shows it intuitively."
            }
          ]
        },
        {
          "title": "Automating the analysis",
          "heading": "Automating the analysis",
          "blocks": [
            {
              "p": "Data differs in its characteristics and uncertainty, and the right causal discovery method differs by domain. To get past the limits of applying one algorithm to everything, I designed a structure that picks the method for the situation and carries straight on into the analysis."
            },
            {
              "list": [
                "**Systematizing algorithm selection:** I set out criteria for which causal discovery algorithm to apply given the data's characteristics and uncertainty and the domain context.",
                "**Automatic recommendation and analysis pipeline:** Like AutoML, which compares models and proposes the best one, I built a pipeline that runs candidate algorithms, recommends a suitable method and goes straight on to causal analysis and Impact Score calculation."
              ]
            }
          ]
        },
        {
          "title": "Visualization",
          "heading": "Visualization",
          "blocks": [
            {
              "p": "I planned how the causal analysis chart on the service's detailed analysis screen is visualized and how the screen is structured. Rather than exposing the complex causal graph as it is, I compared four visualization drafts to settle on a final form that lets practitioners read each month's price movement and its causes at a glance."
            },
            {
              "even": true,
              "gallery": [
                {
                  "src": "./assets/projects/impactive-ai/draft-magnitude.webp",
                  "width": 1600,
                  "height": 808,
                  "alt": "Stacked bars of contribution size by factor group above the monthly price change"
                },
                {
                  "src": "./assets/projects/impactive-ai/draft-share.webp",
                  "width": 1600,
                  "height": 772,
                  "alt": "100% stacked bars of each month's factor group shares above the monthly price change"
                },
                {
                  "src": "./assets/projects/impactive-ai/draft-compare.webp",
                  "width": 1342,
                  "height": 458,
                  "alt": "Diverging bars comparing upward and downward drivers by factor group between two points in time"
                },
                {
                  "src": "./assets/projects/impactive-ai/draft-variables.webp?v=2",
                  "width": 1265,
                  "height": 450,
                  "alt": "Bars of each variable's contribution overlaid with a line of the actual price change"
                }
              ],
              "caption": "Visualization options we considered"
            },
            {
              "list": [
                "**Stacked contribution size and factor group shares:** Good for seeing the overall size of influence or each month's mix, but it was hard to tell which factors pushed the price up and which pushed it down, and the share view hid how large the shock was at one time compared with another.",
                "**Comparing two points in time:** Useful for contrasting two particular months, but it was hard to read the continuous way factors change over the longer price trend.",
                "**Contribution by variable:** It showed detailed changes for each variable, but the more variables there were, the more crowded the screen became, making the key drivers hard to spot quickly."
              ]
            },
            {
              "p": "Through this review, individual variables were grouped into supply, demand, macro, inventory, index, exchange rate and other, and the final chart places the price trend on top and bars stacked above and below zero underneath on one time axis."
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/impactive-ai/final-ui.webp",
                  "width": 1600,
                  "height": 1198,
                  "alt": "Causal analysis chart screen with monthly price and factor mix on top and Impact Scores by factor group stacked above and below zero",
                  "caption": "The causal analysis chart UI we chose"
                }
              ]
            },
            {
              "list": [
                "**Separating rises and falls:** Factors are stacked above or below zero by the direction they push, so they do not cancel each other out and size and direction show at once.",
                "**Aligned with the price trend:** The price trend on top and the Impact Score below share one time axis, so it reads directly which factor acted when.",
                "**Switching the period:** Users can switch between 6 months, 1 year and 2 years to look at short-term swings and longer trends together."
              ]
            }
          ]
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
      "summary": "Participated in Handong Global University's campus football club",
      "detailRole": "Defender (left back)",
      "domain": "Sports, Clubs",
      "sections": [
        {
          "title": "About",
          "heading": "About",
          "blocks": [
            {
              "p": "H-Milan is a **football club at Handong University**. Playing **left back** in the defensive line, I regularly took part in team training, intra-school matches and a regional intercollegiate tournament."
            },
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
              ],
              "stretch": true
            }
          ]
        }
      ],
      "numbered": true
    },
    "sk-hynix-phase-1": {
      "title": "SK hynix Phase 1 PoC",
      "summary": "Identified leading indicators of sharp DRAM price changes through time-series causal analysis",
      "detailRole": "Causal analysis, Visualization",
      "skills": [
        "PCMCI",
        "ParCorr",
        "Python"
      ],
      "domain": "Semiconductors, DRAM prices",
      "sections": [
        {
          "title": "The task",
          "heading": "The task",
          "blocks": [
            {
              "p": "To forecast quarterly DRAM ASP, SK hynix asked for a search for the best ML and DL model and for point-in-time variable selection based on causal discovery. With quarterly data, even ten years gave only about 40 samples, and the existing model averaged around 15% error and performed far worse when prices fell sharply. The goal was therefore a next-quarter forecast error within 10%, and the key was a variable selection logic that practitioners would agree with."
            },
            {
              "p": "I took the causal analysis part of the project, designing the method and visualizing the results so practitioners could read them directly. The overall framework had three groups of variables."
            },
            {
              "list": [
                "**Risk detection variables:** Leading variables that move ahead of sharp price changes, found with causal discovery",
                "**Forecast performance variables:** Variables that contribute to forecast accuracy, found with Integrated Gradients, an XAI technique",
                "**Final variables:** The model inputs fixed by combining both analyses with feedback from domain experts"
              ]
            }
          ]
        },
        {
          "title": "Method design",
          "heading": "Method design",
          "blocks": [
            {
              "p": "To filter out spurious signals among some 100 supply, demand and macro indicators, I set selection rules that combine causal discovery with correlation analysis."
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/sk-hynix-phase-1/framework-matrix.webp",
                  "width": 2400,
                  "height": 728,
                  "alt": "Three-step flow: causal and correlation analysis are combined in a causal-correlation matrix to screen features, followed by modeling, post-hoc analysis and domain feedback that finalize the optimal feature set",
                  "caption": "Causal feature selection framework"
                }
              ]
            },
            {
              "list": [
                "Applied PCMCI, based on conditional independence tests, to estimate which variables lead DRAM ASP, with their lags and causal coefficients.",
                "Ran regression-based correlation analysis alongside it and kept only variables whose causal and regression coefficients shared a sign.",
                "When several lags shared that sign, chose the lag with the largest causal coefficient."
              ]
            },
            {
              "p": "To put the selected variables to use by purpose, I designed a four-quadrant matrix split at a correlation of 0.5 and a causal coefficient of 0.3. For correlation, which shows how strongly things move together, 0.5 or above was treated as reliable. For the causal coefficient, which measures the net effect with conditional independence and lags controlled, 0.3 or above was judged meaningful causality, following earlier research."
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/sk-hynix-phase-1/quadrant-matrix.webp",
                  "width": 1600,
                  "height": 901,
                  "alt": "Four quadrants split at a correlation of 0.5 and a causal coefficient of 0.3. Quadrants 1 and 2, high in causation, are monitoring features; quadrants 1 and 4, high in correlation, are modeling features.",
                  "caption": "Four-quadrant matrix by correlation and causal coefficient"
                }
              ]
            },
            {
              "p": "With this matrix, quadrants 1 and 2, high in causality, became monitoring variables and quadrants 1 and 4, high in correlation, became forecasting model variables, giving practitioners both risk detection and better forecast accuracy."
            }
          ]
        },
        {
          "title": "Validation results",
          "heading": "Validation results",
          "blocks": [
            {
              "subheading": "Quantitative validation: lower forecast error, better direction accuracy"
            },
            {
              "p": "I fed the selected variable sets into a 1D CNN forecasting model and compared performance with the existing model through 100 independent runs over a five-quarter test window."
            },
            {
              "table": {
                "label": "Forecast performance by variable selection approach",
                "columns": [
                  "Approach",
                  "Mean error",
                  "Surge error",
                  "Plunge error",
                  "Direction accuracy"
                ],
                "rows": [
                  [
                    "Existing model",
                    "15.63%",
                    "12.41%",
                    "32.17%",
                    "53%"
                  ],
                  [
                    "Correlation and causal combined",
                    "14.24%",
                    "14.73%",
                    "18.28%",
                    "66%"
                  ],
                  [
                    "Causal variables",
                    "12.52%",
                    "8.40%",
                    "16.09%",
                    "74%"
                  ]
                ],
                "emphasis": 2
              }
            },
            {
              "p": "The variables selected with causal discovery cut the mean error from 15.63% to 12.52%, and nearly halved the error in plunge periods, the existing model's biggest weakness, from 32.17% to 16.09%. Direction accuracy also rose 21 points, from 53% to 74%, confirming the value of structural causal variables when the market turns sharply."
            },
            {
              "subheading": "Qualitative validation: causal reading by point in time, turning point and period"
            },
            {
              "p": "To check that the better forecasts matched actual market logic, I examined the causal variables from three angles."
            },
            {
              "list": [
                "**Point-in-time analysis:** From the previous five years of quarterly data, I identified significant variables leading the 2022 Q4 price. Oversupply signals, with strong negative causality from total industry inventory and quarterly inventory value, appeared together with a weakening-demand signal, with clear positive causality from DRAM revenue, foreshadowing the plunge."
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/sk-hynix-phase-1/lag-causal-graph.webp",
                  "width": 1746,
                  "height": 981,
                  "alt": "Causal graph from t−3 to t linking ASP, desktop PC bit demand, IDM inventory, industry operating income and worldwide supply",
                  "caption": "Time-lagged causal graph"
                }
              ]
            },
            {
              "list": [
                "**Turning point analysis:** Taking 2022 Q3, when the price turned, as the reference, I traced the causal variables that moved just before it, split into demand and supply. On the demand side, DRAM market revenue and desktop PC bit demand turned down a quarter earlier, a strong positive leading signal. On the supply side, worldwide DRAM supply and MCU inventory days had been rising from three quarters before, foreshadowing oversupply with strong negative causality."
              ]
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
                  "src": "./assets/projects/sk-hynix-phase-1/asp-revenue-focus.webp",
                  "width": 2000,
                  "height": 468,
                  "alt": "DRAM ASP and DRAM revenue from 2021 Q2 to 2023 Q2, with the downturn after 2022 Q2 shaded and a causal coefficient of +0.79",
                  "caption": "DRAM ASP and DRAM revenue"
                }
              ]
            },
            {
              "list": [
                "**Period analysis:** Across past surges and plunges, I kept only variables selected at 40% or more of the analysis points and appearing at least 20 points more often than in other periods, to find recurring patterns. In surges, falling IDM inventory and rising end-user spending showed up a quarter ahead with high causal strength; in plunges, supply expansion indicators such as production-based supply and total shipments appeared repeatedly two to three quarters ahead."
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/sk-hynix-phase-1/asp-upturn-downturn.webp",
                  "width": 1484,
                  "height": 383,
                  "alt": "DRAM ASP from 2015 Q1 to 2024 Q3 with two surge periods and two plunge periods shaded",
                  "caption": "DRAM ASP surges and plunges"
                }
              ]
            }
          ]
        },
        {
          "title": "Outcome and follow-on",
          "heading": "Outcome and follow-on",
          "blocks": [
            {
              "p": "Along with the better forecasts, the approach of explaining structurally what leads sharp price changes won over the practitioners, and the work continued into a second PoC. The potential of causal-discovery-based variable selection shown in the first PoC became the starting point for the second, which quantified what drives price rises and falls at each point in time."
            }
          ]
        }
      ]
    },
    "sk-siltron": {
      "title": "SK siltron PoC",
      "summary": "Performed causal analysis to select leading indicators of wafer demand from approximately 1,500 variables",
      "detailRole": "Causal analysis, Feature selection",
      "skills": ["PCMCI+", "LightGBM"],
      "domain": "Silicon wafers, Demand forecasting",
      "sections": [
        {
          "title": "The task",
          "heading": "The task",
          "blocks": [
            {
              "p": "To forecast SK siltron's monthly wafer demand one to three months ahead, the task was to find leading factors that move before demand does among 1,565 variables, including semiconductor shipments and sales, economic and industry indicators, customer wafer input and company financials. The aim was not just forecast accuracy but a set of variables that could detect signs of a sharp change in demand in advance and explain them. It was a study-style PoC that explained to the client the causal discovery method refined in the SK hynix PoC and validated it on real data, and the client considered applying it to their own data. Analyzing missing values across the 1,565 monthly, quarterly and annual variables showed that the pool across four categories became large enough from 2015. I therefore designed the analysis around the 1,256 variables available from 2015 and 123 monthly samples."
            }
          ]
        },
        {
          "title": "Method design",
          "heading": "Method design",
          "blocks": [
            {
              "p": "I compared causal discovery algorithms against the constraints: only 123 months of samples, more than 1,200 variables, and nonlinear relationships. Granger causality does not strictly control for conditional independence, so it produces many spurious links and is weak against autocorrelation, while VARLiNGAM and DYNOTEARS are limited in detecting nonlinearity. I therefore chose PCMCI and PCMCI+, which narrow candidates in the PC step and test them in the MCI step, making them robust with high dimensions and small samples."
            },
            {
              "p": "Built around the chosen method, three steps reduced the 1,565 variables to a final 38."
            },
            {
              "list": [
                "**Correlation analysis and removing multicollinearity:** Checked relationships with linear Pearson correlation and nonlinear mutual information, then used Elastic Net to clear out overlapping variables, leaving 136 candidates.",
                "**Estimating leading relationships with causal discovery:** Applied PCMCI and PCMCI+ to estimate causal coefficients with the influence of third variables controlled, along with lead lags.",
                "**Sign consistency and most-recent-lag rules:** To filter out variables distorted by hidden common factors or reverse causality, kept only those whose causal and correlation coefficients shared a sign. When several lags shared that sign, chose the most recent one, to keep intermediate variables from diluting the signal and to speed up practical response."
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/sk-siltron/framework.webp",
                  "width": 2000,
                  "height": 460,
                  "alt": "Three-step flow: causal and correlation analysis screen features, a model is trained and explained with xAI, and domain feedback finalizes the optimal feature set",
                  "caption": "Causal feature selection framework"
                }
              ]
            }
          ]
        },
        {
          "title": "Validation results",
          "heading": "Validation results",
          "blocks": [
            {
              "p": "To test the effect of the variable sets fairly, I fed the same LightGBM model different input variables only, and compared errors over 10 windows from March 2024 to February 2025, moving one month at a time and forecasting one to three months ahead."
            },
            {
              "chart": {
                "type": "bars",
                "title": "Forecast error by feature set",
                "tag": "MAPE",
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
                      5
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
              "p": "The 38 variables chosen with the PCMCI+ linear test had the lowest error, a MAPE of 3.8%. That is nearly half the 7.1% with all variables, and they were also best on RMSE and MAE. The result agrees with earlier research that, with few samples and many dimensions, linear tests have more stable power than nonlinear ones."
            },
            {
              "p": "The make-up of the 38 selected variables also shows them narrowed down to key indicators tied directly to actual wafer demand."
            },
            {
              "list": [
                "**24 semiconductor product lines:** Shipments and sales by product and region, such as displays, image sensors and NOR flash",
                "**8 customer inputs:** 300mm wafer input by customer",
                "**5 economic and industry indicators, 1 company financial:** Global equipment purchases, the US Leading Economic Index, a company market capitalization measure and others"
              ]
            }
          ]
        },
        {
          "title": "Domain reading and recommendations for practice",
          "heading": "Domain reading and recommendations for practice",
          "blocks": [
            {
              "p": "Alongside the data analysis, I mapped out supply and demand in the wafer industry and proposed how to apply the results in practice. Given growing demand for advanced 300mm wafers for AI servers, long order lead times, volatile customer orders, inventory adjustment cycles and limits on equipment utilization, statistical selection alone cannot settle real business decisions."
            },
            {
              "p": "I therefore proposed an integrated framework that first screens leading variables with causal discovery, then fixes the final inputs by combining SHAP-based XAI contribution analysis of the forecasting model with feedback from the client's domain experts. Going beyond a comparison of model performance, the project set practical criteria for the client to apply and validate causal discovery on their own data."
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
      "summary": "Modeled battery shipments by vehicle model, incorporating lagged causal relationships among production, shipments, sales and inventory",
      "detailRole": "Early data analysis, Causal analysis",
      "skills": ["PCMCI+", "LPCMCI"],
      "domain": "EV batteries, Demand forecasting",
      "sections": [
        {
          "title": "The task",
          "heading": "The task",
          "blocks": [
            {
              "p": "SK ON receives battery order plans from carmakers several months in advance, but actual shipments differ widely from them. Even against the plan made three months ahead, the gap with actual shipments stayed above 20%. When shipment demand exceeds the plan, stockouts and supply penalties follow; when it falls short, excess inventory becomes a heavy burden because batteries cannot be stored for long."
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/sk-on/order-gap.webp?v=3",
                  "width": 1600,
                  "height": 918,
                  "alt": "Bar diagram showing that taking more than the plan causes a stockout and taking less causes overstock",
                  "caption": "Gap between planned orders and actual shipments (Korean labels)"
                }
              ]
            },
            {
              "p": "The task was therefore to forecast battery shipment demand by PGM, to reduce inventory risk and support stable supply. I led the data structuring and causal discovery at the front of the project, and built on them to explore forecasting baselines for each PGM."
            }
          ]
        },
        {
          "title": "Method design",
          "heading": "Method design",
          "blocks": [
            {
              "p": "To deal with data from different sources and the small samples for each PGM, I designed the analysis in three steps."
            },
            {
              "list": [
                "**Standardizing data and designing domain features:** Combined shipment records, vehicle production and sales data from market research firms, and customers' order forecasts over time at the PGM and month level, converting cell counts into vehicle units. To capture supply and demand pressure that raw records miss, I designed derived variables: cumulative cell inventory (shipments - production), cumulative vehicle inventory (production - sales), moving averages and inventory adjustment indicators."
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/sk-on/derived-variables.webp",
                  "width": 2000,
                  "height": 992,
                  "alt": "Derived variables in five branches: shipments, vehicle production, vehicle sales, battery inventory and customer demand",
                  "caption": "Derived variable design"
                }
              ]
            },
            {
              "list": [
                "**Causal discovery cross-checked across algorithms:** With monthly data, each PGM had fewer than 100 samples, so a single model's p-values were unstable. To make up for this, I ran three causal discovery algorithms, PCMCI, PCMCI+ and LPCMCI, and applied a conservative rule that kept only relationships found by at least two of them with stable confidence intervals.",
                "**Baseline comparison across four model families:** Data length and variation patterns differed by program, so one model was unlikely to fit all. I set up the comparison across four families: univariate (ARIMA, Prophet), tree-based (LightGBM, XGBoost, Random Forest), kernel-based (SVM, GPR) and linear regression (Ridge, Lasso, Elastic Net)."
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/sk-on/baseline-search.webp?v=2",
                  "width": 2000,
                  "height": 2378,
                  "alt": "One diagram covering the search process for univariate, ML-based, kernel-based and linear regression models, and how GBR and SVM forecast",
                  "caption": "Baseline search process by model family"
                }
              ]
            }
          ]
        },
        {
          "title": "Validation results",
          "heading": "Validation results",
          "blocks": [
            {
              "subheading": "Supply patterns and causal structure"
            },
            {
              "list": [
                "**Launch effect and link to production:** In major models I found a ramp-up pattern in which shipments rose for 10 to 11 months after launch and then fell, and confirmed that customers' order forecasts grew more accurate as the target month approached. In major programs, quarterly battery shipments and vehicle production also moved together in similar trend and volume, showing that vehicle production forecasts could serve as a key leading indicator for shipment forecasting."
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/sk-on/shipment-production-rampup.webp",
                  "width": 2000,
                  "height": 1027,
                  "alt": "Line charts of battery shipments moving with vehicle production in three programs, and shipments rising then falling in two models",
                  "caption": "Shipments moving with production, and the post-launch ramp-up"
                }
              ]
            },
            {
              "list": [
                "**An inventory effect opposite to how it looked:** In simple correlation, cell inventory and shipments appeared to rise together, but causal discovery controlling for third variables showed that cumulative cell inventory had a negative effect on shipments two months later. This separated out of the data the real flow in which built-up inventory leads to order adjustments after a lag."
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/sk-on/inventory-lag-shift.webp?v=2",
                  "width": 2000,
                  "height": 1049,
                  "alt": "Line charts comparing the series before and after applying the lag",
                  "caption": "Cell inventory and shipments before and after a lag of 2"
                }
              ]
            },
            {
              "list": [
                "**Differences between customers:** Even the same variable showed different lags and directions of effect by customer and program. I therefore concluded that each program needs its own approach rather than one model for all."
              ]
            },
            {
              "subheading": "Baseline model behavior by PGM"
            },
            {
              "p": "Comparing four model families with only a limited set of internal variables showed a clear split in which family did best, depending on each PGM's data pattern. Tree-based and kernel-based models were the most stable for programs with strong nonlinear interactions, and univariate models for programs with gentle or simple linear trends. This gave a baseline for each program from which to move on to more external variables and an automated forecasting pipeline."
            }
          ]
        }
      ]
    },
    "commax-demand-forecasting": {
      "title": "COMMAX Demand Forecasting",
      "summary": "Selected forecastable items based on demand patterns and built monthly shipment forecasting models",
      "detailRole": "Data analysis, Modeling",
      "skills": ["LightGBM", "XGBoost"],
      "domain": "Smart home devices, Demand forecasting",
      "sections": [
        {
          "title": "The task",
          "blocks": [
            {
              "p": "COMMAX makes smart home devices and intercoms. To reduce its overstock and shortages, the task was to forecast monthly shipments per item up to six months ahead from ten years of ERP shipment data. With 5,526 items, 69.6% of them short-lived ones with less than a year of actual shipments, modeling every item the same way was not workable."
            },
            {
              "gallery": [
                {
                  "src": "./assets/projects/commax/headquarters.webp",
                  "width": 1298,
                  "height": 1314,
                  "alt": "Exterior of the COMMAX building with its sign"
                },
                {
                  "src": "./assets/projects/commax/sales-duration.webp",
                  "width": 964,
                  "height": 976,
                  "alt": "Histograms of item counts by sales duration and by active sales months; 3,851 items (69.6%) had under a year of active months"
                }
              ],
              "caption": "Items by length of sales history (Korean labels)",
              "stretch": true
            }
          ]
        },
        {
          "title": "Method design",
          "blocks": [
            {
              "p": "Because demand patterns and shipment volumes varied widely across thousands of items, I designed four steps, from diagnosing which items were forecastable before modeling through to the evaluation criteria."
            },
            {
              "list": [
                "**EDA:** Before modeling, I explored ten years of shipment data: volume distribution, each item's sales period and share of active months, yearly and monthly trends, concentration by product group and time-series decomposition. This showed a strongly right-skewed structure, with shipments concentrated in a few top items and categories, and the decomposition revealed a long-term decline and a clear yearly pattern (a February low, a March rebound and a December peak), which guided preprocessing and feature design."
              ]
            },
            {
              "gallery": [
                {
                  "src": "./assets/projects/commax/seasonal-decomposition.webp",
                  "width": 2012,
                  "height": 800,
                  "alt": "Time-series decomposition of monthly shipments into trend and seasonal effect, with a February low and a December peak",
                  "caption": "Time-series decomposition of monthly shipments (Korean labels)"
                },
                {
                  "src": "./assets/projects/commax/monthly-shipments.webp",
                  "width": 1964,
                  "height": 522,
                  "alt": "Bar charts of monthly shipments from 2022 to 2025",
                  "caption": "Monthly shipments over the last four years (Korean labels)"
                }
              ],
              "stretch": true
            },
            {
              "list": [
                "**Demand pattern classification and target selection (ADI, CV):** I first filtered out discontinued items, items with short sales histories and items with no shipments in the last six months. I corrected inconsistent domestic and export labels using each item's main destination country, and focused on domestic items rather than export items with irregular bulk orders. I then classified forecasting difficulty by demand interval and variability into Smooth, Erratic, Intermittent and Lumpy. About half of active items were Lumpy, extreme in both intermittency and variability, so I excluded them and selected the priority items."
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/commax/adi-cv-matrix.webp",
                  "width": 1280,
                  "height": 665,
                  "alt": "Quadrant chart splitting 4,673 items into Smooth, Erratic, Intermittent and Lumpy at ADI 1.34 and CV 0.49",
                  "caption": "Demand pattern classification by ADI and CV (Korean labels)"
                }
              ]
            },
            {
              "list": [
                "**Distribution correction and multivariate features:** I log-transformed the target to reduce the training instability caused by extreme differences in volume between items. To lag, moving average, exponential moving average and volatility features from past shipments I added external variables such as KOSIS macro and construction indicators, exchange rates and an economic policy uncertainty index, for 184 candidates in total, and selected the key ones by XGBoost importance on a time-ordered training window."
              ]
            },
            {
              "gallery": [
                {
                  "src": "./assets/projects/commax/log-transform.webp",
                  "width": 1910,
                  "height": 600,
                  "alt": "Histograms of the target before and after log transformation: concentrated near zero before, spread out after",
                  "caption": "Shipment distribution before and after log transformation (Korean labels)"
                },
                {
                  "src": "./assets/projects/commax/feature-importance.webp?v=2",
                  "width": 1780,
                  "height": 945,
                  "alt": "Bar chart of the top 30 XGBoost feature importances and a donut chart of time-series versus KOSIS variables",
                  "caption": "Top 30 features by XGBoost importance (Korean labels)"
                }
              ],
              "stretch": true
            },
            {
              "list": [
                "**Time-series validation and multiple metrics:** I compared four tree-based models, LightGBM, XGBoost, CatBoost and Random Forest, on time-ordered training, validation and test windows. Since volumes differ greatly between items, I evaluated them on NRMSE, MAE, sMAPE and R² together rather than a single metric."
              ]
            }
          ]
        },
        {
          "title": "Validation results",
          "blocks": [
            {
              "p": "On the group of top items suited to modeling, the dedicated model lowered NRMSE from a 0.41 baseline to 0.34, about 17% better, meeting the target of 0.35 or less. R² also rose from 0.07 to 0.31, and feature importance showed that, along with past shipment indicators, KOSIS domestic macro indicators were closely associated with domestic shipments."
            },
            {
              "p": "Comparing forecasts item by item showed that when shipment volumes and patterns vary widely, judging a model by a single metric is badly misleading, and I presented this as a key point in the final presentation."
            },
            {
              "list": [
                "**sMAPE spikes at low volumes:** a low-volume item followed the actual trend reasonably well, with MAE 25.3 and NRMSE 0.45, yet where shipments approached zero a small error over a small denominator pushed sMAPE up to 84.6%.",
                "**Metrics reversing with scale:** an item shipping several hundred units a month had a far larger MAE of 189.2, yet its large denominator gave an sMAPE of 46.5%, nearly half."
              ]
            },
            {
              "p": "This confirmed that multi-item demand forecasting needs an evaluation scheme that reads NRMSE, MAE and sMAPE together in light of each item's scale, rather than relying on one metric."
            }
          ]
        }
      ]
    },
    "likelion-leadership": {
      "title": "LikeLion 13th Cohort Lead",
      "summary": "Led Korea's largest IT entrepreneurship club network and won the Top Excellence Award at the Central Hackathon",
      "detailRole": "Lead",
      "sections": [
        {
          "title": "About Like Lion",
          "blocks": [
            {
              "p": "Like Lion is Korea's largest university club network for IT startups, with about 2,300 students from 80 universities taking part each year. As of 2026, more than 15,000 students had participated and built over 2,300 services, and since its launch in 2013 it has produced many startups, including Banksalad, Jasoseol.com and SentBe."
            }
          ]
        },
        {
          "title": "Curriculum",
          "heading": "Curriculum",
          "blocks": [
            {
              "p": "We ran the year in three stages: individual skills, collaboration and real-world practice. Winter break built individual skills through track sessions, a field meeting and the Holiday Hackathon; the semester built collaboration through track sessions, a field meeting and an ideathon; and in summer break we joined the nationwide hackathon."
            }
          ]
        },
        {
          "title": "Field meeting",
          "heading": "Planning the field meeting",
          "blocks": [
            {
              "p": "When planners, designers and developers first work together as one team, the biggest obstacle is the communication cost that comes from differences in perspective and language between roles. To reduce it, I designed a three-week field meeting that combined soft-skill sessions, project retrospectives and shared insights."
            },
            {
              "p": "To show how collaboration expands, I designed a three-stage curriculum that moves from Dot (Dot Session), understanding each role, through Line (Line Session), aligning working language across roles, to Shape (Shape Session), entering a real hackathon as one complete team."
            },
            {
              "caption": "The field meeting in session",
              "gallery": [
                {
                  "src": "./assets/projects/likelion/field-meeting.webp",
                  "width": 1600,
                  "height": 1020,
                  "alt": "Field meeting participants seated around desks, clapping and looking up at the camera"
                },
                {
                  "src": "./assets/projects/likelion/ground-rules.webp",
                  "width": 1600,
                  "height": 1020,
                  "alt": "A presenter walking participants through ground rules shown on a large screen"
                }
              ]
            }
          ]
        },
        {
          "title": "Dot Session",
          "heading": "Dot Session",
          "blocks": [
            {
              "p": "Before real collaboration began, I designed this stage so that everyone could experience first-hand how each role solves problems and communicates. To make other roles feel less unfamiliar and give the team a common language, it had four activities, from identifying work styles to trying out planning, development and design."
            },
            {
              "list": [
                "**Work styles and ground rules:** Participants used the DISC assessment to understand their own and their teammates' work styles, then set a basis for collaboration with per-track ground rules they could keep practising, not just a list of rules.",
                "**Planning:** Using the Six Thinking Hats, they discussed one problem from six perspectives and experienced how a planner takes in other viewpoints and defines the core problem.",
                "**Development:** After sharing expectations for \"a developer I want to work with\", they learned the front-end and back-end roles. All tracks then practised making the project scope concrete by writing a feature specification.",
                "**Design:** They made a logo in Figma and learned to read design properties through a quiz on finding hex codes and sizes. A \"draw the house you want to live in\" analogy then explained the flow from wireframe to GUI, and a quiz on naming UI components precisely, instead of calling them \"that thing\", taught working vocabulary."
              ]
            },
            {
              "gallery": [
                {
                  "src": "./assets/projects/likelion/disc.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "Slide describing the four DISC work styles: dominance, steadiness, influence and conscientiousness",
                  "caption": "Checking my work style with DISC"
                },
                {
                  "src": "./assets/projects/likelion/six-hats.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "Planning session slide showing six colored hats and their thinking styles",
                  "caption": "Planning session: Six Thinking Hats"
                },
                {
                  "src": "./assets/projects/likelion/design-system.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "Slide explaining what a design system is",
                  "caption": "Design session: what is a design system"
                },
                {
                  "src": "./assets/projects/likelion/figma-home.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "Slide explaining the Figma home screen interface",
                  "caption": "Design session: Figma home screen"
                }
              ]
            }
          ]
        },
        {
          "title": "Line Session",
          "heading": "Line Session",
          "blocks": [
            {
              "p": "I designed this stage to turn the understanding of roles from the Dot Session into real collaboration. First, a brand sprint, creating a brand and finishing a one-minute pitch in a short time, gave experience in quick decision-making and dividing roles. Then roles that meet in real projects were paired up to check common communication bottlenecks in advance."
            },
            {
              "list": [
                "**Planning - Design:** After aligning on working styles, they looked for ways to improve an existing website, shared references and moodboards, and argued for and agreed on a design concept within a time limit.",
                "**Front end - Back end:** They learned the causes of and fixes for the CORS errors they often run into, then wrote an API specification for website features together to agree on what data to exchange.",
                "**Planning - Back end:** The two roles responsible for the project's structure wrote a feature specification around its features and logic, gauging development resources and filling in what had been missed.",
                "**Design - Front end:** They coordinated when and how to collaborate, and analysed website components to learn precise terms, such as \"carousel\" instead of \"that banner that whooshes past\"."
              ]
            },
            {
              "gallery": [
                {
                  "src": "./assets/projects/likelion/feature-spec.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "A Functional Specification slide explaining why a feature specification is needed",
                  "caption": "Planning - Back end session"
                },
                {
                  "src": "./assets/projects/likelion/design-qa.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "A slide explaining QA, the process of checking that the design was built as intended",
                  "caption": "Design - Front end session"
                }
              ]
            }
          ]
        },
        {
          "title": "Shape Session",
          "heading": "Shape Session",
          "blocks": [
            {
              "p": "I designed this stage to carry the sense of collaboration built through Dot and Line into real team projects. Before the hackathon proper, I scheduled alumni talks and an MT to broaden everyone's view of real product making and to build teamwork."
            },
            {
              "list": [
                "**Talk 1:** A planning mentor from the 11th cohort shared the growth experiences and collaborative attitude not to miss over the year.",
                "**Talk 2:** The vice president of the 12th cohort, who had been through 16 projects, shared the real process and the trial and error from team building to development and presentation."
              ]
            }
          ]
        },
        {
          "title": "Holiday Hackathon",
          "heading": "Holiday Hackathon",
          "blocks": [
            {
              "p": "The Holiday Hackathon is a three-week hackathon run by Like Lion at Handong, where the planning, design and development tracks form one team and complete a deployable web service. I designed it to carry the track skills and collaboration experience from the earlier intensive sessions into a real service launch, and planned and ran the whole process from refining ideas to demoing them."
            },
            {
              "p": "For 2025, the Year of the Snake, we chose \"flexibility\", a theme with plenty of room to expand, and set the direction with the \"BAAAM!\" concept: enjoying the trial and error of a first hackathon as a festival of growth. We kept holding weekly field meetings during the hackathon for individual and team retrospectives and organizer feedback, and as a result all four teams made it through to deployment and a demo on Demo Day."
            },
            {
              "gallery": [
                {
                  "src": "./assets/projects/likelion/holiday-hackathon.webp",
                  "width": 1800,
                  "height": 1200,
                  "alt": "Group photo of participants and organizers in front of the Holiday Hackathon demo day banner",
                  "caption": "Holiday Hackathon demo day"
                },
                {
                  "src": "./assets/projects/likelion/holiday-posters.webp",
                  "width": 1160,
                  "height": 774,
                  "alt": "Holiday Hackathon posters in three colours on a window, with a standing banner beside them",
                  "caption": "Event posters and banner"
                }
              ]
            }
          ]
        },
        {
          "title": "Central Hackathon",
          "heading": "Central Hackathon",
          "blocks": [
            {
              "p": "We entered the largest hackathon in Korea, with around 250 teams from across the country. As president of the 13th cohort I supported operations such as official mentoring communication and group travel, while also serving as PM of one team, leading everything from service planning to design and development, and won the Top Excellence Award."
            },
            {
              "list": [
                "**Clearing the collaboration bottleneck with fast AI-based validation:** On a short schedule, running planning, design and development one after another made fixes far too costly whenever the results did not line up. To reduce this, we built an AI prototype first to validate quickly, and switched to working in each other's areas from planning through design, which raised the quality of the result.",
                "**Two teams in the final round:** Two teams from a single school reached the final. The other finalist team's PM was a new member who had joined that year, so I felt proud and rewarded to see that the year of track work and collaboration, starting with the winter field meetings, held up in practice."
              ]
            },
            {
              "caption": "At the Central Hackathon",
              "gallery": [
                {
                  "src": "./assets/projects/likelion/central-award.webp",
                  "width": 1024,
                  "height": 768,
                  "alt": "Group photo in front of the stage holding the Top Excellence Award sign"
                },
                {
                  "src": "./assets/projects/likelion/central-stage.webp",
                  "width": 1600,
                  "height": 1202,
                  "alt": "A participant in the event T-shirt seen from behind, facing the venue banners"
                },
                {
                  "src": "./assets/projects/likelion/central-hoodies.webp",
                  "width": 1600,
                  "height": 1200,
                  "alt": "Group in matching hoodies seen from behind, facing the stage"
                },
                {
                  "src": "./assets/projects/likelion/central-hall.webp",
                  "width": 1384,
                  "height": 1038,
                  "alt": "The hackathon zone filled with hundreds of participants at work"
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
      "detailRole": "PM, CNN model, Presentation",
      "skills": [
        "CNN",
        "Image Classification"
      ],
      "domain": "Seafood auctions, Computer vision",
      "links": [
        {
          "label": "Watch the presentation (YouTube)",
          "url": "https://www.youtube.com/watch?v=SWfwf7zuypk"
        }
      ],
      "sections": [
        {
          "title": "Problem definition",
          "blocks": [
            {
              "p": "The theme of the Like Lion Central Hackathon, which drew some 250 teams from across the country, was \"Connect the local economy and daily life with AI.\" We judged that AI is more of a Technology Push, where a new technology opens a market, than a Market Pull, where existing demand leads it, so local people would struggle to define their needs first. We therefore explored which AI capabilities we could build while choosing seafood auctions, a domain that strongly reflects the local character of Pohang, and dug into the problems on site ourselves."
            },
            {
              "gallery": [
                {
                  "src": "./assets/projects/eoulrim/auction.webp",
                  "width": 1600,
                  "height": 1200,
                  "alt": "People taking part in an auction at the Pohang Suhyup fish market"
                },
                {
                  "src": "./assets/projects/eoulrim/auction-floor.webp",
                  "width": 1600,
                  "height": 1200,
                  "alt": "The auction floor lined with boxes of fish"
                },
                {
                  "src": "./assets/projects/eoulrim/catch.webp",
                  "width": 1600,
                  "height": 1200,
                  "alt": "Boxes of fish waiting to be auctioned"
                },
                {
                  "src": "./assets/projects/eoulrim/cooperative-office.webp",
                  "width": 1600,
                  "height": 1200,
                  "alt": "An on-site interview at the cooperative office"
                }
              ],
              "caption": "Field research at the Jukdo Market auction floor in Pohang"
            },
            {
              "p": "After studying auction procedures and packaging units through desk research, we visited the fish auction floor at Pohang's Jukdo Market several times at 4 a.m., watching auctions and cross-checking our hypotheses through interviews. In addition, a 2023 Suhyup (fisheries cooperative) research report revealed the key bottleneck: 53.1% of respondents did not know about online auctions, about 60% opposed adopting them, and the top reason for opposing was the difficulty of checking quality."
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/eoulrim/auction-survey.webp",
                  "width": 1800,
                  "height": 761,
                  "alt": "Survey results on awareness of online auctions, attitudes toward adopting them, and reasons for opposing",
                  "caption": "Survey on online auctions at Suhyup fish markets (in Korean)"
                }
              ]
            }
          ]
        },
        {
          "title": "Solution",
          "blocks": [
            {
              "p": "To solve these problems, we designed Eoulrim, an online seafood auction platform that connects fishers, auction floor managers, and middlemen. To lower the psychological resistance to online trading and the hassle it involves, we built the packaging units actually used at Jukdo Market and Noryangjin Fisheries Wholesale Market, along with the one-bid-per-item rule, directly into the service flow."
            },
            {
              "list": [
                "**Fishers:** Register their catch with standardized sales by weight and packaging units (styrofoam boxes, crates, nets and so on), and set their own minimum accepted price with reference to the latest prices for the same item. Settlement records can be downloaded as Excel files for easy management.",
                "**Auction floor managers:** Transaction records are digitized for transparency, and a review screen lets AI make the first judgment on the photos fishers upload before the manager gives final approval.",
                "**Middlemen:** Join live auctions for approved items, bid fairly with a single bid per item, and see winning bids and pickup status at a glance."
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/eoulrim/service-screens.webp",
                  "width": 2000,
                  "height": 2885,
                  "alt": "Eoulrim screens: registration and settlement for fishers, the AI disease review screen and CNN architecture for managers, and live auction and purchase history for middlemen",
                  "caption": "Screens for fishers, managers, and middlemen (in Korean)"
                }
              ]
            },
            {
              "subheading": "Designing the AI quality check model (CNN)"
            },
            {
              "p": "To solve quality checking, the top reason for opposing adoption, I built a CNN model myself that judges from the images fishers upload whether a flounder is diseased."
            },
            {
              "p": "The most important design criterion was to minimize false positive losses, where healthy fish are judged diseased and thrown away. Instead of full automation, the AI first shows its feature distance from learned disease patterns and its confidence, and a person gives the final approval, which made the system easier to accept on site. We also reviewed the online seafood auction case in Flanders, Belgium, and how the service connects to the Ministry of Oceans and Fisheries' 2025 modernization policy, to support its feasibility."
            }
          ]
        },
        {
          "title": "How we collaborated",
          "blocks": [
            {
              "p": "With AI tools advancing quickly, I judged that building a working screen first, testing it and revising fast would be far more effective than writing long planning documents and handing them off stage by stage. As the team's PM, I led the work from field research through planning, prototyping, CNN model development and the final presentation, and applied a new way of collaborating that suits the times directly to the hackathon."
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/eoulrim/prototype-vs-design.webp?v=2",
                  "width": 2000,
                  "height": 951,
                  "alt": "The seafood registration screen as a prototype and as the finished design",
                  "caption": "Prototype (left) and finished design (right)"
                }
              ]
            },
            {
              "list": [
                "**From a sequential process to prototype first:** In the usual sequential process (idea → planning → design → development → release), changes cost more the later they come. We switched to idea → prototype → first release → design and development refinement → final release, and got actively involved in each other's work across roles, from planning through design.",
                "**Working screens instead of feature specs:** Instead of handing over feature specifications and static wireframes covered in text notes, I used AI tools to build a clickable frontend prototype first and shared that. Teammates did not have to get from zero to one from a blank page; they could check a screen running locally and go straight to refining the design and starting development."
              ]
            }
          ]
        },
        {
          "title": "Award",
          "blocks": [
            {
              "p": "At the Central Hackathon, which drew some 250 teams from across the country, we went through three rounds of judging and won the Top Excellence Award, placing second overall. As the team's presenter, I led everything from the 60-second pitch to the final presentation and Q&A."
            },
            {
              "list": [
                "**Round 1, AI screening:** Teams advancing to the next stage were selected on the completeness of the service plan and the working product."
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/eoulrim/ai-screening.webp",
                  "width": 1600,
                  "height": 832,
                  "alt": "First-round result screen showing that team 모범택시 ranked in about the top 4% of 247 teams",
                  "caption": "Round 1 AI screening result (in Korean)"
                }
              ]
            },
            {
              "list": [
                "**Round 2, 60-second pitch:** In a short slot, I condensed the problem we found through early-morning field checks at Jukdo Market and the core of our AI quality check solution, which put us in the top 10."
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/eoulrim/pitch.webp",
                  "width": 1600,
                  "height": 1530,
                  "alt": "Pitching the service to judges at a Central Hackathon booth",
                  "caption": "Round 2, the 60-second pitch"
                }
              ]
            },
            {
              "list": [
                "**Round 3, final:** On the final stage among the top 10 teams, I presented a service demo and how it could be applied on site, and we won the Top Excellence Award."
              ]
            },
            {
              "gallery": [
                {
                  "src": "./assets/projects/likelion/central-venue.webp",
                  "width": 1068,
                  "height": 801,
                  "alt": "The Central Hackathon venue filled with participants at work"
                },
                {
                  "src": "./assets/projects/likelion/central-speaking.webp",
                  "width": 1600,
                  "height": 1202,
                  "alt": "Speaking at the venue with a microphone and a tablet"
                }
              ],
              "caption": "At the venue and presenting"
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
      "detailRole": "PM, Planning, Frontend, Pitch",
      "domain": "EdTech, AI learning tool",
      "sections": [
        {
          "title": "Problem",
          "heading": "Problem",
          "blocks": [
            {
              "p": "With the arrival of AI, a flood of learning tools appeared, but using them myself showed a different reality. The time I spent studying hadn't dropped much, and what I learned no longer stayed in memory as long as it used to. The project started from the suspicion that there is a fundamental flaw in the way we study with AI today."
            },
            {
              "p": "Related research revealed the same problem. In a University of Pennsylvania study, students who studied with GPT improved their assignment scores by 48% but scored 17% lower on an exam taken without AI. In Anthropic's analysis of 570,000 academic conversations, 47% were used to explore concepts and find answers, and applying Bloom's taxonomy of cognitive domains showed that higher-order thinking accounted for more than 70%."
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/g-star/research.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "Chart of a study where students who studied with GPT improved assignment scores by 48% but scored 17% lower on an exam without AI",
                  "caption": "Assignment and exam scores of students who studied with GPT"
                }
              ]
            },
            {
              "p": "The cause was passive learning: skipping the foundational stages of remembering and understanding, reading only the AI's answers and mistaking that for understanding. In the end, I concluded that what's needed now is not a smarter AI but a tool designed so that the learner is the one in charge of learning."
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/g-star/bloom.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "Share of student conversations by Bloom's cognitive domains: creating 39.8%, evaluating 5.5% and analyzing 30.2% (over 70% higher-order thinking), applying 10.9%, understanding 10.0%, remembering 1.8%",
                  "caption": "Students' AI conversation patterns by Bloom's cognitive domains"
                }
              ]
            }
          ]
        },
        {
          "title": "Solution",
          "heading": "Solution",
          "blocks": [
            {
              "p": "Rather than having AI do the studying for the user, I designed the web service Commit so that users go through the foundational thinking stages of remembering, understanding and applying themselves and internalize concepts."
            },
            {
              "list": [
                "**Remember:** Tracks progress by course and changes in understanding by concept at a glance, and builds a steady study routine through a commit achievement log and review priorities."
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/g-star/remember.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "Commit's remember stage: understanding by concept, course management and the commit study log",
                  "caption": "Remember: understanding by course and study log"
                }
              ]
            },
            {
              "list": [
                "**Understand:** When a lecture PDF is uploaded, quick notes are generated beside the original in advance, reducing the interruption of waiting for answers, and users can drag over a stuck passage to ask for an easier explanation right away."
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/g-star/understand.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "Commit's understand stage: quick notes beside the PDF and an easier explanation requested by dragging",
                  "caption": "Understand: quick notes and drag-to-ask"
                }
              ]
            },
            {
              "list": [
                "**Apply:** Offers custom quizzes based on the understanding of the uploaded document, where users set the question type (multiple choice, short answer, OX), number of questions and difficulty."
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/g-star/apply.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "Commit's apply stage: quiz setup with question type, count and difficulty, and the quiz screen",
                  "caption": "Apply: custom quiz generation"
                }
              ]
            },
            {
              "list": [
                "**Knowledge tree:** Goes beyond a simple summary by structuring the relationships from the basic concepts one must know to learn the material up to higher-level concepts, so users can grasp the context of knowledge."
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/g-star/knowledge-tree-slide.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "Knowledge tree splitting hallucinogens, stimulants and depressants by class, chemical family and mechanism",
                  "caption": "Knowledge tree: structuring study concepts"
                }
              ]
            },
            {
              "p": "Rather than simply growing the user base, we focused on verifying whether real learning effects occur, running a test with 100 beta users, and refined the theoretical soundness of the learning design with advice from a professor of educational technology."
            }
          ]
        },
        {
          "title": "Award",
          "heading": "Award",
          "blocks": [
            {
              "p": "Selected as my university's representative in a competition with 20 universities from the Gyeongbuk region, I took the stage in the finals and won the Top Excellence Award, finishing second overall."
            },
            {
              "gallery": [
                {
                  "src": "./assets/projects/g-star/pitch.webp",
                  "width": 1290,
                  "height": 674,
                  "alt": "Pitching commit on the stage of the 14th G-Star University Startup Competition finals"
                },
                {
                  "src": "./assets/projects/g-star/award.webp?v=2",
                  "width": 2088,
                  "height": 1336,
                  "alt": "The team with the Top Excellence Award (Gyeongsangbuk-do Governor's Award) plaque after the ceremony"
                }
              ],
              "caption": "Finals pitch and award at the G-STAR Startup Competition",
              "proportional": true
            }
          ]
        }
      ],
      "related": [
        {
          "id": "demo-day-award"
        },
        {
          "id": "rpm-award-2025"
        }
      ]
    },
    "demo-day-award": {
      "title": "Startup Demo Day — Top Excellence Award",
      "summary": "Einstein, a learning support platform for students unsure how to study with AI",
      "detailRole": "Planning, Frontend, Pitch",
      "skills": [
        "LangGraph",
        "RAG"
      ],
      "domain": "EdTech, AI learning tool",
      "sections": [
        {
          "title": "Problem",
          "heading": "Problem",
          "blocks": [
            {
              "p": "ChatGPT passed one million users within five days of its launch, and generative AI quickly became part of everyday life, yet it was still not being used effectively in university students' learning. In student interviews, many learners shared the same sense of helplessness: they didn't know how to study with AI or how to make summary notes."
            },
            {
              "p": "We found the cause in a lack of self-directed learning ability. Under teacher-led classes and an exam-centered education environment, students had not built up enough experience in planning and carrying out their own study. Even well-made existing AI tools such as NotebookLM could not tell students in what order to study on the first screen, so they failed to fill the gap in study methods that students were facing."
            }
          ]
        },
        {
          "title": "Solution",
          "heading": "Solution",
          "blocks": [
            {
              "p": "To address this lack of a method, we planned Einstein, an AI learning support platform that ties the whole learning process, from organizing materials to review and checking, into one flow."
            },
            {
              "list": [
                "**Automatic class sorting and summary notes:** When a lecture PDF is uploaded, the AI infers the course name and context, automatically builds classes and chapters, and provides an overall outline and key summary notes."
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/demo-day/class.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "Einstein's class screen with the uploaded file structure, AI outline, and AI-generated notes summarizing key concepts",
                  "caption": "Class screen: file structure and AI-generated notes"
                }
              ]
            },
            {
              "list": [
                "**Flashcard review of key terms:** Key terms of each chapter are organized into flashcards so learners can keep reviewing in one place without capturing the screen to ask separately."
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/demo-day/flashcards.webp?v=2",
                  "width": 1600,
                  "height": 900,
                  "alt": "Einstein's AI note screen with key-term cards from the uploaded material and an enlarged matrix multiplication card",
                  "caption": "Flashcards: key terms from the uploaded material"
                }
              ]
            },
            {
              "list": [
                "**PDF-based quizzes and wrong-answer notes:** Quizzes are generated from the uploaded material and missed questions are recorded in wrong-answer notes, so learners can review while separating what they know from what they don't."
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
              "list": [
                "**Conversational audio learning:** We added an AI conversation-style audio learning feature so learners can grasp the key points by ear even when their eyes are tired from long screen time."
              ]
            },
            {
              "p": "Above all, the key decision was to leave out a chat feature on purpose. We deliberately reduced the freedom that makes students agonize over how to phrase a question, and designed a structure that lets them focus purely on studying by following a set learning pipeline."
            }
          ]
        },
        {
          "title": "Award",
          "heading": "Award",
          "blocks": [
            {
              "p": "We entered the startup Demo Day as team Naega Study and won the Top Excellence Award, first place overall. We then addressed the limits of summary-centered learning exposed by the early model, developing the service into Commit, where users lead the concept structure and thinking process themselves."
            },
            {
              "gallery": [
                {
                  "src": "./assets/projects/demo-day/pitch.webp",
                  "width": 1440,
                  "height": 1081,
                  "alt": "Pitching Einstein on the Startup Demo Day stage"
                },
                {
                  "src": "./assets/projects/demo-day/award.webp",
                  "width": 1600,
                  "height": 1090,
                  "alt": "Holding the first-place panel of the 2025 Handong Startup Demo Day"
                }
              ],
              "caption": "Pitch and award at the Startup Demo Day",
              "proportional": true
            }
          ]
        }
      ],
      "related": [
        {
          "id": "rpm-award-2025"
        },
        {
          "id": "g-star-award"
        }
      ]
    },
    "rpm-award-2025": {
      "title": "RPM Startup Competition — Excellence Award",
      "summary": "A service that helps students learn for themselves instead of handing their thinking over to AI, commit",
      "detailRole": "PM, Planning, Frontend, Pitch",
      "domain": "EdTech, AI learning tool",
      "sections": [
        {
          "title": "Problem",
          "heading": "Problem",
          "blocks": [
            {
              "p": "With the arrival of AI, a flood of learning tools appeared, but using them myself showed a different reality. The time I spent studying hadn't dropped much, and what I learned no longer stayed in memory as long as it used to. The project started from the suspicion that there is a fundamental flaw in the way we study with AI today."
            },
            {
              "p": "Related research revealed the same problem. In a University of Pennsylvania study, students who studied with GPT improved their assignment scores by 48% but scored 17% lower on an exam taken without AI. In Anthropic's analysis of 570,000 academic conversations, 47% were used to explore concepts and find answers, and applying Bloom's taxonomy of cognitive domains showed that higher-order thinking accounted for more than 70%."
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/g-star/research.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "Chart of a study where students who studied with GPT improved assignment scores by 48% but scored 17% lower on an exam without AI",
                  "caption": "Assignment and exam scores of students who studied with GPT"
                }
              ]
            },
            {
              "p": "The cause was passive learning: skipping the foundational stages of remembering and understanding, reading only the AI's answers and mistaking that for understanding. In the end, I concluded that what's needed now is not a smarter AI but a tool designed so that the learner is the one in charge of learning."
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/g-star/bloom.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "Share of student conversations by Bloom's cognitive domains: creating 39.8%, evaluating 5.5% and analyzing 30.2% (over 70% higher-order thinking), applying 10.9%, understanding 10.0%, remembering 1.8%",
                  "caption": "Students' AI conversation patterns by Bloom's cognitive domains"
                }
              ]
            }
          ]
        },
        {
          "title": "Solution",
          "heading": "Solution",
          "blocks": [
            {
              "p": "Rather than having AI do the studying for the user, I designed the web service Commit so that users go through the foundational thinking stages of remembering, understanding and applying themselves and internalize concepts."
            },
            {
              "list": [
                "**Remember:** Tracks progress by course and changes in understanding by concept at a glance, and builds a steady study routine through a commit achievement log and review priorities."
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/g-star/remember.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "Commit's remember stage: understanding by concept, course management and the commit study log",
                  "caption": "Remember: understanding by course and study log"
                }
              ]
            },
            {
              "list": [
                "**Understand:** When a lecture PDF is uploaded, quick notes are generated beside the original in advance, reducing the interruption of waiting for answers, and users can drag over a stuck passage to ask for an easier explanation right away."
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/g-star/understand.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "Commit's understand stage: quick notes beside the PDF and an easier explanation requested by dragging",
                  "caption": "Understand: quick notes and drag-to-ask"
                }
              ]
            },
            {
              "list": [
                "**Apply:** Offers custom quizzes based on the understanding of the uploaded document, where users set the question type (multiple choice, short answer, OX), number of questions and difficulty."
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/g-star/apply.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "Commit's apply stage: quiz setup with question type, count and difficulty, and the quiz screen",
                  "caption": "Apply: custom quiz generation"
                }
              ]
            },
            {
              "list": [
                "**Knowledge tree:** Goes beyond a simple summary by structuring the relationships from the basic concepts one must know to learn the material up to higher-level concepts, so users can grasp the context of knowledge."
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/g-star/knowledge-tree-slide.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "Knowledge tree splitting hallucinogens, stimulants and depressants by class, chemical family and mechanism",
                  "caption": "Knowledge tree: structuring study concepts"
                }
              ]
            },
            {
              "p": "Rather than simply growing the user base, we focused on verifying whether real learning effects occur, running a test with 100 beta users, and refined the theoretical soundness of the learning design with advice from a professor of educational technology."
            }
          ]
        },
        {
          "title": "Award",
          "heading": "Award",
          "blocks": [
            {
              "p": "I entered RPM, a startup idea competition hosted by Handong Global University, went through pre-competition mentoring and screening to reach the finals stage, and won the Excellence Award, finishing third overall."
            },
            {
              "gallery": [
                {
                  "src": "./assets/projects/rpm/pitch.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "Pitching commit on the finals stage of the 14th Handong Startup Competition"
                },
                {
                  "src": "./assets/projects/rpm/award.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "Group photo with the award-winning teams at the ceremony"
                }
              ],
              "caption": "Finals pitch and award at RPM"
            }
          ]
        }
      ],
      "links": [
        {
          "label": "RPM sketch video (YouTube)",
          "url": "https://www.youtube.com/watch?v=VSOh-GtB0NU"
        }
      ],
      "related": [
        {
          "id": "demo-day-award"
        },
        {
          "id": "g-star-award"
        }
      ]
    },
    "404-edition": {
      "title": "404 Edition",
      "summary": "A custom football kit branding project powered by generative AI",
      "detailRole": "Planning, Image generation, Branding",
      "skills": [
        "Midjourney",
        "Runway",
        "Figma"
      ],
      "domain": "Generative AI, Branding",
      "sections": [
        {
          "title": "Concept",
          "heading": "Concept",
          "blocks": [
            {
              "quote": "\"If 404 means not found, let’s make uniforms that don’t exist.\""
            },
            {
              "p": "I started this as a **hobby project** when image-generation AI was spreading fast, wanting to work hands-on with tools like Midjourney and Runway. Under the slogan **Unfound Vision**, which means not just something that does not exist but new territory no one has seen yet, we imagined collaborations between clubs and brands that are not real, such as Chelsea with Mercedes-Benz or Paris Baguette X PSG, and made them our concepts."
            },
            {
              "gallery": [
                {
                  "src": "./assets/projects/404-edition/psg-anniversary.webp",
                  "width": 1200,
                  "height": 1200,
                  "alt": "Card announcing a PSG and Paris Baguette 40th anniversary kit with a model holding a baguette"
                },
                {
                  "src": "./assets/projects/404-edition/psg-bakery.webp",
                  "width": 1200,
                  "height": 1200,
                  "alt": "Card with a model holding baguettes in a navy and gold PSG concept kit"
                }
              ],
              "proportional": true,
              "stretch": true,
              "caption": "Paris Baguette X PSG concept kit"
            }
          ]
        },
        {
          "title": "Production and branding",
          "heading": "Production and branding",
          "blocks": [
            {
              "p": "To work faster, we first set **brand guidelines and a production template**, then collaborated on that basis."
            },
            {
              "list": [
                "**Brand guidelines:** set a consistent visual tone around a hanger logo shaped from the number 404, a neon green accent colour and the slogan Unfound Vision."
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/404-edition/logo-drafts.webp",
                  "width": 1532,
                  "height": 548,
                  "alt": "Fourteen logo drafts expressing 404 as hangers, tags and a shirt",
                  "caption": "Logo drafts"
                }
              ]
            },
            {
              "list": [
                "**Content planning and formats:** wrote each post’s title, hashtags and caption first, chose a square feed format or a vertical story and reel format, and settled the swipe order and flow with a storyboard before designing."
              ]
            },
            {
              "gallery": [
                {
                  "src": "./assets/projects/404-edition/post-template.webp",
                  "width": 1200,
                  "height": 1087,
                  "alt": "Template with the title, hashtags and caption of the Squid Game collaboration post",
                  "caption": "Post writing template"
                },
                {
                  "src": "./assets/projects/404-edition/storyboard.webp",
                  "width": 1600,
                  "height": 1336,
                  "alt": "Storyboard arranging images for each numbered post",
                  "caption": "Storyboard per post"
                }
              ],
              "proportional": true,
              "stretch": true
            },
            {
              "list": [
                "**Archiving and selection:** gathered the generated images in one place and finished only the work that met the concept and quality bar as final posts."
              ]
            }
          ]
        },
        {
          "title": "Work",
          "heading": "Work",
          "blocks": [
            {
              "p": "Starting from each club’s colours and identity, we planned fictional editions in **three directions**: imagined sponsor collaborations pairing unexpected names, such as Dortmund with Kakao, Tottenham with Puradak and Newcastle with Stüssy; special editions drawing on Squid Game and Andy Warhol; and lookbooks reaching into life off the pitch, such as a Real Madrid youth school uniform and Liverpool streetwear. Every piece used the same card format, with numbering on the left and the key colour palette, to keep the series consistent."
            },
            {
              "gallery": [
                {
                  "src": "./assets/projects/404-edition/atletico.webp",
                  "width": 1080,
                  "height": 1080,
                  "alt": "Card with a model in a red and white striped training kit",
                  "caption": "Atlético Madrid training kit"
                },
                {
                  "src": "./assets/projects/404-edition/newcastle.webp",
                  "width": 1080,
                  "height": 1080,
                  "alt": "Newcastle third kit concept card with a black and white graffiti pattern",
                  "caption": "Newcastle X Stüssy"
                }
              ],
              "stretch": true
            },
            {
              "gallery": [
                {
                  "src": "./assets/projects/404-edition/squid-game-green.webp",
                  "width": 1080,
                  "height": 1350,
                  "alt": "Card with a model in a green number 45 kit"
                },
                {
                  "src": "./assets/projects/404-edition/brand-logo.webp",
                  "width": 1080,
                  "height": 1350,
                  "alt": "Hanger-shaped 404 edition logo over a model in a green kit"
                }
              ],
              "proportional": true,
              "stretch": true,
              "caption": "Squid Game special edition"
            },
            {
              "gallery": [
                {
                  "src": "./assets/projects/404-edition/warhol-poster.webp",
                  "width": 1080,
                  "height": 1350,
                  "alt": "Poster of models in the Real Madrid X Andy Warhol concept kit"
                },
                {
                  "src": "./assets/projects/404-edition/warhol-detail.webp",
                  "width": 1080,
                  "height": 1350,
                  "alt": "Blue and pink splatter-pattern kit with design notes"
                }
              ],
              "proportional": true,
              "stretch": true,
              "caption": "Real Madrid X Andy Warhol"
            },
            {
              "gallery": [
                {
                  "src": "./assets/projects/404-edition/squid-game-color.webp",
                  "width": 1080,
                  "height": 1350,
                  "alt": "Model in the pink kit beside a three-colour core palette"
                },
                {
                  "src": "./assets/projects/404-edition/squid-game.webp",
                  "width": 1080,
                  "height": 1350,
                  "alt": "Card with a model running in a pink geometric kit"
                }
              ],
              "proportional": true,
              "stretch": true,
              "caption": "Squid Game special edition"
            },
            {
              "gallery": [
                {
                  "src": "./assets/projects/404-edition/real-madrid.webp",
                  "width": 1080,
                  "height": 1080,
                  "alt": "White school jacket with gold trim beside the core colour palette"
                },
                {
                  "src": "./assets/projects/404-edition/real-madrid-uniform.webp",
                  "width": 1080,
                  "height": 1080,
                  "alt": "Model in a white school jacket in front of 404 edition lettering"
                }
              ],
              "proportional": true,
              "stretch": true,
              "caption": "Real Madrid youth school uniform"
            }
          ]
        }
      ]
    },
    "sw-festival-stock": {
      "title": "Smart SW Contest — Top Excellence Award: Smart Ants",
      "summary": "A service that automatically checks the returns of picks by YouTubers who recommend stocks and coins",
      "detailRole": "Planning, Presentation",
      "domain": "Software convergence, Service planning",
      "sections": [
        {
          "title": "Problem",
          "heading": "Problem",
          "blocks": [
            {
              "p": "While studying stocks and coins, I saw that many stock-pick videos ended up promoting **illegal stock-tip chat rooms**, and saw this as a problem. According to a 2023 survey by the Korea Finance Consumer Federation, **34.2%** of respondents had lost money through stock-tip rooms, while only 11% had made a profit from illegal ones. Beyond after-the-fact responses such as legal sanctions or channel suspensions, we built a service that helps individual investors judge for themselves with objective indicators."
            }
          ]
        },
        {
          "title": "Core features",
          "heading": "Core features",
          "blocks": [
            {
              "p": "When you enter a video link from a YouTuber who recommends coins or US stocks, it **automatically analyzes the actual performance** of the picks mentioned in videos from the past month."
            },
            {
              "list": [
                "**Link-based automatic analysis:** paste a YouTube video link into the input box on the website and see the results within 30 seconds to 1 minute.",
                "**Returns by period:** compare how each pick’s return changed 3 days, 1 week and 2 weeks after the video was uploaded, at a glance."
              ]
            },
            {
              "gallery": [
                {
                  "src": "./assets/projects/stock-checker/analysis.webp",
                  "width": 728,
                  "height": 476,
                  "alt": "Analysis screen listing each video’s upload date and the 3-day, 1-week and 2-week returns of IONQ, NVDA and TSLA",
                  "caption": "Analysis screen"
                },
                {
                  "src": "./assets/projects/stock-checker/certificate.webp",
                  "width": 1022,
                  "height": 1416,
                  "alt": "Top Excellence Award certificate for team Smart Ants, 2024 Handong SW Festival Smart SW Contest",
                  "caption": "Smart SW Contest Top Excellence Award certificate"
                }
              ],
              "proportional": true,
              "stretch": true
            }
          ]
        },
        {
          "title": "Expected impact",
          "heading": "Expected impact",
          "blocks": [
            {
              "p": "We aimed to give individual investors a basis for rational decisions through quantitative data on past performance."
            },
            {
              "list": [
                "**Support for rational investment decisions:** judge by actual returns and price movements since the pick instead of the subjective account in the video.",
                "**Identifying reliable YouTubers:** a basis for telling apart honest sources with proven performance, and checking their ranking, from the cumulative results of their picks.",
                "**Preventing stock-tip room damage:** objective verification indicators let investors filter out exaggerated promotion and the lure of illegal chat rooms themselves."
              ]
            }
          ]
        }
      ]
    },
    "sw-festival": {
      "title": "Smart SW Contest — Top Excellence Award: Groom",
      "summary": "A setlist and sheet music manager for bands, Groom",
      "detailRole": "Planning, Design, Development",
      "domain": "Software convergence, Service planning",
      "links": [
        {
          "label": "Visit Groom",
          "url": "https://g-room.pages.dev/?landing=1#landing"
        }
      ],
      "sections": [
        {
          "title": "Problem",
          "heading": "Problem",
          "blocks": [
            {
              "p": "Over ten years as a keyboard player and leader in church praise teams, I ran into the hassle of managing sheet music every week. In a **survey of 178** people who play in bands, three in five used digital sheet music, yet more than half did not keep the files, and over 91% of teams shared them through **KakaoTalk**. The core problems came down to three."
            },
            {
              "list": [
                "**Lost scores and repeated transcription:** KakaoTalk file downloads expire over time, so even for songs played before, we had to track down the arrangement and progression and transcribe them again.",
                "**Tedious setlist PDF editing:** bundling several songs into a PDF that flows page by page took a long time, because the layout had to be redone for every new printout.",
                "**Inefficient transposition:** every time a song changed key to suit the setting, the chords had to be edited and the sheet made again."
              ]
            }
          ]
        },
        {
          "title": "Development process",
          "heading": "Development process",
          "blocks": [
            {
              "p": "With **church praise teams**, which meet most often and regularly, as the first target, I refined the service step by step from hypothesis testing to a solo relaunch."
            },
            {
              "list": [
                "**First hypothesis test:** before any web development, we built the essential features as a Notion page and tested them for two months with five praise teams in three regions. All five kept using it, confirming real demand."
              ]
            },
            {
              "gallery": [
                {
                  "src": "./assets/projects/groom/notion.webp",
                  "width": 1600,
                  "height": 900,
                  "alt": "Praise team setlist, song list and setlist management in Notion",
                  "caption": "Early version built as a Notion page"
                },
                {
                  "src": "./assets/projects/groom/notion-pitch.webp",
                  "width": 1024,
                  "height": 768,
                  "alt": "Presenting with a microphone beside the Notion screens",
                  "caption": "Presenting the Notion version"
                }
              ],
              "proportional": true,
              "stretch": true
            },
            {
              "list": [
                "**First and second MVPs:** in a team of five, I worked on planning, design and development, building two web MVPs and checking the user flow. The team was large for the scope, however, which slowed decisions and development."
              ]
            },
            {
              "gallery": [
                {
                  "src": "./assets/projects/groom/mvp-1.webp",
                  "width": 1600,
                  "height": 868,
                  "alt": "First MVP with yearly folders and sheet music thumbnails",
                  "caption": "First MVP"
                },
                {
                  "src": "./assets/projects/groom/mvp-2.webp",
                  "width": 1600,
                  "height": 868,
                  "alt": "Second MVP sheet music library with song search, key filter and thumbnails",
                  "caption": "Second MVP"
                }
              ]
            },
            {
              "list": [
                "**Third relaunch:** after the award, I kept going, redesigned and rebuilt the service on my own and relaunched it as a third version. I cut many proposed extras such as a community, song recommendations and team chat, and focused only on making the core features bands can use on the spot work well."
              ]
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/groom/relaunch.webp",
                  "width": 1600,
                  "height": 868,
                  "alt": "Home screen of the third version with search, sorting, key and team filters and score thumbnails",
                  "caption": "Third relaunch"
                }
              ]
            }
          ]
        },
        {
          "title": "Core features and current status",
          "heading": "Core features and current status",
          "blocks": [
            {
              "p": "The current version is built around core features that solve the three problems directly. I run it on my own, and **about 20 teams** have signed up and use it."
            },
            {
              "list": [
                "**Shared score library:** keeps the team’s sheet music, with search by title, version and chord, in list or gallery view.",
                "**Setlist PDF editing:** groups songs in playing order, tracks what was played when and exports a print-ready PDF.",
                "**12-key chord conversion:** converts the chords on a score to any key at once, cutting the time spent transposing."
              ]
            },
            {
              "gallery": [
                {
                  "src": "./assets/projects/groom/certificate.webp",
                  "width": 1058,
                  "height": 1424,
                  "alt": "Top Excellence Award certificate for team Groom, 2024 Handong SW Festival Smart SW Contest",
                  "caption": "Smart SW Contest Top Excellence Award certificate"
                },
                {
                  "src": "./assets/projects/groom/presentation.webp",
                  "width": 1600,
                  "height": 1067,
                  "alt": "Presenting with a microphone, wearing a Groom name tag",
                  "caption": "Presenting Groom"
                }
              ],
              "proportional": true,
              "stretch": true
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
      "domain": "Service planning, IT startups",
      "sections": [
        {
          "title": "Curriculum",
          "heading": "Curriculum",
          "blocks": [
            {
              "p": "Over a year-long program spanning school breaks and semesters, I learned the whole process of product planning, from problem definition and hypothesis testing to service design and hands-on team collaboration. In the winter break I built planning fundamentals through track sessions, field meetings and the Holiday Hackathon. Then, through an ideathon during the semester and a nationwide hackathon in the summer break, I experienced how to complete a single service with teammates in other roles."
            },
            {
              "list": [
                "**Problem definition and user research:** Trained to get past surface-level discomforts to root causes with the Golden Circle, As-is and To-be scenarios, and 5 Whys. Set up proto personas and learned user research methods suited to each situation, including desk research, field research and cultural anthropology interviews.",
                "**Hypothesis testing and business model design:** Based on Lean Startup and Customer Discovery, went through hypothesis setting and customer interviews and learned to design MVP experiments that validate demand with landing pages or no-code tools before building anything. Also organized the value proposition and revenue model with the Business Model Canvas.",
                "**Service structure design and developer collaboration:** Based on the Double Diamond and Design Thinking processes, wrote information architecture, flowcharts, wireframes and screen specifications in Figma, learning to convey planning intent clearly to designers and developers. Also learned a Git and GitHub-based development workflow.",
                "**Real projects and Demo Day pitching:** At the end of each staged hackathon and project, I took the Demo Day stage to present our intent and results myself, building pitching experience."
              ]
            },
            {
              "gallery": [
                {
                  "src": "./assets/projects/likelion/festival.webp",
                  "width": 1600,
                  "height": 1067,
                  "alt": "Handong Like Lion members at the Portfolio Project Festival",
                  "caption": "Portfolio Project Festival"
                },
                {
                  "src": "./assets/projects/likelion/hackathon-wide.webp",
                  "width": 1600,
                  "height": 1067,
                  "alt": "Participants at the 12th cohort Central Hackathon",
                  "caption": "12th Cohort Central Hackathon"
                }
              ]
            }
          ]
        },
        {
          "title": "Key output",
          "heading": "Key output",
          "blocks": [
            {
              "p": "The planning track led my teammates and me to start **Groom**, a sheet music manager. It has since grown into a service with more than 20 teams signed up, and we still run it today."
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/groom/landing.webp",
                  "width": 1600,
                  "height": 1587,
                  "alt": "Groom landing page with a preview of the sheet music editor and an introduction to the service",
                  "caption": "Groom landing page"
                }
              ]
            }
          ]
        }
      ],
      "related": [
        {
          "id": "sw-festival"
        },
        {
          "id": "sw-festival-stock"
        }
      ],
      "relatedTitle": "What followed"
    },
    "rpm-award-2024": {
      "title": "RPM Startup Competition — Encouragement Award",
      "summary": "Alterz, an all-in-one planning solution helping small theater companies book venues and promote shows",
      "detailRole": "Practitioner interviews, Sales",
      "domain": "Show planning, Promotion",
      "sections": [
        {
          "title": "Problem",
          "heading": "Problem",
          "blocks": [
            {
              "p": "As of 2023, Korea had 4,294 performing arts organizations and the number kept growing, yet small theater companies can rarely afford dedicated planning staff, so actors often take on planning and operations themselves. In a **survey of 40** people in the field, promotion and marketing, administration and venue booking were the hardest tasks, in that order."
            },
            {
              "p": "The market structure also weighed on theater companies. With an average ticket price of 41,131 won, the barrier to attending was high and show information was scattered, so about 20% of all seats were left empty or filled by non-paying guests. Booking agency fees averaging 10% and reaching 25% were also hard for small companies to bear."
            }
          ]
        },
        {
          "title": "Service planning",
          "heading": "Service planning",
          "blocks": [
            {
              "p": "We planned **Alterz**, a performing arts platform that lowers the operating burden on new theater companies and small project groups. To solve the venue, audience and promotion cost problems confirmed in the field, we built core services connecting companies with audiences."
            },
            {
              "list": [
                "**Curling:** a booking service to search and compare venues by region, budget and equipment, then handle screening, reservation and payment in one go.",
                "**Spotlight:** a promotion channel recommending shows based on audience taste and viewing history.",
                "**Promotion agency and unsold seats:** designed to ease audience building and unsold seats through promotional materials such as posters, pamphlets and teaser videos, Instagram and blog promotion, low-fee ticketing and group ticket purchases."
              ]
            },
            {
              "p": "To work with real theater companies, we produced a company brochure, ran SNS and blog channels, and handled promotion for **6 theater festivals and 47 shows**, including the 8th Neulpureun Theater Festival and the 13th Seoul Future Theater Festival."
            },
            {
              "gallery": [
                {
                  "src": "./assets/projects/alterz/app-screens.webp",
                  "width": 1680,
                  "height": 972,
                  "alt": "Alterz mobile screens showing show search, the home feed and subscription choices",
                  "caption": "Alterz app screens"
                },
                {
                  "src": "./assets/projects/alterz/show-promotions.webp",
                  "width": 1305,
                  "height": 984,
                  "alt": "Posters of theater festivals and shows, including the Neulpureun and Seoul Future Theater Festivals",
                  "caption": "Festivals and shows we promoted"
                }
              ],
              "proportional": true,
              "stretch": true
            }
          ]
        },
        {
          "title": "My role and lessons",
          "heading": "My role and lessons",
          "blocks": [
            {
              "p": "In this project I focused on **interviewing performing arts practitioners and selling to theater companies**."
            },
            {
              "p": "Preparing shows myself in my high school drama club helped me understand the field. Knowing the process and hassle behind putting on a show, I could quickly relate to the difficulties of company staff, and I proposed our service on that basis. Going out in person to meet and persuade people in the field, I learned to hear customers’ problems up close and work them out."
            },
            {
              "gallery": [
                {
                  "src": "./assets/projects/alterz/drama-club.webp",
                  "width": 1280,
                  "height": 720,
                  "alt": "Drama cast posing with flowers in front of a convenience store stage set",
                  "caption": "High school drama club performance"
                },
                {
                  "src": "",
                  "width": 3,
                  "height": 4,
                  "alt": "",
                  "placeholder": "Certificate coming soon",
                  "caption": "RPM Startup Competition Encouragement Award certificate"
                }
              ],
              "proportional": true,
              "stretch": true
            }
          ]
        }
      ]
    },
    "addiction-psychology": {
      "title": "Addiction Psychology Society",
      "summary": "Presented a research poster at the Korean Psychological Association and conducted statistics study sessions",
      "detailRole": "Co-researcher, Statistics study leader",
      "skills": ["SPSS", "R", "jamovi"],
      "domain": "Addiction psychology, Research methods",
      "sections": [
        {
          "title": "About",
          "heading": "About",
          "blocks": [
            {
              "p": "In the Addiction Psychology Society, advised by a **professor of counseling psychology**, I learned addiction treatment practice grounded in **motivational enhancement theory**, along with basic statistics and experimental design. I joined as a co-researcher while still an undergraduate new to research, focused on **model design and research methodology**, and carried the work through to a conference poster."
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/addiction-psychology/group.webp",
                  "width": 1024,
                  "height": 769,
                  "alt": "Members of the Addiction Psychology Society posing on the steps in front of a building",
                  "caption": "Addiction Psychology Society group photo"
                }
              ]
            }
          ]
        },
        {
          "title": "Research",
          "heading": "Research",
          "blocks": [
            {
              "p": "At the 2024 78th Korean Psychological Association Annual Convention, we presented a poster on **how university students' social comparison tendency affects Instagram addiction**. Drawing on escape theory, we tested a sequential mediation model in which social comparison tendency leads to Instagram addiction through shame and self-control."
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/addiction-psychology/abstract.webp",
                  "width": 1400,
                  "height": 1880,
                  "alt": "Abstract printed in the convention proceedings, with the research purpose, methods, results and keywords",
                  "caption": "Abstract, 78th Korean Psychological Association Annual Convention"
                }
              ]
            },
            {
              "list": [
                "**Sample:** 189 valid responses from university students who use Instagram",
                "**Measures:** social comparison tendency, shame, self-control, Korean version of the Instagram addiction scale",
                "**Analysis:** descriptive statistics and correlations in jamovi and SPSS, then sequential mediation with PROCESS Macro model 6",
                "**Result:** confirmed a significant mediating effect of social comparison tendency on Instagram addiction through shame and self-control in sequence"
              ]
            }
          ]
        },
        {
          "title": "Study groups",
          "heading": "Study groups",
          "blocks": [
            {
              "p": "To build the foundations the research needed, we ran study groups on statistics, methodology and analysis tools over the vacation, and **I led the basic statistics and R groups myself.**"
            },
            {
              "list": [
                "**Led:** Basic statistics, R",
                "**Joined:** Research methods, SPSS"
              ]
            }
          ]
        }
      ]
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
