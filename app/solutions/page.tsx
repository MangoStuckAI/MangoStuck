import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { SolutionsList } from "@/components/sections/solutions-list";
import { FinalCTA } from "@/components/sections/final-cta";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Packaged engagements with clear problems, clear processes, and clear outcomes — MVP launch, AI support, infrastructure, automation, dedicated teams.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Solutions"
        title={
          <>
            Packaged plays for the moments
            <br className="hidden md:block" /> that move the business forward.
          </>
        }
        description="When you know the outcome you need, we run a proven playbook — scoped, sprint-paced, and measured against the metric that matters."
      />

      <SolutionsList />

      <FinalCTA
        title="Not sure which solution fits?"
        description="Book a 30-minute discovery call. We'll listen, ask, and recommend the smallest engagement that delivers your outcome."
      />
    </>
  );
}
