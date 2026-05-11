"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Loader2, CheckCircle2, Upload, AlertCircle } from "lucide-react";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  ROLES,
  EXPERIENCE_LEVELS,
  EMPLOYMENT_STATUS,
  AVAILABLE_HOURS,
  WORK_PREFERENCE,
} from "@/lib/data/career-options";
import type { FormState } from "@/types/forms";
import { cn } from "@/lib/utils";

export function CareersForm() {
  const [state, setState] = React.useState<FormState>("idle");
  const [error, setError] = React.useState<string | null>(null);
  const [fileName, setFileName] = React.useState<string | null>(null);
  const formRef = React.useRef<HTMLFormElement>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("submitting");
    setError(null);

    const formData = new FormData(e.currentTarget);

    try {
      const res = await fetch("/api/careers", {
        method: "POST",
        body: formData,
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error ?? "Failed to submit application.");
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
          You're in the network.
        </h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
          Thanks for applying. We'll reach out when we find a project or engagement
          that matches your profile.
        </p>
        <Button
          variant="outline"
          size="md"
          className="mt-8"
          onClick={() => setState("idle")}
        >
          Submit another application
        </Button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="space-y-12"
      encType="multipart/form-data"
    >
      <Section
        index="01"
        title="Personal information"
        description="Basics so we can reach you."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Full name" required>
            <Input name="full_name" required placeholder="Jane Doe" />
          </Field>
          <Field label="Email" required>
            <Input
              name="email"
              type="email"
              required
              placeholder="you@example.com"
            />
          </Field>
          <Field label="Phone">
            <Input name="phone" type="tel" placeholder="+1 555 000 0000" />
          </Field>
          <Field label="Country">
            <Input name="country" placeholder="Germany" />
          </Field>
          <Field label="LinkedIn">
            <Input
              name="linkedin_url"
              type="url"
              placeholder="https://linkedin.com/in/..."
            />
          </Field>
          <Field label="Portfolio / GitHub">
            <Input
              name="portfolio_url"
              type="url"
              placeholder="https://github.com/..."
            />
          </Field>
        </div>
      </Section>

      <Section
        index="02"
        title="Professional details"
        description="Where you are now and how you'd like to work with us."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Role you're applying for" required>
            <Select name="role" defaultValue="" required>
              <option value="" disabled>
                Select a role
              </option>
              {ROLES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Experience" required>
            <Select name="experience" defaultValue="" required>
              <option value="" disabled>
                Select your experience
              </option>
              {EXPERIENCE_LEVELS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Current employment status">
            <Select name="employment_status" defaultValue="">
              <option value="">Select</option>
              {EMPLOYMENT_STATUS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Available hours">
            <Select name="availability" defaultValue="">
              <option value="">Select</option>
              {AVAILABLE_HOURS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Work preference">
            <Select name="work_preference" defaultValue="">
              <option value="">Select</option>
              {WORK_PREFERENCE.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Core skills" required>
            <Input
              name="skills"
              required
              placeholder="React, TypeScript, Node, Postgres..."
            />
          </Field>
        </div>
      </Section>

      <Section
        index="03"
        title="Resume & notes"
        description="Optional but recommended — helps us match you to the right engagements."
      >
        <div className="space-y-5">
          <Field label="Resume (PDF or DOCX, max 5MB)">
            <label
              htmlFor="resume"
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
                    Click to upload or drag & drop
                    <br />
                    <span className="text-xs">PDF, DOC, DOCX up to 5MB</span>
                  </>
                )}
              </span>
              <input
                id="resume"
                name="resume"
                type="file"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                className="sr-only"
                onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
              />
            </label>
          </Field>

          <Field label="Additional notes">
            <Textarea
              name="notes"
              rows={5}
              placeholder="Anything else we should know? Time zone, visa status, links to relevant work…"
            />
          </Field>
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
          By submitting, you agree to our privacy policy and to be contacted about
          opportunities at Mango Stack AI.
        </p>
        <Button
          type="submit"
          size="lg"
          disabled={state === "submitting"}
          className={cn("min-w-[12rem]")}
        >
          {state === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting…
            </>
          ) : (
            "Join Talent Network"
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
