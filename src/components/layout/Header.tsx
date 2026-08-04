"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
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
          "relative block rounded-md px-2 py-2 text-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
          isActive && "font-medium"
        )}
      >
        {label}
        <motion.span
          aria-hidden
          className="absolute inset-x-2 bottom-1 h-px origin-left bg-primary"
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

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menuPathname, setMenuPathname] = useState(pathname);
  const menuId = useId();
  const reduced = useReducedMotion();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  // Close the mobile menu when the route changes (e.g. browser back).
  if (menuPathname !== pathname) {
    setMenuPathname(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    if (!open) {
      if (wasOpenRef.current) {
        menuButtonRef.current?.focus();
      }
      wasOpenRef.current = false;
      return;
    }

    wasOpenRef.current = true;
    const panel = panelRef.current;
    if (!panel) return;

    const getFocusable = () =>
      Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
        (el) => !el.hasAttribute("disabled") && el.tabIndex !== -1
      );

    const focusable = getFocusable();
    focusable[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }

      if (event.key !== "Tab") return;

      const items = getFocusable();
      if (items.length === 0) return;

      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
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
          className="min-w-0 max-w-[min(100%,12rem)] sm:max-w-[min(100%,18rem)] xl:max-w-none"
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
            ref={menuButtonRef}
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
            ref={panelRef}
            id={menuId}
            key="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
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
