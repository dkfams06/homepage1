"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { FiX, iconSize } from "./icons";

/**
 * 날짜가 있는 공지 팝업 — AGENTS.md 5. 공지가 있을 때만 하나 띄운다.
 * "오늘 하루 보지 않기"는 이 기기에서 그날 하루만 숨긴다.
 */
export function NoticePopup({
  id,
  title,
  date,
  body,
  labels,
}: {
  id: string;
  title: string;
  date: string;
  body: string;
  labels: { close: string; hideToday: string };
}) {
  const [closed, setClosed] = useState(false);
  const close = useRef<HTMLButtonElement>(null);
  const storageKey = `notice-hidden-${id}`;
  // 서버에서는 숨긴 상태로 그리고, 브라우저에서 오늘 숨겼는지 확인한 뒤 띄운다.
  const hiddenToday = useSyncExternalStore(
    noop,
    () => window.localStorage.getItem(storageKey) === today(),
    () => true,
  );
  const open = !closed && !hiddenToday;
  const setOpen = (value: boolean) => setClosed(!value);

  useEffect(() => {
    if (!open) return;
    close.current?.focus();
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;
  const hideToday = () => {
    window.localStorage.setItem(storageKey, today());
    setOpen(false);
  };

  return (
    <div role="dialog" aria-modal="false" aria-labelledby={`${id}-title`} className="fixed bottom-24 left-4 z-40 w-[min(22rem,calc(100vw-2rem))] border border-line bg-surface shadow-xl md:bottom-28 md:left-8">
      <div className="flex items-start justify-between gap-4 border-b border-line p-5">
        <div className="flex flex-col gap-1">
          <p className="text-caption1 text-brand">{date}</p>
          <h2 id={`${id}-title`} className="text-headline1">{title}</h2>
        </div>
        <button ref={close} type="button" aria-label={labels.close} onClick={() => setOpen(false)} className="-m-2 flex size-11 shrink-0 items-center justify-center text-ink-muted hover:text-ink">
          <FiX size={iconSize.lg} aria-hidden="true" />
        </button>
      </div>
      <p className="p-5 text-body2-reading text-ink-muted">{body}</p>
      <button type="button" onClick={hideToday} className="w-full border-t border-line px-5 py-3 text-left text-label2 text-ink-muted hover:bg-bg-alt">
        {labels.hideToday}
      </button>
    </div>
  );
}

const noop = () => () => {};
const today = () => new Date().toISOString().slice(0, 10);
