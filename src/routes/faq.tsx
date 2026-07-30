import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { Faq } from "@/components/sections/Faq";
import { CtaBand } from "@/components/sections/CtaBand";
import { FAQS } from "@/lib/site-data";

const title = "Project Hive";
const description =
  "Answers about project timelines, customization, source code, documentation, viva help and standalone research papers.";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: () => (
    <>
      <PageHeader
        eyebrow="FAQ"
        title="Everything you wanted to ask"
        subtitle="Short, honest answers about how we work with students."
      />
      <Faq />
      <div className="pt-20">
        <CtaBand />
      </div>
    </>
  ),
});