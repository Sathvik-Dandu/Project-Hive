import { motion } from "motion/react";
import { Check, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/site/SectionHeading";

const plans = [
  {
    name: "Academic Projects",
    price: "₹3000",
    note: "Starting from* — based on requirements, prices go up.",
    features: [
      "Mini, major & final-year projects",
      "Your choice of technology stack",
      "Complete source code",
      "Setup & installation support",
      "Code explanation session",
    ],
    cta: "Get Quote",
    to: "/quote" as const,
    featured: false,
  },
  {
    name: "Complete Package",
    price: "Custom",
    note: "Everything bundled at the best value.",
    features: [
      "Project",
      "Research Paper",
      "Presentation",
      "Deployment (if needed)",
      "Viva preparation",
    ],
    cta: "Contact Us",
    to: "/contact" as const,
    featured: true,
  },
  {
    name: "Research Papers",
    price: "₹1750",
    note: "Starting from* — quality. originality. excellence.",
    features: [
      "IEEE-style formatting",
      "Literature review",
      "Citation & reference support",
      "Plagiarism-aware writing",
      "Journal submission guidance",
    ],
    cta: "Know More",
    to: "/research-papers" as const,
    featured: false,
  },
];

export function Pricing() {
  return (
    <section
      id="pricing"
      className="relative bg-surface-2/40 py-20 scroll-mt-24 lg:py-28 lg:scroll-mt-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span id="research-papers" className="sr-only" aria-hidden="true" />
        <SectionHeading
          eyebrow="Pricing"
          title="Student-friendly, transparent pricing"
          subtitle="Final pricing depends on scope, technology and timeline — you always get a clear quote before we start."
        />

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className={`card-premium relative flex flex-col p-8 ${
                plan.featured
                  ? "border-primary/50 shadow-gold lg:scale-[1.03]"
                  : "hover:border-primary/40 hover:shadow-gold"
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-gradient-gold px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary-foreground">
                  <Star className="h-3 w-3" /> Most popular
                </span>
              )}
              <h3 className="text-lg font-bold uppercase tracking-wide">{plan.name}</h3>
              <p className="mt-4 font-display text-4xl font-extrabold text-primary">
                {plan.price}
                {plan.price !== "Custom" && (
                  <span className="align-super text-base">*</span>
                )}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">{plan.note}</p>
              <ul className="mt-6 flex-1 space-y-2.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                asChild
                variant={plan.featured ? "hero" : "goldOutline"}
                size="xl"
                className="mt-8 w-full rounded-full"
              >
                <a href="/#contact">{plan.cta}</a>
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}