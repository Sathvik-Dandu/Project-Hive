import { motion } from "motion/react";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Icon } from "@/components/site/Icon";
import { WHY_US } from "@/lib/site-data";

export function WhyUs() {
  return (
    <section
      id="why-us"
      className="relative overflow-hidden bg-surface-2/40 py-20 scroll-mt-24 lg:py-28 lg:scroll-mt-28"
    >
      <div className="hex-grid pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Project Hive?"
          title="Built for students who want to actually understand their project"
          subtitle="Not a code-drop service — a mentorship-led delivery partner for your academics."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_US.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              whileHover={{ y: -6 }}
              className="card-premium flex gap-4 p-6 hover:border-primary/40 hover:shadow-gold"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/12 text-primary">
                <Icon name={item.icon} className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h3 className="text-base font-semibold">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}