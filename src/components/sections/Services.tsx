import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { Icon } from "@/components/site/Icon";
import { SERVICES } from "@/lib/site-data";

const HEX = "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)";
const FILLS = ["var(--honey)", "var(--sky)", "var(--pollen)"];

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 bg-daylight py-24 lg:py-32">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading
          title="Everything your project needs, in one place"
          subtitle="Take one service or all three. Most students bundle the project and paper together."
        />

        <div className="mt-14 border-t-2 border-ink">
          {SERVICES.map((service, i) => (
            <Reveal key={service.slug}>
              <article className="grid gap-6 border-b-2 border-ink py-10 lg:grid-cols-12 lg:gap-10 lg:py-12">
                <div className="flex items-start gap-5 lg:col-span-5">
                  <span
                    className="grid h-16 w-[74px] shrink-0 place-items-center text-ink"
                    style={{ clipPath: HEX, background: FILLS[i] }}
                  >
                    <Icon name={service.icon} className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-ink">
                      {service.title}
                    </h3>
                    <p className="mt-2 max-w-[26rem] text-base leading-relaxed text-ink/70">
                      {service.description}
                    </p>
                  </div>
                </div>
                <ul className="flex flex-wrap content-start gap-2 lg:col-span-7">
                  {service.features.map((f) => (
                    <li
                      key={f}
                      className="rounded-full border-[1.5px] border-ink/20 bg-white px-4 py-2 text-[0.92rem] font-medium text-ink"
                    >
                      {f}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
