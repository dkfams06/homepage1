# LIAN design system reference

`AGENTS.md`의 Design rules가 우선한다. 이 문서는 그 규칙을 코드로 옮길 때 필요한 토큰 값과 점검 항목을 담는다.

## Design idea

국내 병원 홈페이지에서 흔히 쓰는 정보형 레이아웃을 따른다. 크림 바탕과 짙은 갈색 강조, 나눔바른고딕, 섹션 제목 위 Oswald 영문 이름표, 오른쪽 상담 아이콘 줄과 하단 빠른상담 바. 홈은 메인 비주얼 → 진료 바로가기 → 의료진 → 병원 특징 → 안전 시스템 → 오시는길·진료시간 순서이고, 사실이 없는 칸은 숨긴다. 화면을 `docs/intake.txt`의 사실로 채워 사람이 운영하는 병원으로 보이게 한다. 원칙은 `AGENTS.md`의 Design rules가 정한다.

부품 견본: `/ko/design-system`(검색 제외). 새 부품을 만들거나 토큰을 바꾸면 이 페이지에서 먼저 확인한다.

참고한 외부 자료:

- 원티드 몽타주(montage-web, MIT): 타이포 크기 체계, 폼 부품 패턴. 패키지는 설치하지 않고 값만 옮겼다.
- 당근 SEED(seed-design, Apache-2.0): 모바일 상호작용 패턴과 headless 동작 참고용.
- 국내 성형외과 사이트 4곳(에이징엘, 온리아이, 포도, 러블리안): 정보 배치, 고정 상담 장치, 영문 이름표. 배치만 참고하고 로고·문구·사진·색은 가져오지 않는다.

## Color tokens

`src/app/globals.css`의 `@theme`에 정의한다. 컴포넌트는 Tailwind 클래스(`bg-brand`, `text-ink-muted` 등)로만 참조한다.

| Token | Value | Use |
| --- | --- | --- |
| `--color-bg` | `#FBF8F3` | 기본 바탕(크림) |
| `--color-bg-alt` | `#F3ECE1` | 교차 섹션 바탕(짙은 크림) |
| `--color-surface` | `#FFFFFF` | 카드, 입력창, 패널. `bg-alt` 섹션 안에서 카드를 띄운다 |
| `--color-ink` | `#1F1A16` | 본문, 제목 |
| `--color-ink-muted` | `#5A5048` | 보조 문장 |
| `--color-ink-subtle` | `#6B6158` | 캡션, 메타 정보, placeholder |
| `--color-line` | `#E6DCCD` | 기본 테두리, 구분선 |
| `--color-line-strong` | `#C9BBA7` | 강조 구분선, 입력창 테두리 |
| `--color-brand` | `#5A4636` | 주요 버튼, 링크, 포커스, 영문 이름표(브랜드 갈색) |
| `--color-brand-strong` | `#43342A` | 주요 버튼 hover |
| `--color-brand-tint` | `#EFE6D9` | 선택 상태, 아이콘 줄 hover |
| `--color-deep` | `#3B3029` | 짙은 강조 섹션(짙은 갈색)과 메인 비주얼. 두 섹션 연속 금지 |
| `--color-on-deep` | `#FBF8F3` | 짙은 섹션 위 제목·본문 |
| `--color-on-deep-muted` | `#CFC3B4` | 짙은 섹션 위 보조 문장, 이름표 |
| `--color-negative` | `#B3261E` | 입력 오류 테두리와 오류 문구 |
| `--color-positive` | `#0B6B2B` | 완료·성공 문구 |

Contrast anchors(흰 `bg` / 연회색 `bg-alt`): ink 17.1 / 15.6, ink-muted 7.1 / 6.5, ink-subtle 5.3 / 4.8, brand 8.6 / 7.9, negative 5.6 / 5.2, positive 6.7 / 6.1. 흰 글자 on brand 8.6, on-deep on deep 15.0, on-deep-muted on deep 7.9. 모든 글자색이 두 바탕에서 4.5:1을 넘는다.

## Typography

