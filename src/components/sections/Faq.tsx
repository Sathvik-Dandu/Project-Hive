import { Reveal } from "@/components/site/Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CONTACT, FAQS } from "@/lib/site-data";

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 bg-white py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.04] tracking-[-0.035em] text-ink">
              Questions students ask us
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink/70">
              Something else on your mind?{" "}
              <a
                href={`mailto:${CONTACT.email}`}
                className="font-semibold text-ink underline decoration-honey-deep decoration-[3px] underline-offset-4"
              >
                Email us
              </a>{" "}
              and we&apos;ll reply within a few hours.
            </p>
          </div>
        </Reveal>
        <Reveal className="lg:col-span-8">
          <Accordion type="single" collapsible className="border-t-2 border-ink">
            {FAQS.map((faq, i) => (
              <AccordionItem key={faq.q} value={`item-${i}`} className="border-b-2 border-ink">
                <AccordionTrigger className="py-6 text-left font-display text-lg font-semibold text-ink hover:no-underline [&>svg]:h-5 [&>svg]:w-5 [&>svg]:text-ink">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="max-w-[40rem] pb-6 text-base leading-relaxed text-ink/75">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
