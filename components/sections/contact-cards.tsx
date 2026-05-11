"use client";

import * as React from "react";
import { Copy, Mail, Check, HeartHandshake, Briefcase, LifeBuoy } from "lucide-react";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { fadeUp, staggerContainer, viewport } from "@/lib/design-system/motion";

const cards = [
  {
    label: "General enquiries",
    email: siteConfig.email.hello,
    icon: Mail,
    description: "First time saying hi? Start here.",
  },
  {
    label: "Sales & partnerships",
    email: siteConfig.email.sales,
    icon: Briefcase,
    description: "Project briefs, RFPs, partnership proposals.",
  },
  {
    label: "Careers",
    email: siteConfig.email.careers,
    icon: HeartHandshake,
    description: "Applications & talent network questions.",
  },
  {
    label: "Support",
    email: siteConfig.email.support,
    icon: LifeBuoy,
    description: "Existing clients — bugs, requests, on-call.",
  },
] as const;

export function ContactCards() {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      variants={staggerContainer(0.06)}
      className="grid gap-4 md:grid-cols-2"
    >
      {cards.map((c) => (
        <motion.div key={c.email} variants={fadeUp}>
          <ContactCard {...c} />
        </motion.div>
      ))}
    </motion.div>
  );
}

function ContactCard({
  label,
  email,
  description,
  icon: Icon,
}: {
  label: string;
  email: string;
  description: string;
  icon: React.ElementType;
}) {
  const [copied, setCopied] = React.useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore
    }
  }

  return (
    <div className="group surface-card flex items-start gap-4 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/30">
      <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl border border-border bg-elevated text-brand">
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-xs font-medium uppercase tracking-wider text-muted">
          {label}
        </div>
        <a
          href={`mailto:${email}`}
          className="mt-1 block truncate text-base font-semibold text-foreground transition-colors hover:text-brand"
        >
          {email}
        </a>
        <p className="mt-1.5 text-xs text-muted">{description}</p>
      </div>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy email"
        className="flex h-9 w-9 flex-none items-center justify-center rounded-lg border border-border bg-background/40 text-muted transition-colors hover:border-strong hover:text-foreground"
      >
        {copied ? (
          <Check className="h-4 w-4 text-brand" />
        ) : (
          <Copy className="h-4 w-4" />
        )}
      </button>
    </div>
  );
}
