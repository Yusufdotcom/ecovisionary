"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

import type { GardenGalleryItem } from "@/data/garden";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import {
  getFadeUpVariants,
  revealTransition,
  staggerContainer,
} from "@/lib/motion";

type GardenGalleryProps = {
  items: GardenGalleryItem[];
};

export function GardenGallery({ items }: GardenGalleryProps) {
  const reduced = useReducedMotion();
  const itemVariants = getFadeUpVariants(reduced);

  return (
    <Section
      aria-labelledby="garden-gallery-heading"
      className="bg-muted/40"
    >
      <Container>
        <motion.div
          className="mx-auto max-w-2xl text-center"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          transition={reduced ? { duration: 0 } : revealTransition}
        >
          <h2
            id="garden-gallery-heading"
            className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            From the grounds
          </h2>
          <p className="mt-3 text-muted-foreground">
            A look inside the garden and greenhouse — where planting days turn
            into living green.
          </p>
        </motion.div>

        <motion.ul
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {items.map((item) => (
            <motion.li key={item.id} variants={itemVariants}>
              <figure className="group overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="px-4 py-3 text-sm text-muted-foreground">
                  {item.caption}
                </figcaption>
              </figure>
            </motion.li>
          ))}
        </motion.ul>
      </Container>
    </Section>
  );
}
