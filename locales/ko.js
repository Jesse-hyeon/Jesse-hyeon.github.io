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
      "summary": "가격을 올리고 내린 요인을 분기마다 설명하는 인과 구조 분석",
      "detailRole": "인과 구조 분석 · 시각화",
      "skills": [
        "LPCMCI",
        "Tigramite",
        "Python"
      ],
      "domain": "반도체 · DRAM 가격",
      "source": {
        "label": "Client",
        "title": "SK 하이닉스",
        "venue": "Impactive AI 데이터사이언스팀 · 예측 모델 고도화와 병렬로 진행"
      },
      "hero": {
        "src": "./assets/projects/sk-hynix-phase-2/inventory-impact.webp",
        "width": 2000,
        "height": 1898,
        "alt": "2015년부터 2025년까지 분기별 DRAM 가격 변화율(검은 선)과 재고 변수의 Impact Score(주황 막대)를 겹친 차트. 2021 Q1, 2022 Q4–2023 Q2 구간에 해석이 달려 있고, 아래에 현업이 정리한 주요 시장 이벤트 표가 있다.",
        "caption": "재고 변수의 Impact Score와 실제 가격 변화. 아래 표는 현업이 정리한 시장 이벤트로, 모델 해석과 시점이 맞는 구간을 표시했습니다."
      },
      "sections": [
        {
          "title": "과제",
          "heading": "과제: 숫자보다 ‘왜’를 설명하는 예측",
          "blocks": [
            {
              "p": "2차 PoC의 목표는 외부 시장 리서치 수준의 DRAM 가격 전망이었습니다. 정량 목표와 함께 **시장 설명력(Reasoning)이 필수 조건**으로 제시됐습니다."
            },
            {
              "list": [
                "**1분기 후:** 방향 정확도 95%, 오차율 4%",
                "**2분기 후:** 방향 정확도 75%, 오차율 10%",
                "**정성 기준:** 현업이 그대로 쓸 수 있는 시장 해석"
              ]
            },
            {
              "p": "팀은 예측 모델 고도화(Trend·Direction·변곡점 분리 모델링)와 인과 구조 분석을 병렬로 진행했고, 저는 **인과 구조 분석 트랙**을 맡아 방법 설계부터 시각화, 현업 검증까지 진행했습니다."
            }
          ]
        },
        {
          "title": "모델 설계",
          "heading": "모델 설계: 보이지 않는 원인까지 감안하기",
          "blocks": [
            {
              "list": [
                "**LPCMCI 선택:** DRAM 가격에 영향을 주는 원인을 모두 관측할 수 없으므로, 숨은 공통 원인을 허용하는 LPCMCI로 인과 충분성 가정을 완화했습니다.",
                "**pc_alpha = 0.1:** 너무 낮추면 허위 상관을 막아 줄 조건 변수가 먼저 탈락해 오히려 거짓 양성이 늘어나는 점을 간선 수 비교로 확인하고 정했습니다.",
                "**20분기 sliding window:** 약 4년 주기의 가격 사이클과 최소 표본 수를 함께 만족하는 5년 창으로, 시기마다 달라지는 인과 구조를 추적했습니다.",
                "**유의성 기준 보완:** MCI 단계의 p-value만 보지 않고, PC 단계에서 부모 후보로 살아남은 간선만 인정해 공통 원인에 의한 허위 연결을 걸렀습니다."
              ]
            }
          ]
        },
        {
          "title": "Impact Score",
          "heading": "Impact Score: 방향이 아니라 ‘견인’을 읽기",
          "blocks": [
            {
              "p": "인과계수만으로는 “공급과 가격은 반대로 움직인다”까지만 말할 수 있었습니다. 그 분기에 공급이 실제로 **가격을 끌어올렸는지 끌어내렸는지**는 알 수 없었습니다."
            },
            {
              "quote": "Impact Score = 인과강도 × Z(원인 변수의 t−lag 시점 변화량)"
            },
            {
              "list": [
                "SVAR의 역사적 분해(Historical Decomposition)를 차용하되, LPCMCI가 검증한 인과 구조 위에서만 분해했습니다.",
                "정규화를 전체 기간이 아니라 **윈도우 안에서** 해, 국면이 바뀌는 시점에 가장 크게 작용한 요인이 드러나도록 했습니다.",
                "상승 견인과 하락 견인을 **따로 합산**해, 카테고리끼리 상쇄되어 한 방향만 남던 문제를 없앴습니다."
              ]
            },
            {
              "p": "예를 들어 2018 Q1–2022 Q4 창에서 재고는 인과강도 −0.661, 3분기 전 변화량의 Z값 +1.03으로 Impact Score −0.674, 즉 **재고 증가가 가격 하락을 견인**한 것으로 읽힙니다."
            }
          ]
        },
        {
          "title": "현업 검증",
          "heading": "현업 검증: 분기별 방향 일치율 약 70%",
          "blocks": [
            {
              "p": "현업이 정리한 분기별 답지(수요·재고·거시 중 무엇이 가격을 움직였는가)와 카테고리별 Impact Score를 나란히 놓고 비교했습니다. 신호가 잡힌 분기 중 **약 70%에서 견인 방향이 현업 판단과 일치**했고, 2022 Q3–2023 Q1 급락기에는 재고·거시 요인이 모두 하락 견인으로 잡혔습니다."
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/sk-hynix-phase-2/expert-agreement.webp",
                  "width": 2048,
                  "height": 1661,
                  "alt": "2020 Q1부터 2024 Q1까지 분기별 ASP 변화율, 현업 답지, 수요·공급·재고·거시 카테고리의 Impact Score를 나열한 표. 방향이 맞은 칸이 갈색으로 강조되어 있다.",
                  "caption": "현업 답지와 카테고리별 Impact Score 비교. 갈색 칸이 방향을 맞춘 경우입니다."
                }
              ]
            },
            {
              "p": "수요와 공급을 나눠 보면 수요는 꾸준히 유지되는 반면 공급 변화가 가격 등락을 이끄는 **공급 견인** 구조로 나타났습니다."
            }
          ]
        },
        {
          "title": "구조 변화와 다음 단계",
          "heading": "구조 변화 탐지와 다음 단계",
          "blocks": [
            {
              "p": "윈도우마다 DRAM 가격으로 들어오는 간선 집합의 **Jaccard 유사도**를 계산해 인과 구조가 얼마나 바뀌었는지 수치화했습니다. 상승에서 하락으로 넘어가는 시기에 유사도가 0에 가까워져 구조 변화를 확인했고, 2024년 이후 변화가 계속되는 것은 기존 변수로 설명되지 않는 AI 수요 같은 새 요인을 시사했습니다."
            },
            {
              "list": [
                "**한계:** Impact Score는 영향의 방향과 크기이지, “A가 1% 늘면 가격이 몇 % 내린다”는 효과 크기는 아닙니다.",
                "**다음 단계:** 인과 그래프로 확정된 부모 변수만으로 회귀해 정량 기여도를 산출하고, 예측 모델과 연결합니다.",
                "**데이터 진단:** 시차 상관, 노이즈 정규성, 선형성 검정 결과 비선형성이 강해 GPDC·CMIknn 같은 비선형 독립성 검정을 다음 후보로 정리했습니다."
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
      "title": "Impactive-ai 인과 분석 솔루션 기획 및 개발",
      "summary": "Impact Score를 원자재 가격 예측 서비스의 인과분석 차트로 구현",
      "detailRole": "계산 로직 · 차트 화면",
      "skills": [
        "제약 기반 인과탐색",
        "Impact Score"
      ],
      "domain": "원자재 가격 예측 서비스",
      "source": {
        "label": "Product",
        "title": "Deepflow Materials",
        "venue": "Impactive AI 원자재 가격 예측 서비스"
      },
      "hero": {
        "src": "./assets/projects/impactive-ai/causal-chart.webp",
        "width": 938,
        "height": 1108,
        "alt": "Deepflow Materials 소개 페이지의 '상세 분석 제공' 섹션. 위쪽 차트는 2024년 월별 가격 추이와 요인 구성을, 아래쪽 차트는 공급·수요·거시·재고·지수·환율·기타 요인의 Impact Score를 양수와 음수로 나눠 쌓은 막대로 보여준다. 6M·1Y·2Y 기간 선택이 있다.",
        "caption": "Deepflow Materials의 인과분석 차트. 아래 막대가 월별 요인별 Impact Score입니다."
      },
      "sections": [
        {
          "title": "서비스 소개",
          "heading": "서비스 소개: 원자재 구매 기업을 위한 가격 예측",
          "blocks": [
            {
              "p": "Deepflow Materials는 철강, 비철금속, 에너지, 화학, 농산물 가격을 6–12개월 앞까지 예측해 구매 담당자의 의사결정을 돕는 Impactive AI의 서비스입니다. 예측값만으로는 “왜 오르는가”에 답할 수 없어, 가격을 움직인 요인을 함께 보여 줄 장치가 필요했습니다."
            }
          ]
        },
        {
          "title": "구현한 기능",
          "heading": "구현한 기능: 요인별 Impact Score 차트",
          "blocks": [
            {
              "p": "서비스의 ‘상세 분석’ 화면에 들어간 **인과분석 차트**의 계산 로직과 차트 화면을 맡았습니다. 제약 기반 인과탐색으로 찾은 인과 구조 위에서 요인별 Impact Score를 계산하고, 이를 시각화했습니다. 매월 가격을 끌어올린 요인과 끌어내린 요인을 공급·수요·거시·재고·지수·환율·기타로 묶어 0을 기준으로 위아래에 쌓아 보여 줍니다."
            },
            {
              "list": [
                "**상승·하락 분리:** 요인이 서로 상쇄되지 않도록 견인 방향별로 따로 쌓았습니다.",
                "**가격과 나란히:** 위쪽 가격 추이와 같은 시간축에 두어 어느 달에 무엇이 작용했는지 바로 읽히도록 했습니다.",
                "**기간 선택:** 6개월·1년·2년 범위로 볼 수 있습니다."
              ]
            }
          ]
        },
        {
          "title": "연구에서 제품으로",
          "heading": "연구에서 제품으로",
          "blocks": [
            {
              "p": "Impact Score는 SK 하이닉스 2차 PoC에서 DRAM 가격의 상승·하락 견인 요인을 설명하려고 설계한 지표입니다. 이를 원자재 전반으로 넓혀, 컨설팅 보고서에서만 보던 분석을 **고객이 매달 직접 확인하는 제품 기능**으로 옮겼습니다."
            }
          ]
        }
      ],
      "links": [
        {
          "label": "서비스 페이지 보기",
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
      "title": "H-밀란 축구팀 소속",
      "summary": ""
    },
    "sk-hynix-phase-1": {
      "title": "SK 하이닉스 1차 PoC (Impactive AI 인턴)",
      "summary": "인과분석으로 DRAM 가격 급변의 선행 변수를 찾은 1차 PoC",
      "detailRole": "인과분석 설계 · 시각화",
      "skills": [
        "PCMCI",
        "ParCorr",
        "Python"
      ],
      "domain": "반도체 · DRAM 가격",
      "source": {
        "label": "Client",
        "title": "SK 하이닉스",
        "venue": "Impactive AI 데이터사이언스팀 · DRAM ASP 분기 데이터"
      },
      "hero": {
        "src": "./assets/projects/sk-hynix-phase-1/framework.webp",
        "width": 1764,
        "height": 410,
        "alt": "목표에서 출발해 인과분석과 상관분석으로 변수를 걸러 모델링하고, xAI 분석과 도메인 피드백으로 최적 변수 집합을 확정하는 3단계 흐름도",
        "caption": "인과분석 기반 변수 선정 프레임워크: 데이터 분석 → 모델링 → 최종 변수 확정."
      },
      "sections": [
        {
          "title": "과제",
          "heading": "과제: DRAM 가격 급변을 미리 알려주는 변수 찾기",
          "blocks": [
            {
              "p": "SK 하이닉스는 분기 DRAM 평균판매가격(ASP) 예측을 위해 두 가지를 요청했습니다. 하나는 ML/DL 기반 최적 모델 탐색, 다른 하나는 **인과분석 기반의 시점별 변수 선정**입니다. 목표는 다음 분기(M+3) 예측 오차율 10% 이내, 그리고 시점별 변수 선정 논리가 **현업의 공감**을 얻는 것이었습니다."
            },
            {
              "p": "저는 인과분석 파트를 맡아 분석 방법론을 설계하고, 결과를 현업이 바로 읽을 수 있도록 **시각화 형식까지 직접 제안하고 제작**했습니다."
            },
            {
              "list": [
                "**리스크 감지 변수:** 인과분석으로 찾은, 가격 급변에 앞서 움직이는 변수",
                "**예측 성능 변수:** xAI(Integrated Gradients)로 찾은, 예측 정확도에 기여하는 변수",
                "**최종 변수:** 두 분석과 도메인 피드백을 합쳐 확정한 모델 입력 변수"
              ]
            }
          ]
        },
        {
          "title": "분석 방법",
          "heading": "분석 방법: 인과계수와 상관계수로 ‘쓸만한’ 변수 거르기",
          "blocks": [
            {
              "list": [
                "**PCMCI**(조건부 독립성 검정, ParCorr)로 DRAM ASP에 선행 영향을 주는 변수와 그 **시차·인과계수**를 추정했습니다.",
                "상관분석을 병행해 인과계수와 회귀계수의 **부호가 같은 변수만** 남겼습니다.",
                "같은 부호의 시차가 여러 개면 **인과계수가 가장 큰 시차**를 선택했습니다."
              ]
            },
            {
              "p": "이 기준으로 세 가지 관점의 분석을 수행했습니다: 특정 예측 시점 기준의 **시점별 분석**, 가격이 꺾인 지점의 **변곡점 분석**, 과거 급등·급락 구간을 비교하는 **구간 분석**."
            }
          ]
        },
        {
          "title": "시점별 분석",
          "heading": "시점별 분석: 2022 Q4 예측 시점의 선행 변수",
          "blocks": [
            {
              "p": "2017 Q4–2022 Q3 데이터로 2022 Q4 가격을 앞두고 유의한 변수를 찾았습니다. 재고 총량(−0.86)과 분기 업계 재고 가치(−0.86) 같은 **공급 과잉 신호**와 DRAM 매출 같은 **수요 위축 신호**가 함께 나타나, 급락 구조를 예상할 수 있었습니다."
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/sk-hynix-phase-1/point-in-time-2022q4.webp",
                  "width": 1914,
                  "height": 682,
                  "alt": "2021 Q4부터 2022 Q2까지 시점별로 DRAM ASP에 영향을 준 변수와 인과계수를 배치한 타임라인. 빨간색은 양의 관계, 파란색은 음의 관계.",
                  "caption": "시점별 선행 변수 타임라인. 빨강은 양(+), 파랑은 음(−)의 인과 관계입니다."
                }
              ]
            }
          ]
        },
        {
          "title": "변곡점 분석",
          "heading": "변곡점 분석: 2022 Q3 급락 직전의 신호",
          "blocks": [
            {
              "figures": [
                {
                  "src": "./assets/projects/sk-hynix-phase-1/dram-asp-downturn.webp",
                  "width": 1484,
                  "height": 384,
                  "alt": "2020 Q1부터 2024 Q3까지의 DRAM ASP 추이. 2022 Q2부터 2023 Q2까지 하락 구간이 음영으로 표시되어 있다.",
                  "caption": "DRAM ASP와 2022–2023 하락 구간."
                }
              ]
            },
            {
              "p": "가격이 꺾인 2022 Q3을 기준으로, 그 전에 움직인 원인 변수를 수요와 공급으로 나눠 해석했습니다. 예를 들어 DRAM 시장 매출은 2022 Q1을 정점으로 하락 전환하며 가격 하락을 한 분기 앞서 예고했습니다."
            },
            {
              "chart": {
                "type": "bars",
                "title": "2022 Q3 급락의 주요 원인 변수",
                "tag": "|인과계수|",
                "rowLabel": "변수",
                "valueLabel": "인과계수 크기",
                "detailLabel": "구분 · 시차 · 방향",
                "max": 1,
                "groups": [
                  {
                    "label": "DRAM 시장 매출",
                    "values": [
                      0.79
                    ],
                    "detail": "수요 · t−1 · +"
                  },
                  {
                    "label": "전 세계 DRAM 공급량",
                    "values": [
                      0.74
                    ],
                    "detail": "공급 · t−3 · −"
                  },
                  {
                    "label": "데스크톱 PC 비트 수요",
                    "values": [
                      0.64
                    ],
                    "detail": "수요 · t−1 · +"
                  },
                  {
                    "label": "MCU 재고일수",
                    "values": [
                      0.61
                    ],
                    "detail": "공급 · t−3 · −"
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
                  "alt": "DRAM ASP와 DRAM 매출을 함께 그린 분기별 추이. 매출이 2022 Q1 이후 꺾이고 ASP가 뒤따라 하락하며, 인과계수 +0.79가 표시되어 있다.",
                  "caption": "DRAM 매출(주황)이 먼저 꺾이고 ASP(파랑)가 뒤따릅니다. 인과계수 +0.79."
                },
                {
                  "src": "./assets/projects/sk-hynix-phase-1/causal-graph-2022q3.webp",
                  "width": 1746,
                  "height": 1174,
                  "alt": "ASP, 데스크톱 PC 비트 수요, IDM 재고, 업계 영업이익, 전 세계 공급량 사이의 t−3부터 t까지 시차별 인과 그래프. 선 색은 ParCorr 통계량의 부호와 크기를 나타낸다.",
                  "caption": "2022 Q3 시점의 시차별 인과 그래프 (PCMCI, ParCorr)."
                }
              ]
            }
          ]
        },
        {
          "title": "구간 분석",
          "heading": "구간 분석: 급등·급락을 일으키는 변수",
          "blocks": [
            {
              "p": "과거 급등 구간(2016 Q4–2017 Q2, 2023 Q4–2024 Q2)과 급락 구간(2019 Q1–Q3, 2022 Q3–2023 Q1)에서 변수의 등장 빈도를 집계했습니다. **해당 구간 분석 시점의 40% 이상에서 선택**되고, **다른 구간보다 20%p 이상 자주 등장**한 변수만 급등·급락 요인으로 정의했습니다."
            },
            {
              "figures": [
                {
                  "src": "./assets/projects/sk-hynix-phase-1/surge-drivers.webp",
                  "width": 2048,
                  "height": 720,
                  "alt": "t−3부터 t−1까지 급등 요인 변수와 평균 인과계수를 배치한 타임라인. IDM 재고(0.73), 최종 소비자 지출(0.72), 업계 영업이익(0.69) 등이 t−1에 위치한다.",
                  "caption": "급등 요인 변수와 평균 인과계수. 재고 감소와 최종 소비 지출 증가가 한 분기 앞서 나타납니다."
                }
              ]
            },
            {
              "p": "급락 구간에서는 생산량 기반 공급(0.75), 전체 DRAM 출하량 같은 **공급 확대 변수**가 2–3분기 앞서 반복적으로 나타났습니다."
            }
          ]
        }
      ]
    },
    "sk-siltron": {
      "title": "SK 실트론 프로젝트 PoC",
      "summary": "인과분석으로 1,500여 개 변수 중 웨이퍼 수요를 앞서 움직이는 변수 선별",
      "detailRole": "인과분석 설계 · 변수 선정",
      "skills": [
        "PCMCI+",
        "PCMCI",
        "Elastic Net",
        "LightGBM"
      ],
      "domain": "반도체 웨이퍼 · 수요 예측",
      "source": {
        "label": "Client",
        "title": "SK 실트론",
        "venue": "Impactive AI 데이터사이언스팀 · 월별 웨이퍼 수요량"
      },
      "hero": {
        "src": "./assets/projects/sk-hynix-phase-1/framework.webp",
        "width": 1764,
        "height": 410,
        "alt": "목표에서 출발해 인과분석과 상관분석으로 변수를 걸러 모델링하고, xAI 분석과 도메인 피드백으로 최적 변수 집합을 확정하는 3단계 흐름도",
        "caption": "SK 하이닉스 PoC와 같은 인과분석 기반 변수 선정 프레임워크를 웨이퍼 수요에 적용했습니다."
      },
      "sections": [
        {
          "title": "과제",
          "heading": "과제: 변수 1,565개, 표본 123개",
          "blocks": [
            {
              "p": "SK 실트론의 월별 웨이퍼 수요량을 1–3개월 앞서 예측하기 위해, 반도체 출하·매출, 경제·산업 지표, 고객사 투입량, 기업 재무 등 **1,565개 변수** 중 수요 변화에 앞서 움직이는 변수를 찾는 과제였습니다. 이 프로젝트는 SK 하이닉스 PoC에서 다듬은 인과분석 방법론을 **고객에게 설명하고 실제 데이터에 적용해 보이는** 스터디 성격의 PoC였고, 고객사는 이를 자사 데이터에 직접 적용하는 방안을 검토했습니다."
            },
            {
              "p": "결측을 분석한 결과 변수 풀이 충분해지는 시점이 2015년이어서, 실제 분석은 **월별 표본 123개**로 진행해야 했습니다."
            }
          ]
        },
        {
          "title": "알고리즘 선정",
          "heading": "알고리즘 선정: 적은 표본, 많은 변수, 비선형",
          "blocks": [
            {
              "p": "세 가지 제약에 맞춰 인과탐색 알고리즘을 비교했습니다."
            },
            {
              "list": [
                "**적은 표본에서의 구조 식별:** 123개 표본으로도 구조를 추정할 수 있는가",
                "**고차원 과적합 방지:** 변수가 표본보다 훨씬 많아도 안정적인가",
                "**비선형 탐지:** 비선형 관계를 잡을 수 있는가"
              ]
            },
            {
              "p": "Granger 인과는 조건부 독립성을 엄밀히 다루지 않아 허위 인과가 많고 자기상관에 약하며, VARLiNGAM·DYNOTEARS는 비선형 탐지가 어렵습니다. PC 단계로 후보를 줄이고 MCI 단계로 검증하는 **PCMCI·PCMCI+**가 세 조건에 가장 강건해 이를 선택했습니다."
            }
          ]
        },
        {
          "title": "변수 선정",
          "heading": "변수 선정: 상관분석으로 거르고 인과분석으로 확정",
          "blocks": [
            {
              "list": [
                "**상관분석:** Pearson(선형)과 상호정보량(비선형)으로 관계를 보고, Elastic Net으로 정보가 겹치는 변수를 정리해 **136개**로 줄였습니다.",
                "**인과분석:** PCMCI·PCMCI+로 각 변수의 인과계수와 선행 시차를 추정했습니다.",
                "**선정 규칙:** 인과계수와 상관계수의 부호가 같은 변수만 남기고, 같은 부호의 시차가 여럿이면 가장 최근 시차를 택했습니다."
              ]
            }
          ]
        },
        {
          "title": "검증 결과",
          "heading": "검증 결과: PCMCI+ 변수로 오차 7.1% → 3.8%",
          "blocks": [
            {
              "p": "같은 LightGBM 모델에 변수 집합만 바꿔 넣고, 2024.03–2025.02를 1개월씩 밀며 1–3개월 후를 예측하는 10개 구간에서 오차를 비교했습니다."
            },
            {
              "chart": {
                "type": "bars",
                "title": "변수 집합별 예측 오차",
                "tag": "MAPE · 낮을수록 좋음",
                "rowLabel": "변수 집합",
                "valueLabel": "MAPE",
                "max": 8,
                "format": "percent",
                "groups": [
                  {
                    "label": "전체 변수",
                    "values": [
                      7.1
                    ]
                  },
                  {
                    "label": "상관관계 기반",
                    "values": [
                      5.5
                    ]
                  },
                  {
                    "label": "PCMCI (선형)",
                    "values": [
                      5.0
                    ]
                  },
                  {
                    "label": "Granger 기반",
                    "values": [
                      4.7
                    ]
                  },
                  {
                    "label": "PCMCI (비선형)",
                    "values": [
                      4.5
                    ]
                  },
                  {
                    "label": "PCMCI+ (비선형)",
                    "values": [
                      4.3
                    ]
                  },
                  {
                    "label": "PCMCI+ (선형)",
                    "values": [
                      3.8
                    ],
                    "emphasis": true
                  }
                ]
              }
            },
            {
              "p": "**PCMCI+ 선형 검정**으로 고른 38개 변수가 가장 낮은 오차를 냈습니다. 표본이 적고 차원이 클 때는 비선형 검정보다 선형 검정의 검정력이 더 안정적이라는 선행 연구와도 맞는 결과입니다."
            },
            {
              "list": [
                "**반도체 제품군 24개:** 디스플레이, 이미지 센서, NOR 플래시 등 품목·지역별 출하와 매출",
                "**고객사 투입량 8개:** 300mm 웨이퍼 고객사별 투입량",
                "**경제·산업 지표 5개, 기업 재무 1개:** 장비 구매액, 미국 경기선행지수 등"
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
