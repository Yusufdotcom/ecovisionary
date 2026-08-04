"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";

import { BrandLockup } from "@/components/layout/BrandLockup";
import { headerCta, headerNavLinks } from "@/components/layout/nav";
import { Button, buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { easeOut } from "@/lib/motion";
import { cn } from "@/lib/utils";

function DesktopNavLink({
  href,
  label,
  isActive,
  reduced,
}: {
  href: string;
  label: string;
  isActive: boolean;
  reduced: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const on = isActive || hovered;

  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      animate={{ color: on ? "var(--foreground)" : "var(--muted-foreground)" }}
      transition={{ duration: reduced ? 0 : 0.2, ease: easeOut }}
    >
      <Link
        href={href}
        className={cn(
          "relative block rounded-md px-2.5 py-2 text-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
          isActive && "font-medium"
        )}
      >
        {label}
        <motion.span
          aria-hidden
          className="absolute inset-x-2.5 bottom-1 h-px origin-left bg-primary"
          initial={false}
          animate={{ scaleX: on ? 1 : 0, opacity: on ? 1 : 0 }}
          transition={{ duration: reduced ? 0 : 0.25, ease: easeOut }}
        />
      </Link>
    </motion.div>
  );
}

function GetInvolvedCta({
  className,
  onNavigate,
}: {
  className?: string;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href={headerCta.href}
      onClick={onNavigate}
      className={cn(
        buttonVariants({ size: "default" }),
        "bg-accent text-accent-foreground hover:bg-accent/90 focus-visible:border-accent focus-visible:ring-accent/40",
        className
      )}
    >
      {headerCta.label}
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/95 backdrop-blur-sm">
      <Container className="flex min-h-16 items-center gap-3 py-2 sm:gap-4">
        <BrandLockup
          variant="light"
          showTagline
          className="max-w-[min(100%,18rem)] shrink-0 sm:max-w-none"
        />

        <div className="ml-auto flex min-w-0 items-center gap-2 sm:gap-3">
          <nav
            aria-label="Primary"
            className="hidden items-center gap-0.5 xl:flex"
          >
            {headerNavLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <DesktopNavLink
                  key={link.href}
                  href={link.href}
                  label={link.label}
                  isActive={isActive}
                  reduced={!!reduced}
                />
              );
            })}
          </nav>

          <GetInvolvedCta className="hidden sm:inline-flex" />

          <Button
            type="button"
            variant="outline"
            size="icon"
            className="shrink-0 xl:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </Button>
        </div>
      </Container>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={menuId}
            key="mobile-nav"
            className="overflow-hidden border-t border-border bg-background xl:hidden"
            initial={
              reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: reduced ? 0 : 0.35, ease: easeOut }}
          >
            <Container className="py-4">
              <nav aria-label="Mobile primary" className="flex flex-col gap-1">
                {headerNavLinks.map((link, index) => {
                  const isActive =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);

                  return (
                    <motion.div
                      key={link.href}
                      initial={reduced ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: reduced ? 0 : 0.3,
                        delay: reduced ? 0 : index * 0.04,
                        ease: easeOut,
                      }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "block rounded-md px-3 py-3 text-base focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                          isActive
                            ? "bg-muted font-medium text-foreground"
                            : "text-foreground hover:bg-muted/70"
                        )}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="mt-4 sm:hidden">
                <GetInvolvedCta
                  className="w-full"
                  onNavigate={() => setOpen(false)}
                />
              </div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
