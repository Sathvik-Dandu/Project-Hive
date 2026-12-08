import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { WORKFLOW } from "@/lib/site-data";

const PHASES = [
  { name: "Plan it", range: [0, 3] },
  { name: "Make it", range: [3, 6] },
  { name: "Hand it in", range: [6, 9] },
] as const;

const HEX = "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)";

export function Workflow() {
  return (
    <section id="workflow" className="scroll-mt-24 border-y-2 border-ink bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading
          title="Nine steps from idea to viva"
          subtitle="You always know which step your project is on and what comes next. Most projects finish in 2 to 5 days."
        />

        <ol className="mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
          {PHASES.map((phase, p) => (
            <li key={phase.name}>
              <Reveal delay={p * 0.08}>
                <div className="flex items-center gap-3 border-b-2 border-ink pb-4">
                  <span className="font-display text-xl font-bold text-ink">{phase.name}</span>
                  <span className="h-2.5 flex-1 rounded-full bg-muted" aria-hidden="true">
                    <span
                      className="block h-full rounded-full bg-honey"
                      style={{ width: `${((p + 1) / PHASES.length) * 100}%` }}
                    />
                  </span>
                </div>
                <ol className="mt-2">
                  {WORKFLOW.slice(phase.range[0], phase.range[1]).map((item, j) => {
                    const n = phase.range[0] + j + 1;
                    return (
                      <li
                        key={item.step + n}
                        className="flex gap-4 border-b border-ink/10 py-5 last:border-b-0"
                      >
                        <span
                          className="grid h-10 w-[46px] shrink-0 place-items-center bg-honey font-display text-sm font-bold text-ink"
                          style={{ clipPath: HEX }}
                          aria-label={`Step ${n}`}
                        >
                          {n}
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-display text-base font-semibold text-ink">
                            {item.step}
                          </h3>
                          <p className="mt-1 text-[0.95rem] leading-relaxed text-ink/70">
                            {item.text}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
