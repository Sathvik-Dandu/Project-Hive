import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { CtaBand } from "@/components/sections/CtaBand";

const title = "Project Hive";
const description =
  "Guides on choosing final-year project topics, writing IEEE papers, preparing for viva and picking the right technology stack.";

const posts = [
  {
    title: "How to choose a final-year project topic that impresses your panel",
    date: "12 Jul 2026",
    tag: "Project Ideas",
    excerpt:
      "A practical framework for picking a topic that is novel enough to score well and small enough to finish on time.",
  },
  {
    title: "Writing your first IEEE paper: structure, tone and citations",
    date: "28 Jun 2026",
    tag: "Research",
    excerpt:
      "From abstract to references — what reviewers actually look for in a student research paper.",
  },
  {
    title: "MERN vs Django vs Spring Boot for academic projects",
    date: "09 Jun 2026",
    tag: "Tech Stack",
    excerpt: "Choosing a stack based on your syllabus, your timeline and your comfort with code.",
  },
  {
    title: "Viva preparation: 25 questions panels ask about your code",
    date: "21 May 2026",
    tag: "Viva",
    excerpt: "The recurring questions across branches, and how to answer them with confidence.",
  },
  {
    title: "Documentation that gets approved in one review",
    date: "02 May 2026",
    tag: "Documentation",
    excerpt: "Diagrams, chapters and formatting conventions most colleges expect in your report.",
  },
  {
    title: "Deploying your student project so the demo never fails",
    date: "18 Apr 2026",
    tag: "Deployment",
    excerpt: "Free hosting options, environment setup and a fallback plan for demo day.",
  },
];

export const Route = createFileRoute("/blog")({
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
        eyebrow="Blog"
        title="Guides for students building real projects"
        subtitle="Practical writing on project selection, research papers, documentation and viva."
      />
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              whileHover={{ y: -8 }}
              className="card-premium flex flex-col p-6 hover:border-primary/40 hover:shadow-gold"
            >
              <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary">
                {post.tag}
              </span>
              <h2 className="mt-4 text-lg font-bold leading-snug">{post.title}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {post.excerpt}
              </p>
              <div className="mt-5 flex items-center justify-between text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5" /> {post.date}
                </span>
                <Link to="/contact" className="inline-flex items-center gap-1 font-semibold text-primary">
                  Read <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  ),
});