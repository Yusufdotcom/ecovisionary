"use client";

import { PageHero } from "@/components/layout/PageHero";

export function ContactHero() {
  return (
    <PageHero
      eyebrow="Contact"
      title="Questions & answers"
      description="Ask about the garden, sponsorship, or how adults can help — we're here to listen and point you the right way."
      imageSrc="/images/contact/hero.jpg"
      imageAlt="People volunteering together outdoors — community and connection"
      imagePositionClassName="object-[center_35%]"
      primaryCta={{ href: "#faq", label: "Browse FAQ" }}
      secondaryCta={{ href: "/get-involved", label: "Get involved" }}
    />
  );
}
