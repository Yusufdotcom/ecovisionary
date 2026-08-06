import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export function Mission() {
  return (
    <Section aria-labelledby="mission-heading">
      <Container className="max-w-3xl text-center">
        <h2
          id="mission-heading"
          className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          Our mission
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          EcoVisionary is a children-led climate social enterprise. We grow trees and
          plants in a shared garden and greenhouse, sell what we raise, and
          invite supporters to sponsor trees that expand our impact.
        </p>
      </Container>
    </Section>
  );
}
