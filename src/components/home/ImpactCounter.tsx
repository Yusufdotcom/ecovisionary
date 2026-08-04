"use client";

import { CountUp } from "@/components/motion/CountUp";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const stats = [
  { label: "Trees planted", value: 1240 },
  { label: "Plants grown", value: 3580 },
  { label: "Active sponsors", value: 186 },
] as const;

export function ImpactCounter() {
  return (
    <Section
      aria-labelledby="impact-heading"
      className="bg-primary text-primary-foreground"
      spacing="sm"
    >
      <Container>
        <h2
          id="impact-heading"
          className="text-center font-heading text-2xl font-semibold tracking-tight sm:text-3xl"
        >
          Our impact so far
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-sm text-forest-100">
          Placeholder totals — live numbers arrive once the impact counter is
          wired up.
        </p>
        <dl className="mt-10 grid gap-8 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <dt className="text-sm tracking-wide text-forest-200 uppercase">
                {stat.label}
              </dt>
              <dd className="mt-2 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
                <CountUp to={stat.value} />
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  );
}
