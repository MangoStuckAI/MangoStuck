"use client";

import { motion } from "framer-motion";
import { SectionWrapper, SectionHeading } from "@/components/ui/section-wrapper";
import { processSteps } from "@/lib/data/process";
import { fadeUp, staggerContainer, viewport } from "@/lib/design-system/motion";

export function HowWeWork() {
  return (
    <SectionWrapper id="process" padding="lg">
      <SectionHeading
        eyebrow="How we work"
        title={
          <>
            A calm, predictable process —
            <br className="hidden md:block" /> from kickoff to long-term support.
          </>
        }
        description="Every engagement follows the same six-step rhythm. You always know what's happening, what's next, and what's at risk."
      />

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        variants={staggerContainer(0.08)}
        className="relative mt-16"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-border to-transparent md:block"
        />

        <div className="grid gap-5 md:grid-cols-2 md:gap-x-12 md:gap-y-10">
          {processSteps.map((step, i) => (
            <motion.div
              key={step.index}
              variants={fadeUp}
              className={`relative ${
                i % 2 === 1 ? "md:translate-y-12" : ""
              }`}
            >
              <div className="surface-card relative h-full p-7 transition-all duration-300 hover:border-brand/30">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-elevated text-brand">
                    <step.icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs text-muted">
                    {step.index}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
