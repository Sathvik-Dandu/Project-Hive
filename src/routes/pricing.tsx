import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { Pricing } from "@/components/sections/Pricing";
import { Faq } from "@/components/sections/Faq";
import { CtaBand } from "@/components/sections/CtaBand";

const title = "Project Hive";
const description =
  "Transparent, student-friendly pricing: academic projects from ₹3000, research papers from ₹1750, and custom complete packages.";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: () => (
    <>
      <PageHeader
        eyebrow="Pricing"
        title="Fair pricing, built for student budgets"
        subtitle="You get a fixed quote after a short requirement discussion — no hidden charges later."
      />
      <Pricing />
      <Faq />
      <div className="pt-20">
        <CtaBand />
      </div>
    </>
  ),
});