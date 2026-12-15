# LIAN design system reference

`AGENTS.md`의 Design rules가 우선한다. 이 문서는 그 규칙을 코드로 옮길 때 필요한 토큰 값과 점검 항목을 담는다.

## Design idea

깨끗한 흰 배경, 한 가지 파란 브랜드 색, Pretendard와 몽타주 타이포 체계로 정돈된 정보형 클리닉 사이트. 장식보다 정보의 순서와 읽기 편한 문장으로 신뢰를 만든다.

참고한 외부 시스템:

- 원티드 몽타주(montage-web, MIT): 타이포 체계, coolNeutral 회색 단계. 패키지는 설치하지 않고 값만 옮겼다.
- 당근 SEED(seed-design, Apache-2.0): 모바일 상호작용 패턴과 headless 동작 참고용.

## Color tokens

`src/app/globals.css`의 `@theme`에 정의한다. 컴포넌트는 Tailwind 클래스(`bg-brand`, `text-ink-muted` 등)로만 참조한다.

| Token | Value | Source | Use |
| --- | --- | --- | --- |
| `--color-bg` | `#FFFFFF` | common 100 | 기본 배경 |
| `--color-bg-alt` | `#F7F7F8` | coolNeutral 99 | 교차 섹션 배경 |
| `--color-surface` | `#FFFFFF` | common 100 | 카드, 입력창 |
| `--color-ink` | `#171719` | coolNeutral 10 | 본문, 제목 |
| `--color-ink-muted` | `#5A5C63` | coolNeutral 40 | 보조 문장 |
| `--color-ink-subtle` | `#70737C` | coolNeutral 50 | 캡션, 메타 정보 |
| `--color-line` | `#E1E2E4` | coolNeutral 96 | 기본 테두리, 구분선 |
| `--color-line-strong` | `#C2C4C8` | coolNeutral 90 | 강조 구분선, 입력창 테두리 |
| `--color-brand` | `#1746A2` | LIAN brand | 주요 버튼, 링크, 포커스 |
| `--color-brand-strong` | `#103478` | brand 진하게 | 주요 버튼 hover |
| `--color-brand-tint` | `#EDF2FA` | brand 옅게 | 선택 상태, 조용한 배지 |

Contrast anchors: ink on bg 약 17.9:1, ink-muted on bg 약 6.9:1, white on brand 약 8.4:1. `ink-subtle`은 12px 이상 보조 정보에만 쓴다.

## Typography

- Font: Pretendard JP(한국어·영어·일본어). 중국어는 `PingFang SC`, `Microsoft YaHei` 등 시스템 글꼴로 대체한다.
- Weights: 400, 500, 600, 700. 제목은 600 또는 700.
- 아래 토큰 외의 글자 크기(`text-sm`, `text-[14px]` 등)는 쓰지 않는다. Tailwind 기본 크기는 `@theme`에서 제거했다.
- 줄높이와 자간은 토큰에 포함되어 있다. `leading-*`, `tracking-*`를 덧붙이지 않는다.

몽타주 `packages/theme/src/theme/typography/index.ts` 값 그대로:

