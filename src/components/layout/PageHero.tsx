"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getFadeUpVariants, staggerContainer } from "@/lib/motion";
import { cn } from "@/lib/utils";

type HeroCta = {
  href: string;
  label: string;
};

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  imagePositionClassName?: string;
  /** Tailwind min-height utility for the hero plane */
  minHeightClassName?: string;
  primaryCta?: HeroCta;
  secondaryCta?: HeroCta;
};

export function PageHero({
  eyebrow,
  title,
  description,
  imageSrc,
  imageAlt,
  imagePositionClassName = "object-center",
  minHeightClassName = "min-h-[min(70svh,36rem)]",
  primaryCta,
  secondaryCta,
}: PageHeroProps) {
  const reduced = useReducedMotion();
  const itemVariants = getFadeUpVariants(reduced);

  return (
    <section
      className={cn("relative isolate overflow-hidden", minHeightClassName)}
    >
      <motion.div
        className="absolute inset-0"
        initial={reduced ? false : { scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: reduced ? 0 : 1.4, ease: "easeOut" }}
      >
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className={cn("object-cover", imagePositionClassName)}
        />
      </motion.div>
      <div
        className="absolute inset-0 bg-gradient-to-t from-primary-dark/95 via-primary-dark/70 to-primary-dark/45"
        aria-hidden
      />

      <Container
        className={cn(
          "relative flex flex-col justify-end pb-12 pt-28 sm:pb-16",
          minHeightClassName
        )}
      >
        <motion.div
          className="max-w-2xl space-y-5 text-primary-foreground"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.p
            variants={itemVariants}
            className="font-heading text-sm font-semibold tracking-[0.18em] text-sun-200 uppercase sm:text-base"
          >
            {eyebrow}
          </motion.p>
          <motion.h1
            variants={itemVariants}
            className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            {title}
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="max-w-lg text-base leading-relaxed text-primary-foreground sm:text-lg"
          >
            {description}
          </motion.p>
          {primaryCta || secondaryCta ? (
            <motion.div
              variants={itemVariants}
              className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap"
            >
              {primaryCta ? (
                primaryCta.href.startsWith("#") ? (
                  <a
                    href={primaryCta.href}
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "w-full bg-accent text-accent-foreground hover:bg-accent/90 sm:w-auto"
                    )}
                  >
                    {primaryCta.label}
                  </a>
                ) : (
                  <Link
                    href={primaryCta.href}
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "w-full bg-accent text-accent-foreground hover:bg-accent/90 sm:w-auto"
                    )}
                  >
                    {primaryCta.label}
                  </Link>
                )
              ) : null}
              {secondaryCta ? (
                <Link
                  href={secondaryCta.href}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "w-full border-primary-foreground/50 bg-primary-dark/50 text-primary-foreground hover:bg-primary-dark/70 hover:text-primary-foreground sm:w-auto"
                  )}
                >
                  {secondaryCta.label}
                </Link>
              ) : null}
            </motion.div>
          ) : null}
        </motion.div>
      </Container>
    </section>
  );
}