- 본문·제목 글꼴: 나눔바른고딕(`@kfonts/nanum-barun-gothic`, 400·700). 레퍼런스 성형외과 4곳 중 3곳이 쓰는 나눔 계열이다. 500은 400, 600은 700 파일로 그려진다. H1·H2는 700이다.
- 일본어는 `Hiragino Kaku Gothic ProN`·`Yu Gothic`·`Meiryo`, 중국어는 `PingFang SC`·`Microsoft YaHei` 시스템 글꼴로 대체한다. 나눔바른고딕에는 가나가 없다.
- 영문 이름표: `font-label`(Oswald 500, `@fontsource/oswald/latin-500.css`), `text-label1`, 대문자, `lang="en"`. `SectionHeading`의 `label`로만 넣는다. 라틴 글자만 불러오므로 한글·한자를 이 글꼴로 쓰지 않는다. 번호(01·02)도 같은 글꼴을 쓴다.
- Weights: 400, 500, 600, 700.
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
- `bg`(흰색)와 `bg-alt`(연회색)를 번갈아 섹션 리듬을 만든다. `deep`(짙은 회색) 섹션은 두 번 연속 두지 않는다. 장식용 배경 이미지, 그라데이션, 물결 구분선은 쓰지 않는다.
- 정보는 빽빽하게 둔다. 섹션마다 의료진 이름, 시간, 주소, 제도처럼 확인할 수 있는 사실이 하나 이상 보여야 한다.
- 섹션은 영문 이름표 → H2 → (설명) → 내용 순서다. 이름표는 섹션 내용을 그대로 가리키는 2~3단어다(예: `Medical Team`, `Safety System`, `Location & Hours`).
- 번호(01·02)는 경과 진료 일정, 상담 절차처럼 순서가 의미 있는 목록에만 붙인다(`FeatureList ordered`).
- 고정 장치: 오른쪽 `IconRail`(데스크톱 lg 이상, 실제 채널만), 하단 빠른상담 바. 다른 요소를 화면 오른쪽 가운데·하단에 고정하지 않는다.

## Components

부품마다 쓰는 토큰 조합이다. 새 화면을 만들 때 조합을 새로 짜지 말고 이 표의 부품을 가져다 쓴다. 표에 없는 부품이 필요하면 `src/components/ui`에 만들고 이 표에 한 줄 추가한다.

### 레이아웃 부품

| 부품 | 파일 | 조합 |
| --- | --- | --- |
| `Container` | `ui/Section.tsx` | 최대 폭 1280, 좌우 `px-6` → `md:px-10` |
| `Section` | `ui/Section.tsx` | `tone`: `base`(`bg-bg`) · `alt`(`bg-bg-alt`) · `surface`(`bg-surface`) · `deep`(`bg-deep text-on-deep`, 두 섹션 연속 금지), 상하 `py-20` → `md:py-28` → `lg:py-32` |
| `SectionHeading` | `ui/Section.tsx` | `label`(Oswald 이름표, `text-brand`) → H2 700, `text-title2` → `sm:text-display3` → `md:text-display2`. 설명 `text-body2-reading text-ink-muted`, 최대 46자 폭. `onDeep`이면 이름표·설명이 `text-on-deep-muted` |
| `PageHero` | `ui/PageHero.tsx` | 배경 `bg-bg-alt`. H1 `text-display3` → `sm:text-display2` → `lg:text-display1`, 700. 설명 `text-body2-reading` → `md:text-body1-reading`, `text-ink-muted` |

### 정보 부품

| 부품 | 파일 | 조합 |
| --- | --- | --- |
| `DoctorCard` | `ui/DoctorCard.tsx` | `border-line bg-surface`. 분야(`text-brand`) → 직책 → 이름 `text-title3` 700 → 자격 → 경력 목록. 실제 촬영본이 있을 때만 `image`를 넘긴다. 없으면 위쪽 `border-t-4 border-brand` 글 카드 |
| `FeatureList` | `ui/FeatureList.tsx` | 항목마다 `border-t` 위 H3 `text-headline1`과 설명. 3열(`columns`로 2열). `ordered`는 순서가 있는 목록에만. `onDeep`으로 짙은 섹션 색 |
| `InfoTable` | `ui/InfoTable.tsx` | 진료시간·주소처럼 항목과 값이 짝인 정보. 위 `border-ink` 굵은 선, 행마다 `border-line`. 값이 빈 행은 숨긴다 |
| `Slider` | `ui/Slider.tsx` | 메인 비주얼. 4:5 → 16:9 → 21:9. 이전·정지/재생·다음 버튼이 왼쪽 아래(오른쪽은 아이콘 줄 자리). 모션 감소 설정이면 멈춘 채 시작 |

### 고정 상담 장치

