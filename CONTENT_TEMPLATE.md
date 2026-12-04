# 상세 페이지 콘텐츠 템플릿

모든 상세 페이지(`detail.html?id=...`)는 같은 아티클 템플릿으로 그려집니다.
날짜·분류·상하위 관계는 `entries.js`, 글은 `locales/ko.js`·`locales/en.js`의 `entries[id]`에 적습니다.
비어 있는 필드는 화면에 나오지 않습니다.

## 머리 부분

| 필드 | 화면 위치 | 예시 |
|---|---|---|
| `title` | 큰 제목 (목록에도 같은 제목) | `"한국데이터사이언스학회 우수논문상"` |
| `summary` | 제목 아래 한 줄 (목록 요약과 공용) | `""` |
| `detailRole` | ROLE (상세 페이지 전용, 없으면 `role`) | `"제1저자 · 전 과정"` |
| `skills` | METHODS | `["LPCMCI", "Tigramite"]` |
| `domain` | DOMAIN | `"원자재 시계열"` |
| PERIOD | `entries.js`의 `startDate`·`endDate`·`ongoing`에서 자동 | `2026.01 – 06` |
| `source` | 라벨 + 제목 + 부가 정보 한 블록 | 아래 참고 |
| `hero` | 대표 그림 (Figure 1) | 아래 `figures` 항목과 같은 형식 |
| `overviewTitle` | 목차 첫 항목 이름 (기본 "개요") | `"개요 및 프레임워크"` |
| `links` | 목차 아래 링크, 모바일은 본문 끝 버튼 | `[{ "label": "논문 PDF 보기", "url": "./assets/..." }]` |

`source`는 종류에 맞게 라벨만 바꿔 씁니다.

```json
{ "label": "Paper",       "title": "논문 정식 제목", "venue": "학회명 · 제1저자" }
{ "label": "Competition", "title": "대회명",         "venue": "주최 · 2025.11 · 최우수상" }
{ "label": "Client",      "title": "SK 하이닉스",    "venue": "Impactive AI 인턴십 · PoC" }
```

## 본문 섹션

`sections` 배열의 순서대로 `1.`, `2.` 번호가 붙고 왼쪽 목차에 `title`이 나옵니다.
섹션이 하나뿐이면 번호를 붙이지 않습니다.

```json
{
  "title": "문제 정의",
  "heading": "문제 정의: 왜 기존 통계량만으로는 부족한가",
  "blocks": [
    { "p": "문단. **굵게**, ==주황 강조==, `코드` 표기를 쓸 수 있습니다." },
    { "list": ["목록 항목", "목록 항목"] },
    { "quote": "인용이나 핵심 한 문장" },
    { "chart": { } },
    { "gallery": [ { "src": "", "width": 1, "height": 1, "alt": "" } ] },
    { "figures": [ { "src": "", "width": 16, "height": 9, "caption": "그림 설명" } ] }
  ]
}
```

- `figures`의 `src`를 비워 두면 같은 비율의 "이미지 준비 중" 칸이 자리를 잡습니다. 파일이 생기면 `src`만 채우면 됩니다.
- `gallery`는 이미지 여러 장을 2열 격자로 놓습니다. 항목 형식은 `figures`와 같습니다.
- `chart`는 두 형식입니다.
  - 여러 방식 비교: `series`(방식 이름, 강조할 하나에 `"emphasis": true`) + `groups`(지표별 `values`)
  - 단일 막대: `"type": "bars"` + `groups`(`label`, `values: [값]`, 선택 `detail`)
  - 공통: `title`, `tag`(오른쪽 위 작은 표시), `max`, `format`(`"percent"`면 % 표기)

## 섹션 구성 예시

| 종류 | 추천 섹션 |
|---|---|
| 논문 | 문제 정의 → 제안 방법론 → 실증 결과 |
| 대회 수상 | 대회 개요 → 문제와 아이디어 → 맡은 역할 → 결과 |
| 프로젝트 | 배경 → 수행 내용 → 성과 → 배운 점 |
| 활동 | 활동 소개 → 맡은 역할 → 기억에 남는 일 |
