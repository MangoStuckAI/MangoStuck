import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { ServicesDetailList } from "@/components/sections/services-detail-list";
import { FinalCTA } from "@/components/sections/final-cta";
import { CTAButton } from "@/components/ui/cta-button";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Product engineering, AI & automation, cloud infrastructure, dedicated teams, and growth — full-stack technology delivery from Mango Stack AI.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title={
          <>
            Everything you need to ship,
            <br className="hidden md:block" /> scale, and operate modern software.
          </>
        }
        description="Five tightly-integrated practice areas, one accountable team. Engage with one service or build an entire roadmap with us."
      >
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <CTAButton href="/contact" size="lg" withArrow>
            Talk to our team
          </CTAButton>
          <CTAButton href="#product-engineering" size="lg" variant="outline">
            Browse services
          </CTAButton>
        </div>
      </PageHeader>

      <ServicesDetailList />
      <FinalCTA
        title="Need a tailored engagement?"
        description="Mix services, pick a fixed-scope solution, or embed a dedicated team. Whichever path fits, we'll scope it on the first call."
      />
    </>
  );
}
