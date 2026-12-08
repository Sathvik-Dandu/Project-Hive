import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { Icon } from "@/components/site/Icon";
import { FUTURE_FEATURES } from "@/lib/site-data";

export function FutureFeatures() {
  return (
    <section id="future-features" className="scroll-mt-24 bg-daylight py-24 lg:py-32">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading
          title="Free tools we're building for students"
          subtitle="Still under construction. They'll help you plan, price and track your project yourself, right in the browser."
        />
        <Reveal className="mt-14">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FUTURE_FEATURES.map((f) => (
              <li
                key={f.title}
                className="rounded-[var(--radius-xl)] border-2 border-dashed border-ink/30 p-6"
              >
                <Icon name={f.icon} className="h-6 w-6 text-ink" aria-hidden="true" />
                <h3 className="mt-4 font-display text-base font-semibold text-ink">{f.title}</h3>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink/70">{f.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
