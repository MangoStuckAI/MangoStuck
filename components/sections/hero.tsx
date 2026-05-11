"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Activity,
  CircleDashed,
  Layers,
  LineChart,
  Sparkles,
  Cpu,
} from "lucide-react";
import { CTAButton } from "@/components/ui/cta-button";
import { Badge } from "@/components/ui/badge";
import { GridBackdrop, GlowOrbs } from "@/components/animations/grid-backdrop";
import { fadeUp, staggerContainer, viewport } from "@/lib/design-system/motion";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-16 md:pb-32 md:pt-24">
      <GridBackdrop />
      <GlowOrbs />

      <div className="container-default relative">
        <div className="grid items-center gap-16 lg:grid-cols-12">
          <motion.div
            initial="hidden"
            animate="show"
            variants={staggerContainer(0.1)}
            className="lg:col-span-7"
          >
            <motion.div variants={fadeUp}>
              <Badge variant="brand" className="mb-6">
                <span className="h-1.5 w-1.5 rounded-full bg-brand animate-pulse" />
                Engineering partner for ambitious teams
              </Badge>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="balance font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl"
            >
              Your{" "}
              <span className="text-gradient-brand">Complete Technology</span>
              <br className="hidden md:block" /> Partner.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="pretty mt-7 max-w-xl text-base leading-relaxed text-muted md:text-lg"
            >
              We help startups and businesses build, automate, scale, and maintain their
              digital infrastructure — software engineering, AI, cloud, and dedicated
              teams under one roof.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center"
            >
              <CTAButton href="/contact" size="lg" withArrow>
                Book Discovery Call
              </CTAButton>
              <CTAButton href="/services" size="lg" variant="outline">
                Explore Services
              </CTAButton>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs text-muted"
            >
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                Global delivery
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                Senior-only squads
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                Weekly demos
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                Full IP ownership
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="relative lg:col-span-5"
          >
            <HeroVisual />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-[5/6] w-full max-w-md">
      {/* Main dashboard card */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 surface-elevated p-5"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-accent-danger/70" />
            <div className="h-2 w-2 rounded-full bg-accent-warning/70" />
            <div className="h-2 w-2 rounded-full bg-brand/80" />
          </div>
          <div className="text-[10px] uppercase tracking-widest text-muted">
            mangostack/console
          </div>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3">
          <StatTile label="Uptime" value="99.99%" trend="+0.04" icon={<Activity className="h-3 w-3" />} />
          <StatTile label="p95" value="142ms" trend="-18%" icon={<LineChart className="h-3 w-3" />} />
          <StatTile label="Deploys" value="48" trend="+12" icon={<CircleDashed className="h-3 w-3" />} />
        </div>

        <div className="mt-5 rounded-xl border border-border bg-background/60 p-4">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted">Workflow health</span>
            <span className="text-brand">Stable</span>
          </div>
          <div className="mt-3 flex items-end gap-1.5">
            {[40, 64, 32, 78, 58, 90, 70, 88, 60, 96, 82, 100].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ delay: 0.4 + i * 0.04, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="w-2 flex-1 rounded-sm bg-gradient-to-t from-brand/30 to-brand"
              />
            ))}
          </div>
        </div>

        <div className="mt-5 space-y-2.5">
          <PipelineRow label="Web · build & deploy" status="ok" />
          <PipelineRow label="AI assistant · indexing" status="run" />
          <PipelineRow label="DB · backup verified" status="ok" />
        </div>
      </motion.div>

      {/* Floating mini cards */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-6 top-8 hidden surface-elevated p-3 sm:block"
      >
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand/15 text-brand">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <div className="text-[11px] font-medium text-foreground">AI Copilot</div>
            <div className="text-[10px] text-muted">Resolved 64%</div>
          </div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute -right-4 bottom-12 hidden surface-elevated p-3 sm:block"
      >
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-citrus/15 text-brand-citrus">
            <Cpu className="h-4 w-4" />
          </div>
          <div>
            <div className="text-[11px] font-medium text-foreground">Infra</div>
            <div className="text-[10px] text-muted">3 regions · healthy</div>
          </div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        className="absolute -left-2 -bottom-2 hidden surface-elevated p-3 sm:block"
      >
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand/15 text-brand">
            <Layers className="h-4 w-4" />
          </div>
          <div>
            <div className="text-[11px] font-medium text-foreground">Squad</div>
            <div className="text-[10px] text-muted">4 engineers · live</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function StatTile({
  label,
  value,
  trend,
  icon,
}: {
  label: string;
  value: string;
  trend: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-background/60 p-3">
      <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-muted">
        {label}
        <span className="text-brand">{icon}</span>
      </div>
      <div className="mt-1 font-mono text-base font-medium text-foreground">{value}</div>
      <div className="text-[10px] text-brand/80">{trend}</div>
    </div>
  );
}

function PipelineRow({ label, status }: { label: string; status: "ok" | "run" | "fail" }) {
  const map = {
    ok: { dot: "bg-brand", txt: "text-brand", val: "passed" },
    run: { dot: "bg-accent-warning animate-pulse", txt: "text-accent-warning", val: "running" },
    fail: { dot: "bg-accent-danger", txt: "text-accent-danger", val: "failed" },
  } as const;
  const s = map[status];
  return (
    <div className="flex items-center justify-between rounded-lg border border-border bg-background/40 px-3 py-2 text-xs">
      <div className="flex items-center gap-2 text-foreground/90">
        <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
        {label}
      </div>
      <span className={`text-[10px] uppercase tracking-wider ${s.txt}`}>{s.val}</span>
    </div>
  );
}
