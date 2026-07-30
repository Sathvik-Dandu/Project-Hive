import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { Contact } from "@/components/sections/Contact";

const title = "Project Hive";
const description =
  "Reach Project Hive on email, WhatsApp or Instagram, or send your project requirements for a quote and timeline.";

export const Route = createFileRoute("/contact")({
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
        eyebrow="Contact"
        title="Let's talk about your project"
        subtitle="Share your requirements and deadline — we usually respond within a few hours."
      />
      <Contact />
    </>
  ),
});