| 부품 | 파일 | 조합 |
| --- | --- | --- |
| `IconRail` | `ui/IconRail.tsx` | 오른쪽 가운데 세로 줄, `lg` 이상에서만. 칸마다 아이콘 `iconSize.md` + `text-caption1` 글자, hover `bg-brand-tint text-brand`. 주소가 없거나 `#`인 항목은 빼고, 남은 게 없으면 그리지 않는다 |
| 하단 빠른상담 바 | `sections/InquiryBar.tsx`, `MobileCtaBar.tsx` | 화면 하단. 데스크톱은 입력 바, 모바일은 전화·길찾기·상담 3칸 |
| `NoticePopup` | `ui/NoticePopup.tsx` | 날짜가 있는 공지(휴진, 진료시간 변경)가 있을 때만 하나. 왼쪽 아래, 닫기와 "오늘 하루 보지 않기". 이벤트·할인에 쓰지 않는다 |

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
| 2 고정 장치 | `IconRail`, `NoticePopup` | `border border-line`, `shadow-lg`(아이콘 줄)·`shadow-xl`(공지), `z-30`·`z-40` |
| 2 펼침 메뉴 | 헤더 드롭다운 | `border border-line bg-surface shadow-lg` |
| 3 패널·다이얼로그 | 빠른 상담 패널, 의료진 프로필, 관리자 다이얼로그 | `shadow-xl` 이상, 뒤 배경 `bg-ink/40`, `z-50` |

- 예외: 전후 비교 슬라이더 손잡이는 사진 위에서 보여야 하므로 `shadow-md`·`shadow-lg`를 쓴다.
- 이 표에 없는 곳에 그림자를 넣지 않는다. 카드를 띄워 보이게 하려는 그림자는 장식이다.

### 라운드

- 공개 사이트는 직각이 기본이다. 버튼, 입력창, 카드, 칩, 이미지에 라운드를 주지 않는다.
- `rounded-full`은 원형 아이콘 버튼, 히어로 영상 정지 버튼 같은 알약형 컨트롤, 상태 배지에만 쓴다.
- 관리자 화면(`/admin`)은 도구 화면이라 별도 기준을 쓴다: 입력·버튼 `rounded-lg`, 카드·다이얼로그 `rounded-xl`. 이 기준을 공개 사이트로 가져오지 않는다.

## Motion

- 움직임은 적극적으로 쓴다(질문지 Q51 = 2, 봄결성형외과의 방식만 참고). 쓰는 효과와 조건은 `AGENTS.md` 5장이 정한다.
- 라이브러리: GSAP와 ScrollTrigger(층별 시차, 가로 구간, 링 진행), Lenis(부드러운 스크롤). 효과마다 컴포넌트 하나로 감싸 `src/components/ui`에 둔다.
- 부품: `ui/IntroCurtain.tsx`(첫 방문 인트로), `ui/DepthStage.tsx`(2.5D 무대, 데이터 속성 `data-layer`·`data-tilt`·`data-rise`·`data-fade`·`data-draw`·`data-content`). 메인 비주얼(`sections/MainVisual.tsx`)이 둘을 쓴다.
- 2.5D는 뒤(큰 Oswald 글자, `text-giant`) → 중간(도형·링) → 앞(사진) → 맨 앞(본문) 네 층으로 겹치고, 층마다 움직이는 거리를 다르게 준다.
- 자동으로 움직이는 요소는 정지 버튼을 두고 hover, focus, 터치, 사용자 요청 시 멈춘다.
- `prefers-reduced-motion`을 지키고 애니메이션 없이도 모든 기능이 동작해야 한다.

## Images

- 얼굴이 나오지 않는 사진만 쓴다: 공간 세부, 재질, 손, 도구, 빛, 얼굴이 잘린 상담 장면. 스톡 사진은 사용권이 있는 것만 쓴다. 메인 비주얼은 `public/images/home/consultation.jpg`(사용권 보유 스톡)를 짙은 갈색 무대 앞층에 둔다.
- AI로 만든 사람 얼굴은 어디에도 쓰지 않는다. 의료진·환자·모델 모두 해당한다.
- AI 이미지를 실제 병원 건물·상담실·수술실인 것처럼 쓰지 않는다.
- 의료진·외관·상담실 자리는 실제 촬영본이 없으면 사진 없이 그린다(`DoctorCard`) 또는 섹션째 숨긴다.
- 이미지 안에 문구나 버튼을 넣지 않는다.

