"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionWrapper, SectionHeading } from "@/components/ui/section-wrapper";
import { solutions } from "@/lib/data/solutions";
import { fadeUp, staggerContainer, viewport } from "@/lib/design-system/motion";

export function FeaturedSolutions() {
  const featured = solutions.slice(0, 4);
  return (
    <SectionWrapper id="solutions" padding="lg">
      <SectionHeading
        eyebrow="Solutions"
        title="Packaged plays for high-leverage moments."
        description="When you need a specific outcome, we run a proven solution package — scoped, sprint-paced, and outcome-measured."
      />

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        variants={staggerContainer(0.08)}
        className="mt-16 grid gap-5 md:grid-cols-2"
      >
        {featured.map((solution) => (
          <motion.div key={solution.slug} variants={fadeUp}>
            <Link
              href={`/solutions#${solution.slug}`}
              className="group relative flex h-full overflow-hidden rounded-2xl border border-border bg-surface/60 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/30 hover:bg-elevated focus-ring"
            >
              <div
                aria-hidden
                className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-brand-citrus via-brand to-brand-deep opacity-70 transition-opacity duration-300 group-hover:opacity-100"
              />
              <div className="flex flex-1 flex-col p-7 pl-8">
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-elevated text-brand">
                    <solution.icon className="h-5 w-5" />
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand" />
                </div>
                <h3 className="mt-7 text-xl font-semibold tracking-tight text-foreground">
                  {solution.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {solution.summary}
                </p>
                <ul className="mt-6 grid gap-2 text-xs text-muted">
                  {solution.outcomes.slice(0, 3).map((o) => (
                    <li key={o} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-brand" />
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
