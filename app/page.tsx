import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { TrustBar } from "@/components/sections/trust-bar";
import { ServicesOverview } from "@/components/sections/services-overview";
import { HowWeWork } from "@/components/sections/how-we-work";
import { FeaturedSolutions } from "@/components/sections/featured-solutions";
import { CaseStudyPreview } from "@/components/sections/case-study-preview";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { FinalCTA } from "@/components/sections/final-cta";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `${siteConfig.tagline} · ${siteConfig.name}`,
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesOverview />
      <HowWeWork />
      <FeaturedSolutions />
      <CaseStudyPreview />
      <WhyChooseUs />
      <FinalCTA />
    </>
  );
}
