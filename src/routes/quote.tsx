import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { Contact } from "@/components/sections/Contact";
import { Pricing } from "@/components/sections/Pricing";

const title = "Project Hive";
const description =
  "Tell us your project type, technology and deadline and get a clear, no-obligation quote from Project Hive.";

export const Route = createFileRoute("/quote")({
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
        eyebrow="Request a quote"
        title="Start your project today"
        subtitle="Fill in a few details and we'll come back with scope, timeline and pricing."
      />
      <Contact />
      <Pricing />
    </>
  ),
});