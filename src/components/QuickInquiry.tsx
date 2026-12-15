"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { InquiryAlternatives } from "@/components/InquiryAlternatives";
import { ctaClass } from "@/components/ui/Button";
import { Checkbox, ChoiceChips, Select, TextArea, TextField } from "@/components/ui/Form";
import { FiX, iconSize } from "@/components/ui/icons";
import type { Dictionary } from "@/i18n/dictionaries";
import { localizeHref, type Locale } from "@/i18n/config";

export const OPEN_INQUIRY_EVENT = "open-quick-inquiry";

/** 어디서든 빠른 상담 패널을 연다. (§6.10 — 사용자가 CTA를 선택했을 때만 열린다) */
export function openQuickInquiry() {
  window.dispatchEvent(new CustomEvent(OPEN_INQUIRY_EVENT));
}

/**
 * 빠른 상담 슬라이드 패널 — MAIN_PAGE_PLAN.md §6.10
 * 항목: 이름, 연락처, 관심 시술, 상담 방식, 개인정보 동의
 * 자동으로 반복 노출하지 않는다.
 */
export function QuickInquiry({
  locale,
  availability,
  categories,
  contact,
  site,
  ui,
}: {
  locale: Locale;
  availability: Dictionary["inquiryAvailability"];
  categories: Dictionary["categories"];
  contact: Dictionary["contact"];
  site: Dictionary["site"];
  ui: Dictionary["ui"]["quickInquiry"];
}) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    restoreFocusRef.current?.focus();
  }, []);

  useEffect(() => {
    const onOpen = () => {
      restoreFocusRef.current = document.activeElement as HTMLElement | null;
      setOpen(true);
    };
    window.addEventListener(OPEN_INQUIRY_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_INQUIRY_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;

    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        return;
      }
      // §11 접근성 — 패널 안에서 포커스가 순환하도록 유지한다.
      if (event.key !== "Tab" || !panelRef.current) return;

      const focusables = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])',
      );
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close]);

  return (
    <div inert={!open} aria-hidden={!open} className={open ? "" : "pointer-events-none"}>
      <div
        onClick={close}
        className={`fixed inset-0 z-50 bg-ink/40 transition-opacity duration-400 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={ui.dialogLabel}
        className={`fixed inset-y-0 right-0 z-50 flex w-full max-w-[440px] flex-col bg-surface shadow-2xl transition-transform duration-500 ease-[var(--ease-soft)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-start justify-between border-b border-line px-7 py-6">
          <div className="flex flex-col gap-1.5">
            <h2 className="text-heading2">{ui.title}</h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label={ui.closeLabel}
            className="-mr-2 -mt-1 p-2 text-ink-muted transition-colors hover:text-ink"
          >
            <FiX size={iconSize.lg} aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={(event) => event.preventDefault()} className="flex flex-1 flex-col gap-5 overflow-y-auto px-7 py-7">
          <div role="status" className="border-l-2 border-brand bg-bg-alt p-4 text-label1-reading">
            <p className="mb-2 font-medium">{availability.title}</p>
            <p className="text-ink-muted">{availability.body}</p>
          </div>
          <InquiryAlternatives availability={availability} contact={contact} site={site} />
          <fieldset disabled className="flex flex-col gap-5">
            <TextField id="qi-name" name="name" required label={ui.name} autoComplete="name" placeholder={ui.namePlaceholder} />
            <TextField id="qi-phone" name="phone" required label={ui.phone} type="tel" autoComplete="tel" inputMode="numeric" placeholder={ui.phonePlaceholder} />
            <Select
              id="qi-category"
              name="category"
              label={ui.category}
              defaultValue=""
              placeholder={ui.categoryEmpty}
              options={categories.map((category) => ({ value: category.id, label: category.name }))}
            />
            <ChoiceChips legend={ui.method} name="method" options={ui.methods} defaultValue={ui.methods[0]} />
            <TextArea id="qi-message" name="message" label={ui.message} optionalLabel={ui.optional} placeholder={ui.messagePlaceholder} />
            <Checkbox name="consent" required className="mt-1">
              {ui.consent}{" "}
              <a href={localizeHref(locale, "/privacy")} className="text-brand underline underline-offset-2">
                {ui.details}
              </a>
              <br />
              {ui.consentDetail}
            </Checkbox>

            <button
              type="submit"
              disabled
              className={`${ctaClass("primary")} mt-auto disabled:cursor-not-allowed disabled:bg-line-strong disabled:text-ink-muted`}
            >
              {availability.title}
            </button>
          </fieldset>
        </form>
      </div>
    </div>
  );
}
