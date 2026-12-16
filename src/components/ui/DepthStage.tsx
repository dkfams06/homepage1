"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * 2.5D 무대 — 층을 겹쳐 층마다 다른 거리로 움직인다(AGENTS.md 5장 움직임).
 * 자식에 데이터 속성을 붙여 쓴다.
 * - data-layer="0.2": 스크롤 시 이 비율만큼 위로 밀린다(뒤 층일수록 작게). data-spin을 붙이면 함께 돈다.
 * - data-tilt="24": 마우스를 따라 이 거리(px)만큼 어긋난다(앞 층일수록 크게).
 * - data-rise: 줄 단위로 아래에서 올라온다(부모에 overflow-hidden).
 * - data-fade: 살짝 올라오며 나타난다.
 * - data-draw: SVG 선이 그려진다(pathLength="1").
 * - data-content: 스크롤하면 천천히 올라가며 옅어진다.
 * 움직임 줄이기 설정이면 아무 효과도 걸지 않는다.
 */
export function DepthStage({
  children,
  className = "",
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  labelledBy: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(root);
      // 첫 방문 인트로가 막을 여는 동안 기다렸다가 등장한다.
      const introPlaying = document.documentElement.dataset.intro === "playing";
      const enter = gsap.timeline({ delay: introPlaying ? 1.5 : 0.1 });
      enter
        .fromTo(q("[data-layer]"), { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 1.8, ease: "power3.out", stagger: 0.12 }, 0)
        .fromTo(q("[data-draw]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2, ease: "power2.inOut" }, 0.2)
        .fromTo(q("[data-rise]"), { yPercent: 110, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1.1, ease: "power3.out", stagger: 0.12 }, 0.3)
        .fromTo(q("[data-fade]"), { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, ease: "power2.out", stagger: 0.08 }, 0.7);

      const scrub = { trigger: root, start: "top top", end: "bottom top", scrub: true };
      q("[data-layer]").forEach((el) => {
        const depth = Number(el.dataset.layer) || 0;
        gsap.to(el, { yPercent: `-=${depth * 60}`, rotate: el.hasAttribute("data-spin") ? 90 : 0, ease: "none", scrollTrigger: scrub });
      });
      gsap.to(q("[data-content]"), { yPercent: -12, autoAlpha: 0.15, ease: "none", scrollTrigger: scrub });

      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      const tilts = q("[data-tilt]").map((el) => ({
        x: gsap.quickTo(el, "x", { duration: 1, ease: "power3.out" }),
        y: gsap.quickTo(el, "y", { duration: 1, ease: "power3.out" }),
        depth: Number(el.dataset.tilt) || 0,
      }));
      const move = (event: PointerEvent) => {
        const box = root.getBoundingClientRect();
        const nx = (event.clientX - box.left) / box.width - 0.5;
        const ny = (event.clientY - box.top) / box.height - 0.5;
        tilts.forEach((tilt) => {
          tilt.x(nx * tilt.depth);
          tilt.y(ny * tilt.depth);
        });
      };
      root.addEventListener("pointermove", move);
      return () => root.removeEventListener("pointermove", move);
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={ref} aria-labelledby={labelledBy} className={className}>
      {children}
    </section>
  );
}
