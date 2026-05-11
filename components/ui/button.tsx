"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-200 focus-ring disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-to-br from-brand-citrus via-brand to-brand-deep text-[#05070C] shadow-[0_8px_30px_-12px_rgba(126,217,87,0.6)] hover:shadow-[0_12px_40px_-12px_rgba(126,217,87,0.8)] hover:brightness-110",
        secondary:
          "bg-elevated text-foreground border border-border hover:border-strong hover:bg-elevated/80",
        outline:
          "border border-border text-foreground hover:border-strong hover:bg-white/5",
        ghost: "text-foreground hover:bg-white/5",
        link: "text-brand hover:text-brand-citrus underline-offset-4 hover:underline px-0",
        subtle:
          "bg-white/5 text-foreground hover:bg-white/10 border border-white/5",
      },
      size: {
        sm: "h-9 px-4 text-xs",
        md: "h-11 px-6 text-sm",
        lg: "h-12 px-7 text-sm",
        xl: "h-14 px-8 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  withArrow?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, withArrow, children, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    const content =
      asChild ? (
        children
      ) : (
        <>
          {children}
          {withArrow ? (
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          ) : null}
        </>
      );
    return (
      <Comp
        className={cn(
          "group",
          buttonVariants({ variant, size, className })
        )}
        ref={ref}
        {...props}
      >
        {content}
      </Comp>
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };
