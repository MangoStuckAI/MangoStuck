import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_MIME = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

function sanitize(value: FormDataEntryValue | null) {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length === 0 ? null : trimmed.slice(0, 4000);
}

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json(
      { error: "Invalid form payload." },
      { status: 400 }
    );
  }

  const required = ["full_name", "email", "role", "experience", "skills"];
  for (const key of required) {
    if (!sanitize(form.get(key))) {
      return NextResponse.json(
        { error: `Missing required field: ${key}` },
        { status: 400 }
      );
    }
  }

  const supabase = getSupabaseServerClient();

  let resumeUrl: string | null = null;
  const resume = form.get("resume");
  if (resume instanceof File && resume.size > 0) {
    if (resume.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "Resume exceeds 5MB limit." },
        { status: 400 }
      );
    }
    if (!ACCEPTED_MIME.has(resume.type)) {
      return NextResponse.json(
        { error: "Resume must be a PDF or DOCX file." },
        { status: 400 }
      );
    }
    if (supabase) {
      const ext = resume.name.split(".").pop() ?? "pdf";
      const safeName = `${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 10)}.${ext}`;
      const arrayBuffer = await resume.arrayBuffer();
      const { error: uploadError } = await supabase.storage
        .from("resumes")
        .upload(safeName, arrayBuffer, {
          contentType: resume.type,
          upsert: false,
        });
      if (!uploadError) {
        const { data } = supabase.storage.from("resumes").getPublicUrl(safeName);
        resumeUrl = data.publicUrl ?? null;
      }
    }
  }

  const row = {
    full_name: sanitize(form.get("full_name")),
    email: sanitize(form.get("email"))?.toLowerCase(),
    phone: sanitize(form.get("phone")),
    country: sanitize(form.get("country")),
    linkedin_url: sanitize(form.get("linkedin_url")),
    portfolio_url: sanitize(form.get("portfolio_url")),
    role: sanitize(form.get("role")),
    experience: sanitize(form.get("experience")),
    skills: sanitize(form.get("skills")),
    employment_status: sanitize(form.get("employment_status")),
    availability: sanitize(form.get("availability")),
    work_preference: sanitize(form.get("work_preference")),
    notes: sanitize(form.get("notes")),
    resume_url: resumeUrl,
    created_at: new Date().toISOString(),
  };

  if (supabase) {
    const { error } = await supabase.from("career_applications").insert(row);
    if (error) {
      console.error("[careers] insert failed", error);
      return NextResponse.json(
        { error: "Could not save your application. Please retry." },
        { status: 500 }
      );
    }
  } else {
    console.info("[careers] supabase not configured — application logged only", {
      ...row,
      resume_url: resumeUrl ? "[uploaded]" : null,
    });
  }

  return NextResponse.json({ ok: true });
}
