import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  withWordmark?: boolean;
  href?: string;
}

export function Logo({ className, withWordmark = true, href = "/" }: LogoProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2.5 focus-ring rounded-md",
        className
      )}
      aria-label="Mango Stack AI — Home"
    >
      <LogoMark className="h-8 w-8 transition-transform duration-300 group-hover:rotate-[-3deg]" />
      {withWordmark ? (
        <span className="font-display text-base font-semibold tracking-tight text-foreground">
          Mango Stack <span className="text-gradient-brand">AI</span>
        </span>
      ) : null}
    </Link>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(className)}
      aria-hidden
    >
      <defs>
        <linearGradient id="mango-grad" x1="6" y1="8" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D4F542" />
          <stop offset="55%" stopColor="#7ED957" />
          <stop offset="100%" stopColor="#3FA34D" />
        </linearGradient>
        <linearGradient id="leaf-grad" x1="10" y1="2" x2="22" y2="14" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D4F542" />
          <stop offset="100%" stopColor="#7ED957" />
        </linearGradient>
      </defs>
      <path
        d="M20 36c8.837 0 14-6.045 14-13.5C34 16.5 30 12 24 11.2 22 11 21 10.4 20 9c-1 1.4-2 2-4 2.2C10 12 6 16.5 6 22.5 6 29.955 11.163 36 20 36Z"
        fill="url(#mango-grad)"
      />
      <path
        d="M14 11c1.2-3.5 4-6 8-7-0.8 3.5-3.2 6-6 7l-2 0Z"
        fill="url(#leaf-grad)"
      />
      <path
        d="M20 16c-3 0-5 2-5 5 0 2.5 1.5 4 3 4-1 1-1.5 2.5-1.5 4"
        stroke="#05070C"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.55"
      />
    </svg>
  );
}
