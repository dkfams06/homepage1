import type { ReactNode } from "react";

/** Renders a link only when its destination is confirmed. Unconfirmed destinations are hidden. */
export function AvailableLink({ href, children, className }: {
  href?: string;
  children: ReactNode;
  className?: string;
}) {
  if (!href || href === "#") return null;
  return <a href={href} className={className}>{children}</a>;
}
