export type CareerApplicationPayload = {
  full_name: string;
  email: string;
  phone?: string;
  country?: string;
  linkedin_url?: string;
  portfolio_url?: string;
  role: string;
  experience: string;
  skills: string;
  employment_status?: string;
  availability?: string;
  work_preference?: string;
  notes?: string;
  resume_url?: string | null;
};

export type ContactLeadPayload = {
  name: string;
  email: string;
  company?: string;
  industry?: string;
  project_type?: string;
  timeline?: string;
  budget?: string;
  service_interest?: string;
  project_details: string;
  preferred_communication?: string;
};

export type FormState = "idle" | "submitting" | "success" | "error";
