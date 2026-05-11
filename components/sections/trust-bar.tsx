"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Code2,
  Users,
  CloudCog,
  Smartphone,
  Workflow,
  Lock,
  BarChart3,
} from "lucide-react";
import { fadeUp, staggerContainer, viewport } from "@/lib/design-system/motion";

const capabilities = [
  { label: "AI Automation", icon: Sparkles },
  { label: "SaaS Development", icon: Code2 },
  { label: "Dedicated Teams", icon: Users },
  { label: "Cloud Infrastructure", icon: CloudCog },
  { label: "Mobile Apps", icon: Smartphone },
  { label: "Workflow Engineering", icon: Workflow },
  { label: "Security Baseline", icon: Lock },
  { label: "Growth Analytics", icon: BarChart3 },
];

export function TrustBar() {
  return (
    <section className="relative border-y border-border/60 bg-surface/40 py-10 backdrop-blur-sm">
      <div className="container-default">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          variants={staggerContainer(0.04)}
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 md:gap-x-10"
        >
          <motion.span
            variants={fadeUp}
            className="text-xs font-medium uppercase tracking-widest text-muted"
          >
            Capabilities
          </motion.span>
          {capabilities.map((c) => (
            <motion.div
              key={c.label}
              variants={fadeUp}
              className="inline-flex items-center gap-2 text-sm text-foreground/80"
            >
              <c.icon className="h-3.5 w-3.5 text-brand" />
              {c.label}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
