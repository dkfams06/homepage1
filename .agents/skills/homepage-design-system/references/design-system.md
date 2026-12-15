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
| `--color-negative` | `#D32F2F` | 몽타주 red를 어둡게 | 입력 오류 테두리와 오류 문구 |
| `--color-positive` | `#0F7A30` | 몽타주 green을 어둡게 | 완료·성공 문구 |

Contrast anchors: ink on bg 약 17.9:1, ink-muted on bg 약 6.9:1, white on brand 약 8.4:1, negative on bg 약 5.0:1, positive on bg 약 5.5:1. 몽타주 원래 값(`#FF4242` 3.4:1, `#00BF40` 2.5:1)은 작은 글자 대비가 모자라 쓰지 않는다. `ink-subtle`은 12px 이상 보조 정보에만 쓴다.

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

## Layout

- 최대 콘텐츠 폭 1280px, 좌우 여백은 반응형으로 넉넉하게.
- `bg`와 `bg-alt`를 번갈아 섹션 리듬을 만든다. 장식용 배경 이미지나 그라데이션은 쓰지 않는다.
- 섹션 제목 위에 영문 키커를 두지 않는다. 섹션은 H2 제목과 짧은 설명으로 시작한다.
- 목록에 장식용 번호(01, 02)를 붙이지 않는다. 순서가 의미 있는 절차(Process)에만 숫자를 쓴다.

## Components

부품마다 쓰는 토큰 조합이다. 새 화면을 만들 때 조합을 새로 짜지 말고 이 표의 부품을 가져다 쓴다. 표에 없는 부품이 필요하면 `src/components/ui`에 만들고 이 표에 한 줄 추가한다.

### 레이아웃 부품

| 부품 | 파일 | 조합 |
| --- | --- | --- |
| `Container` | `ui/Section.tsx` | 최대 폭 1280, 좌우 `px-6` → `md:px-10` |
| `Section` | `ui/Section.tsx` | `tone`: `base`(`bg-bg`) · `alt`(`bg-bg-alt`) · `surface`(`bg-surface`), 상하 `py-20` → `md:py-28` → `lg:py-32` |
| `SectionHeading` | `ui/Section.tsx` | H2 `text-title2` → `sm:text-display3` → `md:text-display2`, 700. 설명 `text-body2-reading text-ink-muted`, 최대 46자 폭 |
| `PageHero` | `ui/PageHero.tsx` | 배경 `bg-bg-alt`. H1 `text-display3` → `sm:text-display2` → `lg:text-display1`, 700. 설명 `text-body2-reading` → `md:text-body1-reading`, `text-ink-muted` |

### 버튼

`CtaLink`(링크)와 `InquiryButton`(상담 패널 열기)은 같은 `ctaClass(variant)`를 쓴다. 파일: `ui/Button.tsx`, `ui/InquiryButton.tsx`.

| variant | 조합 | 쓰는 곳 |
| --- | --- | --- |
| `primary` | `bg-brand` 채움, 글자 흰색 `text-label1`, 안쪽 여백 `px-7 py-3.5`, hover `bg-brand-strong`, 라운드 없음 | 섹션에서 가장 중요한 동작 하나 |
| `secondary` | 테두리 `border-ink/25`, 글자 `text-ink text-label1`, hover 테두리 `ink/60` + 배경 `ink/5` | primary 옆 대안 동작 |
| `quiet` | 밑줄 `border-b border-brand/40`, 글자 `text-brand text-label1` | 본문 안 이동 링크, "더 보기" |

- 원형 아이콘 버튼: `size-11`(44px 터치 영역), `rounded-full`, `border border-line bg-bg`. 플로팅 상담 버튼만 `bg-brand text-white`.
- 아이콘만 있는 버튼은 반드시 `aria-label`을 사전 문구로 단다.

### 입력과 상태

입력 부품은 `ui/Form.tsx`만 쓴다. 몽타주 TextField 패턴대로 라벨, 입력, 도움말·오류 문구를 한 부품에 묶었다. 페이지 안에서 `<input>`에 클래스를 직접 짜지 않는다.

