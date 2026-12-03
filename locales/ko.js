// 한국어 원문. 활동의 날짜와 순서는 entries.js에서 관리합니다.
const korean = {
  "pageTitle": "김현우 — 포트폴리오",
  "description": "김현우의 연구, 프로젝트, 수상 및 활동 포트폴리오",
  "profile": {
    "name": "김현우",
    "bio": "AI Convergence & Entrepreneurship 및 심리학을 전공했으며, 인과추론과\n인과발견에 관심이 있습니다.",
    "location": "울산, 대한민국",
    "school": "한동대학교",
    "alt": "김현우 프로필 사진",
    "label": "프로필",
    "detailsLabel": "위치, 소속 및 이메일",
    "socialsLabel": "소셜 링크"
  },
  "headings": {
    "portfolio": "김현우 포트폴리오",
    "experience": "활동 및 성과",
    "education": "학력",
    "military": "병역"
  },
  "ui": {
    "navLabel": "주 메뉴",
    "about": "소개",
    "experience": "경력",
    "projects": "프로젝트",
    "journey": "Journey",
    "resume": "Resume",
    "resumeDescription": "경력과 주요 프로젝트를 한 페이지로 정리했습니다.",
    "careerLeadership": "경력 및 리더십",
    "honorsAwards": "수상 및 성과",
    "additionalActivities": "기타 활동",
    "featuredProjects": "주요 프로젝트",
    "industryProjects": "산업 프로젝트",
    "otherProjects": "기타 프로젝트",
    "relatedProjects": "관련 프로젝트",
    "relatedAchievements": "관련 성과",
    "parentActivity": "상위 활동",
    "overview": "개요",
    "contents": "Contents",
    "metaPeriod": "Period",
    "metaRole": "Role",
    "metaMethods": "Methods",
    "metaDomain": "Domain",
    "metaPaper": "Paper",
    "figurePending": "이미지 준비 중",
    "period": "진행 기간",
    "skills": "핵심 기술",
    "domain": "도메인",
    "category": "분류",
    "role": "역할",
    "projectDetails": "프로젝트 상세",
    "downloadKo": "KO PDF",
    "downloadEn": "EN PDF",
    "back": "목록으로 돌아가기",
    "skipLink": "본문으로"
  },
  "journey": {
    "admission": "한동대학교 입학",
    "exploration": "AI 프로젝트 및 창업경진대회 활동",
    "industry": "Impactive AI 인턴십, 멋쟁이사자처럼 13기 대표",
    "startup": "Causal X 창업, 한국데이터사이언스학회 우수논문상"
  },
  "filters": {
    "all": "전체",
    "research": "연구",
    "project": "프로젝트",
    "award": "수상",
    "activity": "기타 활동",
    "career": "경력/인턴십"
  },
  "labels": {
    "language": "언어 선택",
    "ko": "한국어",
    "en": "영어",
    "filters": "활동 및 성과 필터",
    "back": "활동 및 성과로 돌아가기",
    "empty": "등록된 경험이 없습니다.",
    "missing": "경험을 찾을 수 없습니다.",
    "pending": "상세 내용은 추후 추가할 예정입니다.",
    "present": "현재",
    "expectedGraduation": "졸업 예정",
    "dischargeUnverified": "전역일 2.16 입대일 8.17",
    "related": "연결된 경험",
    "jsRequired": "내용을 보려면 브라우저에서 자바스크립트를 켜 주세요.",
    "count": "{category} · {count}개",
    "children": "{count}개 항목",
    "parentDetail": "상위 활동 상세 보기"
  },
  "entries": {
    "t-lab": {
      "title": "기술창업학회 T-LAB",
      "summary": "G-STAR 창업경진대회 경상북도지사상 수상 및 교내 창업경진대회 다수 수상"
    },
    "impactive-internship": {
      "title": "Impactive AI 인턴십",
      "summary": "SK 하이닉스, SK 실트론, SK ON, COMMAX 대상 인과분석 솔루션 기획 및 개발 참여",
      "sections": [
        { "title": "수행 업무", "text": "SK 하이닉스 1·2차, SK 실트론 등 기업 대상 AI PoC 프로젝트 참여\nSK ON 배터리 및 COMMAX 수요예측 프로젝트 참여\n인과분석 솔루션 기획 및 개발 업무 참여" }
      ]
    },
    "sabong-band": {
      "title": "사봉밴드 공연 기획 및 참여",
      "summary": ""
    },
    "choir-competition": {
      "title": "학부합창대회 음악 디렉터",
      "summary": ""
    },
    "causal-x": {
      "title": "Causal X",
      "summary": "원자재 가격 변동의 원인과 영향 시차를 분석하는 구매 지원 서비스",
      "label": "창업",
      "detailRole": "모델링 · 서비스 기획 · 영업",
      "skills": [
        "PCMCI+",
        "DoWhy",
        "Python"
      ],
      "domain": "원자재 조달 · 시계열",
      "hero": {
        "src": "",
        "width": 16,
        "height": 9,
        "caption": "Causal X 웹 대시보드: 원자재 가격의 핵심 변동 요인과 영향 시차 분석 화면."
      },
      "sections": [
        {
          "title": "문제 발견",
          "heading": "문제 발견: 예측값보다 ‘왜’가 필요했다",
          "blocks": [
            {
              "p": "수요예측 솔루션 기업에서 약 8개월간 인턴으로 일하며 국내 반도체 대기업의 원자재 분석 프로젝트에 3회 참여했습니다. 도메인 전문가의 시장 해석과 인과모델 분석 결과를 비교해 분기별 **70% 이상의 일치율**을 확보했고, 이 PoC는 후속 계약으로 이어졌습니다."
            },
            {
              "p": "그 과정에서 현업 담당자가 예측값 자체보다 **핵심 변동 요인, 영향 시점, 대응 방안까지 이어지는 판단 근거**를 더 중요하게 요구한다는 것을 확인했습니다. 기존 예측모델은 변수 간 영향 관계와 시차를 설명하지 못했고, 이 간극을 시계열 인과분석으로 메우기 위해 창업을 시작했습니다."
            },
            {
              "p": "국내 제조 중소기업의 ==49.5%==가 원자재 가격 상승을 가장 큰 경영 애로요인으로 꼽을 만큼, 문제는 특정 기업에 국한되지 않습니다. (중소기업중앙회, 2026.10)"
            }
          ]
        },
        {
          "title": "고객 인터뷰",
          "heading": "고객 인터뷰: 구매 의사결정은 어디서 막히는가",
          "blocks": [
            {
              "p": "제조기업 구매 담당자와 구매 솔루션 기업을 직접 만나 실제 구매 의사결정 과정을 확인했습니다."
            },
            {
              "list": [
                "**KPX케미칼** 구매 담당자(대면): 구매는 시장 전망만이 아니라 생산·판매계획, 재고, 계약조건, 납기의 제약을 받으므로, 가격 전망을 내부 조건과 결합한 실행안이 필요합니다.",
                "**LS MnM** 구매 담당자(대면): 실제 구매가는 기준가·프리미엄·가공비·환율로 정해지고, 계약과 헤지 구조에 따라 가격 위험 노출이 달라 고객 선정 기준이 필요합니다.",
                "**구매·SCM 실무 전문가**(LinkedIn): 외부 시장 신호가 구매 의사결정 기간 안에 가격에 얼마나 영향을 주는지, 그리고 재고·미입고 발주·리드타임과의 연결이 핵심입니다.",
                "**PLYN** 대표(1시간 미팅): 제조업 구매팀용 AI 자동화 솔루션 기업으로, Causal X의 인과분석 기술에 협업을 제안받았습니다."
              ]
            },
            {
              "p": "이 밖에 한국타이어, 토스증권 리서치, SK AX 등 국내외 구매·데이터 실무자와 LinkedIn·콜드메일로 소통하며 수요를 확인했습니다."
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/causal-x/purchase-process.webp",
                  "width": 1024,
                  "height": 533,
                  "alt": "생산·판매 계획 확인부터 공급처 선정, 계약 확인, 구매 실행안 수립, 승인과 계약 실행까지 이어지는 구매 의사결정 흐름도. 시장 정보·가격 산식 검토와 구매 실행안 수립 단계가 Causal X 적용 영역으로 표시되어 있다.",
                  "caption": "인터뷰로 도출한 구매 의사결정 프로세스. 빨간 테두리가 Causal X가 기여하는 단계입니다."
                }
              ]
            },
            {
              "p": "인터뷰에서 도출한 핵심 문제는 두 가지입니다."
            },
            {
              "list": [
                "기업마다 구매·계약 구조와 가격 위험 노출이 달라, 시장 변화에 대응할 수 있는 범위가 다릅니다.",
                "외부 시장 신호의 영향 강도와 시차를 정량화하고, 이를 내부 구매 조건과 결합하는 판단 근거가 없습니다."
              ]
            }
          ]
        },
        {
          "title": "솔루션",
          "heading": "솔루션: 변동 요인과 영향 시차를 판단 근거로",
          "blocks": [
            {
              "p": "구매 의사결정 중 **시장 정보·가격 산식 검토**와 **구매 실행안 수립** 단계에 집중해, 가격 결정 시점과 분할 발주 판단에 필요한 정량적 근거를 제공합니다."
            },
            {
              "list": [
                "**데이터 통합:** 가격·수요·공급·재고·환율·거시 등 8,000개 이상의 시장 지표와 250개 이상의 뉴스 소스를 수집해 원자재별로 제공합니다.",
                "**변동 요인·영향 시차 분석:** 시계열 인과발견으로 가격 변동의 원인 후보와 영향 경로, 시차를 찾고 요인별 방향과 기여도를 정량화합니다.",
                "**시뮬레이션·유사 국면 분석:** 시점별 인과구조로 특정 요인 변화의 가격 영향을 시뮬레이션하고, 과거 유사 국면과 비교해 위험 요인을 탐색합니다."
              ]
            }
          ]
        },
        {
          "title": "팀과 역할",
          "heading": "팀과 역할",
          "blocks": [
            {
              "p": "2인 팀으로, 서로 모든 일을 함께 하면서도 주로 맡는 영역을 나눴습니다."
            },
            {
              "list": [
                "**나:** 인과 모델링과 실험 설계, 서비스 기획, 사업화와 영업(고객 인터뷰, LinkedIn 아웃바운드, 제휴 미팅)",
                "**팀원:** 데이터 수집·전처리, 뉴스 크롤링 파이프라인"
              ]
            }
          ]
        },
        {
          "title": "진행 상황",
          "heading": "진행 상황과 다음 단계",
          "blocks": [
            {
              "list": [
                "**구축:** 원자재·시장 데이터 수집 인프라, 시계열 인과발견 기반 요인 분석 프레임워크, 웹 대시보드",
                "**검증 중:** 뉴스 약 90만 건에서 추출한 가격 변동 요인과 인과분석 결과의 일치율 비교 (전기동)",
                "**기술 성과:** 학술대회 우수논문상, 임시명세서 기반 특허 출원",
                "**다음 단계:** PLYN과 기술 제휴 및 고객사 공동 PoC, 구매 담당자 30명 추가 인터뷰, 옥수수·커피·원유로 품목 확대"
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
      "title": "한국데이터사이언스학회 우수논문상",
      "source": {
        "label": "Paper",
        "title": "시계열 인과발견 결과의 실무적 해석을 위한 LPCMCI 기반 동적 요인 기여 프레임워크",
        "venue": "2026 한국데이터사이언스학회 하계종합학술대회 · 제1저자"
      },
      "summary": "",
      "projectTitle": "인과발견 연구",
      "projectSummary": "LPCMCI 기반 동적 요인 기여 프레임워크로 구리 가격 변동 요인 해석",
      "detailRole": "제1저자 · 전 과정",
      "skills": [
        "LPCMCI",
        "Tigramite"
      ],
      "domain": "원자재 시계열",
      "overviewTitle": "개요 및 프레임워크",
      "hero": {
        "src": "./assets/papers/kads2026/framework.webp",
        "width": 1182,
        "height": 616,
        "alt": "입력 데이터 정의, 슬라이딩 윈도우 기반 LPCMCI 인과 추정, 대상 변수로 유입되는 간선 추출, 동적 요인 기여 점수 산출로 이어지는 4단계 프레임워크 도식",
        "caption": "36개월 슬라이딩 윈도우 LPCMCI 인과 그래프 추정 및 동적 요인 기여 점수 산출 전체 구조."
      },
      "sections": [
        {
          "title": "문제 정의",
          "heading": "문제 정의: 왜 기존 통계량만으로는 부족한가",
          "blocks": [
            {
              "p": "PCMCI 계열 인과발견 알고리즘이 산출하는 조건부 독립성 검정 통계값(`val`)은 두 변수 간 관계가 얼마나 뚜렷한지를 측정할 뿐, 특정 시점에 원인 변수가 실제로 어느 방향으로 얼마나 변했는지는 반영하지 못합니다."
            },
            {
              "p": "그 결과 인과 그래프를 찾아내더라도, 현업에서 가장 자주 묻는 **“이번 달 구리 가격이 왜 올랐는가?”**와 같은 시점별 변동 요인 설명에는 직접 답하기 어렵다는 한계가 있었습니다."
            }
          ]
        },
        {
          "title": "제안 방법론",
          "heading": "제안 방법론: 동적 요인 기여 점수",
          "blocks": [
            {
              "p": "인과 구조의 강도와 실제 원인 변수의 시차 변화량을 결합해, 해석 가능한 기여도 지표를 설계했습니다."
            },
            {
              "list": [
                "잠재 교란을 고려하는 **LPCMCI**를 36개월 슬라이딩 윈도우로 반복 적용해 시기별로 변화하는 동적 인과구조를 추정했습니다.",
                "각 지연 간선의 `val`에 해당 시차 원인 변수의 윈도우 내 표준화 값을 곱해 ‘동적 요인 기여 점수’를 도출했습니다.",
                "점수를 수요·공급·재고·거시 4개 요인군으로 집계해 월별 가격 등락의 핵심 동인을 분해했습니다."
              ]
            },
            {
              "p": "데이터는 LME 구리 현물가격 등 13개 월별 시계열(2016.01–2025.08, 116개월)을 사용했습니다."
            }
          ]
        },
        {
          "title": "실증 결과",
          "heading": "실증 결과: 가격 변동 정합성 비교",
          "blocks": [
            {
              "p": "세 가지 점수화 방식을 실제 구리 가격 전월 대비 변동률과 비교한 결과, 제안한 동적 요인 기여 점수가 피어슨 상관계수 ==0.75==를 기록하며 모든 비교 지표에서 가장 높은 정합성을 보였습니다."
            },
            {
              "chart": {
                "title": "점수화 방식별 가격 변동 정합성",
                "tag": "Copper Monthly Δ",
                "rowLabel": "점수화 방식",
                "valueLabel": "값",
                "max": 1,
                "series": [
                  {
                    "label": "val 단독 점수"
                  },
                  {
                    "label": "val × 원인 변수값"
                  },
                  {
                    "label": "동적 요인 기여 (제안)",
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
                    "label": "방향 일치율",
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
                  "alt": "val 단독 점수와 구리 가격 변동률을 겹쳐 그린 2019년부터 2025년까지의 시계열. 두 선의 흐름이 자주 어긋난다.",
                  "caption": "기존 val 단독 점수와 구리 가격 변동률. 흐름이 자주 어긋납니다."
                },
                {
                  "src": "./assets/papers/kads2026/dynamic-contribution.webp",
                  "width": 597,
                  "height": 396,
                  "alt": "동적 요인 기여 점수와 구리 가격 변동률을 겹쳐 그린 2019년부터 2025년까지의 시계열. 두 선이 대부분의 구간에서 함께 움직이고, 아래에 요인군별 기여가 누적 영역으로 표시된다.",
                  "caption": "제안한 동적 요인 기여 점수와 요인군별 기여. 가격 변동과 함께 움직입니다."
                }
              ]
            },
            {
              "p": "요인군 단위로 집계하면 재고와 수요가 가격 변동 해석에 가장 자주 등장했습니다. 방향 일치율은 네 요인군 모두 64–66% 범위로, 특정 요인군에 치우치지 않고 안정적이었습니다."
            },
            {
              "chart": {
                "type": "bars",
                "title": "요인군별 등장 빈도",
                "tag": "Appearance rate",
                "rowLabel": "요인군",
                "valueLabel": "등장 빈도",
                "detailLabel": "방향 일치율",
                "max": 100,
                "format": "percent",
                "groups": [
                  {
                    "label": "재고",
                    "values": [
                      76.5
                    ],
                    "detail": "방향 일치 64.5%"
                  },
                  {
                    "label": "수요",
                    "values": [
                      75.3
                    ],
                    "detail": "방향 일치 65.6%"
                  },
                  {
                    "label": "거시",
                    "values": [
                      65.4
                    ],
                    "detail": "방향 일치 66.0%"
                  },
                  {
                    "label": "공급",
                    "values": [
                      44.4
                    ],
                    "detail": "방향 일치 63.9%"
                  }
                ]
              }
            }
          ]
        }
      ],
      "links": [
        {
          "label": "논문 PDF 보기",
          "url": "./assets/papers/KADS2026_LPCMCI_Dynamic_Driver_Contribution.pdf"
        }
      ]
    },
    "sk-hynix-phase-2": {
      "title": "SK 하이닉스 2차 PoC (Impactive AI 인턴)",
      "summary": "Impactive AI 인턴십 중 수행한 2차 산업 AI PoC"
    },
    "impactive-ai": {
      "title": "Impactive-ai 인과 분석 솔루션 기획 및 개발",
      "summary": "인과분석 기반 솔루션 기획 및 개발 참여"
    },
    "milan-football": {
      "title": "H-밀란 축구팀 소속",
      "summary": ""
    },
    "sk-hynix-phase-1": {
      "title": "SK 하이닉스 1차 PoC (Impactive AI 인턴)",
      "summary": "Impactive AI 인턴십 중 수행한 1차 산업 AI PoC"
    },
    "sk-siltron": {
      "title": "SK 실트론 프로젝트 PoC",
      "summary": "SK 실트론 대상 산업 AI PoC 프로젝트 참여"
    },
    "sk-on": {
      "title": "SK ON 배터리 수요예측 프로젝트",
      "summary": "배터리 수요예측 프로젝트 참여"
    },
    "commax-demand-forecasting": {
      "title": "COMMAX 수요예측 프로젝트",
      "summary": "수요예측 프로젝트 참여"
    },
    "likelion-leadership": {
      "title": "멋쟁이사자처럼 13기 대표",
      "summary": "중앙해커톤 최우수상 수상"
    },
    "likelion-hackathon-award": {
      "title": "멋쟁이사자처럼 중앙해커톤 최우수상",
      "summary": ""
    },
    "g-star-award": {
      "title": "G-star 창업경진대회 최우수상",
      "summary": ""
    },
    "demo-day-award": {
      "title": "스타트업 데모데이 최우수상",
      "summary": ""
    },
    "rpm-award-2025": {
      "title": "RPM 창업경진대회 우수상",
      "summary": ""
    },
    "404-edition": {
      "title": "404 Edition",
      "summary": ""
    },
    "sw-festival": {
      "title": "스마트 SW 공모전",
      "summary": ""
    },
    "likelion-planning-track": {
      "title": "멋쟁이사자처럼 기획 트랙 수료",
      "summary": ""
    },
    "rpm-award-2024": {
      "title": "RPM 창업경진대회 장려상",
      "summary": ""
    },
    "addiction-psychology": {
      "title": "중독심리학회",
      "summary": ""
    },
    "sabong-band-first-performance": {
      "title": "사봉밴드 1차 공연",
      "summary": "기획 및 공연"
    },
    "sabong-band-second-performance": {
      "title": "사봉밴드 2차 공연",
      "summary": "기획 및 공연"
    },
    "choir-director-2024": {
      "title": "2차 음악 디렉팅",
      "summary": ""
    },
    "choir-director-2023": {
      "title": "1차 음악 디렉팅",
      "summary": ""
    },
  },
  "education": {
    "title": "한동대학교",
    "summary": "AI Convergence & Entrepreneurship 및 상담심리학 전공"
  },
  "militaryService": {
    "title": "대한민국 육군 제5군단",
    "summary": "운전병"
  }
};
