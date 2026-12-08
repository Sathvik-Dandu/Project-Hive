import { Check } from "lucide-react";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Academic project",
    from: true,
    price: "₹3,000",
    note: "Price grows with scope and stack.",
    features: [
      "Mini, major or final-year project",
      "Your choice of technology stack",
      "Complete, commented source code",
      "Setup and installation support",
      "A code walkthrough session",
    ],
    cta: "Get a quote",
    featured: false,
  },
  {
    name: "Complete package",
    from: false,
    price: "Custom",
    note: "Everything bundled, at the best value.",
    features: [
      "The project",
      "Research paper in IEEE format",
      "Presentation and demo prep",
      "Deployment, if you need it",
      "Mock viva sessions",
    ],
    cta: "Plan my package",
    featured: true,
  },
  {
    name: "Research paper",
    from: true,
    price: "₹1,750",
    note: "Original writing, properly cited.",
    features: [
      "IEEE-style formatting",
      "Literature review",
      "Citations and references",
      "Plagiarism-aware writing",
      "Journal submission guidance",
    ],
    cta: "Get a quote",
    featured: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-24 bg-daylight py-24 lg:py-32">
      <span id="research-papers" className="sr-only" aria-hidden="true" />
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading
          title="Student-friendly prices, quoted up front"
          subtitle="You get a clear quote and timeline before any work starts. No surprises at submission time."
        />

        <Reveal className="mt-14">
          <ul className="grid items-stretch gap-6 lg:grid-cols-3">
            {plans.map((plan) => (
              <li
                key={plan.name}
                className={cn(
                  "flex flex-col rounded-[var(--radius-xl)] border-2 border-ink p-8",
                  plan.featured
                    ? "bg-honey [box-shadow:8px_8px_0_0_var(--ink)] lg:-translate-y-3"
                    : "bg-white",
                )}
              >
                <h3 className="font-display text-lg font-semibold text-ink">{plan.name}</h3>
                <p className="mt-6 text-sm font-medium text-ink/65">
                  {plan.from ? "Starting from" : "Priced for your project"}
                </p>
                <p className="font-display text-5xl font-bold tracking-tight text-ink">
                  {plan.price}
                </p>
                <p className="mt-2 text-sm text-ink/65">{plan.note}</p>
                <ul className="mt-7 flex-1 space-y-3 border-t-2 border-ink/10 pt-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-[0.95rem] text-ink">
                      <Check
                        className={cn("mt-0.5 h-4 w-4 shrink-0", plan.featured ? "text-ink" : "text-sprout")}
                        strokeWidth={3}
                        aria-hidden="true"
                      />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="/#contact"
                  className={cn(
                    "mt-8 flex h-12 items-center justify-center rounded-full border-2 border-ink font-semibold",
                    plan.featured
                      ? "press bg-ink text-white [box-shadow:0_4px_0_0_var(--honey-deep)] hover:[box-shadow:0_6px_0_0_var(--honey-deep)]"
                      : "text-ink transition-colors hover:bg-pollen",
                  )}
                >
                  {plan.cta}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
