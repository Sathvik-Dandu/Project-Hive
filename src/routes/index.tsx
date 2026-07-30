import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Technologies } from "@/components/sections/Technologies";
import { WhyUs } from "@/components/sections/WhyUs";
import { Workflow } from "@/components/sections/Workflow";
import { Portfolio } from "@/components/sections/Portfolio";
import { Pricing } from "@/components/sections/Pricing";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";
import { FutureFeatures } from "@/components/sections/FutureFeatures";
import { CtaBand } from "@/components/sections/CtaBand";

const title = "Project Hive";
const description =
  "Build. Research. Present. Succeed. Project Hive delivers end-to-end academic projects, IEEE research papers, documentation, PPTs and viva preparation for college students.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Technologies />
      <WhyUs />
      <Workflow />
      <Portfolio limit={6} />
      <Pricing />
      <Testimonials />
      <FutureFeatures />
      <Faq />
      <Contact />
      <CtaBand />
    </>
  );
}
