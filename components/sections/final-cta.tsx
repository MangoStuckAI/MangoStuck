"use client";

import { motion } from "framer-motion";
import { CTAButton } from "@/components/ui/cta-button";
import { fadeUp, staggerContainer, viewport } from "@/lib/design-system/motion";
import { GridBackdrop } from "@/components/animations/grid-backdrop";

interface FinalCTAProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function FinalCTA({
  eyebrow = "Let's talk",
  title = "Have something ambitious to build?",
  description = "Tell us the problem. We'll come back within 24 hours with a concrete approach, a team, and a calendar invite.",
  primaryLabel = "Book Discovery Call",
  primaryHref = "/contact",
  secondaryLabel = "Contact Our Team",
  secondaryHref = "/contact#form",
}: FinalCTAProps) {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="container-default">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          variants={staggerContainer(0.08)}
          className="relative overflow-hidden rounded-3xl border border-border bg-elevated px-8 py-16 text-center md:px-20 md:py-24"
        >
          <GridBackdrop variant="fade-bottom" />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-96 w-3/4 rounded-full opacity-50 blur-3xl"
            style={{
              background:
                "radial-gradient(closest-side, rgba(126,217,87,0.35), transparent 70%)",
            }}
          />

          <motion.span
            variants={fadeUp}
            className="relative inline-flex items-center rounded-full border border-brand/30 bg-brand/5 px-3 py-1 text-xs font-medium uppercase tracking-wider text-brand"
          >
            {eyebrow}
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="balance relative mt-6 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl"
          >
            {title}
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="pretty relative mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg"
          >
            {description}
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="relative mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <CTAButton href={primaryHref} size="lg" withArrow>
              {primaryLabel}
            </CTAButton>
            <CTAButton href={secondaryHref} size="lg" variant="outline">
              {secondaryLabel}
            </CTAButton>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
