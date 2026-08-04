"use client";

import { PageHero } from "@/components/layout/PageHero";

export function TeamHero() {
  return (
    <PageHero
      eyebrow="Our team"
      title="The growers behind EcoVisionary"
      description="First names only — a children-led crew tending the garden, greenhouse, and community stories."
      imageSrc="/images/garden/soil.jpg"
      imageAlt="Hands tending young plants in garden soil"
      imagePositionClassName="object-[center_45%]"
      primaryCta={{ href: "#team", label: "Meet the team" }}
      secondaryCta={{ href: "/get-involved", label: "Get involved" }}
    />
  );
}
