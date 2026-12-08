import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Icon } from "@/components/site/Icon";
import { PORTFOLIO_CATEGORIES, PROJECTS } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const HEX = "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)";

export function Portfolio({ limit }: { limit?: number }) {
  const [active, setActive] = useState("All");
  const reduce = useReducedMotion();
  const filtered = PROJECTS.filter((p) => active === "All" || p.category === active).slice(
    0,
    limit ?? PROJECTS.length,
  );
  const available = new Set(PROJECTS.map((p) => p.category));
  const categories = PORTFOLIO_CATEGORIES.filter((c) => c === "All" || available.has(c));

  return (
    <section id="portfolio" className="scroll-mt-24 bg-sky py-24 lg:py-32">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading
          title="Projects students have submitted"
          subtitle="A few recent builds across web, AI, blockchain, cloud and mobile. Yours can look like any of these, or nothing like them."
        />

        <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              aria-pressed={active === cat}
              className={cn(
                "rounded-full border-2 px-4 py-2 text-sm font-semibold transition-colors duration-200",
                active === cat
                  ? "border-ink bg-ink text-white"
                  : "border-ink/20 bg-white/60 text-ink hover:border-ink",
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.ul layout={!reduce} className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((project) => (
              <motion.li
                key={project.title}
                layout={!reduce}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col rounded-[var(--radius-xl)] border-2 border-ink bg-white p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className="grid h-12 w-14 place-items-center bg-honey text-ink"
                    style={{ clipPath: HEX }}
                  >
                    <Icon name={project.icon} className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium text-ink/60">{project.category}</span>
                </div>
                <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-ink">
                  {project.title}
                </h3>
                <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-ink/70">
                  {project.description}
                </p>
                <p className="mt-5 border-t border-ink/10 pt-4 text-sm font-medium text-ink">
                  {project.tech.join(", ")}
                </p>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {filtered.length === 0 && (
          <p className="mt-10 text-lg text-ink/70">
            Nothing in this category on the homepage yet.{" "}
            <a href="/#contact" className="font-semibold text-ink underline underline-offset-4">
              Ask us about one
            </a>
            .
          </p>
        )}

        <p className="mt-12 text-lg text-ink">
          Have something different in mind?{" "}
          <a
            href="/#contact"
            className="font-semibold underline decoration-honey-deep decoration-[3px] underline-offset-[6px] hover:decoration-ink"
          >
            Tell us your idea
          </a>
        </p>
      </div>
    </section>
  );
}
