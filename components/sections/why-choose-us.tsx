"use client";

import { motion } from "framer-motion";
import { SectionWrapper, SectionHeading } from "@/components/ui/section-wrapper";
import { reasons } from "@/lib/data/why-us";
import { fadeUp, staggerContainer, viewport } from "@/lib/design-system/motion";

export function WhyChooseUs() {
  return (
    <SectionWrapper id="why-us" padding="lg">
      <SectionHeading
        eyebrow="Why Mango Stack AI"
        title="Built to be a long-term partner — not a one-off vendor."
        description="The teams we partner with come back to us for the next project, the next product, and the next phase of growth. Here's why."
      />

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        variants={staggerContainer(0.07)}
        className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3"
      >
        {reasons.map((r) => (
          <motion.div
            key={r.title}
            variants={fadeUp}
            className="group relative bg-background p-7 transition-colors duration-300 hover:bg-elevated"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-elevated text-brand transition-colors group-hover:border-brand/30">
              <r.icon className="h-5 w-5" />
            </div>
            <h3 className="mt-6 text-base font-semibold tracking-tight text-foreground">
              {r.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {r.description}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
