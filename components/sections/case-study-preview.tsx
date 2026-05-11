"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionWrapper, SectionHeading } from "@/components/ui/section-wrapper";
import { caseStudies } from "@/lib/data/case-studies";
import { fadeUp, staggerContainer, viewport } from "@/lib/design-system/motion";
import { cn } from "@/lib/utils";

export function CaseStudyPreview() {
  return (
    <SectionWrapper id="case-studies" padding="lg">
      <SectionHeading
        eyebrow="Case studies"
        title="Outcomes we're proud of."
        description="Engagements with real teams, real constraints, and measurable results. Names are masked for client NDAs."
      />

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        variants={staggerContainer(0.1)}
        className="mt-16 grid gap-5 md:grid-cols-3"
      >
        {caseStudies.map((cs) => (
          <motion.div key={cs.slug} variants={fadeUp}>
            <Link
              href={`/case-studies#${cs.slug}`}
              className="group relative block overflow-hidden rounded-2xl border border-border bg-surface/60 transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 focus-ring"
            >
              <div
                className={cn(
                  "relative h-44 overflow-hidden bg-gradient-to-br",
                  cs.imageGradient
                )}
              >
                <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_100%,rgba(5,7,12,0.7),transparent)]" />
                <div className="grid-bg absolute inset-0 opacity-40" />
                <div className="absolute left-5 top-5">
                  <span className="inline-flex rounded-full border border-border bg-background/70 px-2.5 py-1 text-[10px] uppercase tracking-wider text-muted backdrop-blur-sm">
                    {cs.tag}
                  </span>
                </div>
                <div className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background/70 text-foreground backdrop-blur-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>
              <div className="p-6">
                <div className="text-xs uppercase tracking-wider text-muted">
                  {cs.industry}
                </div>
                <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-foreground">
                  {cs.title}
                </h3>
                <div className="mt-5 grid grid-cols-3 gap-3 border-t border-border pt-5">
                  {cs.outcomes.map((o) => (
                    <div key={o.label}>
                      <div className="font-mono text-base font-medium text-foreground">
                        {o.value}
                      </div>
                      <div className="mt-0.5 text-[10px] uppercase tracking-wider text-muted">
                        {o.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
