"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

import { BrandLockup } from "@/components/layout/BrandLockup";
import { NewsletterSignup } from "@/components/layout/NewsletterSignup";
import { navLinks, socialLinks } from "@/components/layout/nav";
import { Container } from "@/components/ui/container";
import { getFadeUpVariants, revealTransition } from "@/lib/motion";

type IconProps = { className?: string };

function InstagramIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M22 12.07C22 6.48 17.52 2 11.93 2S1.86 6.48 1.86 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.02H7.9v-2.91h2.4V9.85c0-2.37 1.4-3.68 3.56-3.68 1.03 0 2.11.18 2.11.18v2.33h-1.19c-1.17 0-1.54.73-1.54 1.48v1.78h2.62l-.42 2.91h-2.2V22c4.78-.75 8.44-4.91 8.44-9.93z" />
    </svg>
  );
}

function XIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.53-8.61L1.99 2.25h7.083l4.261 5.669 5.91-5.669Zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function YoutubeIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.5 31.5 0 0 0 0 12a31.5 31.5 0 0 0 .5 5.8 3 3 0 0 0 2.1-2.1A31.5 31.5 0 0 0 24 12a31.5 31.5 0 0 0-.5-5.8zM9.75 15.5v-7l6.5 3.5-6.5 3.5z" />
    </svg>
  );
}

const socialIcons = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  x: XIcon,
  youtube: YoutubeIcon,
} as const;

export function Footer() {
  const reduced = useReducedMotion();

  return (
    <motion.footer
      className="mt-auto border-t border-border bg-forest-900 text-forest-50"
      variants={getFadeUpVariants(reduced)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      transition={reduced ? { duration: 0 } : revealTransition}
    >
      <Container className="grid gap-10 py-section-sm md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr]">
        <div className="min-w-0 space-y-4 md:col-span-2 lg:col-span-1">
          <BrandLockup variant="dark" showTagline />
          <p className="max-w-sm text-sm leading-relaxed text-forest-200">
            From our garden and greenhouse to your home — plant with us, or
            sponsor a tree.
          </p>
          <ul className="flex flex-wrap items-center gap-2">
            {socialLinks.map((social) => {
              const Icon = socialIcons[social.icon];
              return (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex size-10 items-center justify-center rounded-md text-forest-100 transition-colors hover:bg-forest-800 hover:text-white focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-sun-400/60"
                  >
                    <Icon className="size-5" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="min-w-0 space-y-4">
          <h2 className="font-heading text-lg font-medium text-white">
            Explore
          </h2>
          <ul className="grid gap-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-sm text-forest-200 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-sun-400/60"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 space-y-4">
          <h2 className="font-heading text-lg font-medium text-white">
            Newsletter
          </h2>
          <p className="text-sm text-forest-200">
            Occasional updates from the garden. Placeholder only — no signup
            yet.
          </p>
          <NewsletterSignup />
        </div>
      </Container>

      <div className="border-t border-forest-800">
        <Container>
          <p className="py-4 text-xs text-forest-300">
            © {new Date().getFullYear()} EcoVisionary. Grown with care.
          </p>
        </Container>
      </div>
    </motion.footer>
  );
}
