import { motion } from "motion/react";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Icon } from "@/components/site/Icon";
import { FUTURE_FEATURES } from "@/lib/site-data";

export function FutureFeatures() {
  return (
    <section
      id="future-features"
      className="mx-auto max-w-7xl px-4 py-20 scroll-mt-24 sm:px-6 lg:px-8 lg:py-28 lg:scroll-mt-28"
    >
      <SectionHeading
        eyebrow="Coming soon"
        title="AI tools we're building for students"
        subtitle="Free, in-browser tools to plan, price and track your academic project."
      />
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FUTURE_FEATURES.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            className="card-premium relative overflow-hidden p-6 hover:border-primary/40 hover:shadow-gold"
          >
            <span className="absolute right-4 top-4 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
              Soon
            </span>
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/12 text-primary">
              <Icon name={f.icon} className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-base font-semibold">{f.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
            <div className="mt-5 space-y-2" aria-hidden="true">
              <div className="h-2 w-4/5 animate-pulse rounded-full bg-muted" />
              <div className="h-2 w-3/5 animate-pulse rounded-full bg-muted" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}