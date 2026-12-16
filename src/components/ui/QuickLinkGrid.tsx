import Link from "next/link";
import { FiChevronRight, iconSize } from "./icons";

export type QuickLink = { href: string; title: string; note?: string };

/**
 * 진료 바로가기 — 부위별 진료 안내로 바로 가는 칸 묶음.
 * 칸 사이 1px 선은 바깥 배경(`bg-line`)과 `gap-px`로 만든다.
 */
export function QuickLinkGrid({ items }: { items: QuickLink[] }) {
  if (!items.length) return null;
  return (
    <ul className="grid grid-cols-2 gap-px border border-line bg-line md:grid-cols-3 lg:grid-cols-6">
      {items.map((item) => (
        <li key={item.href} className="bg-surface">
          <Link
            href={item.href}
            className="group flex h-full min-h-32 flex-col justify-between gap-4 p-5 transition-colors hover:bg-brand-tint md:p-6"
          >
            <span className="flex flex-col gap-1.5">
              <span className="text-headline1 font-bold">{item.title}</span>
              {item.note ? <span className="text-label1-reading text-ink-muted">{item.note}</span> : null}
            </span>
            <FiChevronRight size={iconSize.md} aria-hidden="true" className="text-ink-subtle transition-colors group-hover:text-brand" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
