"use client";

import { PageHero } from "@/components/layout/PageHero";

export function GardenHero() {
  return (
    <PageHero
      eyebrow="EcoVisionary"
      title="Where the work begins"
      description="In our garden and greenhouse, children raise seedlings into trees — one watering day, one season at a time."
      imageSrc="/images/garden/hero.jpg"
      imageAlt="Rows of green plants growing in the EcoVisionary greenhouse"
      imagePositionClassName="object-center"
      minHeightClassName="min-h-[min(85svh,44rem)]"
      primaryCta={{ href: "#garden-story", label: "Read the story" }}
      secondaryCta={{ href: "/get-involved", label: "Get involved" }}
    />
  );
}