| 부품 | 쓰는 곳 |
| --- | --- |
| `TextField` | 한 줄 입력(이름, 연락처) |
| `TextArea` | 여러 줄 입력(문의 내용), 기본 3줄, 크기 조절 없음 |
| `Select` | 하나 고르기(관심 시술). `placeholder`가 빈 첫 항목이 된다 |
| `Checkbox` | 동의 항목. 설명 안에 링크를 넣을 수 있다 |
| `ChoiceChips` | 몇 개 안 되는 선택지 중 하나(상담 방식) |

공통 규칙:

- 상태: 기본 `border-line-strong` · 포커스 `border-brand`와 전역 포커스 링 · 오류 `border-negative`와 `aria-invalid` · 비활성 `bg-bg-alt`, 글자 `ink-subtle`.
- 입력 높이 `h-12`, 글자 `text-label1`, placeholder `text-ink-subtle`, 라운드 없음.
- 라벨은 `text-label2 text-ink-muted`. `size="sm"`(하단 상담 바처럼 가로로 좁게 놓을 때)은 `text-caption1`. 선택 항목은 `optionalLabel`로 "(선택)"을 붙인다.
- `help`와 `error` 문구는 `text-caption1`, `aria-describedby`로 입력과 연결된다. placeholder를 라벨이나 도움말 대신 쓰지 않는다.
- 비활성 제출 버튼: `ctaClass("primary")`에 `disabled:bg-line-strong disabled:text-ink-muted`. 투명도로 흐리게 하지 않는다.
- 안내·완료 메시지: `border-l-2 border-brand bg-bg-alt p-4 text-label1-reading`, `role="status"`.
- 칩(전문 분야, 고민 항목): `border border-line-strong/60 px-3 py-1.5 text-caption1`(작게) 또는 `px-4 py-2 text-label1`(상세 페이지), `text-ink-muted`, 라운드 없음.

### 아이콘

- 아이콘은 `ui/icons.ts`에서만 가져온다. 다른 파일에서 `react-icons`를 직접 import하면 lint 오류가 난다.
- 화면 아이콘은 Feather(`Fi*`) 한 세트만 쓴다. 닫기, 화살표, 재생·정지, 전화 등.
- 서비스 로고(카카오톡, 네이버, 인스타그램, WhatsApp)만 Simple Icons(`Si*`)를 쓴다. 공식 모양을 바꾸지 않는다.
- 크기는 `iconSize.sm`(16) · `md`(20) · `lg`(24)만 쓴다. 아이콘만 있는 버튼은 `aria-label`을 달고 아이콘에는 `aria-hidden`을 준다.
- `×`, `→` 같은 글자를 아이콘 대신 쓰지 않는다. 필요한 아이콘이 없으면 Feather에서 골라 `ui/icons.ts`에 추가한다.

### 카드와 이미지

- 카드 그리드: 바깥 `border border-line bg-line`, 칸 사이 `gap-px`로 1px 선을 만든다(`Differences`). 카드 하나는 `bg-bg` 또는 `bg-surface`, 그림자 없음.
- 이미지: `ImageFrame`·`AssetImage`만 쓴다. 비율을 지정하고 `object-cover`, 빈 상태 배경은 `bg-bg-alt`. 라운드 없음.

## Elevation & Shapes

### 높이 단계

| 단계 | 요소 | 처리 |
| --- | --- | --- |
| 0 평면 | 섹션, 카드, 이미지, 칩 | 그림자 없음. `border-line`으로 구분 |
| 1 고정 바 | 하단 상담 바(`InquiryBar`, `MobileCtaBar`) | 그림자 없음. `border-t border-line bg-bg/95 backdrop-blur-sm`, `z-20`·`z-30` |
| 2 펼침 메뉴 | 헤더 드롭다운 | `border border-line bg-surface shadow-lg` |
| 3 패널·다이얼로그 | 빠른 상담 패널, 의료진 프로필, 관리자 다이얼로그 | `shadow-xl` 이상, 뒤 배경 `bg-ink/40`, `z-50` |

- 예외: 전후 비교 슬라이더 손잡이는 사진 위에서 보여야 하므로 `shadow-md`·`shadow-lg`를 쓴다.
- 이 표에 없는 곳에 그림자를 넣지 않는다. 카드를 띄워 보이게 하려는 그림자는 장식이다.