| Class | Size | Line height | Letter spacing | Use |
| --- | --- | --- | --- | --- |
| `text-display1` | 3.5rem (56) | 4.5rem | -0.0319em | 메인 히어로 제목(데스크톱) |
| `text-display2` | 2.5rem (40) | 3.25rem | -0.0282em | 페이지 H1 |
| `text-display3` | 2.25rem (36) | 3rem | -0.027em | 섹션 H2(데스크톱) |
| `text-title1` | 2rem (32) | 2.75rem | -0.0253em | 큰 H2 |
| `text-title2` | 1.75rem (28) | 2.375rem | -0.0236em | H2(모바일) |
| `text-title3` | 1.5rem (24) | 2rem | -0.023em | 카드 제목, 강조 숫자 |
| `text-heading1` | 1.375rem (22) | 1.875rem | -0.0194em | H3 |
| `text-heading2` | 1.25rem (20) | 1.75rem | -0.012em | H3, 다이얼로그 제목 |
| `text-headline1` | 1.125rem (18) | 1.625rem | -0.002em | 리드 문장 |
| `text-headline2` | 1.0625rem (17) | 1.5rem | 0em | 작은 리드 |
| `text-body1` | 1rem (16) | 1.5rem | 0.0057em | 본문 한 줄 |
| `text-body1-reading` | 1rem (16) | 1.625rem | 0.0057em | 긴 본문 |
| `text-body2` | 0.9375rem (15) | 1.375rem | 0.0096em | 보조 본문 |
| `text-body2-reading` | 0.9375rem (15) | 1.5rem | 0.0096em | 섹션 설명문 |
| `text-label1` | 0.875rem (14) | 1.25rem | 0.0145em | 버튼, 메뉴, 입력값 |
| `text-label1-reading` | 0.875rem (14) | 1.375rem | 0.0145em | 카드 설명문 |
| `text-label2` | 0.8125rem (13) | 1.125rem | 0.0194em | 작은 버튼, 배지 |
| `text-caption1` | 0.75rem (12) | 1rem | 0.0252em | 안내문, 메타 |
| `text-caption2` | 0.6875rem (11) | 0.875rem | 0.0311em | 법적 고지 |

## Layout and components

- 최대 콘텐츠 폭 1280px, 좌우 여백은 반응형으로 넉넉하게.
- `bg`와 `bg-alt`를 번갈아 섹션 리듬을 만든다. 장식용 배경 이미지나 그라데이션은 쓰지 않는다.
- 섹션 제목 위에 영문 키커를 두지 않는다. 섹션은 H2 제목과 짧은 설명으로 시작한다.
- 버튼 위계: `primary`(brand 채움) > `secondary`(테두리) > `quiet`(밑줄 링크). primary는 한 섹션에 하나.
- 카드는 테두리(`border-line`)로 구분하고 그림자는 쓰지 않는다. 다이얼로그·플로팅 버튼처럼 실제로 겹쳐 뜨는 요소만 그림자를 허용한다.
- 목록에 장식용 번호(01, 02)를 붙이지 않는다. 순서가 의미 있는 절차(Process)에만 숫자를 쓴다.

## Motion

- 등장 애니메이션을 기본으로 쓰지 않는다. 의미 있는 상태 변화(탭 전환, 아코디언 열림, 다이얼로그)에만 짧은 전환을 쓴다.
- 자동으로 움직이는 요소는 hover, focus, 터치, 사용자 요청 시 멈춘다.
- `prefers-reduced-motion`을 지키고 애니메이션 없이도 모든 기능이 동작해야 한다.

## Images

- 자연광, 중립적이고 깨끗한 색감, 실제 피부 질감. 핑크·크림 위주의 몽환적 색감과 꽃 장식은 쓰지 않는다.
- 이미지 안에 문구나 버튼을 넣지 않는다.
- 생성 인물을 실제 의료진, 환자, 후기 작성자, 직원으로 보이게 쓰지 않는다.
- 의료진, 시설, 자격, 후기, 전후 사진은 실제 동의받은 자료만 쓴다.

## Localization guardrails

- `/ko/...`, `/en/...`, `/zh/...`, `/ja/...` 경로를 유지한다.
- 문구는 네 언어 사전에 같은 변경에서 함께 추가한다.
- 메타데이터, 내비게이션, 폼 라벨, 검증·상태 문구, 접근성 라벨, 이미지 alt, 내부 URL을 모두 현지화한다.
- 언어별로 날짜, 숫자, 연락처 표기를 맞춘다.
- 텍스트가 130% 늘어나도 잘리지 않는지 확인한다.

## Review checklist

- 토큰 밖의 색·글자 크기·px 값이 없는가?
- 브랜드 색 채움 버튼이 섹션마다 하나 이하인가?
- 영문 키커, 장식 번호, 그라데이션, 장식 그림자, 세리프·기울임체가 없는가?
- 모든 문구가 현지화되었고 내부 링크가 언어 경로를 유지하는가?
- 제목 계층이 의미에 맞는가(페이지당 H1 하나)?
- 키보드와 터치로 모든 상호작용이 가능한가?
- 모션 감소 설정에서도 쓸 수 있는가?
- 의료 정보와 예시 이미지가 분명히 구분되는가?
