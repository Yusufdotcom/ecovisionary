import type { Metadata } from "next";

import { ContactDetails } from "@/components/contact/ContactDetails";
import { ContactHero } from "@/components/contact/ContactHero";
import { FaqAccordion } from "@/components/contact/FaqAccordion";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Contact & FAQ",
  description:
    "Frequently asked questions about EcoVisionary and how to reach the team.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main>
      <ContactHero />

      <Section
        id="faq"
        aria-labelledby="faq-heading"
        className="scroll-mt-24"
      >
        <Container className="grid gap-12 lg:grid-cols-[1.4fr_0.9fr] lg:items-start lg:gap-16">
          <div className="space-y-6">
            <h2
              id="faq-heading"
              className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              FAQ
            </h2>
            <FaqAccordion />
          </div>
          <ContactDetails />
        </Container>
      </Section>
    </main>
  );
}