### 라운드

- 공개 사이트는 직각이 기본이다. 버튼, 입력창, 카드, 칩, 이미지에 라운드를 주지 않는다.
- `rounded-full`은 원형 아이콘 버튼, 히어로 영상 정지 버튼 같은 알약형 컨트롤, 상태 배지에만 쓴다.
- 관리자 화면(`/admin`)은 도구 화면이라 별도 기준을 쓴다: 입력·버튼 `rounded-lg`, 카드·다이얼로그 `rounded-xl`. 이 기준을 공개 사이트로 가져오지 않는다.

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

## Iteration guide

에이전트가 화면을 고칠 때 따르는 순서다.

1. `src/components/ui`와 위 Components 표에서 쓸 부품을 먼저 찾는다. 없으면 `ui`에 토큰만 써서 만들고 표에 추가한다.
2. 섹션을 추가할 때는 배경 단계(`base`, `alt`, `surface`)부터 정한다. 바로 앞 섹션과 같은 톤을 이어 붙이지 않는다.
3. 그다음 `SectionHeading`(제목과 설명), 내용, 동작 순서로 채운다. primary 버튼은 그 섹션에 하나만 둔다.
4. 한 번에 부품 하나씩 고친다. 여러 부품을 한꺼번에 바꾸면 무엇이 화면을 깨뜨렸는지 찾기 어렵다.
5. 토큰 값을 바꾸면 `src/app/globals.css`와 이 문서의 표를 같은 변경에서 함께 고친다.
6. 화면은 데스크톱(1280 이상)과 모바일(375), `ko`와 가장 긴 언어(`en`), 중국어 글꼴(`zh`)에서 확인한다.
7. Known gaps에 적힌 패턴은 본보기로 삼지 않는다. 해결한 항목은 그 변경에서 이 목록에서 지운다.

## Known gaps

아직 이 문서 기준에 맞지 않는 부분이다. 코드에 있다고 해서 따라 하지 않는다.

- 이미지: `hero.png`와 일부 시술 이미지가 옛 브랜드(핑크 색감, 꽃 장식)다. 교체 전이다.
- 문구: 사전 문구는 아직 새 문구 규칙 전이다. "A가 아니라 B" 대비 문장, 셋씩 나열, 아무 병원에나 붙는 문구, "확정 후 안내" 자리 채움이 남아 있다.
- 사전 키: 메뉴의 영문 `label`과 대부분의 `kicker` 값은 화면에 쓰이지 않는다. 의료진 목록 메타 제목과 시술 사례 경로 표시는 아직 `kicker`를 읽는다.
- 하드코딩: `ImageFrame`의 빈 상태 문구 "Image Pending"이 사전에 없다.
- 입력창: 관리자 화면(`admin/RecordEditor`, `AdminList`)은 아직 `ui/Form.tsx`가 아니라 자체 `inputClass`를 쓴다.
- 그림자: 홈 내비게이션 드롭다운은 `shadow-sm`, 헤더 드롭다운은 `shadow-lg`다. 2단계 기준(`shadow-lg`)으로 맞춰야 한다. 의료진 프로필 다이얼로그는 그림자가 없고 뒤 배경이 `bg-ink/50`이라 3단계 기준과 다르다.
- 임의 px 값: `max-w-[1280px]`, `max-w-[440px]`, `max-w-[1100px]`, `w-[280px]` 등 폭 값이 클래스에 직접 적혀 있다.

## Review checklist

- 토큰 밖의 색·글자 크기·px 값이 없는가?
- 브랜드 색 채움 버튼이 섹션마다 하나 이하인가?
- 영문 키커, 장식 번호, 그라데이션, 장식 그림자, 세리프·기울임체가 없는가?
- 모든 문구가 현지화되었고 내부 링크가 언어 경로를 유지하는가?
- 제목 계층이 의미에 맞는가(페이지당 H1 하나)?
- 키보드와 터치로 모든 상호작용이 가능한가?
- 모션 감소 설정에서도 쓸 수 있는가?
- 의료 정보와 예시 이미지가 분명히 구분되는가?
