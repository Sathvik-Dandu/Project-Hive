import { motion } from "motion/react";
import { SectionHeading } from "@/components/site/SectionHeading";
import { WORKFLOW } from "@/lib/site-data";

export function Workflow() {
  return (
    <section
      id="workflow"
      className="mx-auto max-w-5xl px-4 py-20 scroll-mt-24 sm:px-6 lg:px-8 lg:py-28 lg:scroll-mt-28"
    >
      <SectionHeading
        eyebrow="How it works"
        title="A workflow you can track, step by step"
        subtitle="Clear milestones from the first conversation to your final delivery."
      />

      <ol className="relative mt-16 space-y-8 before:absolute before:left-5 before:top-2 before:h-full before:w-px before:bg-gradient-to-b before:from-primary before:via-primary/40 before:to-transparent sm:before:left-1/2">
        {WORKFLOW.map((item, i) => {
          const isEven = i % 2 === 0;
          return (
            <motion.li
              key={item.step}
              initial={{ opacity: 0, x: isEven ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className={`relative pl-14 sm:w-1/2 ${
                isEven
                  ? "sm:ml-0 sm:pl-0 sm:pr-12 sm:text-right"
                  : "sm:ml-auto sm:pl-12 sm:pr-0"
              }`}
            >
              <span
                className={`absolute top-1 z-10 grid h-10 w-10 place-items-center rounded-full bg-gradient-gold font-display text-sm font-bold text-primary-foreground shadow-gold ${
                  isEven
                    ? "left-0 sm:left-auto sm:right-0 sm:translate-x-1/2"
                    : "left-0 sm:-translate-x-1/2"
                }`}
              >
                {i + 1}
              </span>
              <div className="card-premium p-5 hover:border-primary/40 hover:shadow-gold">
                <h3 className="text-lg font-bold">{item.step}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {item.text}
                </p>
              </div>
            </motion.li>
          );
        })}
      </ol>
    </section>
  );
}