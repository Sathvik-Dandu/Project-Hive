import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { Portfolio } from "@/components/sections/Portfolio";
import { CtaBand } from "@/components/sections/CtaBand";

const title = "Project Hive";
const description =
  "Explore academic projects delivered by Project Hive across web development, AI, machine learning, blockchain, cloud, data science and mobile apps.";

export const Route = createFileRoute("/portfolio")({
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
        eyebrow="Portfolio"
        title="Projects built with students, not just for them"
        subtitle="Filter by domain to see the kind of work we deliver across engineering branches."
      />
      <Portfolio />
      <CtaBand />
    </>
  ),
});