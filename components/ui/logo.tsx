import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  withWordmark?: boolean;
  href?: string;
  priority?: boolean;
}

const FULL_LOGO = "/assets/logos/mangostack-logo.png";
const MARK_ONLY = "/assets/logos/mangostack-mark.png";

export function Logo({
  className,
  withWordmark = true,
  href = "/",
  priority = false,
}: LogoProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center focus-ring rounded-md",
        className
      )}
      aria-label="Mango Stack AI — Home"
    >
      {withWordmark ? (
        <Image
          src={FULL_LOGO}
          alt="Mango Stack AI"
          width={1068}
          height={507}
          priority={priority}
          className="h-[77px] w-auto select-none transition-transform duration-300 group-hover:scale-[1.02] md:h-[84px]"
        />
      ) : (
        <LogoMark className="h-[63px] w-auto md:h-[70px]" priority={priority} />
      )}
    </Link>
  );
}

export function LogoMark({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={MARK_ONLY}
      alt="Mango Stack AI"
      width={419}
      height={682}
      priority={priority}
      className={cn("select-none", className)}
    />
  );
}
