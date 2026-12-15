<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Design rules

이 규칙이 디자인 판단의 기준이다. 세부 토큰 값은 `.agents/skills/homepage-design-system/references/design-system.md`에 있다.

## 1. 값

- 색, 글자 크기, 간격, 라운드는 `src/app/globals.css`에 정의한 토큰만 쓴다. 컴포넌트에 hex, rgb, px 값(`text-[14px]` 같은 임의값 포함)을 직접 적지 않는다.
- 바탕은 따뜻한 크림 계열, 강조 섹션은 네이비(`--color-deep`)다. 브랜드 색은 #1746A2 하나다. 토큰 `--color-brand`에만 정의하고 다른 곳에서는 토큰으로 참조한다.
- 어두운 네이비 섹션은 한 페이지에 하나, 가장 중요한 메시지에만 쓴다.
- 강조색(브랜드 색 채움 버튼)은 한 섹션에 하나, 그 섹션에서 가장 중요한 동작에만 쓴다. 화면에 고정된 상담 버튼은 예외로 한다.

## 2. 타이포

- 본문은 Pretendard(Pretendard JP)로 한글·영문·일본어를 쓴다. 중국어는 시스템 중국어 글꼴로 대체한다.
- 페이지 제목(H1)과 섹션 제목(H2)만 세리프(Noto Serif KR)로 쓴다. 일본어·중국어 제목은 시스템 명조·송체로 대체한다. H3 이하, 버튼, 메뉴, 본문은 세리프로 쓰지 않는다.
- 글자 크기는 몽타주 타이포 체계(display, title, heading, headline, body, label, caption)를 옮긴 `text-*` 토큰만 쓴다. 각 토큰은 크기, 줄높이, 자간을 한 묶음으로 가진다.
- 굵기는 400, 500, 600, 700만 쓴다. 세리프 제목은 500 또는 600을 쓴다.

## 3. 부품

- 버튼, 입력창, 칩, 리스트, 탭, 스켈레톤, 안내 화면은 `src/components/ui`의 컴포넌트만 쓴다.
- 필요한 컴포넌트가 없으면 토큰만 써서 `src/components/ui`에 추가한 뒤 쓴다. 페이지 안에서 일회용으로 만들지 않는다.
- 아이콘은 하나의 아이콘 세트나 SVG만 쓴다. 이모지와 특수문자(→, ★, ✓)를 아이콘으로 쓰지 않는다.
- 외부 디자인 시스템(몽타주, SEED)은 패키지를 설치하지 않고 수치와 패턴만 참고한다. 동작만 담당하는 headless 라이브러리는 예외로 한다.

## 4. 금지

- 제목 위에 자간을 벌린 영문 문구(예: "OUR PHILOSOPHY", "WHY US")
- 기울임체 강조, 기울어진 카드, 그라데이션, 장식용 그림자, 물결·곡선 장식 구분선
- 첫 화면을 가리는 인트로 애니메이션, 스크롤을 가로채는 효과(가로로 밀려 들어오는 패널, 스크롤 고정)
- 레퍼런스 사이트의 로고, 문구, 사진, 색 조합을 그대로 가져오기. 구조와 패턴만 참고한다
- 모든 섹션에 같은 등장 애니메이션 넣기, 01·02·03 번호를 장식으로 붙인 카드 그리드
- 지어낸 숫자: 후기 수, 별점, 경력 연수, 이용자 수, "00년" 같은 자리 채움 숫자
- 아무 병원에나 붙는 문구(예: "자연스러운 아름다움을 섬세하게 설계합니다")
- "A가 아니라 B"식 대비 문장 반복, 셋씩 나열하는 문장 습관

## 5. 의료광고

- 치료 효과를 보장하거나 다른 병원과 비교하는 표현을 쓰지 않는다.
- 전후 사진과 환자 후기는 실제 동의받은 자료만, 의료광고 심의 기준에 맞춰 쓴다. AI 생성 인물을 의료진·환자로 보이게 쓰지 않는다.

## 6. 문구

- 제목에는 사용자가 지금 확인하거나 할 일을 쓴다. 예: "눈 성형 상담 전에 확인할 5가지"
- 버튼에는 동작을 쓴다. 예: "눈 성형 상담 신청하기", "진료시간 보기"
- 확정되지 않은 정보는 "확정 후 안내"로 채우지 말고 그 항목을 숨긴다.

# Project rules

- Use the repository skill `$homepage-design-system` for every UI, UX, layout, component, responsive, accessibility, or visual-review change.
- Use `$homepage-image-generation` for project image planning, generation, revision, review, and asset placement.
- Keep all public routes locale-prefixed and preserve the current locale in internal links.
- Add every user-facing string, metadata value, accessibility label, form state, and image alt text to all four dictionaries (`ko.json`, `en.json`, `zh.json`, and `ja.json`) in the same change.
- Run `npm run check:i18n`, `npx tsc --noEmit`, `npm run lint`, and `npm run build` after user-facing feature changes.
