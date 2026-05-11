import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { siteConfig } from "@/config/site";

export const runtime = "nodejs";

const MAX_FILE_SIZE = 10 * 1024 * 1024;

function sanitize(value: FormDataEntryValue | null) {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length === 0 ? null : trimmed.slice(0, 5000);
}

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }

  if (!sanitize(form.get("name"))) {
    return NextResponse.json({ error: "Name is required." }, { status: 400 });
  }
  if (!sanitize(form.get("email"))) {
    return NextResponse.json({ error: "Email is required." }, { status: 400 });
  }
  if (!sanitize(form.get("project_details"))) {
    return NextResponse.json(
      { error: "Tell us a little about the project." },
      { status: 400 }
    );
  }

  const supabase = getSupabaseServerClient();

  let attachmentUrl: string | null = null;
  const file = form.get("attachment");
  if (file instanceof File && file.size > 0) {
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "Attachment exceeds 10MB limit." },
        { status: 400 }
      );
    }
    if (supabase) {
      const ext = file.name.split(".").pop() ?? "bin";
      const safeName = `${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 10)}.${ext}`;
      const arrayBuffer = await file.arrayBuffer();
      const { error: uploadError } = await supabase.storage
        .from("contact-attachments")
        .upload(safeName, arrayBuffer, {
          contentType: file.type || "application/octet-stream",
          upsert: false,
        });
      if (!uploadError) {
        const { data } = supabase.storage
          .from("contact-attachments")
          .getPublicUrl(safeName);
        attachmentUrl = data.publicUrl ?? null;
      }
    }
  }

  const row = {
    name: sanitize(form.get("name")),
    email: sanitize(form.get("email"))?.toLowerCase(),
    company: sanitize(form.get("company")),
    industry: sanitize(form.get("industry")),
    project_type: sanitize(form.get("project_type")),
    timeline: sanitize(form.get("timeline")),
    budget: sanitize(form.get("budget")),
    service_interest: sanitize(form.get("service_interest")),
    project_details: sanitize(form.get("project_details")),
    preferred_communication: sanitize(form.get("preferred_communication")),
    attachment_url: attachmentUrl,
    created_at: new Date().toISOString(),
  };

  if (supabase) {
    const { error } = await supabase.from("contact_leads").insert(row);
    if (error) {
      console.error("[contact] insert failed", error);
      return NextResponse.json(
        { error: "Could not send your message. Please retry." },
        { status: 500 }
      );
    }
  } else {
    console.info("[contact] supabase not configured — lead logged only", {
      ...row,
      attachment_url: attachmentUrl ? "[uploaded]" : null,
    });
  }

  if (process.env.RESEND_API_KEY) {
    try {
      const { Resend } = await import("resend");
      const resend = new Resend(process.env.RESEND_API_KEY);
      const to =
        process.env.CONTACT_NOTIFICATION_EMAIL ?? siteConfig.email.hello;
      await resend.emails.send({
        from: `Mango Stack AI <noreply@${siteConfig.domain}>`,
        to,
        subject: `New project enquiry — ${row.name ?? "Anonymous"}`,
        text: [
          `From: ${row.name} <${row.email}>`,
          row.company ? `Company: ${row.company}` : null,
          row.project_type ? `Type: ${row.project_type}` : null,
          row.timeline ? `Timeline: ${row.timeline}` : null,
          row.budget ? `Budget: ${row.budget}` : null,
          row.service_interest
            ? `Interest: ${row.service_interest}`
            : null,
          row.preferred_communication
            ? `Preferred contact: ${row.preferred_communication}`
            : null,
          "",
          row.project_details,
          attachmentUrl ? `\nAttachment: ${attachmentUrl}` : "",
        ]
          .filter(Boolean)
          .join("\n"),
      });
    } catch (e) {
      console.warn("[contact] resend notification failed", e);
    }
  }

  return NextResponse.json({ ok: true });
}
