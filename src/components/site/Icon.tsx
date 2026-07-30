import * as Lucide from "lucide-react";
import type { LucideProps } from "lucide-react";

export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const map = Lucide as unknown as Record<string, React.ComponentType<LucideProps>>;
  const Cmp = map[name] ?? Lucide.Hexagon;
  return <Cmp {...props} />;
}