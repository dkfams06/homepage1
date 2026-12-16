"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const STORAGE_KEY = "lian-intro-seen";

/**
 * 첫 방문 인트로를 띄울지 페인트 전에 정한다. html에 data-intro="playing" 또는 "off"를 붙이고,
 * 움직임을 허용하는 기기에는 motion-ok 클래스를 붙인다(globals.css가 등장 전 상태를 숨긴다).
 */
const decideScript = `(function(){var d=document.documentElement;try{var r=matchMedia('(prefers-reduced-motion: reduce)').matches;if(!r)d.classList.add('motion-ok');d.dataset.intro=(r||localStorage.getItem('${STORAGE_KEY}'))?'off':'playing'}catch(e){d.dataset.intro='off'}})();`;

/**
 * 첫 방문 인트로(AGENTS.md 5장). 크림 막 가운데 선이 그어지고 막이 위아래로 갈라진다.
 * 3초 안에 끝나고, 건너뛰기 버튼과 Esc로 바로 닫힌다. 같은 기기에서는 다시 보이지 않는다.
 * 시연용 표시를 가리지 않도록 헤더 아래 층에 깐다.
 */
export function IntroCurtain({ name, skipLabel }: { name: string; skipLabel: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const root = ref.current;
    const html = document.documentElement;
    if (!root || html.dataset.intro !== "playing") return;

    const finish = () => {
      try {
        localStorage.setItem(STORAGE_KEY, "1");
      } catch {}
      html.dataset.intro = "off";
      html.style.overflow = "";
    };
    html.style.overflow = "hidden";

    const q = gsap.utils.selector(root);
    const tl = gsap.timeline({ onComplete: finish });
    timeline.current = tl;
    tl.fromTo(q("[data-intro-name]"), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: "power2.out" }, 0)
      .fromTo(q("[data-intro-line]"), { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: "power3.inOut" }, 0.3)
      .to(q("[data-intro-name], [data-intro-skip]"), { autoAlpha: 0, duration: 0.4 }, 1.2)
      .to(q("[data-intro-line]"), { autoAlpha: 0, duration: 0.3 }, 1.3)
      .to(q("[data-curtain='top']"), { yPercent: -100, duration: 1.2, ease: "power3.inOut" }, 1.3)
      .to(q("[data-curtain='bottom']"), { yPercent: 100, duration: 1.2, ease: "power3.inOut" }, 1.3);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") tl.progress(1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      tl.kill();
      html.style.overflow = "";
      // 개발 모드의 이중 실행에서는 다시 시작하고, 인트로 중에 페이지를 떠났을 때만 닫는다.
      requestAnimationFrame(() => {
        if (!root.isConnected) html.dataset.intro = "off";
      });
    };
  }, []);

  const skip = () => {
    timeline.current?.progress(1);
  };

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: decideScript }} />
      <div ref={ref} data-hero-intro className="fixed inset-0 z-30">
        <div data-curtain="top" className="absolute inset-x-0 top-0 h-1/2 bg-bg" />
        <div data-curtain="bottom" className="absolute inset-x-0 bottom-0 h-1/2 bg-bg" />
        <span data-intro-line aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px origin-center bg-brand" />
        <p
          data-intro-name
          aria-hidden="true"
          className="absolute inset-x-0 top-1/2 -translate-y-full pb-6 text-center font-label text-display2 tracking-widest text-ink"
        >
          {name}
        </p>
        <button
          type="button"
          data-intro-skip
          onClick={skip}
          className="absolute right-6 bottom-6 min-h-11 border-b border-ink/30 px-1 text-label2 text-ink-muted hover:text-ink"
        >
          {skipLabel}
        </button>
      </div>
    </>
  );
}
