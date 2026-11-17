"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { openQuickInquiry } from "@/components/QuickInquiry";
import { ctaClass } from "@/components/ui/Button";
import type { Dictionary } from "@/i18n/dictionaries";
import { localizeHref, type Locale } from "@/i18n/config";

const DISMISS_KEY = "inquiry-bar-dismissed";
const DISMISS_EVENT = "inquiry-bar-dismiss";
/** 바 높이. 플로팅 채널과 푸터가 이 값만큼 비켜난다. */
const HEIGHT_VAR = "--inquiry-bar-h";

// 저장소를 쓸 수 없는 환경(사생활 보호 모드 등)에서도 닫기가 동작하도록 메모리에 함께 둔다.
let dismissedInMemory = false;

function subscribe(onChange: () => void) {
  window.addEventListener(DISMISS_EVENT, onChange);
  return () => window.removeEventListener(DISMISS_EVENT, onChange);
}

function isDismissed() {
  if (dismissedInMemory) return true;
  try {
    return sessionStorage.getItem(DISMISS_KEY) === "1";
  } catch {
    return false;
  }
}

function dismiss() {
  dismissedInMemory = true;
  try {
    sessionStorage.setItem(DISMISS_KEY, "1");
  } catch {
    // 메모리 값만으로 이번 방문 동안 닫힌 상태를 유지한다.
  }
  window.dispatchEvent(new Event(DISMISS_EVENT));
}

/**
 * 데스크톱 하단 고정 상담 바.
 * 모바일은 MobileCtaBar가 같은 역할을 하므로 md 이상에서만 보인다.
 * 온라인 접수가 열리기 전까지 입력은 비활성이며(MAIN_PAGE_PLAN.md §6.10),
 * 버튼은 확인된 상담 채널을 안내하는 빠른 상담 패널을 연다.
 * 사용자가 닫으면 같은 방문 동안 다시 나타나지 않는다.
 */
export function InquiryBar({
  locale,
  availability,
  categories,
  quick,
  ui,
}: {
  locale: Locale;
  availability: Dictionary["inquiryAvailability"];
  categories: Dictionary["categories"];
  quick: Dictionary["ui"]["quickInquiry"];
  ui: Dictionary["ui"]["inquiryBar"];
}) {
  const barRef = useRef<HTMLElement>(null);
  const dismissed = useSyncExternalStore(subscribe, isDismissed, () => false);
  // 문의 페이지는 본문이 곧 상담 양식이므로 바를 겹쳐 보여주지 않는다.
  const onInquiryPage = usePathname() === localizeHref(locale, "/inquire");
  const hidden = dismissed || onInquiryPage;

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    const root = document.documentElement;
    const update = () => root.style.setProperty(HEIGHT_VAR, `${bar.offsetHeight}px`);
    update();

    const observer = new ResizeObserver(update);
    observer.observe(bar);
    return () => {
      observer.disconnect();
      root.style.removeProperty(HEIGHT_VAR);
    };
  }, [hidden]);

  if (hidden) return null;

  return (
    <aside
      ref={barRef}
      aria-label={ui.regionLabel}
      className="fixed inset-x-0 bottom-0 z-20 hidden border-t border-line bg-bg/95 backdrop-blur-sm md:block"
    >
      <form
        onSubmit={(event) => event.preventDefault()}
        className="mx-auto flex w-full max-w-[1280px] items-center gap-5 px-10 py-3 lg:items-start xl:gap-7"
      >
        <div className="flex shrink-0 flex-col gap-1 self-center">
          <p className="font-serif text-lg leading-snug">{quick.title}</p>
          <p className="text-[12px] tracking-wide text-rose">{availability.title}</p>
        </div>

        <fieldset disabled className="hidden min-w-0 flex-1 flex-col gap-2 lg:flex">
          <div className="grid grid-cols-[1fr_1fr_1.3fr] gap-3">
            <Field label={quick.name} htmlFor="ib-name">
              <input
                id="ib-name"
                name="name"
                autoComplete="name"
                className={inputClass}
                placeholder={quick.namePlaceholder}
              />
            </Field>
            <Field label={quick.phone} htmlFor="ib-phone">
              <input
                id="ib-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                inputMode="numeric"
                className={inputClass}
                placeholder="010-0000-0000"
              />
            </Field>
            <Field label={quick.category} htmlFor="ib-category">
              <select id="ib-category" name="category" className={inputClass} defaultValue="">
                <option value="">{quick.categoryEmpty}</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <label className="flex items-start gap-2.5 text-[12px] leading-relaxed text-ink-muted">
            <input
              type="checkbox"
              name="consent"
              className="mt-0.5 size-4 shrink-0 accent-[var(--color-rose)]"
            />
            <span>
              {quick.consent}{" "}
              <Link
                href={localizeHref(locale, "/privacy")}
                className="text-rose underline underline-offset-2"
              >
                {quick.details}
              </Link>
            </span>
          </label>
        </fieldset>

        {/* lg 이상에서는 라벨 높이(1.5rem)만큼 내려 입력 줄과 나란히 둔다. */}
        <button
          type="button"
          onClick={openQuickInquiry}
          className={`${ctaClass("primary")} ml-auto h-12 shrink-0 lg:mt-6 lg:ml-0 lg:px-5 xl:px-7`}
        >
          {availability.alternativeTitle}
        </button>

        <button
          type="button"
          onClick={dismiss}
          aria-label={ui.dismissLabel}
          title={ui.dismissLabel}
          className="-mr-3 flex size-12 shrink-0 items-center justify-center text-2xl leading-none text-ink-muted transition-colors hover:text-ink lg:mt-6"
        >
          &times;
        </button>
      </form>
    </aside>
  );
}

const inputClass =
  "h-12 w-full border border-line bg-bg px-3 text-[14px] text-ink placeholder:text-ink-muted/60 disabled:cursor-not-allowed";

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label htmlFor={htmlFor} className="truncate text-[12px] leading-[1.125rem] tracking-wide text-ink-muted">
        {label}
      </label>
      {children}
    </div>
  );
}
