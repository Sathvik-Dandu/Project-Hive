import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function HiveMark({ className, light }: { className?: string; light?: boolean }) {
  const line = light ? "#fff" : "var(--ink)";
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        d="M16 4.5 26 10.25v11.5L16 27.5 6 21.75v-11.5z"
        fill="var(--honey)"
        stroke={line}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M32 4.5 42 10.25v11.5L32 27.5 22 21.75v-11.5z"
        fill="#fff"
        stroke={line}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M24 20.5 34 26.25v11.5L24 43.5 14 37.75v-11.5z"
        fill={light ? "var(--sky)" : "var(--ink)"}
        stroke={line}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({ tone = "ink" }: { compact?: boolean; tone?: "ink" | "light" }) {
  return (
    <Link
      to="/"
      className="group flex min-w-0 items-center gap-2.5"
      aria-label="Project Hive home"
    >
      <HiveMark light={tone === "light"} className="h-9 w-9 shrink-0 transition-transform duration-500 group-hover:-rotate-12" />
      <span
        className={cn(
          "truncate font-display text-[1.05rem] font-bold tracking-tight",
          tone === "light" ? "text-white" : "text-ink",
        )}
      >
        Project Hive
      </span>
    </Link>
  );
}
