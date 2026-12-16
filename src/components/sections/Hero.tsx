import Image from "next/image";
import { Container } from "@/components/ui/Section";
import { CtaLink } from "@/components/ui/Button";
import { InquiryButton } from "@/components/ui/InquiryButton";
import { assetExists } from "@/lib/assets";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

/**
 * 히어로 — 크림 바탕 위 세리프 제목, 그 아래 넓게 자른 사진 한 장.
 * 페이지를 열면 제목이 한 줄씩 올라오고, 사진은 아래에서 위로 드러나며 천천히 줌아웃한다.
 * 한 번만 움직이고 첫 화면을 가리지 않는다. 모션 감소 설정에서는 정지 화면으로 보인다.
 */
export function Hero({
  content,
  locale,
}: {
  content: Dictionary["home"]["hero"];
  locale: Locale;
}) {
  const ready = assetExists(content.image.src);
  const lineDelays = ["hero-delay-0", "hero-delay-1", "hero-delay-2"];

  return (
    <section id="hero" className="bg-bg pt-32 pb-16 md:pt-44 md:pb-24">
      <Container>
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-7 text-center">
          <h1 className="text-display3 text-balance sm:text-display2 md:text-display1">
            {content.headline.map((line, index) => (
              <span key={line} className={`hero-rise block ${lineDelays[Math.min(index, lineDelays.length - 1)]}`}>
                {line}{" "}
              </span>
            ))}
          </h1>

          <p className="hero-rise hero-delay-2 max-w-[44ch] text-body2-reading text-ink-muted">
            {content.description}
          </p>

          <div className="hero-rise hero-delay-3 mt-1 flex flex-wrap items-center justify-center gap-3">
            <InquiryButton variant="primary">{content.primaryCta.label}</InquiryButton>
            <CtaLink href={content.secondaryCta.href} locale={locale} variant="secondary">
              {content.secondaryCta.label}
            </CtaLink>
          </div>
        </div>

        <div className="hero-unveil hero-delay-2 relative mt-14 aspect-[4/5] overflow-hidden bg-bg-alt sm:aspect-[16/9] md:mt-20 lg:aspect-[21/9]">
          {ready ? (
            <Image
              src={content.image.src}
              alt={content.image.alt}
              fill
              priority
              sizes="(min-width: 1280px) 1200px, 100vw"
              quality={90}
              className="hero-settle object-cover object-[64%_center] md:object-[center_30%]"
            />
          ) : (
            <div className="placeholder-weave absolute inset-0" role="img" aria-label={content.image.alt} />
          )}
        </div>
      </Container>
    </section>
  );
}
