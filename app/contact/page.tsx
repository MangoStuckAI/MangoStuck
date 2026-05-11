import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { ContactCards } from "@/components/sections/contact-cards";
import { ContactForm } from "@/components/sections/contact-form";
import { CalendlyEmbed } from "@/components/sections/calendly-embed";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Let's build something exceptional. Reach Mango Stack AI directly, send a project brief, or book a 30-minute discovery call.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Let's build something
            <br className="hidden md:block" /> exceptional.
          </>
        }
        description="Tell us what you're working on. We'll reply within one business day with a real human, a real plan, and next steps."
      />

      <section className="relative pb-16">
        <div className="container-default">
          <ContactCards />
        </div>
      </section>

      <section id="form" className="relative pb-16 scroll-mt-28">
        <div className="container-default">
          <div className="surface-card p-8 md:p-12">
            <div className="mb-10 max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-widest text-brand">
                Project enquiry
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Share the project, we'll bring the plan.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                The more context you share, the more useful our reply. Skip what doesn't
                apply — only name, email, and a few words about your project are required.
              </p>
            </div>
            <Suspense fallback={null}>
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>

      <section className="relative pb-24">
        <div className="container-default">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-widest text-brand">
              Schedule
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Prefer to skip the form?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Grab a 30-minute discovery slot. We'll come prepared with questions tailored
              to whatever you tell the calendar.
            </p>
          </div>
          <CalendlyEmbed />
        </div>
      </section>
    </>
  );
}
