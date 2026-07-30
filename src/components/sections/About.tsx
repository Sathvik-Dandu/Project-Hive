import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";
import aboutImage from "@/assets/about-students.jpg";

const points = [
  "Idea validation and topic selection",
  "Project development in your chosen stack",
  "Research paper writing and IEEE formatting",
  "Documentation, PPT and deployment",
  "Code explanation and viva preparation",
];

export function About() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal direction="left">
          <div className="relative overflow-hidden rounded-3xl border border-glass-border shadow-elevated">
            <img
              src={aboutImage}
              alt="College students collaborating on a project around a laptop"
              width={1024}
              height={768}
              loading="lazy"
              className="w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
        </Reveal>

        <Reveal direction="right">
          <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            About Project Hive
          </span>
          <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            Have a project idea but don&apos;t know{" "}
            <span className="text-gradient-gold">where to start?</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Need help with your academic project, research paper, documentation or presentation?
            Project Hive supports students from idea validation to project development, research
            paper writing, documentation, PPT preparation, deployment and viva preparation.
          </p>
          <ul className="mt-7 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm sm:text-base">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span className="text-muted-foreground">{p}</span>
              </li>
            ))}
          </ul>
          <Button asChild variant="hero" size="xl" className="mt-9 rounded-full">
            <Link to="/about">
              Know more about us <ArrowRight />
            </Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}