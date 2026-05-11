"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { GridBackdrop, GlowOrbs } from "@/components/animations/grid-backdrop";
import { fadeUp, staggerContainer } from "@/lib/design-system/motion";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  align?: "left" | "center";
}

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
  className,
  align = "center",
}: PageHeaderProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden pb-20 pt-16 md:pb-28 md:pt-24",
        className
      )}
    >
      <GridBackdrop variant="fade-bottom" />
      <GlowOrbs />

      <div className="container-default relative">
        <motion.div
          initial="hidden"
          animate="show"
          variants={staggerContainer(0.08)}
          className={cn(
            "flex flex-col gap-5",
            align === "center"
              ? "mx-auto max-w-3xl items-center text-center"
              : "items-start"
          )}
        >
          {eyebrow ? (
            <motion.span
              variants={fadeUp}
              className="inline-flex items-center rounded-full border border-brand/30 bg-brand/5 px-3 py-1 text-xs font-medium uppercase tracking-wider text-brand"
            >
              {eyebrow}
            </motion.span>
          ) : null}
          <motion.h1
            variants={fadeUp}
            className="balance font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl"
          >
            {title}
          </motion.h1>
          {description ? (
            <motion.p
              variants={fadeUp}
              className="pretty max-w-2xl text-base leading-relaxed text-muted md:text-lg"
            >
              {description}
            </motion.p>
          ) : null}
          {children ? (
            <motion.div variants={fadeUp} className="mt-4">
              {children}
            </motion.div>
          ) : null}
        </motion.div>
      </div>
    </section>
  );
}
