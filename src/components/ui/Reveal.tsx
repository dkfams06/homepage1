import type { ElementType, ReactNode } from "react";

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** 예전 순차 등장용 값. 등장 애니메이션을 쓰지 않으므로 무시한다. */
  delay?: number;
};

/**
 * 블록 래퍼. AGENTS.md 4. 금지 — 모든 섹션에 같은 등장 애니메이션을 넣지 않는다.
 * 호출부를 바꾸지 않도록 이름과 props는 유지하고, 애니메이션 없이 그대로 렌더링한다.
 */
export function Reveal({ children, as: Tag = "div", className = "" }: Props) {
  return <Tag className={className || undefined}>{children}</Tag>;
}
