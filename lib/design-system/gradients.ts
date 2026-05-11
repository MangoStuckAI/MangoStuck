export const gradients = {
  brand: "linear-gradient(135deg, #7ED957 0%, #D4F542 100%)",
  brandDeep: "linear-gradient(135deg, #3FA34D 0%, #7ED957 60%, #D4F542 100%)",
  brandSoft:
    "linear-gradient(135deg, rgba(126,217,87,0.18) 0%, rgba(212,245,66,0.10) 100%)",
  surface:
    "linear-gradient(180deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0) 100%)",
  hero:
    "radial-gradient(80% 60% at 50% 0%, rgba(126,217,87,0.18) 0%, rgba(5,7,12,0) 70%)",
  glowOrbA:
    "radial-gradient(closest-side, rgba(126,217,87,0.45) 0%, rgba(126,217,87,0) 100%)",
  glowOrbB:
    "radial-gradient(closest-side, rgba(212,245,66,0.35) 0%, rgba(212,245,66,0) 100%)",
  divider:
    "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.18) 50%, rgba(255,255,255,0) 100%)",
  text:
    "linear-gradient(180deg, #F4F7F2 0%, rgba(244,247,242,0.65) 100%)",
  textBrand:
    "linear-gradient(180deg, #D4F542 0%, #7ED957 100%)",
} as const;

export type GradientKey = keyof typeof gradients;
