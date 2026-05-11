"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface FloatingBadgeProps {
  icon: React.ReactNode;
  label: string;
  className?: string;
  delay?: number;
}

export function FloatingBadge({ icon, label, className, delay = 0 }: FloatingBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "inline-flex items-center gap-2.5 rounded-2xl border border-border bg-elevated/80 px-4 py-2.5 text-sm font-medium text-foreground shadow-card backdrop-blur-md",
        className
      )}
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand/15 text-brand">
        {icon}
      </span>
      {label}
    </motion.div>
  );
}
