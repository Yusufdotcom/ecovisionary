"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { getFadeUpVariants, revealTransition } from "@/lib/motion";

export function GardenStory() {
  const reduced = useReducedMotion();
  const variants = getFadeUpVariants(reduced);

  return (
    <Section
      id="garden-story"
      aria-labelledby="garden-story-heading"
      className="scroll-mt-24"
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <motion.div
            className="relative aspect-[4/3] overflow-hidden rounded-2xl"
            variants={variants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={reduced ? { duration: 0 } : revealTransition}
          >
            <Image
              src="/images/garden/seedlings.jpg"
              alt="Seedlings sprouting in rich garden soil"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </motion.div>

          <motion.div
            className="max-w-xl"
            variants={variants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={reduced ? { duration: 0 } : { ...revealTransition, delay: 0.08 }}
          >
            <p className="text-sm font-medium tracking-wide text-primary uppercase">
              Garden & Greenhouse
            </p>
            <h2
              id="garden-story-heading"
              className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              Seeds, soil, and small hands
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>
                EcoVisionary grows from a shared garden and greenhouse tended by
                children. Seeds become seedlings, seedlings become trees and
                plants — and every watering day is a lesson in care, patience,
                and climate.
              </p>
              <p>
                Some plants stay to restore green space. Others are sold to
                support the project. Sponsors help us raise the next round of
                trees so the greenhouse can keep thriving season after season.
              </p>
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
