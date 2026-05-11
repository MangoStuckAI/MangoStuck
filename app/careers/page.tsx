import type { Metadata } from "next";
import { Globe2, Users2, Sparkles, Lightbulb } from "lucide-react";
import { PageHeader } from "@/components/sections/page-header";
import { CareersForm } from "@/components/sections/careers-form";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join Mango Stack AI's global talent network. We embed senior engineers, designers, and operators into ambitious projects worldwide.",
  alternates: { canonical: "/careers" },
};

const perks = [
  {
    title: "Global, remote-first",
    description: "Work with international clients from wherever you do your best thinking.",
    icon: Globe2,
  },
  {
    title: "Senior-only teams",
    description: "No junior padding, no babysitting. Just operators who know what they're doing.",
    icon: Users2,
  },
  {
    title: "AI-native engagements",
    description: "Every project considers AI from day one — modern tooling, modern leverage.",
    icon: Sparkles,
  },
  {
    title: "Real ownership",
    description: "We staff engagements so you own real outcomes, not isolated tickets.",
    icon: Lightbulb,
  },
];

export default function CareersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Careers"
        title={
          <>
            Join the network powering
            <br className="hidden md:block" /> serious technology work.
          </>
        }
        description="We don't run open job listings — we run a curated talent network. When a client engagement matches your profile, we reach out."
      />

      <section className="relative pb-16">
        <div className="container-default">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {perks.map((p) => (
              <div
                key={p.title}
                className="surface-card p-6 transition-colors hover:border-brand/30"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-elevated text-brand">
                  <p.icon className="h-4 w-4" />
                </div>
                <h3 className="mt-5 text-sm font-semibold text-foreground">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative pb-24">
        <div className="container-default">
          <div className="surface-card p-8 md:p-12">
            <div className="mb-10">
              <p className="text-xs font-medium uppercase tracking-widest text-brand">
                Talent network application
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Tell us about yourself.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                Takes about 5 minutes. You can also share a LinkedIn or portfolio link instead of a full resume — we'll work with whatever you have.
              </p>
            </div>
            <CareersForm />
          </div>
        </div>
      </section>
    </>
  );
}
