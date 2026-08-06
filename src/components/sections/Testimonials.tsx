import { Star } from "lucide-react";
import { SectionHeading } from "@/components/site/SectionHeading";
import { TESTIMONIALS } from "@/lib/site-data";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="mx-auto max-w-7xl px-4 py-20 scroll-mt-24 sm:px-6 lg:px-8 lg:py-28 lg:scroll-mt-28"
    >
      <SectionHeading
        eyebrow="Testimonials"
        title="Students who submitted with confidence"
        subtitle="Real feedback from students across engineering colleges in India."
      />

      <Carousel opts={{ align: "start", loop: true }} className="mt-14">
        <CarouselContent className="-ml-4">
          {TESTIMONIALS.map((t) => (
            <CarouselItem key={t.name} className="pl-4 sm:basis-1/2 lg:basis-1/3">
              <figure className="card-premium flex h-full flex-col p-7 transition-transform duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-gold">
                <div className="flex gap-0.5 text-primary" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  “{t.text}”
                </blockquote>
                <figcaption className="mt-6 flex min-w-0 items-center gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-gold font-display text-sm font-bold text-primary-foreground">
                    {t.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold">{t.name}</span>
                    <span className="block truncate text-xs text-muted-foreground">
                      {t.university}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="mt-8 flex justify-center gap-3">
          <CarouselPrevious className="static translate-y-0" />
          <CarouselNext className="static translate-y-0" />
        </div>
      </Carousel>
    </section>
  );
}