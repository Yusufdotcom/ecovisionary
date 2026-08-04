import { PlantCard } from "@/components/shop/PlantCard";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import type { ShopPlant } from "@/sanity/lib/plants";

type PlantGridProps = {
  plants: ShopPlant[];
};

export function PlantGrid({ plants }: PlantGridProps) {
  if (plants.length === 0) {
    return (
      <Section id="shop-grid" className="scroll-mt-24">
        <Container className="max-w-xl text-center">
          <h2 className="font-heading text-2xl font-semibold tracking-tight">
            Plants coming soon
          </h2>
          <p className="mt-3 text-muted-foreground">
            Sale plants will appear here once they&apos;re published in Sanity
            Studio (type: Sale), or from the local catalog.
          </p>
        </Container>
      </Section>
    );
  }

  return (
    <Section id="shop-grid" aria-labelledby="shop-grid-heading" className="scroll-mt-24">
      <Container>
        <h2 id="shop-grid-heading" className="sr-only">
          Plants for sale
        </h2>
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {plants.map((plant) => (
            <li key={plant.id}>
              <PlantCard plant={plant} />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
