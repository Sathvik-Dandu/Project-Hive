import { Check } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import aboutImage from "@/assets/about-students.jpg";

const points = [
  "Pick a topic that fits your branch and your guide",
  "Build it in a stack you can actually defend",
  "Write the paper in IEEE format alongside the code",
  "Walk into the viva knowing every line",
];

const HEX = "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-daylight py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1200px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <Reveal className="order-2 lg:order-1 lg:col-span-5">
          <div className="relative mx-auto aspect-[0.866] w-full max-w-[420px]">
            <div
              className="absolute inset-0 translate-x-4 translate-y-4 bg-honey"
              style={{ clipPath: HEX }}
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-ink p-[6px]" style={{ clipPath: HEX }}>
              <img
                src={aboutImage}
                alt="College students working through a project together around a laptop"
                width={1024}
                height={768}
                loading="lazy"
                className="h-full w-full object-cover"
                style={{ clipPath: HEX }}
              />
            </div>
          </div>
        </Reveal>

        <Reveal className="order-1 lg:order-2 lg:col-span-7 lg:pl-8">
          <h2 className="font-display text-[clamp(2rem,4.4vw,3.4rem)] font-bold leading-[1.04] tracking-[-0.035em] text-ink">
            Got a project idea but no idea where to start?
          </h2>
          <p className="mt-6 max-w-[36rem] text-lg leading-relaxed text-ink/75">
            That&apos;s where most students are when they find us. Project Hive is a small team of
            engineers and researchers who help you go from a rough idea to a finished, submitted
            project. You stay in the loop the whole way, so it&apos;s your project when it&apos;s
            done.
          </p>
          <ul className="mt-9 grid gap-4 sm:grid-cols-2">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-base leading-snug text-ink">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sprout text-white">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
