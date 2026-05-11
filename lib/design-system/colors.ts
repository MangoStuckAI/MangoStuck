/**
 * Central color tokens. Edit here to update site-wide.
 * Inspired by Mango Stack AI: deep navy base with green/yellow brand accents.
 */

export const colors = {
  background: {
    base: "#05070C",
    surface: "#0A0E16",
    elevated: "#10151F",
    overlay: "rgba(5, 7, 12, 0.85)",
  },
  border: {
    subtle: "rgba(255, 255, 255, 0.06)",
    default: "rgba(255, 255, 255, 0.10)",
    strong: "rgba(255, 255, 255, 0.18)",
  },
  text: {
    primary: "#F4F7F2",
    secondary: "#A8B0BC",
    muted: "#6A7280",
    inverted: "#05070C",
  },
  brand: {
    mango: "#7ED957",
    mangoDeep: "#3FA34D",
    citrus: "#D4F542",
    lime: "#B8E62C",
    leaf: "#1F7A3A",
  },
  accent: {
    success: "#7ED957",
    warning: "#F5C842",
    danger: "#E5484D",
    info: "#5EB1FF",
  },
} as const;

export type ColorTokens = typeof colors;
