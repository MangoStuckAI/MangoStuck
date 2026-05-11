import {
  Workflow,
  Zap,
  Scaling,
  BrainCircuit,
  Globe2,
  type LucideIcon,
} from "lucide-react";

export type Reason = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const reasons: Reason[] = [
  {
    title: "End-to-End Ownership",
    description:
      "Strategy, design, engineering, infra, and growth under one roof — fewer handoffs, faster outcomes.",
    icon: Workflow,
  },
  {
    title: "Fast Execution",
    description:
      "Senior-only squads. Weekly demos. Most engagements ship something live within the first 30 days.",
    icon: Zap,
  },
  {
    title: "Flexible Scaling",
    description:
      "Scale your team up or down monthly. No hiring overhead, no severance risk, no agency lock-in.",
    icon: Scaling,
  },
  {
    title: "AI-Ready Systems",
    description:
      "Every product we ship is built so AI can be added later — clean data, typed APIs, embeddings-friendly schemas.",
    icon: BrainCircuit,
  },
  {
    title: "Global Collaboration",
    description:
      "Time-zone-aligned overlap windows, English-fluent teams, and async-first rituals that respect your calendar.",
    icon: Globe2,
  },
];
