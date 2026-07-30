import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/site/PageHeader";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { SERVICES } from "@/lib/site-data";

const title = "Project Hive";
const description =
  "IEEE-style research paper writing, literature review, citation support, formatting and journal submission guidance for students. Starting from ₹1750.";

const process = [
  "Topic finalisation and novelty check",
  "Literature review with credible references",
  "Methodology and results drafting",
  "IEEE / journal formatting and citations",
  "Plagiarism-aware revision rounds",
  "Submission and publication guidance",
];

export const Route = createFileRoute("/research-papers")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: ResearchPapers,
});

function ResearchPapers() {
  const service = SERVICES[1];
  return (
    <>
      <PageHeader
        eyebrow="Research Papers"
        title="Publish-ready research, written properly"
        subtitle="Standalone papers or paper + project packages — formatted to IEEE and journal standards."
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal direction="left" className="card-premium p-8">
            <h2 className="text-2xl font-bold">What&apos;s included</h2>
            <ul className="mt-6 space-y-3">
              {service.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal direction="right" className="card-premium p-8">
            <h2 className="text-2xl font-bold">How we work</h2>
            <ol className="mt-6 space-y-4">
              {process.map((p, i) => (
                <li key={p} className="flex gap-3 text-sm text-muted-foreground">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary/15 text-xs font-bold text-primary">
                    {i + 1}
                  </span>
                  {p}
                </li>
              ))}
            </ol>
            <p className="mt-8 font-display text-3xl font-extrabold text-primary">
              ₹1750<span className="align-super text-base">*</span>
            </p>
            <p className="text-xs text-muted-foreground">
              Starting from — quality. originality. excellence.
            </p>
            <Button asChild variant="hero" size="xl" className="mt-6 w-full rounded-full">
              <Link to="/quote">Request paper support</Link>
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="bg-surface-2/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Packages"
            title="Project + Research Paper, delivered together"
            subtitle="The most common choice for final-year students — one team, one timeline, consistent content across code and paper."
          />
        </div>
      </section>

      <div className="pt-20">
        <CtaBand />
      </div>
    </>
  );
}