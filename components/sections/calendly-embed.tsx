"use client";

import * as React from "react";
import { Calendar, ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";

export function CalendlyEmbed() {
  const [loaded, setLoaded] = React.useState(false);

  return (
    <div className="surface-card overflow-hidden">
      <div className="flex flex-col gap-4 border-b border-border p-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-elevated text-brand">
            <Calendar className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-foreground">
              Pick a time directly
            </h3>
            <p className="mt-1 text-sm text-muted">
              30-minute discovery call · usually within 48 hours.
            </p>
          </div>
        </div>
        <Button asChild variant="outline" size="sm">
          <a
            href={siteConfig.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Open in Calendly
          </a>
        </Button>
      </div>

      <div className="relative h-[640px] bg-background">
        {!loaded ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-brand" />
          </div>
        ) : null}
        <iframe
          src={`${siteConfig.calendlyUrl}?hide_event_type_details=0&hide_gdpr_banner=1&background_color=05070C&text_color=F4F7F2&primary_color=7ED957`}
          title="Schedule a discovery call"
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className="h-full w-full"
          style={{ border: 0 }}
        />
      </div>
    </div>
  );
}
