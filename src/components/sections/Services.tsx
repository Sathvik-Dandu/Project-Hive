import { ArrowRight, Check } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Icon } from "@/components/site/Icon";
import { SERVICES } from "@/lib/site-data";

export function Services() {
  return (
    <section
      id="services"
      className="relative bg-surface-2/40 py-20 scroll-mt-24 lg:py-28 lg:scroll-mt-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What we do"
          title="One place. Complete project support."
          subtitle="Three focused services that cover everything between your first idea and your final viva."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <motion.article
              key={service.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ y: -8 }}
              className="card-premium group flex flex-col p-7 hover:border-primary/40 hover:shadow-gold"
            >
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-gold text-primary-foreground shadow-gold">
                <Icon name={service.icon} className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-bold">{service.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
              <ul className="mt-6 grid flex-1 grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
                {service.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 shrink-0 text-primary" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button asChild variant="goldOutline" className="mt-7 w-full rounded-full">
                <a href="/#contact">
                  Get started <ArrowRight />
                </a>
              </Button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}