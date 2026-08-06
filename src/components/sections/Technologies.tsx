import { motion } from "motion/react";
import { SectionHeading } from "@/components/site/SectionHeading";
import { TECHNOLOGIES } from "@/lib/site-data";

export function Technologies() {
  return (
    <section
      id="technologies"
      className="mx-auto max-w-7xl px-4 py-20 scroll-mt-24 sm:px-6 lg:px-8 lg:py-28 lg:scroll-mt-28"
    >
      <SectionHeading
        eyebrow="Tech stack"
        title="Modern technologies, industry standards"
        subtitle="We build with the same tools used by product teams — so your project stands out in evaluation and in interviews."
      />

      <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {TECHNOLOGIES.map((tech, i) => (
          <motion.div
            key={tech.name}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: (i % 6) * 0.05 }}
            whileHover={{ y: -6, scale: 1.04 }}
            className="card-premium grid place-items-center gap-2 px-3 py-5 text-center hover:border-primary/50 hover:shadow-gold"
          >
            <img
              src={tech.logo}
              alt={tech.name}
              className="h-10 w-10 object-contain"
              loading="lazy"
            />
            <span className="text-xs font-medium text-muted-foreground">{tech.name}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}