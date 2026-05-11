"use client";

import { motion } from "framer-motion";
import { caseStudies } from "@/lib/data/case-studies";
import { fadeUp, staggerContainer, viewport } from "@/lib/design-system/motion";
import { cn } from "@/lib/utils";

export function CaseStudyGrid() {
  return (
    <section className="relative pb-24">
      <div className="container-default">
        <div className="flex flex-col gap-16 md:gap-20">
          {caseStudies.map((cs, i) => (
            <motion.article
              key={cs.slug}
              id={cs.slug}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              variants={staggerContainer(0.08)}
              className="scroll-mt-28"
            >
              <div className="grid gap-8 md:grid-cols-12">
                <motion.div
                  variants={fadeUp}
                  className="md:col-span-5"
                >
                  <div
                    className={cn(
                      "relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-gradient-to-br",
                      cs.imageGradient
                    )}
                  >
                    <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_100%,rgba(5,7,12,0.6),transparent)]" />
                    <div className="grid-bg absolute inset-0 opacity-40" />
                    <div className="absolute left-5 top-5">
                      <span className="inline-flex rounded-full border border-border bg-background/70 px-2.5 py-1 text-[10px] uppercase tracking-wider text-muted backdrop-blur-sm">
                        {cs.tag}
                      </span>
                    </div>
                    <div className="absolute bottom-5 left-5 right-5">
                      <div className="grid grid-cols-3 gap-3 rounded-xl border border-border bg-background/70 p-4 backdrop-blur-md">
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
                  </div>
                </motion.div>

                <motion.div variants={fadeUp} className="md:col-span-7">
                  <p className="text-xs font-medium uppercase tracking-widest text-muted">
                    {cs.industry} · Case study {String(i + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    {cs.title}
                  </h2>
                  <p className="mt-3 text-sm font-medium text-brand">
                    {cs.client}
                  </p>

                  <div className="mt-6 grid gap-5">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-muted">
                        The problem
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                        {cs.problem}
                      </p>
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-brand">
                        What we did
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                        {cs.solution}
                      </p>
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-muted">
                        Stack
                      </div>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {cs.technologies.map((t) => (
                          <span
                            key={t}
                            className="inline-flex rounded-full border border-border bg-background/40 px-2.5 py-1 text-xs text-foreground/80"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {i < caseStudies.length - 1 ? (
                <div className="mt-16 divider-x" />
              ) : null}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