## Localization guardrails

- `/ko/...`, `/en/...`, `/zh/...`, `/ja/...` 경로를 유지한다.
- 문구는 네 언어 사전에 같은 변경에서 함께 추가한다.
- 메타데이터, 내비게이션, 폼 라벨, 검증·상태 문구, 접근성 라벨, 이미지 alt, 내부 URL을 모두 현지화한다.
- 언어별로 날짜, 숫자, 연락처 표기를 맞춘다.
- 텍스트가 130% 늘어나도 잘리지 않는지 확인한다.

## Iteration guide

에이전트가 화면을 고칠 때 따르는 순서다.

1. `src/components/ui`와 위 Components 표에서 쓸 부품을 먼저 찾는다. 없으면 `ui`에 토큰만 써서 만들고 표에 추가한다.
2. 섹션을 추가할 때는 배경 단계(`base`, `alt`, `deep`)부터 정한다. 바로 앞 섹션과 같은 톤을 이어 붙이지 않는다.
3. 그다음 `SectionHeading`(이름표, 제목, 설명), 내용, 동작 순서로 채운다. primary 버튼은 그 섹션에 하나만 둔다.
4. 한 번에 부품 하나씩 고친다. 여러 부품을 한꺼번에 바꾸면 무엇이 화면을 깨뜨렸는지 찾기 어렵다.
5. 토큰 값을 바꾸면 `src/app/globals.css`와 이 문서의 표를 같은 변경에서 함께 고친다.
6. 화면은 데스크톱(1280 이상)과 모바일(375), `ko`와 가장 긴 언어(`en`), 중국어 글꼴(`zh`)에서 확인한다.
7. Known gaps에 적힌 패턴은 본보기로 삼지 않는다. 해결한 항목은 그 변경에서 이 목록에서 지운다.

## Known gaps

아직 이 문서 기준에 맞지 않는 부분이다. 코드에 있다고 해서 따라 하지 않는다.

- 이미지: AI 인물 사진은 모두 지웠다. 메인 비주얼은 상담 사진 한 장(`src/content/home-images.ts`)이다. 블로그 `blog-2.jpg`·`blog-3.jpg`는 사람은 없지만 크림·작약 색감이라 교체 대상이다(image-manifest IMG-01~03, IMG-12A~C).
- 블로그 글: 본문은 아직 이전 문구다. 질문지 사실에 맞춰 다시 써야 한다.
- 아이콘 줄: 확정된 채널(전화·카카오톡 등)이 없어 상담 신청·진료시간·오시는길 내부 링크만 있다(`(site)/layout.tsx`).
- 문구: 사전 문구는 아직 새 문구 규칙 전이다. "A가 아니라 B" 대비 문장, 셋씩 나열, 아무 병원에나 붙는 문구가 남아 있다.
- 사전 키: 메뉴의 영문 `label`과 대부분의 `kicker` 값은 화면에 쓰이지 않는다.
- 입력창: 관리자 화면(`admin/RecordEditor`, `AdminList`)은 아직 `ui/Form.tsx`가 아니라 자체 `inputClass`를 쓴다.
- 그림자: 홈 내비게이션 드롭다운은 `shadow-sm`이다. 2단계 기준(`shadow-lg`)으로 맞춰야 한다.
- 임의 px 값: `max-w-[1280px]`, `max-w-[440px]`, `max-w-[1100px]`, `w-[280px]`, `w-[min(22rem,…)]` 등 폭 값이 클래스에 직접 적혀 있다.

## Review checklist

- 토큰 밖의 색·글자 크기·px 값이 없는가?
- 브랜드 색 채움 버튼이 섹션마다 하나 이하인가?
- 영문 이름표가 Oswald 대문자 2~3단어이고 섹션 내용을 그대로 가리키는가?
- 장식 번호, 그라데이션, 장식 그림자, 명조·기울임체가 없는가?
- AI 인물 사진이 없고, 사실이 없는 섹션은 숨겼는가?
- 모든 문구가 현지화되었고 내부 링크가 언어 경로를 유지하는가?
- 제목 계층이 의미에 맞는가(페이지당 H1 하나)?
- 키보드와 터치로 모든 상호작용이 가능한가?
- 모션 감소 설정에서도 쓸 수 있는가?
- 의료 정보와 예시 이미지가 분명히 구분되는가?
