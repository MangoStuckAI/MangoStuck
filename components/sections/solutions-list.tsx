"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { solutions } from "@/lib/data/solutions";
import { CTAButton } from "@/components/ui/cta-button";
import { fadeUp, staggerContainer, viewport } from "@/lib/design-system/motion";

export function SolutionsList() {
  return (
    <section className="relative pb-24">
      <div className="container-default">
        <div className="flex flex-col gap-16 md:gap-24">
          {solutions.map((solution, i) => (
            <motion.article
              key={solution.slug}
              id={solution.slug}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              variants={staggerContainer(0.08)}
              className="scroll-mt-28"
            >
              <div className="grid gap-10 md:grid-cols-12 md:gap-12">
                <motion.div variants={fadeUp} className="md:col-span-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-elevated text-brand">
                    <solution.icon className="h-6 w-6" />
                  </div>
                  <p className="mt-6 text-xs font-medium uppercase tracking-widest text-muted">
                    Solution · {String(i + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                    {solution.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-muted">
                    {solution.summary}
                  </p>
                  <div className="mt-7">
                    <CTAButton
                      href={`/contact?solution=${solution.slug}`}
                      size="md"
                      withArrow
                    >
                      Start a {solution.title.split(" ")[0]} engagement
                    </CTAButton>
                  </div>
                </motion.div>

                <motion.div variants={fadeUp} className="md:col-span-7">
                  <div className="grid gap-4">
                    <div className="surface-card p-7">
                      <div className="text-xs font-semibold uppercase tracking-wider text-muted">
                        Problem
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-foreground/90">
                        {solution.problem}
                      </p>
                    </div>
                    <div className="surface-card p-7">
                      <div className="text-xs font-semibold uppercase tracking-wider text-brand">
                        Our solution
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-foreground/90">
                        {solution.solution}
                      </p>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="surface-card p-6">
                        <div className="text-xs font-semibold uppercase tracking-wider text-muted">
                          Process
                        </div>
                        <ol className="mt-4 space-y-3 text-sm text-foreground/90">
                          {solution.process.map((step, idx) => (
                            <li key={step} className="flex gap-3">
                              <span className="font-mono text-xs text-muted">
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                      <div className="surface-card p-6">
                        <div className="text-xs font-semibold uppercase tracking-wider text-muted">
                          Outcomes
                        </div>
                        <ul className="mt-4 space-y-2.5 text-sm text-foreground/90">
                          {solution.outcomes.map((o) => (
                            <li key={o} className="flex items-start gap-2.5">
                              <ArrowRight className="mt-0.5 h-3.5 w-3.5 flex-none text-brand" />
                              {o}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {i < solutions.length - 1 ? (
                <div className="mt-16 divider-x md:mt-24" />
              ) : null}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
