import { Link } from "@tanstack/react-router";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="group flex min-w-0 items-center gap-3" aria-label="Project Hive home">
      <span className="relative grid h-10 w-10 shrink-0 place-items-center">
        <svg viewBox="0 0 100 100" className="h-10 w-10" aria-hidden="true">
          <polygon
            points="50,4 91,27 91,73 50,96 9,73 9,27"
            fill="none"
            stroke="currentColor"
            strokeWidth="7"
            className="text-primary transition-transform duration-500 group-hover:rotate-[30deg]"
            style={{ transformOrigin: "50% 50%" }}
          />
          <text
            x="50"
            y="65"
            textAnchor="middle"
            className="fill-primary"
            style={{ font: "700 40px Poppins, sans-serif" }}
          >
            PH
          </text>
        </svg>
      </span>
      <span className="min-w-0 leading-none">
        <span className="block truncate font-display text-lg font-extrabold tracking-tight">
          PROJECT <span className="text-primary">HIVE</span>
        </span>
        {!compact && (
          <span className="mt-1 block text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
            Ideas. Built together.
          </span>
        )}
      </span>
    </Link>
  );
}