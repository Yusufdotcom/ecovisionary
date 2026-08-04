"use client";

import { PageHero } from "@/components/layout/PageHero";

export function GetInvolvedHero() {
  return (
    <PageHero
      eyebrow="Get involved"
      title="Help the garden grow"
      description="Adults can volunteer on planting days, support greenhouse work, or partner with EcoVisionary as an organization."
      imageSrc="/images/contact/hero.jpg"
      imageAlt="People volunteering together outdoors"
      imagePositionClassName="object-[center_30%]"
      primaryCta={{ href: "#interest-form", label: "Share your interest" }}
      secondaryCta={{ href: "/contact", label: "Contact us" }}
    />
  );
}
