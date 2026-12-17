<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Design rules

최우선 기준은 담결성형외과 레퍼런스(`docs/reference/damgyeol/`)다. 화면, 배치, 문구, 색, 글꼴, 사진, 움직임은 이 레퍼런스를 그대로 따르고 병원 이름만 리안으로 바꾼다. 이 파일의 다른 줄, 스킬 문서, 예전 디자인 문서가 레퍼런스와 부딪히면 레퍼런스를 따른다.

## 1. 기준 파일

- 레퍼런스 원본: `docs/reference/damgyeol/index.html`(홈), `doctors.html`(의료진), `eye/revision.html`(눈재수술), `assets/site.css`, `assets/site.js`.
- 화면 스타일은 `src/app/dg.css`다. 원본 `site.css`를 `.dg` 안으로 옮긴 파일이다. 홈·의료진·눈재수술은 레퍼런스의 마크업과 클래스 이름을 그대로 쓴다.
- 레퍼런스 사진은 `public/images/dg/`에 있다.
- 레퍼런스에 없는 페이지(병원 소개, 시술 목록, 칼럼, 상담 문의, 개인정보·약관)는 같은 색, 글꼴, 헤더, 푸터로 맞춘다. 새 화면을 만들 때 레퍼런스에 같은 패턴이 있으면 그 클래스를 먼저 쓴다.

## 2. 내용

- 병원 정보(원장 한도윤·서지안, 첫 상담 40분, 하루 수술 4건 이하, 6개월 경과 진료, 진료시간, 칼럼, FAQ)는 레퍼런스 내용을 쓴다.
- 레퍼런스의 "담결"은 "리안", "DAMGYEOL"은 "LIAN"으로 바꾼다. 이름 뜻을 풀이하는 문장은 리안에 맞게 바꾼다.
- 언어별 원문은 `scripts/content/<언어>.mjs`에 있다. 고친 뒤 `node scripts/apply-content.mjs`로 사전(`src/i18n/dictionaries/*.json`)에 넣는다.
- 이 사이트는 시연용 가상 병원이다. 모든 페이지 맨 위의 시연용 표시와 푸터의 안내 문장을 지우거나 가리지 않는다.
- 레퍼런스처럼 AI로 만든 사진에는 "AI 생성 이미지" 또는 "AI 생성 예시" 표시를 붙여 둔다.

## 3. 색과 글꼴

- 색: 흰 바탕, 보조 바탕 #F7F6F3, 짙은 섹션 #1F2731, 강조 네이비 차콜 #2D3A49. `dg.css`의 `--accent`와 Tailwind `--color-brand`가 같은 값이다. 카카오 노랑과 네이버 초록은 해당 버튼에만 쓴다.
- 글꼴: Pretendard(본문, 제목), Cormorant Garamond(브랜드 문장, 큰 영문 문장, 무드보드 글자). 섹션 제목 위 영문 이름표는 11px 대문자, 자간 0.28em이다.
- 일본어·중국어 본문은 각 언어의 시스템 고딕 글꼴로 바꾼다.

# Project rules

- 공개 경로에는 언어 코드(/ko, /en, /zh, /ja)를 붙이고, 내부 링크에서 현재 언어를 유지한다.
- 사용자에게 보이는 문구, 메타데이터, 접근성 라벨, 폼 상태, 이미지 대체 문구는 같은 변경에서 모든 언어 사전(`ko.json`, `en.json`, `zh.json`, `ja.json`)에 넣는다.
- 작업과 배포: main에서 바로 작업한다. 기능 브랜치를 만들지 않는다. main에 푸시하면 Vercel이 운영(www.lianclinic.shop)에 배포하므로 푸시 전에 확인을 받는다.
- 사용자에게 보이는 변경 뒤에는 다음을 실행한다: npm run check:i18n, npx tsc --noEmit, npm run lint, npm run build
- 이 파일은 `node scripts/build-agents.mjs docs/intake.txt`로 만든다. 규칙을 바꾸려면 질문지 답이나 `docs/templates/AGENTS.template.md`를 고친 뒤 다시 만든다.
- 화면을 고칠 때는 먼저 `docs/reference/damgyeol/`의 같은 부분을 열어 보고 그대로 맞춘다.
- 시연용 표시는 `ui.header.demoNotice` 문구로 모든 페이지 맨 위에 둔다.
- 이미지 기획, 생성, 수정, 검토, 배치에는 `$homepage-image-generation`을 쓴다.
