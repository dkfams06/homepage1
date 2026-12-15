"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { InquiryAlternatives } from "@/components/InquiryAlternatives";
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
            className="-mr-2 -mt-1 p-2 text-title3 text-ink-muted transition-colors hover:text-ink"
          >
            &times;
          </button>
        </div>

        <form onSubmit={(event) => event.preventDefault()} className="flex flex-1 flex-col gap-5 overflow-y-auto px-7 py-7">
          <div role="status" className="border-l-2 border-brand bg-bg-alt p-4 text-label1-reading">
            <p className="mb-2 font-medium">{availability.title}</p>
            <p className="text-ink-muted">{availability.body}</p>
          </div>
          <InquiryAlternatives availability={availability} contact={contact} site={site} />
          <fieldset disabled className="flex flex-col gap-5">
            <Field label={ui.name} htmlFor="qi-name" optionalLabel={ui.optional}>
              <input
                id="qi-name"
                name="name"
                required
                autoComplete="name"
                className={inputClass}
                placeholder={ui.namePlaceholder}
              />
            </Field>

            <Field label={ui.phone} htmlFor="qi-phone" optionalLabel={ui.optional}>
              <input
                id="qi-phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                inputMode="numeric"
                className={inputClass}
                placeholder="010-0000-0000"
              />
            </Field>

            <Field label={ui.category} htmlFor="qi-category" optionalLabel={ui.optional}>
              <select id="qi-category" name="category" className={inputClass} defaultValue="">
                <option value="">{ui.categoryEmpty}</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </Field>

            <fieldset className="flex flex-col gap-3">
              <legend className="mb-1 text-label2 text-ink-muted">
                {ui.method}
              </legend>
              <div className="flex flex-wrap gap-2">
                {ui.methods.map((method, index) => (
                  <label
                    key={method}
                    className="cursor-pointer border border-line px-4 py-2.5 text-label2 transition-colors has-checked:border-brand has-checked:bg-brand-tint has-checked:text-brand-strong"
                  >
                    <input
                      type="radio"
                      name="method"
                      value={method}
                      defaultChecked={index === 0}
                      className="sr-only"
                    />
                    {method}
                  </label>
                ))}
              </div>
            </fieldset>

            <Field label={ui.message} htmlFor="qi-message" optional optionalLabel={ui.optional}>
              <textarea
                id="qi-message"
                name="message"
                rows={3}
                className={`${inputClass} resize-none`}
                placeholder={ui.messagePlaceholder}
              />
            </Field>

            <label className="mt-1 flex items-start gap-3 text-label2 text-ink-muted">
              <input
                type="checkbox"
                name="consent"
                required
                className="mt-0.5 size-4 shrink-0 accent-[var(--color-brand)]"
              />
              <span>
                {ui.consent}{" "}
                <a href={localizeHref(locale, "/privacy")} className="text-brand underline underline-offset-2">
                  {ui.details}
                </a>
                <br />
                {ui.consentDetail}
              </span>
            </label>

            <button
              type="submit"
              disabled
              className="mt-auto bg-brand px-7 py-4 text-label1 text-white transition-colors hover:bg-brand-strong disabled:opacity-60"
            >
              {availability.title}
            </button>
          </fieldset>
        </form>
      </div>
    </div>
  );
}

const inputClass =
  "w-full border border-line bg-bg px-4 py-3 text-label1 text-ink transition-colors placeholder:text-ink-muted/60 focus:border-brand focus:outline-none";

function Field({
  label,
  htmlFor,
  optional = false,
  optionalLabel,
  children,
}: {
  label: string;
  htmlFor: string;
  optional?: boolean;
  optionalLabel: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-label2 text-ink-muted">
        {label}
        {optional ? <span className="ml-1.5 text-ink-muted/60">({optionalLabel})</span> : null}
      </label>
      {children}
    </div>
  );
}
