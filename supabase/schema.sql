-- Mango Stack AI — V1 Supabase schema
-- Run this in the Supabase SQL editor or via the CLI.

create table if not exists public.career_applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text,
  country text,
  linkedin_url text,
  portfolio_url text,
  role text not null,
  experience text not null,
  skills text not null,
  employment_status text,
  availability text,
  work_preference text,
  notes text,
  resume_url text,
  created_at timestamptz not null default now()
);

create index if not exists career_applications_created_at_idx
  on public.career_applications (created_at desc);

create table if not exists public.contact_leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text,
  industry text,
  project_type text,
  timeline text,
  budget text,
  service_interest text,
  project_details text not null,
  preferred_communication text,
  attachment_url text,
  created_at timestamptz not null default now()
);

create index if not exists contact_leads_created_at_idx
  on public.contact_leads (created_at desc);

-- Storage buckets (create via dashboard or CLI):
--   resumes              (private bucket recommended)
--   contact-attachments  (private bucket recommended)
-- The server-side API uses the service-role key, so RLS can remain enabled.

alter table public.career_applications enable row level security;
alter table public.contact_leads enable row level security;
