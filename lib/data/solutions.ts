import {
  Rocket,
  Headphones,
  Server,
  Workflow,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

export type Solution = {
  slug: string;
  title: string;
  summary: string;
  problem: string;
  solution: string;
  process: string[];
  outcomes: string[];
  icon: LucideIcon;
};

export const solutions: Solution[] = [
  {
    slug: "mvp-launch",
    title: "Startup MVP Launch",
    summary:
      "A fixed-scope path from concept to a credible, investor-ready product in 6–10 weeks.",
    problem:
      "Founders need to validate a product hypothesis without burning runway on a full engineering hire or a generic agency.",
    solution:
      "A senior squad — product engineer, designer, DevOps — running a sprint-paced build with weekly demos, a production deploy, and full IP transfer.",
    process: [
      "Discovery & scoping (1 week)",
      "Design system & user flows (1 week)",
      "Iterative build sprints (4–6 weeks)",
      "QA, launch, and handover (1–2 weeks)",
    ],
    outcomes: [
      "Live, branded, production-deployed MVP",
      "Documented codebase & runbook",
      "Roadmap for the next 90 days",
    ],
    icon: Rocket,
  },
  {
    slug: "ai-customer-support",
    title: "AI Customer Support System",
    summary:
      "An AI copilot trained on your help docs and ticket history that resolves tier-1 conversations and triages the rest.",
    problem:
      "Support volume scales linearly with revenue. Hiring breaks first; CSAT follows.",
    solution:
      "A retrieval-augmented assistant wired into your help desk (Intercom, Zendesk, HubSpot) with confidence-based handoff and analytics on what it cannot resolve.",
    process: [
      "Audit knowledge base & tickets",
      "Build retrieval & evaluation harness",
      "Deploy assistant with handoff rules",
      "Iterate weekly on resolution rate",
    ],
    outcomes: [
      "50–80% tier-1 deflection",
      "First-response time under 30 seconds",
      "Continuous knowledge-base improvement loop",
    ],
    icon: Headphones,
  },
  {
    slug: "startup-infrastructure",
    title: "Startup Infrastructure Setup",
    summary:
      "Production-grade infrastructure from day one — hosting, CI/CD, observability, and security baseline.",
    problem:
      "Most startups outgrow their initial setup within 12 months and lose velocity untangling it.",
    solution:
      "A pre-architected stack tailored to your product: cloud account hardening, deployment pipelines, environment management, logging, alerting, and runbooks.",
    process: [
      "Architecture review & decisions",
      "Account setup & IAM hardening",
      "CI/CD & environment pipelines",
      "Observability & on-call runbook",
    ],
    outcomes: [
      "One-command deploys",
      "Alerting that wakes the right person",
      "Audit-ready security baseline",
    ],
    icon: Server,
  },
  {
    slug: "automation-suite",
    title: "Business Automation Suite",
    summary:
      "End-to-end workflow automation across sales, ops, and finance — measured in hours saved per week.",
    problem:
      "Operations teams spend their week copy-pasting between SaaS tools. Errors compound; people burn out.",
    solution:
      "A discovery-led automation engagement: we map manual workflows, then automate the high-value ones with n8n, Make, or custom code.",
    process: [
      "Workflow audit & ROI ranking",
      "Build automations top-down",
      "Train the ops team to own them",
      "Quarterly review & expansion",
    ],
    outcomes: [
      "10–40 hours of ops time recovered per week",
      "Real-time visibility across tools",
      "Lower error rate on critical workflows",
    ],
    icon: Workflow,
  },
  {
    slug: "dedicated-engineering-teams",
    title: "Dedicated Engineering Teams",
    summary:
      "Long-running embedded squads aligned to your roadmap, billed monthly, scaled on demand.",
    problem:
      "Hiring senior engineers globally is slow, expensive, and risky. Most agencies are project-shaped, not partner-shaped.",
    solution:
      "Pre-vetted senior engineers, designers, DevOps, and QA — onboarded into your tools and rituals, reporting into your engineering leadership.",
    process: [
      "Role definition & skills profile",
      "Team match (1–2 weeks)",
      "Embedded onboarding",
      "Quarterly performance reviews",
    ],
    outcomes: [
      "Time-zone-aligned overlap windows",
      "No recruiter or HR overhead",
      "Flexible scaling up or down monthly",
    ],
    icon: UsersRound,
  },
];

export const getSolutionBySlug = (slug: string) =>
  solutions.find((s) => s.slug === slug);
