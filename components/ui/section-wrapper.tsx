"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { fadeUp, staggerContainer, viewport } from "@/lib/design-system/motion";

type Width = "default" | "narrow" | "wide";
type Padding = "sm" | "md" | "lg" | "xl";

const widthMap: Record<Width, string> = {
  default: "container-default",
  narrow: "container-narrow",
  wide: "container-wide",
};

const paddingMap: Record<Padding, string> = {
  sm: "py-16",
  md: "py-20 md:py-24",
  lg: "py-24 md:py-32",
  xl: "py-32 md:py-40",
};

interface SectionWrapperProps extends React.HTMLAttributes<HTMLElement> {
  id?: string;
  width?: Width;
  padding?: Padding;
  bare?: boolean;
}

export function SectionWrapper({
  id,
  width = "default",
  padding = "lg",
  bare = false,
  className,
  children,
  ...props
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={cn("relative", paddingMap[padding], className)}
      {...props}
    >
      <div className={cn(widthMap[width])}>{children}</div>
      {!bare ? (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-px max-w-[80%] divider-x opacity-60"
        />
      ) : null}
    </section>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      variants={staggerContainer(0.08)}
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "mx-auto max-w-3xl items-center text-center" : "items-start",
        className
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
      <motion.h2
        variants={fadeUp}
        className="balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl"
      >
        {title}
      </motion.h2>
      {description ? (
        <motion.p
          variants={fadeUp}
          className="pretty max-w-2xl text-base leading-relaxed text-muted md:text-lg"
        >
          {description}
        </motion.p>
      ) : null}
    </motion.div>
  );
}
