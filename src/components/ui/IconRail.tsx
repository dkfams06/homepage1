import type { ComponentType } from "react";
import { iconSize } from "./icons";

export type IconRailItem = {
  key: string;
  label: string;
  href: string;
  icon: ComponentType<{ size?: number; "aria-hidden"?: boolean | "true" }>;
};

/**
 * 오른쪽 세로 상담 아이콘 줄 — AGENTS.md 5. 페이지 구조
 * 실제 주소가 있는 채널만 받는다. 항목이 없으면 아무것도 그리지 않는다.
 * 데스크톱(lg 이상)에서만 보이고, 모바일은 하단 상담 바가 맡는다.
 */
export function IconRail({ label, items }: { label: string; items: IconRailItem[] }) {
  const available = items.filter((item) => item.href && item.href !== "#");
  if (!available.length) return null;
  return (
    <nav aria-label={label} className="fixed top-1/2 right-4 z-30 hidden -translate-y-1/2 lg:block">
      <ul className="flex flex-col border border-line bg-bg shadow-lg">
        {available.map(({ key, label: itemLabel, href, icon: Icon }) => {
          const external = href.startsWith("https://");
          return (
            <li key={key} className="border-b border-line last:border-b-0">
              <a
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="flex w-20 flex-col items-center gap-1.5 px-2 py-3.5 text-caption1 text-ink-muted transition-colors hover:bg-brand-tint hover:text-brand"
              >
                <Icon size={iconSize.md} aria-hidden="true" />
                <span className="text-center">{itemLabel}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
