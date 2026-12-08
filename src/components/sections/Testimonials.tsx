import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { TESTIMONIALS } from "@/lib/site-data";

const HEX = "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)";

export function Testimonials() {
  const [lead, ...rest] = TESTIMONIALS;
  return (
    <section id="testimonials" className="scroll-mt-24 border-y-2 border-ink bg-pollen py-24 lg:py-32">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading title="Students who walked into their viva ready" />

        <Reveal className="mt-14 grid gap-12 lg:grid-cols-12">
          <figure className="lg:col-span-5">
            <blockquote className="font-display text-[clamp(1.5rem,2.6vw,2.1rem)] font-semibold leading-[1.25] tracking-[-0.02em] text-ink">
              “{lead.text}”
            </blockquote>
            <Caption name={lead.name} university={lead.university} />
          </figure>

          <ul className="grid gap-x-8 sm:grid-cols-2 lg:col-span-7">
            {rest.map((t) => (
              <li key={t.name} className="border-t-2 border-ink/15 py-6">
                <figure>
                  <blockquote className="text-base leading-relaxed text-ink">“{t.text}”</blockquote>
                  <Caption name={t.name} university={t.university} small />
                </figure>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function Caption({ name, university, small }: { name: string; university: string; small?: boolean }) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("");
  return (
    <figcaption className="mt-5 flex min-w-0 items-center gap-3">
      <span
        className={
          "grid shrink-0 place-items-center bg-ink font-display font-bold text-honey " +
          (small ? "h-10 w-[35px] text-xs" : "h-12 w-[42px] text-sm")
        }
        style={{ clipPath: HEX }}
        aria-hidden="true"
      >
        {initials}
      </span>
      <span className="min-w-0">
        <span className="block truncate font-semibold text-ink">{name}</span>
        <span className="block truncate text-sm text-ink/65">{university}</span>
      </span>
    </figcaption>
  );
}
