import type { ReactNode } from "react";

// Sections render immediately. The page keeps a single orchestrated motion moment (the hero
// honeycomb), so content never waits on a scroll observer to become visible.
export function Reveal({
  children,
  className,
}: {
  children: ReactNode;
  direction?: "up" | "left" | "right" | "scale";
  delay?: number;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}
