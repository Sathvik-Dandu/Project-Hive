import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";

export function CtaBand() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
      <Reveal direction="scale">
        <div className="hex-grid relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/20 via-surface to-surface p-10 text-center shadow-gold sm:p-14">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            One place. <span className="text-gradient-gold">Complete project support.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-muted-foreground sm:text-base">
            Share your idea today and get a clear scope, timeline and quote — usually within a few
            hours.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild variant="hero" size="xl" className="rounded-full">
              <Link to="/quote">
                Request a Quote <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="goldOutline" size="xl" className="rounded-full">
              <Link to="/contact">Talk to us</Link>
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}