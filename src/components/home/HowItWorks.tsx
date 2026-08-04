"use client";

import { Leaf, ShoppingBag, Trees } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { getFadeUpVariants, staggerContainer } from "@/lib/motion";

const steps = [
  {
    title: "Grow",
    description:
      "Kids tend seedlings in the garden and greenhouse — learning care, patience, and climate science by hand.",
    icon: Leaf,
  },
  {
    title: "Share",
    description:
      "Browse plants for sale in the shop, or sponsor a tree to help the next generation of seedlings take root.",
    icon: ShoppingBag,
  },
  {
    title: "Thrive",
    description:
      "Every purchase and sponsorship funds more planting days, tools, and green space for the community.",
    icon: Trees,
  },
] as const;

export function HowItWorks() {
  const reduced = useReducedMotion();
  const itemVariants = getFadeUpVariants(reduced);

  return (
    <Section aria-labelledby="how-heading">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="how-heading"
            className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            How it works
          </h2>
          <p className="mt-3 text-muted-foreground">
            Three simple steps from seed to shared impact.
          </p>
        </div>

        <motion.ul
          className="mt-10 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <motion.li
                key={step.title}
                variants={itemVariants}
                whileHover={
                  reduced
                    ? undefined
                    : {
                        y: -4,
                        transition: { duration: 0.25, ease: "easeOut" },
                      }
                }
              >
                <Card className="h-full shadow-xs transition-shadow duration-300 hover:shadow-md">
                  <CardHeader>
                    <span className="mb-3 flex size-11 items-center justify-center rounded-md bg-muted text-primary">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <CardTitle className="text-xl">{step.title}</CardTitle>
                    <CardDescription className="text-base leading-relaxed">
                      {step.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </motion.li>
            );
          })}
        </motion.ul>
      </Container>
    </Section>
  );
}
