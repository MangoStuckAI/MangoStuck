type FontSizeTuple = [
  string,
  { lineHeight: string; letterSpacing?: string; fontWeight?: string | number }
];

export const fontSizes: Record<string, FontSizeTuple> = {
  xs: ["0.75rem", { lineHeight: "1rem" }],
  sm: ["0.875rem", { lineHeight: "1.25rem" }],
  base: ["1rem", { lineHeight: "1.6rem" }],
  lg: ["1.125rem", { lineHeight: "1.75rem" }],
  xl: ["1.25rem", { lineHeight: "1.85rem" }],
  "2xl": ["1.5rem", { lineHeight: "2rem" }],
  "3xl": ["1.875rem", { lineHeight: "2.35rem" }],
  "4xl": ["2.25rem", { lineHeight: "2.6rem" }],
  "5xl": ["3rem", { lineHeight: "1.1" }],
  "6xl": ["3.75rem", { lineHeight: "1.05" }],
  "7xl": ["4.5rem", { lineHeight: "1" }],
  "8xl": ["6rem", { lineHeight: "1" }],
};

export const typography = {
  fontFamily: {
    sans: 'var(--font-sans), "Inter", system-ui, sans-serif',
    display: 'var(--font-display), "Inter", system-ui, sans-serif',
    mono: '"JetBrains Mono", "Fira Code", monospace',
  },
  fontSize: fontSizes,
  fontWeight: {
    regular: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
  },
  tracking: {
    tightest: "-0.04em",
    tighter: "-0.025em",
    tight: "-0.015em",
    normal: "0",
    wide: "0.025em",
    wider: "0.08em",
  },
};
