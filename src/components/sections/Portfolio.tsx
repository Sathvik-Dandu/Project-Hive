import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Icon } from "@/components/site/Icon";
import { PORTFOLIO_CATEGORIES, PROJECTS } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function Portfolio({ limit }: { limit?: number }) {
  const [active, setActive] = useState("All");
  const filtered = PROJECTS.filter((p) => active === "All" || p.category === active).slice(
    0,
    limit ?? PROJECTS.length,
  );

  return (
    <section
      id="portfolio"
      className="mx-auto max-w-7xl px-4 py-20 scroll-mt-24 sm:px-6 lg:px-8 lg:py-28 lg:scroll-mt-28"
    >
      <SectionHeading
        eyebrow="Portfolio"
        title="Projects we've delivered"
        subtitle="A snapshot of academic builds across web, AI, blockchain, cloud and mobile."
      />

      <div className="mt-10 flex flex-wrap justify-center gap-2">
        {PORTFOLIO_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={cn(
              "rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300",
              active === cat
                ? "border-transparent bg-gradient-gold text-primary-foreground shadow-gold"
                : "border-glass-border text-muted-foreground hover:border-primary/40 hover:text-primary",
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <motion.div layout className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.article
              key={project.title}
              layout
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.4 }}
              whileHover={{ y: -8 }}
              className="card-premium group overflow-hidden hover:border-primary/40 hover:shadow-gold"
            >
              <div className="hex-grid relative grid h-40 place-items-center bg-gradient-to-br from-primary/25 via-primary/5 to-transparent">
                <Icon
                  name={project.icon}
                  className="h-12 w-12 text-primary transition-transform duration-500 group-hover:scale-110"
                />
                <span className="absolute right-3 top-3 rounded-full border border-glass-border bg-background/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary backdrop-blur">
                  {project.category}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-medium text-primary"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <Button asChild variant="ghost" className="mt-5 px-0 text-primary hover:bg-transparent">
                  <a href="/#contact">
                    View Details <ArrowUpRight />
                  </a>
                </Button>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}