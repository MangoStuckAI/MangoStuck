import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CTAButton } from "@/components/ui/cta-button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center py-20">
      <div className="container-default text-center">
        <p className="font-mono text-sm uppercase tracking-widest text-brand">
          Error · 404
        </p>
        <h1 className="mt-5 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-6xl">
          Page not found.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-muted md:text-base">
          The page you're looking for has moved or never existed. Head back home or get in
          touch — we'll help you find what you need.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <CTAButton href="/" size="lg">
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </CTAButton>
          <CTAButton href="/contact" size="lg" variant="outline" withArrow>
            Contact us
          </CTAButton>
        </div>
      </div>
    </section>
  );
}
