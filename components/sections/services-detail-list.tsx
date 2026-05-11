"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { services } from "@/lib/data/services";
import { CTAButton } from "@/components/ui/cta-button";
import { fadeUp, staggerContainer, viewport } from "@/lib/design-system/motion";

export function ServicesDetailList() {
  return (
    <section className="relative pb-24">
      <div className="container-default">
        <div className="flex flex-col gap-16 md:gap-24">
          {services.map((service, i) => (
            <motion.article
              key={service.slug}
              id={service.slug}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              variants={staggerContainer(0.08)}
              className="scroll-mt-28"
            >
              <div className="grid gap-10 md:grid-cols-12 md:gap-12">
                <motion.div
                  variants={fadeUp}
                  className="md:col-span-5 md:sticky md:top-32 md:self-start"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-elevated text-brand">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <p className="mt-6 text-xs font-medium uppercase tracking-widest text-muted">
                    {String(i + 1).padStart(2, "0")} · Service
                  </p>
                  <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm font-medium text-brand">
                    {service.tagline}
                  </p>
                  <p className="mt-5 text-base leading-relaxed text-muted">
                    {service.description}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <CTAButton
                      href={`/contact?service=${service.slug}`}
                      size="md"
                      withArrow
                    >
                      Discuss this service
                    </CTAButton>
                  </div>
                </motion.div>

                <motion.div
                  variants={fadeUp}
                  className="grid gap-4 md:col-span-7 md:grid-cols-2"
                >
                  <div className="surface-card p-7">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">
                      Capabilities
                    </h3>
                    <ul className="mt-5 space-y-3">
                      {service.capabilities.map((c) => (
                        <li
                          key={c}
                          className="flex items-start gap-3 text-sm text-foreground/90"
                        >
                          <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-brand/15 text-brand">
                            <Check className="h-3 w-3" />
                          </span>
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid gap-4">
                    <div className="surface-card p-7">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">
                        Tech & tools
                      </h3>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {service.technologies.map((t) => (
                          <span
                            key={t}
                            className="inline-flex rounded-full border border-border bg-background/40 px-3 py-1 text-xs text-foreground/80"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="surface-card p-7">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">
                        Outcomes
                      </h3>
                      <ul className="mt-4 space-y-2.5 text-sm text-foreground/90">
                        {service.outcomes.map((o) => (
                          <li key={o} className="flex items-start gap-2">
                            <span className="mt-2 h-1 w-1 flex-none rounded-full bg-brand" />
                            {o}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              </div>

              {i < services.length - 1 ? (
                <div className="mt-16 divider-x md:mt-24" />
              ) : null}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
