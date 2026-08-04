"use client";

import { PageHero } from "@/components/layout/PageHero";

export function SponsorHero() {
  return (
    <PageHero
      eyebrow="Sponsor a tree"
      title="Help the next tree take root"
      description="Choose a one-time contribution. We grow the tree in our garden and greenhouse — no auto-renewing charges, only optional email reminders later."
      imageSrc="/images/garden/seedlings.jpg"
      imageAlt="Young seedlings growing in garden soil"
      imagePositionClassName="object-[center_45%]"
      primaryCta={{ href: "#sponsor-tiers", label: "See tiers" }}
      secondaryCta={{ href: "/shop", label: "Shop plants" }}
    />
  );
}
