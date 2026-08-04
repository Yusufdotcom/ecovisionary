"use client";

import { PageHero } from "@/components/layout/PageHero";

export function BlogHero() {
  return (
    <PageHero
      eyebrow="Blog"
      title="Notes from the garden"
      description="Updates from planting days, the greenhouse, and the children leading EcoVisionary forward."
      imageSrc="/images/garden/trees.jpg"
      imageAlt="Sunlight through a green canopy — stories from the garden"
      imagePositionClassName="object-[center_40%]"
      primaryCta={{ href: "#posts", label: "Read stories" }}
      secondaryCta={{ href: "/garden", label: "Visit the garden" }}
    />
  );
}
