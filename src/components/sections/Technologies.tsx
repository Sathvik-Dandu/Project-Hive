import { Reveal } from "@/components/site/Reveal";
import { TECHNOLOGIES } from "@/lib/site-data";

export function Technologies() {
  return (
    <section id="technologies" className="scroll-mt-24 bg-daylight py-24 lg:py-28">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-5 sm:px-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <h2 className="font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold leading-[1.08] tracking-[-0.03em] text-ink">
            Built with the tools real teams use
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink/70">
            So your project holds up in evaluation, and in your next interview too.
          </p>
        </Reveal>
        <Reveal className="lg:col-span-8">
          <ul className="flex flex-wrap gap-2.5">
            {TECHNOLOGIES.map((tech) => (
              <li
                key={tech.name}
                className="flex items-center gap-2.5 rounded-full border-[1.5px] border-ink/15 bg-white py-2 pl-2.5 pr-4"
              >
                <img
                  src={tech.logo}
                  alt=""
                  width={24}
                  height={24}
                  className="h-6 w-6 object-contain"
                  loading="lazy"
                />
                <span className="text-[0.92rem] font-medium text-ink">{tech.name}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
