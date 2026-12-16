import Link from "next/link";
import type { ReactNode } from "react";
import { localizeHref, type Locale } from "@/i18n/config";

/**
 * CTA 강도 — MAIN_PAGE_PLAN.md §13
 * 모든 CTA를 동일한 강도로 강조하지 않는다.
 */
/** inverse는 짙은(deep) 섹션 안의 조용한 링크. onDeep·onDeepOutline은 짙은 섹션 안의 채움·테두리 버튼. */
export type CtaVariant = "primary" | "secondary" | "quiet" | "inverse" | "onDeep" | "onDeepOutline";

const base =
  "inline-flex items-center justify-center gap-2 transition-colors duration-300 ease-[var(--ease-soft)]";

const variants: Record<CtaVariant, string> = {
  primary:
    "bg-brand px-7 py-3.5 text-label1 text-white hover:bg-brand-strong",
  secondary:
    "border border-ink/25 px-7 py-3.5 text-label1 text-ink hover:border-ink/60 hover:bg-ink/5",
  quiet:
    "border-b border-brand/40 pb-1 text-label1 text-brand hover:border-brand",
  inverse:
    "border-b border-on-deep/40 pb-1 text-label1 text-on-deep hover:border-on-deep",
  onDeep:
    "bg-on-deep px-7 py-3.5 text-label1 text-deep hover:bg-brand-tint",
  onDeepOutline:
    "border border-on-deep/40 px-7 py-3.5 text-label1 text-on-deep hover:border-on-deep hover:bg-on-deep/10",
};

export function CtaLink({
  href,
  variant = "primary",
  className = "",
  children,
  locale,
}: {
  href: string;
  variant?: CtaVariant;
  className?: string;
  children: ReactNode;
  locale?: Locale;
}) {
  return (
    <Link
      href={locale ? localizeHref(locale, href) : href}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}

export const ctaClass = (variant: CtaVariant) => `${base} ${variants[variant]}`;
