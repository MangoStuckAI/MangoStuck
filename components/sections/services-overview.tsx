"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionWrapper, SectionHeading } from "@/components/ui/section-wrapper";
import { services } from "@/lib/data/services";
import { fadeUp, staggerContainer, viewport } from "@/lib/design-system/motion";
import { cn } from "@/lib/utils";

export function ServicesOverview() {
  return (
    <SectionWrapper id="services" padding="lg">
      <SectionHeading
        eyebrow="Services"
        title={
          <>
            One partner across the
            <br className="hidden md:block" /> entire technology stack.
          </>
        }
        description="Pick a single capability or run your whole technical roadmap with us. Either way, you get senior teams, calm execution, and full ownership of what we ship."
      />

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        variants={staggerContainer(0.08)}
        className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
      >
        {services.map((service, i) => (
          <motion.div
            key={service.slug}
            variants={fadeUp}
            className={cn(
              "group relative",
              i === 0 && "lg:row-span-2",
              i === services.length - 1 && "lg:col-span-2"
            )}
          >
            <Link
              href={`/services#${service.slug}`}
              className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface/60 p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/30 hover:bg-elevated focus-ring"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(closest-side, rgba(126,217,87,0.25), transparent)",
                }}
              />

              <div className="relative">
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-elevated text-brand transition-colors group-hover:border-brand/30">
                    <service.icon className="h-5 w-5" />
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand" />
                </div>

                <h3 className="mt-7 text-xl font-semibold tracking-tight text-foreground">
                  {service.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-brand">
                  {service.tagline}
                </p>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
              </div>

              <div className="relative mt-8 flex flex-wrap gap-1.5">
                {service.capabilities.slice(0, 3).map((cap) => (
                  <span
                    key={cap}
                    className="inline-flex rounded-full border border-border bg-background/40 px-2.5 py-1 text-[11px] text-muted"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
