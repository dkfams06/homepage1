import { CtaLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { DepthStage } from "@/components/ui/DepthStage";
import { InquiryButton } from "@/components/ui/InquiryButton";
import { IntroCurtain } from "@/components/ui/IntroCurtain";
import { AssetImage } from "@/components/ui/AssetImage";
import { homeVisualImages } from "@/content/home-images";
import type { Dictionary } from "@/i18n/dictionaries";

/**
 * 메인 비주얼 — 2.5D 무대(AGENTS.md 5장).
 * 층: 뒤(큰 영문 이름) → 중간(원과 호) → 앞(얼굴 없는 상담 사진, 있을 때만) → 맨 앞(제목·버튼·사실 세 줄).
 * 층마다 스크롤·마우스에 다른 거리로 움직인다. 첫 방문에는 크림 막이 갈라지며 열린다.
 */
export function MainVisual({
  content,
  name,
}: {
  content: Dictionary["home"]["visual"];
  name: string;
}) {
  const image = homeVisualImages[0];
  return (
    <>
      <IntroCurtain name={name} skipLabel={content.skip} />
      <DepthStage
        labelledBy="home-title"
        className="relative isolate flex min-h-svh flex-col overflow-hidden bg-deep text-on-deep"
      >
        {/* 뒤층: 큰 영문 이름 */}
        <div
          data-layer="0.15"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-24 -z-10 select-none md:bottom-16"
        >
          <p data-tilt="12" className="text-center font-label text-giant text-on-deep/5 uppercase">
            {name}
          </p>
        </div>

        {/* 중간층: 큰 원과 그려지는 호, 작은 원 */}
        <div
          data-layer="0.35"
          data-spin
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 -right-24 -z-10 size-96 -translate-y-1/2 md:right-0 md:size-136 lg:right-16 lg:size-160"
        >
          <svg data-tilt="28" viewBox="0 0 100 100" className="size-full overflow-visible">
            <circle cx="50" cy="50" r="49.75" fill="none" className="stroke-on-deep/15" strokeWidth="0.25" />
            <path
              data-draw
              d="M50 0.25 A49.75 49.75 0 1 1 7 75"
              pathLength="1"
              strokeDasharray="1"
              fill="none"
              className="stroke-on-deep-muted"
              strokeWidth="0.35"
            />
          </svg>
        </div>
        <div
          data-layer="0.6"
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 right-8 -z-10 size-40 md:right-40 md:size-56 lg:right-64 lg:size-64"
        >
          <svg data-tilt="48" viewBox="0 0 100 100" className="size-full">
            <circle cx="50" cy="50" r="49.5" fill="none" className="stroke-on-deep/25" strokeWidth="0.5" />
            <circle cx="50" cy="0.5" r="2" className="fill-on-deep" />
          </svg>
        </div>

        {/* 앞층: 얼굴이 나오지 않는 사진(파일이 있을 때만). 넓은 화면에서만 제목 오른쪽에 띄운다. */}
        {image ? (
          <div data-layer="0.8" className="absolute top-1/2 right-36 -z-10 hidden w-80 -translate-y-1/2 xl:block 2xl:right-48 2xl:w-96">
            <div data-tilt="64">
              <AssetImage src={image} alt={content.slides[0]?.alt ?? ""} ratio="4/5" sizes="24rem" objectPosition="42% center" priority />
            </div>
          </div>
        ) : null}

        {/* 맨 앞층: 제목과 버튼 */}
        <Container className="flex flex-1 flex-col justify-center pt-40 pb-16 md:pt-48">
          <div data-content className="flex max-w-3xl flex-col gap-7">
            <p data-fade lang="en" className="font-label text-label1 tracking-widest text-on-deep-muted uppercase">
              {content.label}
            </p>
            <h1 id="home-title" className="text-title1 sm:text-display2 lg:text-display1">
              {content.headline.map((line) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <span data-rise className="block">{line}</span>
                </span>
              ))}
            </h1>
            <p data-fade className="max-w-[44ch] text-body1-reading text-on-deep-muted">
              {content.description}
            </p>
            <div data-fade className="flex flex-wrap gap-3">
              <InquiryButton variant="onDeep">{content.primaryCta}</InquiryButton>
              <CtaLink href="#location" variant="onDeepOutline">{content.secondaryCta}</CtaLink>
            </div>
            {/* 좁은 화면에서는 사진을 버튼 아래에 둔다. */}
            {image ? (
              <div data-fade className="xl:hidden">
                <AssetImage src={image} alt={content.slides[0]?.alt ?? ""} ratio="3/2" sizes="(min-width: 768px) 48rem, 100vw" />
              </div>
            ) : null}
          </div>
        </Container>

        {/* 사실 세 줄 */}
        <div className="border-t border-on-deep/15">
          <Container>
            <ul className="grid grid-cols-1 sm:grid-cols-3">
              {content.facts.map((fact) => (
                <li
                  key={fact}
                  data-fade
                  className="border-on-deep/15 py-4 text-label1 text-on-deep not-first:border-t sm:py-6 sm:not-first:border-t-0 sm:not-first:border-l sm:not-first:pl-6"
                >
                  {fact}
                </li>
              ))}
            </ul>
          </Container>
        </div>
      </DepthStage>
    </>
  );
}
