export const spacing = {
  section: {
    sm: "py-16",
    md: "py-20 md:py-28",
    lg: "py-24 md:py-32",
    xl: "py-32 md:py-40",
  },
  container: {
    default: "mx-auto w-full max-w-7xl px-6 lg:px-8",
    narrow: "mx-auto w-full max-w-4xl px-6 lg:px-8",
    wide: "mx-auto w-full max-w-[88rem] px-6 lg:px-8",
  },
  stack: {
    xs: "space-y-2",
    sm: "space-y-4",
    md: "space-y-6",
    lg: "space-y-10",
    xl: "space-y-16",
  },
} as const;

export const radii = {
  sm: "0.375rem",
  md: "0.5rem",
  lg: "0.75rem",
  xl: "1rem",
  "2xl": "1.5rem",
  "3xl": "2rem",
  full: "9999px",
} as const;

export const shadows = {
  glow: "0 0 40px -10px rgba(126, 217, 87, 0.35)",
  glowSoft: "0 0 60px -20px rgba(126, 217, 87, 0.22)",
  cardSm: "0 1px 2px rgba(0,0,0,0.4)",
  card: "0 8px 32px -12px rgba(0,0,0,0.55)",
  cardHover: "0 20px 60px -20px rgba(0,0,0,0.6)",
  innerLine: "inset 0 1px 0 0 rgba(255,255,255,0.06)",
} as const;
