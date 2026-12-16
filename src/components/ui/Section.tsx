import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/** 본문 최대 폭 — §10 데스크톱 여백 기준 */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1280px] px-6 md:px-10 ${className}`}>
      {children}
    </div>
  );
}

/**
 * 섹션 제목 블록.
 * §12 SEO — 섹션 제목은 H2, 하위 항목은 H3로 계층화한다.
 */
export function SectionHeading({
  label,
  heading,
  description,
  align = "left",
  onDeep = false,
  className = "",
}: {
  /** 제목 위 영문 이름표(Oswald 대문자). 섹션 내용을 그대로 가리키는 2~3단어. */
  label?: string;
  heading: ReactNode;
  description?: string;
  align?: "left" | "center";
  /** 짙은(deep) 섹션 안에서 쓸 때 이름표·설명 글자색을 바꾼다. */
  onDeep?: boolean;
  className?: string;
}) {
  const alignment = align === "center" ? "items-center text-center" : "items-start";

  return (
    <Reveal className={`flex flex-col gap-5 ${alignment} ${className}`}>
      {label ? (
        <p lang="en" className={`font-label text-label1 font-medium uppercase ${onDeep ? "text-on-deep-muted" : "text-brand"}`}>
          {label}
        </p>
      ) : null}
      <h2 className="text-title2 text-balance sm:text-display3 md:text-display2">
        {heading}
      </h2>
      {description ? (
        <p
          className={`max-w-[46ch] text-body2-reading ${onDeep ? "text-on-deep-muted" : "text-ink-muted"} ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}

/** 섹션 래퍼 — 상하 여백과 배경 톤을 통일한다. */
export function Section({
  id,
  tone = "base",
  className = "",
  children,
}: {
  id?: string;
  tone?: "base" | "alt" | "surface" | "deep";
  className?: string;
  children: ReactNode;
}) {
  const tones = {
    base: "bg-bg",
    alt: "bg-bg-alt",
    surface: "bg-surface",
    // 두 섹션 연속으로 쓰지 않는다.
    deep: "bg-deep text-on-deep",
  } as const;

  return (
    <section id={id} data-tone={tone} className={`${tones[tone]} py-20 md:py-28 lg:py-32 ${className}`}>
      {children}
    </section>
  );
}
