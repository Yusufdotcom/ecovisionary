"use client";

import { PageHero } from "@/components/layout/PageHero";

export function ShopHero() {
  return (
    <PageHero
      eyebrow="Shop"
      title="Plants from our garden"
      description="Ten snake plants ready now — perfect for a desk or the garden. Grown in our greenhouse by the EcoVisionary team."
      imageSrc="/images/shop/snake-plant-desk.jpg"
      imageAlt="Snake plant in a pot, ready for an office desk"
      imagePositionClassName="object-[center_40%]"
      primaryCta={{ href: "#shop-grid", label: "Browse plants" }}
      secondaryCta={{ href: "/sponsor", label: "Sponsor a tree" }}
    />
  );
}
