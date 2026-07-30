import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Counter } from "@/components/site/Counter";
import { STATS } from "@/lib/site-data";
import heroImage from "@/assets/hero-hive.png";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ backgroundImage: "var(--gradient-hero)" }}
        aria-hidden="true"
      />
      <div className="hex-grid pointer-events-none absolute inset-0 -z-10 opacity-40" aria-hidden="true" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-14 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:pb-28 lg:pt-20">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Your project. Our expertise.
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="mt-6 text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            BUILD. RESEARCH.
            <br />
            <span className="text-gradient-gold">PRESENT. SUCCEED.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Project Hive provides end-to-end academic project development and research support —
            from your first idea to your final presentation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <Button asChild variant="hero" size="xl" className="rounded-full">
              <Link to="/quote">
                Start Your Project <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="goldOutline" size="xl" className="rounded-full">
              <Link to="/services">Explore Services</Link>
            </Button>
          </motion.div>

          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.35 + i * 0.08 }}
                className="card-premium px-4 py-5 text-center hover:-translate-y-1 hover:shadow-gold"
              >
                <p className="font-display text-2xl font-extrabold text-primary sm:text-3xl">
                  <Counter to={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-xs font-medium text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="relative mx-auto w-full max-w-xl"
        >
          <div className="absolute inset-6 -z-10 rounded-full bg-primary/20 blur-3xl" aria-hidden="true" />
          <img
            src={heroImage}
            alt="Illustration of a glowing honeycomb with a laptop, research papers, analytics dashboard and a golden bee"
            width={1200}
            height={1200}
            className="animate-float w-full drop-shadow-2xl"
          />
        </motion.div>
      </div>
    </section>
  );
}