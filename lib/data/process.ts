import {
  Compass,
  Map as MapIcon,
  Hammer,
  ShieldCheck,
  Rocket,
  LifeBuoy,
  type LucideIcon,
} from "lucide-react";

export type ProcessStep = {
  index: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const processSteps: ProcessStep[] = [
  {
    index: "01",
    title: "Discovery",
    description:
      "We map your business, users, and constraints. Outcomes: clarity, success metrics, scope.",
    icon: Compass,
  },
  {
    index: "02",
    title: "Planning",
    description:
      "Architecture, technical strategy, and a sprint plan with milestones you can hold us to.",
    icon: MapIcon,
  },
  {
    index: "03",
    title: "Build",
    description:
      "Weekly demos, shippable increments, and full visibility into progress, decisions, and risk.",
    icon: Hammer,
  },
  {
    index: "04",
    title: "Testing",
    description:
      "Automated tests, manual QA passes, accessibility checks, and pre-launch security review.",
    icon: ShieldCheck,
  },
  {
    index: "05",
    title: "Launch",
    description:
      "Calm, observable rollouts — feature flags, gradual ramps, and rollback plans in place.",
    icon: Rocket,
  },
  {
    index: "06",
    title: "Support",
    description:
      "Ongoing maintenance, on-call, and quarterly tech reviews so the product keeps compounding.",
    icon: LifeBuoy,
  },
];
