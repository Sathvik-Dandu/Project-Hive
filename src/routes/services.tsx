import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { Services } from "@/components/sections/Services";
import { Technologies } from "@/components/sections/Technologies";
import { Workflow } from "@/components/sections/Workflow";
import { CtaBand } from "@/components/sections/CtaBand";

const title = "Project Hive";
const description =
  "Academic project development, IEEE research paper support and complete documentation, PPT, deployment and viva assistance for college students.";

export const Route = createFileRoute("/services")({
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
        eyebrow="Services"
        title="Everything your academic project needs"
        subtitle="Choose a single service or bundle them into one complete package — built around your university requirements."
      />
      <Services />
      <Workflow />
      <Technologies />
      <CtaBand />
    </>
  ),
});