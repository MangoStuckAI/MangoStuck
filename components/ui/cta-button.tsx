import Link from "next/link";
import { Button, type ButtonProps } from "./button";
import { cn } from "@/lib/utils";

interface CTAButtonProps extends Omit<ButtonProps, "asChild"> {
  href: string;
  external?: boolean;
}

export function CTAButton({
  href,
  external = false,
  children,
  className,
  withArrow,
  ...props
}: CTAButtonProps) {
  if (external || href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <Button asChild className={cn(className)} withArrow={withArrow} {...props}>
        <a href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
          {children}
        </a>
      </Button>
    );
  }
  return (
    <Button asChild className={cn(className)} withArrow={withArrow} {...props}>
      <Link href={href}>{children}</Link>
    </Button>
  );
}
