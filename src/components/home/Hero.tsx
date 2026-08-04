"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import {
  getFadeUpVariants,
  revealTransition,
  staggerContainer,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

export function Hero() {
  const reduced = useReducedMotion();
  const itemVariants = getFadeUpVariants(reduced);

  return (
    <section className="relative isolate min-h-[calc(100svh-4rem)] overflow-hidden">
      <motion.div
        className="absolute inset-0"
        initial={reduced ? false : { scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: reduced ? 0 : 1.4, ease: "easeOut" }}
      >
        <Image
          src="/images/hero-garden.jpg"
          alt="Children and a mentor Iqra planting saplings together in SOS HG School compound"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div
        className="absolute inset-0 bg-gradient-to-r from-primary-dark/92 via-primary-dark/70 to-primary-dark/40"
        aria-hidden
      />

      <Container className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-end pb-16 pt-24 sm:justify-center sm:pb-24">
        <motion.div
          className="max-w-xl space-y-6 text-primary-foreground"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.p
            variants={itemVariants}
            className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl"
          >
            EcoVisionary
          </motion.p>
          <motion.h1
            variants={itemVariants}
            className="font-heading text-2xl font-medium tracking-tight text-balance sm:text-3xl"
          >
            Children growing trees for a greener tomorrow
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="max-w-md text-base leading-relaxed text-primary-foreground sm:text-lg"
          >
            From our garden and greenhouse to your home/office — plant with us, or
            sponsor a tree.
          </motion.p>
          <motion.div
            variants={itemVariants}
            className="flex flex-col gap-3 pt-2 sm:flex-row"
          >
            <motion.div
              whileHover={reduced ? undefined : { scale: 1.03 }}
              whileTap={reduced ? undefined : { scale: 0.98 }}
              transition={revealTransition}
            >
              <Link
                href="/shop"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "w-full bg-accent text-accent-foreground hover:bg-accent/90 sm:w-auto"
                )}
              >
                Shop plants
              </Link>
            </motion.div>
            <motion.div
              whileHover={reduced ? undefined : { scale: 1.03 }}
              whileTap={reduced ? undefined : { scale: 0.98 }}
              transition={revealTransition}
            >
              <Link
                href="/sponsor"
                className={cn(
                  buttonVariants({ size: "lg", variant: "outline" }),
                  "w-full border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground sm:w-auto"
                )}
              >
                Sponsor a tree
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
