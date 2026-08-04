import type { Metadata } from "next";

import { GetInvolvedHero } from "@/components/get-involved/GetInvolvedHero";
import { InterestForm } from "@/components/get-involved/InterestForm";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Get Involved",
  description:
    "Volunteer or partner with EcoVisionary. Adult interest form for supporters who want to help the garden and greenhouse grow.",
  alternates: { canonical: "/get-involved" },
};

export default function GetInvolvedPage() {
  return (
    <main>
      <GetInvolvedHero />
      <Section
        id="interest-form"
        aria-labelledby="interest-form-heading"
        className="scroll-mt-24"
      >
        <Container className="mx-auto max-w-2xl">
          <h2
            id="interest-form-heading"
            className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            Tell us how you&apos;d like to help
          </h2>
          <p className="mt-3 mb-8 text-muted-foreground">
            Adult interest form only — we don&apos;t collect personal data from
            children through this site.
          </p>
          <InterestForm />
        </Container>
      </Section>
    </main>
  );
}
