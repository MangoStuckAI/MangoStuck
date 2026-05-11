import {
  Boxes,
  Sparkles,
  CloudCog,
  Users,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  capabilities: string[];
  technologies: string[];
  outcomes: string[];
};

export const services: Service[] = [
  {
    slug: "product-engineering",
    title: "Product Engineering",
    tagline: "From idea to shipped product.",
    description:
      "Production-grade websites, web apps, SaaS platforms, and mobile applications engineered end-to-end. We pair senior product engineers with design and DevOps so you ship faster without compromising on quality.",
    icon: Boxes,
    capabilities: [
      "Marketing & company websites",
      "Web applications & internal tooling",
      "Multi-tenant SaaS platforms",
      "iOS & Android mobile apps",
      "Design systems & component libraries",
    ],
    technologies: [
      "Next.js",
      "React Native",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Prisma",
    ],
    outcomes: [
      "MVP shipped in 6–10 weeks",
      "Lighthouse 95+ on launched products",
      "Owned IP, fully documented codebases",
    ],
  },
  {
    slug: "ai-automation",
    title: "AI & Automation",
    tagline: "Operational leverage with LLMs.",
    description:
      "We embed AI where it pays off — customer support copilots, internal copilots, document processing, and end-to-end workflow automation across CRM, billing, and operations.",
    icon: Sparkles,
    capabilities: [
      "AI assistants & customer support copilots",
      "Document & email automation",
      "Workflow automation (Make, n8n, Zapier)",
      "CRM automation (HubSpot, Salesforce, Pipedrive)",
      "Retrieval-Augmented Generation (RAG) systems",
    ],
    technologies: [
      "OpenAI",
      "Anthropic Claude",
      "LangChain",
      "Pinecone",
      "Supabase Vector",
    ],
    outcomes: [
      "50–80% deflection on tier-1 support",
      "Hours of ops work removed per week",
      "Repeatable AI playbooks per department",
    ],
  },
  {
    slug: "cloud-infrastructure",
    title: "Cloud & Infrastructure",
    tagline: "Reliable, observable, cost-aware.",
    description:
      "We design, deploy, and maintain the cloud backbone for your product — hosting, CI/CD, databases, observability, and DevOps practices that scale with your team.",
    icon: CloudCog,
    capabilities: [
      "Cloud hosting (AWS, GCP, Vercel, Fly.io)",
      "CI/CD & deployment pipelines",
      "Database design & administration",
      "Observability & alerting",
      "Cost optimization & FinOps",
    ],
    technologies: [
      "AWS",
      "GCP",
      "Vercel",
      "Terraform",
      "Docker",
      "Kubernetes",
    ],
    outcomes: [
      "Sub-minute deployments",
      "99.9% uptime targets met",
      "30–60% infra cost reduction",
    ],
  },
  {
    slug: "dedicated-teams",
    title: "Dedicated Teams",
    tagline: "Embedded talent, your roadmap.",
    description:
      "Long-term engineering partnerships. We embed senior engineers, designers, DevOps, and QA into your team — billed monthly, scaled on demand, and aligned to your sprint cadence.",
    icon: Users,
    capabilities: [
      "Senior product engineers",
      "Full-stack & backend specialists",
      "Product & UI/UX designers",
      "DevOps & platform engineers",
      "Manual & automated QA",
    ],
    technologies: [
      "Sprint-aligned squads",
      "Slack & Linear integration",
      "Time-zone overlap windows",
      "Quarterly tech reviews",
    ],
    outcomes: [
      "Onboarding in under 2 weeks",
      "Direct ownership across roadmaps",
      "Predictable monthly cost",
    ],
  },
  {
    slug: "growth-marketing",
    title: "Growth & Marketing",
    tagline: "Move the funnel, measure the lift.",
    description:
      "Technical marketing built for product companies — SEO, landing pages, analytics instrumentation, and growth experiments wired directly into your stack.",
    icon: TrendingUp,
    capabilities: [
      "Technical & content SEO",
      "High-conversion landing pages",
      "Analytics & event instrumentation",
      "Lifecycle & email automation",
      "Experimentation frameworks",
    ],
    technologies: [
      "GA4",
      "PostHog",
      "Segment",
      "Webflow",
      "Customer.io",
    ],
    outcomes: [
      "Compounding organic growth",
      "Clear conversion attribution",
      "Faster iteration on copy & layout",
    ],
  },
];

export const getServiceBySlug = (slug: string) =>
  services.find((s) => s.slug === slug);
