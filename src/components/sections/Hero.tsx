import { Code2, FileText, Presentation, GraduationCap, type LucideIcon } from "lucide-react";
import { STATS } from "@/lib/site-data";
import { cn } from "@/lib/utils";

type Cell = {
  verb: string;
  gives: string;
  icon: LucideIcon;
  left: string;
  top: string;
  final?: boolean;
};

// Flat-top hexes in a diamond cluster. Hex width = 40% of the stage, height = 50% of it.
const CELLS: Cell[] = [
  { verb: "Build", gives: "Working code you can explain", icon: Code2, left: "0%", top: "25%" },
  { verb: "Research", gives: "An IEEE-format paper", icon: FileText, left: "30%", top: "0%" },
  { verb: "Present", gives: "Slides and a live demo", icon: Presentation, left: "30%", top: "50%" },
  {
    verb: "Succeed",
    gives: "Viva-ready, on time",
    icon: GraduationCap,
    left: "60%",
    top: "25%",
    final: true,
  },
];

// Hex centres in a 100 x 69.28 viewBox (stage aspect = 2H : 2.5W).
const PATH = "M20 34.64 L50 17.32 L50 51.96 L80 34.64";

const HEX = "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-honey pt-28 scroll-mt-24 sm:pt-32 lg:pt-36"
    >
      <div className="hex-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-[1200px] items-center gap-14 px-5 pb-16 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:pb-24">
        <div className="lg:col-span-7">
          <h1 className="font-display text-[clamp(3rem,8.2vw,6.4rem)] font-bold leading-[0.95] tracking-[-0.045em] text-ink">
            Build.
            <br />
            Research.
            <br />
            Present.
            <br />
            Succeed.
          </h1>

          <p className="mt-8 max-w-[34rem] text-lg leading-relaxed text-ink/80 sm:text-xl">
            Project Hive takes your academic project from first idea to final viva: working code,
            a paper in IEEE format, a presentation, and the confidence to explain every line of it.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/#contact"
              className="press inline-flex h-14 items-center rounded-full border-2 border-ink bg-ink px-8 text-base font-semibold text-white [box-shadow:0_4px_0_0_var(--honey-deep)] hover:[box-shadow:0_6px_0_0_var(--honey-deep)]"
            >
              Start your project
            </a>
            <a
              href="/#portfolio"
              className="inline-flex h-14 items-center rounded-full border-2 border-ink px-8 text-base font-semibold text-ink transition-colors hover:bg-white/50"
            >
              See projects we&apos;ve built
            </a>
          </div>
        </div>

        {/* The journey: four cells light up in order, ending on "Succeed". */}
        <div className="lg:col-span-5">
          <div
            className="@container relative mx-auto w-full max-w-[560px]"
            style={{ aspectRatio: "100 / 69.28" }}
            role="list"
            aria-label="What you get at each stage"
          >
            <svg
              viewBox="0 0 100 69.28"
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              aria-hidden="true"
            >
              <path
                d={PATH}
                fill="none"
                stroke="var(--ink)"
                strokeWidth="0.9"
                strokeLinecap="round"
                strokeDasharray="0.1 2.2"
                className="hive-path"
              />
            </svg>

            {CELLS.map((cell, i) => {
              const Icon = cell.icon;
              return (
                <div
                  key={cell.verb}
                  role="listitem"
                  className="hive-cell absolute"
                  style={{
                    left: cell.left,
                    top: cell.top,
                    width: "40%",
                    height: "50%",
                    animationDelay: `${0.25 + i * 0.4}s`,
                  }}
                >
                  <div className="h-full w-full scale-[0.93] bg-ink p-[1.1cqw]" style={{ clipPath: HEX }}>
                    <div
                      className={cn(
                        "flex h-full w-full flex-col items-center justify-center px-[18%] text-center",
                        cell.final ? "bg-ink text-white" : "bg-white text-ink",
                      )}
                      style={{ clipPath: HEX }}
                    >
                      <Icon
                        className={cn("h-[6.5cqw] w-[6.5cqw]", cell.final && "text-honey")}
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span className="mt-[1.6cqw] font-display text-[4.3cqw] font-bold leading-none tracking-tight">
                        {cell.verb}
                      </span>
                      <span
                        className={cn(
                          "mt-[1.2cqw] hidden text-[2.6cqw] leading-snug @sm:block",
                          cell.final ? "text-white/75" : "text-ink/70",
                        )}
                      >
                        {cell.gives}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="relative border-t-2 border-ink bg-ink text-white">
        <dl className="mx-auto grid max-w-[1200px] grid-cols-2 gap-y-6 px-5 py-7 sm:px-8 md:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex items-baseline gap-3">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-display text-3xl font-bold text-honey sm:text-4xl">
                {stat.value}
                {stat.suffix}
              </dd>
              <dd className="text-sm leading-tight text-white/75" aria-hidden="true">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
