import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { CaseStudyGrid } from "@/components/sections/case-study-grid";
import { FinalCTA } from "@/components/sections/final-cta";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Selected outcomes from Mango Stack AI engagements — fintech, SaaS, and DTC retail. Measured against the metrics our clients care about.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Case studies"
        title={
          <>
            Real engagements,
            <br className="hidden md:block" /> measurable outcomes.
          </>
        }
        description="Selected work across fintech, SaaS, and ecommerce. Client names are masked for active NDAs — happy to share full references on call."
      />
      <CaseStudyGrid />
      <FinalCTA
        title="Want to be our next case study?"
        description="We pick engagements where we can move a real metric. If you have one, let's talk about how to move it."
      />
    </>
  );
}
