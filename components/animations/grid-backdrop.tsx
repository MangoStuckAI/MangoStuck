import { cn } from "@/lib/utils";

interface GridBackdropProps {
  className?: string;
  variant?: "default" | "fade-top" | "fade-bottom";
}

export function GridBackdrop({ className, variant = "default" }: GridBackdropProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 grid-bg opacity-60",
        variant === "fade-top" && "[mask-image:linear-gradient(180deg,black,transparent)]",
        variant === "fade-bottom" && "[mask-image:linear-gradient(0deg,black,transparent)]",
        className
      )}
    />
  );
}

export function GlowOrbs({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <div
        className="absolute -left-32 top-10 h-[420px] w-[420px] rounded-full opacity-60 animate-pulse-glow"
        style={{
          background:
            "radial-gradient(closest-side, rgba(126,217,87,0.35) 0%, rgba(126,217,87,0) 100%)",
        }}
      />
      <div
        className="absolute -right-40 top-1/3 h-[520px] w-[520px] rounded-full opacity-50 animate-pulse-glow [animation-delay:-2s]"
        style={{
          background:
            "radial-gradient(closest-side, rgba(212,245,66,0.28) 0%, rgba(212,245,66,0) 100%)",
        }}
      />
    </div>
  );
}
