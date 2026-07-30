import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { About } from "@/components/sections/About";
import { WhyUs } from "@/components/sections/WhyUs";
import { Testimonials } from "@/components/sections/Testimonials";
import { FutureFeatures } from "@/components/sections/FutureFeatures";
import { CtaBand } from "@/components/sections/CtaBand";

const title = "Project Hive";
const description =
  "Project Hive is a student-first team of engineers and researchers helping college students build, document, present and defend their academic projects.";

export const Route = createFileRoute("/about")({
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
        eyebrow="About us"
        title="Ideas. Built together."
        subtitle="We're a small team of engineers and researchers who believe students should understand every line of their project."
      />
      <About />
      <WhyUs />
      <Testimonials />
      <FutureFeatures />
      <CtaBand />
    </>
  ),
});