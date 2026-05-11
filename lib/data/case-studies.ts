export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  industry: string;
  summary: string;
  problem: string;
  solution: string;
  technologies: string[];
  outcomes: { label: string; value: string }[];
  imageGradient: string;
  tag: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "fintech-onboarding",
    title: "Cutting fintech onboarding from days to minutes",
    client: "European Fintech (NDA)",
    industry: "Financial Services",
    summary:
      "Replaced a manual KYC pipeline with an AI-assisted onboarding flow that approves 78% of applicants in under 90 seconds.",
    problem:
      "A regulated payments product was bottlenecked on manual document review. Drop-off above 40% during onboarding meant millions in lost ACV per quarter.",
    solution:
      "We rebuilt the onboarding stack: document OCR with LLM verification, real-time risk scoring, and a reviewer console for edge cases. Shipped behind feature flags with regulator-friendly audit logs.",
    technologies: [
      "Next.js",
      "Supabase",
      "OpenAI",
      "Stripe Identity",
      "PostHog",
    ],
    outcomes: [
      { label: "Onboarding time", value: "−93%" },
      { label: "Approval rate", value: "+34%" },
      { label: "Manual review load", value: "−71%" },
    ],
    imageGradient: "from-brand/30 via-brand-citrus/10 to-transparent",
    tag: "AI + Product Engineering",
  },
  {
    slug: "saas-platform-rebuild",
    title: "Rebuilding a B2B SaaS platform for scale",
    client: "Series B SaaS (NDA)",
    industry: "Operations Software",
    summary:
      "Migrated a 5-year-old monolith to a modular stack while shipping new product weekly. Zero downtime cutover.",
    problem:
      "Legacy stack was blocking enterprise deals. Performance issues, brittle deploys, and no observability were costing the team velocity and trust.",
    solution:
      "We embedded a senior squad alongside the in-house team for nine months: replatformed onto Next.js + Postgres + a typed API layer, instrumented end-to-end observability, and rolled out SOC 2-ready environments.",
    technologies: [
      "Next.js",
      "tRPC",
      "PostgreSQL",
      "AWS",
      "Datadog",
      "Terraform",
    ],
    outcomes: [
      { label: "API p95 latency", value: "−68%" },
      { label: "Deploy frequency", value: "12×" },
      { label: "Enterprise deals unblocked", value: "9" },
    ],
    imageGradient: "from-brand-citrus/25 via-brand/10 to-transparent",
    tag: "Dedicated Team",
  },
  {
    slug: "ecommerce-ai-support",
    title: "AI support copilot for a global DTC brand",
    client: "DTC Retail (NDA)",
    industry: "Ecommerce",
    summary:
      "Deployed a multilingual AI support assistant that handles 64% of conversations across four channels.",
    problem:
      "Seasonal spikes overwhelmed the support team. Outsourced agents weren't on-brand and CSAT was dropping.",
    solution:
      "We built an AI assistant trained on product, policy, and tone-of-voice docs, integrated it into Intercom, WhatsApp, and email, and added a confidence-based escalation layer.",
    technologies: [
      "Anthropic Claude",
      "Intercom",
      "Supabase Vector",
      "Vercel",
    ],
    outcomes: [
      { label: "Tier-1 deflection", value: "64%" },
      { label: "Avg first response", value: "12s" },
      { label: "CSAT", value: "+18 pts" },
    ],
    imageGradient: "from-brand-lime/25 via-brand-citrus/10 to-transparent",
    tag: "AI Automation",
  },
];
