import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { Icon } from "@/components/site/Icon";
import { WHY_US } from "@/lib/site-data";

export function WhyUs() {
  return (
    <section id="why-us" className="on-ink relative scroll-mt-24 overflow-hidden bg-ink py-24 lg:py-32">
      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading
          tone="light"
          title="We don't just hand over code. We make sure you understand it."
          subtitle="Think of us as a mentor with a deadline, not a code-drop service."
        />

        <Reveal className="mt-16">
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_US.map((item) => (
              <li key={item.title} className="flex gap-4 border-t border-white/15 py-6">
                <Icon name={item.icon} className="mt-0.5 h-6 w-6 shrink-0 text-honey" aria-hidden="true" />
                <div className="min-w-0">
                  <h3 className="font-display text-base font-semibold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-white/70">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
