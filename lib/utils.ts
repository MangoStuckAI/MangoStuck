import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatEmail(email: string) {
  return email.toLowerCase().trim();
}

export function absoluteUrl(path: string) {
  const base =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://mangostackai.com";
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
