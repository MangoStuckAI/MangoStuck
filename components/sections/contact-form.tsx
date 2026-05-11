"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Loader2, CheckCircle2, Upload, AlertCircle } from "lucide-react";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/data/services";
import { solutions } from "@/lib/data/solutions";
import type { FormState } from "@/types/forms";

const PROJECT_TYPES = [
  "New product / MVP",
  "Existing product enhancement",
  "AI / automation initiative",
  "Cloud / infra engagement",
  "Dedicated team",
  "Growth / SEO",
  "Other",
];

const TIMELINES = [
  "ASAP",
  "Within 1 month",
  "1–3 months",
  "3–6 months",
  "Exploring",
];

const BUDGETS = [
  "Under $25k",
  "$25k–$75k",
  "$75k–$150k",
  "$150k–$500k",
  "$500k+",
  "Need help scoping",
];

const COMMUNICATION = ["Email", "Video call", "Slack / Teams", "WhatsApp"];

export function ContactForm() {
  const [state, setState] = React.useState<FormState>("idle");
  const [error, setError] = React.useState<string | null>(null);
  const [fileName, setFileName] = React.useState<string | null>(null);
  const formRef = React.useRef<HTMLFormElement>(null);
  const params = useSearchParams();

  const initialService = React.useMemo(() => {
    const s = params.get("service");
    if (s && services.some((x) => x.slug === s)) return s;
    const sol = params.get("solution");
    if (sol && solutions.some((x) => x.slug === sol)) return `solution:${sol}`;
    return "";
  }, [params]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("submitting");
    setError(null);

    const formData = new FormData(e.currentTarget);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error ?? "Failed to send your message.");
      }
      setState("success");
      formRef.current?.reset();
      setFileName(null);
    } catch (err) {
      setState("error");
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    }
  }

  if (state === "success") {
    return (
      <div className="surface-card flex flex-col items-center px-6 py-16 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand/15 text-brand">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-6 text-2xl font-semibold tracking-tight text-foreground">
          Got it — we'll be in touch.
        </h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
          Expect a personal reply within one business day. If it's urgent, you can also
          reach us directly via the email cards above.
        </p>
        <Button
          variant="outline"
          size="md"
          className="mt-8"
          onClick={() => setState("idle")}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      encType="multipart/form-data"
      className="space-y-10"
    >
      <Section index="01" title="About you" description="Who we'll be talking to.">
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Full name" required>
            <Input name="name" required placeholder="Jane Doe" />
          </Field>
          <Field label="Work email" required>
            <Input
              name="email"
              type="email"
              required
              placeholder="you@company.com"
            />
          </Field>
          <Field label="Company">
            <Input name="company" placeholder="Acme Inc." />
          </Field>
          <Field label="Industry">
            <Input name="industry" placeholder="Fintech, SaaS, Retail…" />
          </Field>
        </div>
      </Section>

      <Section
        index="02"
        title="About the project"
        description="The shape of what you're working on."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Project type">
            <Select name="project_type" defaultValue="">
              <option value="">Select</option>
              {PROJECT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Service / solution interest">
            <Select name="service_interest" defaultValue={initialService}>
              <option value="">Select</option>
              <optgroup label="Services">
                {services.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.title}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Solutions">
                {solutions.map((s) => (
                  <option key={s.slug} value={`solution:${s.slug}`}>
                    {s.title}
                  </option>
                ))}
              </optgroup>
            </Select>
          </Field>
          <Field label="Timeline">
            <Select name="timeline" defaultValue="">
              <option value="">Select</option>
              {TIMELINES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Budget range">
            <Select name="budget" defaultValue="">
              <option value="">Select</option>
              {BUDGETS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </Select>
          </Field>
        </div>
        <div className="mt-5">
          <Field label="Project details" required>
            <Textarea
              name="project_details"
              required
              rows={6}
              placeholder="What are you building? What's the problem to solve? Anything we should know about your team, stack, or constraints?"
            />
          </Field>
        </div>
        <div className="mt-5">
          <Field label="Attach a brief, deck, or screenshots (optional)">
            <label
              htmlFor="attachment"
              className="group flex cursor-pointer items-center gap-4 rounded-xl border border-dashed border-border bg-elevated/40 px-4 py-4 transition-colors hover:border-brand/40 hover:bg-elevated"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-elevated text-brand">
                <Upload className="h-4 w-4" />
              </span>
              <span className="flex-1 text-sm text-muted">
                {fileName ? (
                  <span className="text-foreground">{fileName}</span>
                ) : (
                  <>
                    PDFs, images, or decks (max 10MB)
                  </>
                )}
              </span>
              <input
                id="attachment"
                name="attachment"
                type="file"
                accept=".pdf,.png,.jpg,.jpeg,.webp,.ppt,.pptx,.doc,.docx"
                className="sr-only"
                onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
              />
            </label>
          </Field>
        </div>
      </Section>

      <Section
        index="03"
        title="How to reach you"
        description="We'll match your preferred channel."
      >
        <div className="grid gap-3 md:grid-cols-4">
          {COMMUNICATION.map((c) => (
            <label
              key={c}
              className="flex cursor-pointer items-center gap-3 rounded-xl border border-border bg-elevated/40 px-4 py-3 text-sm transition-colors has-[:checked]:border-brand has-[:checked]:bg-brand/10 has-[:checked]:text-foreground"
            >
              <input
                type="radio"
                name="preferred_communication"
                value={c}
                className="h-3.5 w-3.5 accent-brand"
              />
              {c}
            </label>
          ))}
        </div>
      </Section>

      {state === "error" ? (
        <div className="flex items-start gap-3 rounded-xl border border-accent-danger/40 bg-accent-danger/10 px-4 py-3 text-sm text-accent-danger">
          <AlertCircle className="mt-0.5 h-4 w-4 flex-none" />
          {error}
        </div>
      ) : null}

      <div className="flex flex-col items-start gap-4 border-t border-border pt-8 md:flex-row md:items-center md:justify-between">
        <p className="max-w-md text-xs text-muted">
          We typically respond within one business day. Your details stay private — we
          never share or sell project information.
        </p>
        <Button
          type="submit"
          size="lg"
          disabled={state === "submitting"}
          className="min-w-[12rem]"
        >
          {state === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending…
            </>
          ) : (
            "Discuss Your Project"
          )}
        </Button>
      </div>
    </form>
  );
}

function Section({
  index,
  title,
  description,
  children,
}: {
  index: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className="grid gap-8 md:grid-cols-12 md:gap-12"
    >
      <div className="md:col-span-4">
        <p className="font-mono text-xs text-muted">{index}</p>
        <h3 className="mt-2 text-lg font-semibold tracking-tight text-foreground">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
      </div>
      <div className="md:col-span-8">{children}</div>
    </motion.div>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label>
        {label}
        {required ? <span className="ml-1 text-brand">*</span> : null}
      </Label>
      {children}
    </div>
  );
}
