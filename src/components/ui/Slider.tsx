"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import { FiChevronLeft, FiChevronRight, FiPause, FiPlay, iconSize } from "./icons";

export type Slide = { src: string; alt: string; caption?: string };

/**
 * 메인 비주얼 슬라이드 — AGENTS.md 5. 자동으로 넘어가는 슬라이드에는 정지 버튼을 둔다.
 * 모션 감소 설정에서는 자동으로 넘기지 않는다.
 */
export function Slider({
  slides,
  labels,
  interval = 6000,
}: {
  slides: Slide[];
  labels: { region: string; pause: string; play: string; previous: string; next: string; slide: string };
  interval?: number;
}) {
  const [index, setIndex] = useState(0);
  // null은 사용자가 아직 누르지 않은 상태. 그때는 모션 감소 설정을 따른다.
  const [choice, setChoice] = useState<boolean | null>(null);
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => true);
  const playing = choice ?? !reducedMotion;
  const setPlaying = (value: boolean) => setChoice(value);
  const count = slides.length;

  useEffect(() => {
    if (!playing || count < 2) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % count), interval);
    return () => window.clearInterval(timer);
  }, [playing, count, interval]);

  if (!count) return null;
  const go = (next: number) => setIndex((next + count) % count);
  const control =
    "flex size-11 items-center justify-center border border-white/50 bg-ink/40 text-white transition-colors hover:bg-ink/70";

  return (
    <section aria-roledescription="carousel" aria-label={labels.region} className="relative aspect-[4/5] overflow-hidden bg-bg-alt sm:aspect-[16/9] lg:aspect-[21/9]">
      {slides.map((slide, i) => (
        <div
          key={slide.src}
          role="group"
          aria-roledescription="slide"
          aria-label={`${labels.slide} ${i + 1} / ${count}`}
          aria-hidden={i !== index}
          className={`absolute inset-0 transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0"}`}
        >
          <Image src={slide.src} alt={slide.alt} fill priority={i === 0} sizes="100vw" className="object-cover" />
          {slide.caption ? (
            <p className="absolute right-6 bottom-6 bg-ink/60 px-3 py-1.5 text-caption1 text-white">{slide.caption}</p>
          ) : null}
        </div>
      ))}
      {count > 1 ? (
        <div className="absolute bottom-4 left-4 flex gap-1.5">
          <button type="button" className={control} aria-label={labels.previous} onClick={() => go(index - 1)}>
            <FiChevronLeft size={iconSize.md} aria-hidden="true" />
          </button>
          <button type="button" className={control} aria-label={playing ? labels.pause : labels.play} onClick={() => setPlaying(!playing)}>
            {playing ? <FiPause size={iconSize.md} aria-hidden="true" /> : <FiPlay size={iconSize.md} aria-hidden="true" />}
          </button>
          <button type="button" className={control} aria-label={labels.next} onClick={() => go(index + 1)}>
            <FiChevronRight size={iconSize.md} aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </section>
  );
}

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
function getReducedMotion() {
  return window.matchMedia(reducedMotionQuery).matches;
}
