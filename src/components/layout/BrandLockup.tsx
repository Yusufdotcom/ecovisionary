import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

export const SITE_NAME = "EcoVisionary";
export const SITE_TAGLINE = "Children growing trees for a greener tomorrow";

type BrandLockupProps = {
  /** `light` = dark mark on light UI; `dark` = light mark on dark UI */
  variant?: "light" | "dark";
  showTagline?: boolean;
  className?: string;
};

export function BrandLockup({
  variant = "light",
  showTagline = true,
  className,
}: BrandLockupProps) {
  const isDark = variant === "dark";
  const logoSrc = isDark ? "/icon-light.svg" : "/icon.svg";

  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex min-w-0 rounded-md focus-visible:outline-none focus-visible:ring-3",
        isDark
          ? "focus-visible:ring-sun-400/60"
          : "focus-visible:ring-ring/50",
        className
      )}
    >
      <span className="flex min-w-0 items-center gap-2.5">
        <Image
          src={logoSrc}
          alt=""
          width={40}
          height={40}
          className="size-9 shrink-0 object-contain sm:size-10"
          priority={variant === "light"}
          unoptimized
        />
        <span className="flex min-w-0 flex-col justify-center gap-0.5">
          <span
            className={cn(
              "font-heading text-lg font-semibold tracking-tight sm:text-xl",
              isDark ? "text-white" : "text-foreground"
            )}
          >
            {SITE_NAME}
          </span>
          {showTagline ? (
            <span
              className={cn(
                "hidden max-w-[14rem] text-[0.7rem] leading-snug text-pretty sm:block sm:max-w-xs sm:text-xs",
                isDark ? "text-forest-200" : "text-muted-foreground"
              )}
            >
              {SITE_TAGLINE}
            </span>
          ) : null}
        </span>
      </span>
    </Link>
  );
}
